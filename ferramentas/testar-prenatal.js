// Testes da aba Pré-natal: idade gestacional, estratificação e busca no material.
// Uso: node ferramentas/testar-prenatal.js
const path = require("path");
const { PN_MATERIAL } = require(path.join(__dirname, "../js/prenatal/material.js"));
const m = require(path.join(__dirname, "../js/prenatal/motor.js"));
let f = 0, n = 0;
const ok = (c, t, x = "") => { n++; if (!c) { f++; console.log(`✗ ${t}${x ? " — " + x : ""}`); } };

let ig = m.pnCalcularIG({ dum: "2026-06-01", hoje: "2026-12-14" });
ok(ig.dias === 196 && ig.texto === "28 semanas e 0 dias" && ig.trimestre === 3, "IG pela DUM", ig.texto);
ok(ig.dpp.toISOString().slice(0, 10) === "2027-03-08", "DPP = DUM + 280 dias", ig.dpp.toISOString());
ig = m.pnCalcularIG({ dum: "2026-06-01", usgData: "2026-07-20", usgSem: "6", usgDias: "0", hoje: "2026-12-14" });
ok(ig.base === "USG", "USG precoce diferindo > 5 dias da DUM prevalece", ig.nota);
ig = m.pnCalcularIG({ dum: "2026-06-01", usgData: "2026-07-20", usgSem: "7", usgDias: "0", hoje: "2026-12-14" });
ok(ig.base === "DUM", "DUM confirmada pela USG", ig.nota);
ok(m.pnAcoes(26 * 7).some(a => /TOTG/.test(a.t)) && m.pnAcoes(10 * 7).some(a => /1ª consulta/.test(a.t)) && m.pnAcoes(22 * 7).some(a => /dTpa/.test(a.t)), "ações por IG");
ok(m.pnProximaConsulta(30 * 7, "2026-12-14").texto.startsWith("Quinzenal"), "calendário quinzenal 28–36 sem");

ok(m.pnEstratificar([]).nivel === "habitual", "sem critérios = risco habitual");
ok(m.pnEstratificar([{ nivel: "intermediario" }, { nivel: "alto" }]).nivel === "alto", "estratificação absoluta (maior risco)");

const tr = m.pnTrechos(PN_MATERIAL);
ok(tr.length > 60, "material dividido em trechos", String(tr.length));
const casos = [
  ["dose do sulfato de magnésio", /Pritchard|Zuspan/], ["sífilis tratamento", /benzatina/], ["enjoo", /Fracionar/], ["vacina dTpa", /dTpa/],
  ["TOTG valores", /153/], ["fluconazol na gestante", /Fluconazol VO é contraindicado/], ["mastite antibiótico", /cefalexina/i],
  ["toxoplasmose 18 semanas", /pirimetamina|amniocentese/], ["laqueadura idade", /21 anos/], ["gestante com gripe", /oseltamivir/],
  ["icterícia do bebê", /Kramer/], ["Rh negativo anti-D", /anti-D/], ["ácido fólico dose", /0,4 mg/], ["anemia Hb 8", /PNAR/],
  ["depressão pós parto", /EPDS/], ["pressão 160/110 o que fazer", /Nifedipina 10 mg/]
];
for (const [q, re] of casos) {
  const r = m.pnBuscar(tr, q, 3).res;
  ok(r.some(x => re.test(x.tr.md)), `busca: "${q}"`, r.map(x => `${x.tr.secao} / ${x.tr.sub || ""}`).join(" | "));
}
ok(/<table>/.test(m.pnMarkdown("| a | b |\n|---|---|\n| 1 | 2 |")) && /<b>x<\/b>/.test(m.pnMarkdown("**x**")), "Markdown: tabela e negrito");
console.log(`Pré-natal: ${n - f}/${n}`);
process.exit(f ? 1 : 0);
