// Teste obrigatório do plano de transporte da Vaga Zero (PASSO 11) + checagem da tabela fixa de medicamentos.
// Usa a ficha FICTÍCIA em ferramentas/amostras/ficha-core-ficticia.txt (nenhum dado real).
// Uso: node ferramentas/testar-vagazero-plano.js
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");
const { VZT_MEDICAMENTOS } = require(path.join(raiz, "js/vagazero/tabela-medicamentos.js"));
const { vzcExtrair, vzcEssenciais, vzcIdade, vzcCorrigir } = require(path.join(raiz, "js/vagazero/ficha-core.js"));
const { vzpGerarPlano, vzpDose, vzpSBAR, vzpPesos } = require(path.join(raiz, "js/vagazero/plano.js"));

let ok = 0, falhas = 0;
const t = (nome, cond, info = "") => { if (cond) ok++; else { falhas++; console.log(`✗ ${nome}${info ? " — " + info : ""}`); } };

/* ---------- 1. tabela fixa: toda linha com fonte, dose, via ---------- */
const ids = new Set();
for (const m of VZT_MEDICAMENTOS) {
  t(`${m.id}: id único`, !ids.has(m.id)); ids.add(m.id);
  t(`${m.id}: apresentação`, m.apresentacao && m.apresentacao.rotulo);
  for (const u of m.usos) {
    const n = `${m.id}:${u.id}`;
    t(`${n}: fonte`, typeof u.fonte === "string" && u.fonte.length > 5);
    t(`${n}: tipo`, ["bolus", "infusao", "volume"].includes(u.tipo));
    t(`${n}: peso a usar`, ["real", "ideal", "ajustado"].includes(u.peso));
    t(`${n}: dose pediátrica`, u.ped && (u.ped.porKg > 0) && u.ped.unidade);
    t(`${n}: dose adulta`, u.adulto && (u.adulto.fixa > 0 || u.adulto.porKg > 0));
    t(`${n}: via`, !!u.via);
    if (u.tipo === "infusao") t(`${n}: solução-padrão com concentração`, u.solucao && u.solucao.conc > 0 && u.solucao.texto);
    else t(`${n}: dose máxima`, u.max > 0);
    if (u.ped.faixa) t(`${n}: faixa contém a dose`, u.ped.faixa[0] <= u.ped.porKg && u.ped.porKg <= u.ped.faixa[1]);
  }
}

/* ---------- 2. extração da ficha fictícia ---------- */
const texto = fs.readFileSync(path.join(__dirname, "amostras/ficha-core-ficticia.txt"), "utf8");
const { campos: c } = vzcExtrair(texto);
const v = k => c[k] && c[k].valor;
const esperado = { sexo: "F", nascimento: "04/03/2014", idade: "12 anos 9 meses 5 dias", peso: 65, pas: 80, pad: 50, fc: 114, fr: 22, glasgow: 10, spo2: 99, temp: 36.2,
  ficha: "CL-0000001-26", data: "09/12/2026", hora: "11:55:31", gravidadeUTI: "NÃO", alergiaMed: "NÃO", suporteO2: "Máscara de venturi", destino: "HOSPITAL DESTINO TESTE",
  especialidade: "Neurocirurgia", cid: "S06.0 - CONCUSSÃO CEREBRAL", unidadeSolicitante: "HOSPITAL MUNICIPAL FICTÍCIO", medicoSolicitante: "MEDICA SOLICITANTE TESTE",
  crmSolicitante: "000001", medicoRegulador: "REGULADOR FICTICIO", crmRegulador: "0002", comorbidades: "Obesidade" };
for (const [k, e] of Object.entries(esperado)) t(`extrai ${k}`, String(v(k)) === String(e), `lido: ${JSON.stringify(v(k))}`);
t("medicações normalizadas (CERBAMAZEPANI → carbamazepina), original guardado", /carbamazepina/.test(v("medicacoes")) && /CERBAMAZEPANI/.test(c.medicacoes.original || ""));
t("Down normalizado", /síndrome de Down/.test(v("outrasComorbidades")));
t("hipocorada normalizada", /hipocorada/.test(v("exameFisico")));
t("alta energia cinética", /alta energia cinética/.test(v("historico")));
t("Raio-X (coluna ao lado de Medicações)", /INSTABILIDADE/.test(v("raioX") || ""));
t("SpO₂ do exame físico com suporte", /97%.*mascara.*7l\/min/i.test(v("spo2ExameFisico") || ""));
t("vaga liberada", /Sim/.test(v("vagaLiberada") || ""));
t("3 mensagens do regulador", Array.isArray(v("mensagens")) && v("mensagens").length === 3);
t("nunca inventa: unidade receptora vazia fica sem valor", !c.unidadeReceptora);
t("confiança marcada", Object.values(c).every(f => ["certo", "provavel"].includes(f.conf)));
t("correção de OCR genérica", vzcCorrigir("GRANDE SINERGIA").texto === "alta energia cinética");
t("idade pelo nascimento", vzcIdade("04/03/2014", "09/12/2026").texto === "12 anos 9 meses 5 dias");

