// Testa a aba Terapia de injetáveis: integridade do catálogo, busca, alertas e texto da prescrição
// (que precisa ser lido pelo receituário).  Uso: node ferramentas/testar-injetaveis.js
const path = require("path");
const raiz = path.join(__dirname, "..");
Object.assign(global, require(path.join(raiz, "js/injetaveis/dados.js")));
const { injFiltrar, injAlertas, injTextoProtocolo, injNovoItem } = require(path.join(raiz, "js/injetaveis/ui.js"));
global.window = {};
Object.assign(global, require(path.join(raiz, "js/receituario/dados.js")));

let ok = 0, falhas = 0;
const conf = (cond, msg) => { if (cond) ok++; else { falhas++; console.log("✗ " + msg); } };

// 1. Catálogo
const ids = new Set();
for (const a of INJ_ATIVOS) {
  conf(!ids.has(a.id), `id repetido: ${a.id}`); ids.add(a.id);
  conf(INJ_GRUPOS[a.grupo], `${a.id}: grupo inválido`);
  conf(INJ_EVID[a.evid], `${a.id}: evidência inválida`);
  conf(a.apres.length && a.apres.every(p => typeof p[0] === "string" && typeof p[1] === "string"), `${a.id}: apresentações`);
  conf(a.apres.every(p => p[1].split(/\s+/).filter(Boolean).every(v => INJ_VIAS[v])), `${a.id}: via desconhecida`);
  for (const k of ["nome", "usos", "efeitos", "ci"]) conf(a[k], `${a.id}: falta ${k}`);
  for (const c of Object.keys(a.cuidados || {})) conf(INJ_CONDICOES[c], `${a.id}: condição desconhecida ${c}`);
}
for (const r of INJ_INTERACOES) for (const x of r.ids || r.grupo) conf(ids.has(x), `interação cita ativo inexistente ${x}`);
conf(INJ_ATIVOS.length >= 55, `catálogo com ${INJ_ATIVOS.length} ativos`);

// 2. Busca e filtros
conf(injFiltrar("magnesio").some(a => a.id === "mg-sulfato"), "busca magnésio");
conf(injFiltrar("queda de cabelo").some(a => a.id === "pill-food"), "busca queda de cabelo");
conf(injFiltrar("", "", "ID").every(a => a.apres.some(p => p[1].includes("ID"))), "filtro via ID");
conf(injFiltrar("", "gordura").every(a => a.grupo === "gordura"), "filtro grupo");
conf(injFiltrar("vitamina d").some(a => a.id === "vit-d3"), "busca vitamina D sem acento");

// 3. Alertas
const item = (id, mud = {}) => ({ ...injNovoItem(id), ...mud });
let al = injAlertas([item("vit-c", { apres: 3, via: "EV" })], ["g6pd"]);
conf(al.some(x => /G6PD/.test(x.texto)), "vit C × G6PD");
al = injAlertas([item("vit-c", { apres: 3, via: "IM" })], []);
conf(al.some(x => x.nivel === "alto" && /não indicada/.test(x.texto)), "vit C 5 g por IM = via errada");
al = injAlertas([item("5htp"), item("triptofano")], ["antidep"]);
conf(al.some(x => /síndrome serotoninérgica/.test(x.texto) && /Mais de um/.test(x.texto)), "dois serotoninérgicos");
conf(al.filter(x => /Usa antidepressivo/.test(x.texto)).length === 2, "antidepressivo cruzado com os dois");
al = injAlertas([item("vit-c", { apres: 2, via: "EV" }), item("vit-b12", { via: "EV" })], []);
conf(al.some(x => /inativa a vitamina B12/.test(x.texto)), "vit C + B12 EV");
al = injAlertas([item("vit-c", { apres: 2, via: "EV" }), item("vit-b12", { via: "IM" })], []);
conf(!al.some(x => /inativa a vitamina B12/.test(x.texto)), "vit C EV + B12 IM não alerta");
al = injAlertas([item("mg-sulfato", { apres: 2, via: "EV" })], ["ir", "cardio"]);
conf(al.filter(x => x.nivel === "alto").length === 2, "Mg × IR e bloqueio = alto");
al = injAlertas([item("glutamina")], []);
conf(al.some(x => /não informa a via/.test(x.texto)), "glutamina sem via");

// 4. Texto e leitura pelo receituário
const itens = [
  item("vit-c", { apres: 3, via: "EV", qtd: 1, sessoes: 4, freq: "1 vez por semana" }),
  item("vit-b12", { apres: 1, via: "IM", qtd: 1, sessoes: 3, freq: "1 vez por semana", diluicao: "" }),
  item("desoxicolato", { via: "SC", qtd: 2, sessoes: 3, freq: "a cada 4 semanas" })
];
const txt = injTextoProtocolo(itens);
conf(/USO ENDOVENOSO\n1\. Vitamina C \(ácido ascórbico\) 5 g\/10 mL \(manipulado\) ---- 4 ampolas/.test(txt), "linha da vitamina C");
conf(/por via endovenosa, diluir em SF 0,9% 250 ou 500 mL/.test(txt), "diluição padrão da vitamina C");
conf(injFiltrar("vitamina c").length <= 3, `busca "vitamina c" restrita (${injFiltrar("vitamina c").map(a => a.id)})`);
conf(injAlertas([item("vit-c", { apres: 3, via: "EV" })], ["g6pd"])[0].nivel === "alto", "G6PD = alto");
conf(/USO INTRAMUSCULAR\n2\. Vitamina B12/.test(txt), "B12 em bloco IM");
conf(/3\. Desoxicolato de sódio 60 mg\/2 mL \(manipulado\) ---- 6 ampolas/.test(txt) && /Aplicar 2 ampolas por via subcutânea/.test(txt), "desoxicolato 2 × 3 = 6");
const lidos = rxLerPrescricao(txt);
conf(lidos.length === 3, `receituário leu ${lidos.length} itens`);
conf(lidos[0] && lidos[0].via === "USO ENDOVENOSO" && lidos[0].qtd === "4", "receituário: via e quantidade EV");
conf(lidos[1] && lidos[1].via === "USO INTRAMUSCULAR", "receituário: via IM");
conf(lidos[2] && lidos[2].via === "USO SUBCUTÂNEO" && lidos[2].qtd === "6", "receituário: via SC e quantidade");
const lidoID = rxLerPrescricao(injTextoProtocolo([item("minoxidil", { via: "ID", sessoes: 4 })]));
conf(lidoID[0] && lidoID[0].via === "USO INTRADÉRMICO", "receituário: via intradérmica");

console.log(`Terapia de injetáveis: ${ok} verificações ok, ${falhas} falha(s). Catálogo: ${INJ_ATIVOS.length} ativos.`);
if (falhas) { console.log("\n" + txt); process.exit(1); }