/* ---------- 3. plano ---------- */
const p = vzpGerarPlano(c, {});
const naoSair = id => p.meds.naoSair.find(d => d.id === id);
const qualquer = id => [...p.meds.naoSair, ...p.meds.terMao].find(d => d.id === id);
t("choque sinalizado (PA 80x50 < 90 para 12 anos)", p.grav.choque && /DESCOMPENSADO/.test(p.grav.choque.grau) && /PAS 80/.test(p.grav.choque.criterio));
t("TCE moderado por Glasgow 10", p.grav.tce && /MODERADO/.test(p.grav.tce.grau));
t("gravidade crítica", p.grav.nivel === "critico");
t("via aérea discutida", /IOT/.test(p.viaAerea.decisao) && p.viaAerea.considerar.some(x => /Down/.test(x)));
t("inconsistência 'gravidade UTI: NÃO'", p.inconsistencias.some(i => i.nivel === "alto" && /UTI: NÃO/.test(i.texto)));
t("inconsistência SpO₂ AA × máscara", p.inconsistencias.some(i => /AR AMBIENTE/.test(i.texto) && /mascara/i.test(i.texto)));
t("Raio-X não feito por instabilidade apontado", p.inconsistencias.some(i => /INSTABILIDADE/.test(i.texto)));
t("peso × idade (obesidade)", p.inconsistencias.some(i => /151%/.test(i.texto)));
const alerta = re => p.alertas.some(a => re.test(a.titulo + " " + a.itens.join(" ")));
t("alerta colar cervical (Down)", alerta(/colar cervical OBRIGATÓRIO/));
t("alerta via aérea difícil e tubo menor (Down)", alerta(/tubo 0,5–1 mm MENOR/));
t("alerta interações carbamazepina", alerta(/Carbamazepina[\s\S]*levetiracetam/i));
t("alerta QT (risperidona + fluoxetina)", p.alertas.some(a => /QT longo/.test(a.titulo)));
t("alerta qual peso usar (obesidade)", p.alertas.some(a => /qual peso usar/.test(a.titulo)));
t("pesos: real 65, ideal 43, ajustado 51,8", p.caso.pesos.real === 65 && p.caso.pesos.ideal === 43 && Math.abs(p.caso.pesos.ajustado - 51.8) < 0.01);
t("cristaloide 20 mL/kg pelo peso ideal = 860 mL", naoSair("sf09:bolus") && naoSair("sf09:bolus").volume === 860);
t("noradrenalina 24,4 mL/h (0,1 mcg/kg/min × 65 kg, 16 mcg/mL)", naoSair("noradrenalina:infusao") && naoSair("noradrenalina:infusao").mlh === 24.4);
t("salina 3% preparada", !!naoSair("salina3:hic"));
t("kit SRI (cetamina + rocurônio)", naoSair("cetamina:sri") && naoSair("rocuronio:sri"));
t("anticonvulsivante (midazolam) no 'não sair sem'", !!naoSair("midazolam:convulsao"));
t("antifibrinolítico condicionado à janela de 3 h", naoSair("acido_tranexamico:trauma") && /3 h/.test(naoSair("acido_tranexamico:trauma").porque));
t("analgesia", !!naoSair("fentanil:analgesia"));
t("antiemético com alerta de QT", naoSair("ondansetrona:vomito") && naoSair("ondansetrona:vomito").alertas.some(a => /QT/.test(a)));
t("TETO de adulto: ondansetrona 4 mg (43 × 0,1 = 4,3)", naoSair("ondansetrona:vomito").dose === 4 && naoSair("ondansetrona:vomito").teto);
t("TETO de adulto: amiodarona 300 mg (65 × 5 = 325)", qualquer("amiodarona:pcr").dose === 300 && qualquer("amiodarona:pcr").teto);
t("TETO: atropina 0,5 mg", qualquer("atropina:bradicardia").dose === 0.5);
t("TETO: midazolam convulsão ≤ 10 mg", naoSair("midazolam:convulsao").dose <= 10);
t("adrenalina PCR 0,01 mg/kg ≤ 1 mg", qualquer("adrenalina:pcr").dose <= 1);
t("fenitoína com alerta de carbamazepina", qualquer("fenitoina:convulsao").alertas.some(a => /carbamazepina/i.test(a)));
t("rocurônio com alerta de resistência (carbamazepina)", naoSair("rocuronio:sri").alertas.some(a => /resist/.test(a)));
t("manitol bloqueado na hipotensão", p.meds.naoUsar.some(d => /Manitol/.test(d.nome)));
t("haloperidol desaconselhado (QT)", p.meds.naoUsar.some(d => /Haloperidol/.test(d.nome)));
t("conta por extenso", naoSair("cetamina:sri").conta[0] === "43 kg × 1 mg/kg = 43 mg");
t("volume aspirável (múltiplo de 0,1–0,2 mL)", p.meds.naoSair.filter(d => d.volume && d.tipo === "bolus").every(d => Math.abs(d.volume * 10 - Math.round(d.volume * 10)) < 1e-9));
t("kit: tubo 6,5 com balonete + menores (Down)", p.kit.kit.some(([a, b]) => a === "Tubo traqueal" && /6,5 mm/.test(b) && /MENORES/.test(b)));
t("kit: colar cervical", p.kit.kit.some(([a]) => a === "Colar cervical"));
t("monitorização com PAS mínima 90", p.monitor.metas.some(([a, b]) => a === "PA sistólica" && /≥ 90/.test(b)));
t("gatilho de herniação", p.monitor.gatilhos.some(([a]) => /Anisocoria/.test(a)));
t("complicações ordenadas (herniação entre as primeiras)", p.complicacoes.slice(0, 3).some(x => /Herniação/.test(x.titulo)));
const s = vzpSBAR(p.caso, p.grav, p.meds, {}, [{ hora: "12:30", pa: "85x55", fc: "110", glasgow: "10" }], true);
t("SBAR curto ≤ 4 linhas e sem nome", s.curta.split("\n").length === 4 && !/PACIENTE FICTICIA/.test(s.curta));
t("SBAR completo com pendências e registro", /TC de crânio/.test(s.completa) && /85x55/.test(s.completa) && !/PACIENTE FICTICIA/.test(s.completa));
t("SBAR com nome só se pedir", /PACIENTE FICTICIA/.test(vzpSBAR(p.caso, p.grav, p.meds, {}, [], false).completa));

/* ---------- 4. regras gerais ---------- */
const adulto = { idadeAnos: 40, pesos: vzpPesos({ idadeAnos: 40, pesoReal: 80 }), alergias: [], medsTexto: "" };
t("adulto: adrenalina PCR 1 mg fixo", vzpDose("adrenalina", "pcr", adulto).dose === 1);
const alerg = { ...adulto, alergias: ["dipirona"] };
t("alergia bloqueia", vzpDose("dipirona", "analgesia", alerg).bloqueios.length > 0);
const semPeso = { idadeAnos: 5, pesos: vzpPesos({ idadeAnos: 5, pesoReal: null }), alergias: [], medsTexto: "" };
t("sem peso: não calcula e pede o peso", vzpDose("midazolam", "convulsao", semPeso).semPeso && vzpDose("midazolam", "convulsao", semPeso).dose === undefined);
const crianca = { idadeAnos: 4, pesos: vzpPesos({ idadeAnos: 4, pesoReal: 16 }), alergias: [], medsTexto: "" };
t("criança 16 kg: adrenalina PCR 0,16 mg", Math.abs(vzpDose("adrenalina", "pcr", crianca).dose - 0.16) < 1e-9);
const p3h = vzpGerarPlano(c, { horasDesdeTrauma: 5 });
t("TXA bloqueado após 3 h", p3h.meds.naoUsar.some(d => d.id === "acido_tranexamico:trauma"));

/* ---------- 5. caso clínico (sepse, cirrose, enfisema) — só o essencial ---------- */
const txtC = fs.readFileSync(path.join(__dirname, "amostras/ficha-clinica-ficticia.txt"), "utf8");
const E = vzcEssenciais(vzcExtrair(txtC).campos, txtC);
t("essenciais: só nome, idade, sexo, SV, peso, medicações, comorbidades e história", Object.keys(E).every(k => ["nome", "nascimento", "idade", "sexo", "peso", "pas", "pad", "fc", "fr", "glasgow", "spo2", "spo2Condicao", "temp", "medicacoes", "comorbidades", "historico", "data", "dataImpressao", "mensagens", "alergiaMed", "alergiaQual"].includes(k)), Object.keys(E).join(","));
t("medicações tiradas do MUC da história", /furosemida, espironolactona/.test(E.medicacoes && E.medicacoes.valor));
t("comorbidades tiradas da história", /enfisema pulmonar, cirrose hepática, câncer de próstata, metástase em coluna lombar/.test(E.comorbidades && E.comorbidades.valor), E.comorbidades && E.comorbidades.valor);
t("SpO₂ 85% em ar ambiente", E.spo2.valor === 85 && /ambiente/.test(E.spo2Condicao.valor));
const pc = vzpGerarPlano(E, {});
t("choque séptico", pc.grav.choque && /SÉPTICO/.test(pc.grav.choque.grau));
t("foco: peritonite bacteriana espontânea lembrada (cirrose + ascite)", /peritonite bacteriana/.test(pc.grav.choque.causa));
t("insuficiência respiratória", pc.grav.resp && /INSUFICIÊNCIA/.test(pc.grav.resp.grau));
t("volume em alíquota de 500 mL (ascite/anasarca)", pc.meds.naoSair.some(d => d.id === "sf09:cauteloso" && d.volume === 500));
t("noradrenalina 26,3 mL/h (70 kg)", pc.meds.naoSair.some(d => d.id === "noradrenalina:infusao" && d.mlh === 26.3));
t("ceftriaxona já dada: não repetir", pc.meds.terMao.some(d => d.id === "ceftriaxona:sepse" && /não repetir/.test(d.porque)));
t("hidrocortisona à mão", pc.meds.terMao.some(d => d.id === "hidrocortisona:choque"));
t("kit SRI no 'não sair sem' (insuficiência respiratória)", pc.meds.naoSair.some(d => d.id === "cetamina:sri"));
t("dipirona bloqueada (choque com febre)", pc.meds.naoUsar.some(d => /Dipirona/.test(d.nome)));
t("alertas cirrose, DPOC, câncer, diuréticos", ["Cirrose", "DPOC", "Câncer", "Espironolactona"].every(x => pc.alertas.some(a => a.titulo.includes(x))));
t("meta SpO₂ 88–92% (enfisema)", pc.monitor.metas.some(([a, b]) => a === "SpO₂" && /88–92/.test(b)));
t("complicação hemorragia digestiva (cirrose)", pc.complicacoes.some(c => /Hemorragia digestiva/.test(c.titulo)));
const sc = vzpSBAR(pc.caso, pc.grav, pc.meds, {}, [], true);
t("SBAR sem campos vazios ('não informado')", !/não informad[oa]/.test(sc.completa));
t("SBAR com pendências da sepse", /hemoculturas/.test(sc.completa));
/* só a história colada, sem tabela */
const soHist = txtC.slice(txtC.indexOf("PACIENTE COM"));
const E2 = vzcEssenciais(vzcExtrair(soHist).campos, soHist);
t("texto solto vira história clínica", E2.historico && /ENFISEMA/.test(E2.historico.valor));
const p2 = vzpGerarPlano(E2, {});
t("choque descrito só no texto é reconhecido", p2.grav.choque && /descrito/.test(p2.grav.choque.grau));
t("sem peso: remédio fica na lista pedindo o peso (não vai para 'não usar')", p2.meds.naoSair.some(d => d.semPeso) && !p2.meds.naoUsar.some(d => d.semPeso));
t("pede PA em números", p2.inconsistencias.some(i => /sem PA em números/.test(i.texto)));

console.log(`Vaga Zero — plano de transporte: ${ok} verificações ok, ${falhas} falha(s). Tabela: ${VZT_MEDICAMENTOS.length} medicamentos, ${VZT_MEDICAMENTOS.reduce((n, m) => n + m.usos.length, 0)} usos.`);
process.exit(falhas ? 1 : 0);
