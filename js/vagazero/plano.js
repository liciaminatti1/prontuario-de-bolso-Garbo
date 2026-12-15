/* Vaga Zero — motor do PLANO DE TRANSPORTE.
   Entrada: campos conferidos da ficha (ficha-core.js) + dados que o médico acrescenta.
   Saída: resumo, gravidade (com critério), inconsistências, alertas por comorbidade/medicação, decisão de via aérea,
   "Não sair sem" / "Ter à mão" (doses calculadas pela TABELA FIXA), kit de via aérea, monitorização com metas,
   complicações e passagem de caso (SBAR).
   As doses SÓ vêm de VZT_MEDICAMENTOS (tabela-medicamentos.js): aqui só se escolhe a linha e se faz a conta. */

if (typeof module !== "undefined" && typeof VZT_MEDICAMENTOS === "undefined") {
  ({ VZT_MEDICAMENTOS, VZT_MEDS_CRONICOS } = require("./tabela-medicamentos.js"));
  ({ vzReferenciaSV, vzCanula } = require("./calc.js"));
  ({ vzcIdade, vzcNorm } = require("./ficha-core.js"));
}

const vzpN = (n, casas = 1) => n === null || n === undefined || !isFinite(n) ? "—" : Number(n).toLocaleString("pt-BR", { maximumFractionDigits: casas, minimumFractionDigits: 0 });
const vzpTxt = v => vzcNorm(v == null ? "" : Array.isArray(v) ? v.join(" ") : String(v));

/* ---------- pesos ---------- */
/* IMC no percentil 50 por idade (CDC 2000, média dos sexos) — usado para peso ideal quando há altura. */
const VZP_IMC50 = [[2, 16.5], [5, 15.3], [8, 15.8], [10, 16.6], [12, 17.8], [14, 19.2], [16, 20.5], [18, 21.5]];
function vzpImc50(idade) {
  if (idade <= 2) return 16.5; if (idade >= 18) return 21.5;
  for (let i = 1; i < VZP_IMC50.length; i++) { const [a, ia] = VZP_IMC50[i - 1], [b, ib] = VZP_IMC50[i]; if (idade <= b) return ia + (ib - ia) * (idade - a) / (b - a); }
  return 21.5;
}
function vzpPesos({ idadeAnos, pesoReal, sexo, alturaCm, obesidadeRelatada }) {
  const r = { real: pesoReal > 0 ? pesoReal : null, ideal: null, ajustado: null, esperado: null, metodoIdeal: "", metodoEsperado: "", obeso: false, alertas: [] };
  const anos = idadeAnos != null ? Math.floor(idadeAnos) : null;
  if (anos != null && anos < 18) {
    const meses = Math.floor(idadeAnos * 12);
    if (anos < 1) r.esperado = 0.5 * meses + 4; else if (anos <= 5) r.esperado = 2 * anos + 8; else r.esperado = 3 * anos + 7;
    r.metodoEsperado = anos < 1 ? "APLS: (0,5 × meses) + 4" : anos <= 5 ? "APLS: (2 × idade) + 8" : anos <= 12 ? "APLS: (3 × idade) + 7" : "APLS (3 × idade) + 7, extrapolado acima de 12 anos — estimativa grosseira";
  }
  if (alturaCm > 0 && idadeAnos != null) {
    const h = alturaCm / 100;
    if (idadeAnos >= 18) { const base = sexo === "F" ? 45.5 : sexo === "M" ? 50 : 47.75; r.ideal = Math.max(base + 0.91 * (alturaCm - 152.4), 30); r.metodoIdeal = `Devine: ${vzpN(base)} + 0,91 × (${alturaCm} − 152,4)`; }
    else { r.ideal = vzpImc50(idadeAnos) * h * h; r.metodoIdeal = `IMC do percentil 50 para a idade (${vzpN(vzpImc50(idadeAnos))}) × altura² (${vzpN(h, 2)} m)²`; }
  } else if (r.esperado) { r.ideal = r.esperado; r.metodoIdeal = `sem altura → peso esperado para a idade (${r.metodoEsperado})`; }
  if (r.real && r.ideal) {
    r.obeso = r.real >= 1.2 * r.ideal || !!obesidadeRelatada;
    r.ajustado = r.real > r.ideal ? r.ideal + 0.4 * (r.real - r.ideal) : r.real;
    if (!r.obeso) { r.ideal = Math.min(r.ideal, r.real); r.ajustado = r.real; }
  }
  if (r.real && r.esperado) {
    const razao = r.real / r.esperado;
    if (razao > 1.5 || razao < 0.6) r.alertas.push(`Peso ${vzpN(r.real)} kg é ${vzpN(razao * 100, 0)}% do esperado para a idade (≈ ${vzpN(r.esperado, 0)} kg; ${r.metodoEsperado}). ${obesidadeRelatada && razao > 1 ? "Compatível com a obesidade relatada — " : ""}Confirmar se foi pesado ou estimado.`);
  }
  if (r.real && idadeAnos != null && idadeAnos < 18 && r.real > 120) r.alertas.push("Peso acima de 120 kg em menor de 18 anos — confirmar.");
  if (!r.real) r.alertas.push("Peso NÃO informado: nenhuma dose por kg pode ser calculada até preencher.");
  if (r.obeso && !alturaCm) r.alertas.push("Obesidade sem altura: peso ideal estimado pela idade. Se souber a altura, informe para refinar.");
  return r;
}

/* ---------- arredondamento ao que a seringa aspira ---------- */
function vzpSeringa(ml) {
  if (ml < 1) return { passo: 0.05, seringa: "seringa de 1 mL" };
  if (ml <= 3) return { passo: 0.1, seringa: "seringa de 3 mL" };
  if (ml <= 10) return { passo: 0.2, seringa: "seringa de 10 mL" };
  if (ml <= 20) return { passo: 0.5, seringa: "seringa de 20 mL" };
  return { passo: 1, seringa: "seringa de 20 mL (várias) ou bolsa/equipo" };
}
const vzpArred = (v, passo) => Math.round(v / passo) * passo;

/* ---------- cálculo de dose a partir da tabela ---------- */
const VZP_FATOR = { g: 1e6, mg: 1e3, mcg: 1 };
function vzpConv(v, de, para) { if (de === para) return v; if (VZP_FATOR[de] && VZP_FATOR[para]) return v * VZP_FATOR[de] / VZP_FATOR[para]; return null; }

function vzpDose(medId, usoId, ctx, opcoes = {}) {
  const med = VZT_MEDICAMENTOS.find(m => m.id === medId); if (!med) return null;
  const uso = med.usos.find(u => u.id === usoId) || med.usos[0];
  const r = { med, uso, id: `${medId}:${uso.id}`, nome: med.nome, indicacao: opcoes.indicacao || uso.indicacao, conta: [], alertas: [], bloqueios: [], fonte: uso.fonte };
  const adulto = ctx.idadeAnos != null && ctx.idadeAnos >= 18;
  const ped = !adulto;
  const regra = adulto ? uso.adulto : uso.ped;
  /* peso */
  const tipoPeso = uso.peso || "real";
  let P = ctx.pesos[tipoPeso] || ctx.pesos.real;
  r.pesoTipo = ctx.pesos[tipoPeso] ? tipoPeso : "real"; r.peso = P;
  if (tipoPeso !== "real" && ctx.pesos.obeso && ctx.pesos[tipoPeso]) r.pesoTexto = `peso ${tipoPeso} ${vzpN(P)} kg (obesidade: não usar o real de ${vzpN(ctx.pesos.real)} kg)`;
  else r.pesoTexto = `peso ${r.pesoTipo} ${vzpN(P)} kg`;
  /* alergia, contraindicação, interação */
  const alergia = (ctx.alergias || []).find(a => med.alergias.some(k => vzpTxt(a).includes(vzcNorm(k)) || vzcNorm(k).includes(vzpTxt(a)) && vzpTxt(a).length > 3));
  if (alergia) r.bloqueios.push(`ALERGIA registrada: "${alergia}" — NÃO administrar ${med.nome}.`);
  for (const ci of opcoes.contraindicacoesAtivas || []) r.bloqueios.push(ci);
  for (const it of med.interacoes || []) { const hit = it.chaves.filter(k => (ctx.medsTexto || "").includes(vzcNorm(k))); if (hit.length) r.alertas.push(`Interação (${hit.join(", ")}): ${it.alerta}`); }
  const fixaAdulto = adulto && uso.tipo !== "infusao" && regra && regra.fixa != null;
  if (!(P > 0) && !fixaAdulto) { r.semPeso = true; r.resumo = "PREENCHA O PESO para calcular a dose"; r.pesoTexto = "peso não informado"; return r; }
  if (!(P > 0)) r.pesoTexto = "dose fixa de adulto (peso não informado)";

  if (uso.tipo === "infusao") {
    const un = regra.unidade; /* mcg/kg/min | mg/kg/h | mcg/kg/h */
    const [massa, , tempo] = un.split("/");
    const sol = uso.solucao; const solUn = (sol.unidade || "mcg/mL").split("/")[0];
    const porKg = opcoes.dose ?? regra.porKg;
    const porHora = porKg * P * (tempo === "min" ? 60 : 1);
    const porHoraSol = vzpConv(porHora, massa, solUn);
    const mlh = porHoraSol / sol.conc;
    const faixa = regra.faixa || [porKg, porKg];
    const mlhFaixa = faixa.map(d => vzpConv(d * P * (tempo === "min" ? 60 : 1), massa, solUn) / sol.conc);
    r.tipo = "infusao"; r.mlh = Math.round(mlh * 10) / 10; r.dose = porKg; r.unidade = un; r.solucao = sol.texto;
    r.conta.push(`${vzpN(porKg, 3)} ${un} × ${vzpN(P)} kg${tempo === "min" ? " × 60 min" : ""} = ${vzpN(porHora, 1)} ${massa}/h`);
    r.conta.push(`Solução: ${sol.texto} → ${vzpN(sol.conc, 2)} ${sol.unidade || "mcg/mL"}`);
    r.conta.push(`${vzpN(porHoraSol, 1)} ${solUn}/h ÷ ${vzpN(sol.conc, 2)} ${solUn}/mL = ${vzpN(r.mlh, 1)} mL/h`);
    r.resumo = `${vzpN(r.mlh, 1)} mL/h (= ${vzpN(porKg, 3)} ${un})`;
    r.faixaTexto = `Faixa ${vzpN(faixa[0], 3)}–${vzpN(faixa[1], 3)} ${un} = ${vzpN(mlhFaixa[0], 1)} a ${vzpN(mlhFaixa[1], 1)} mL/h`;
    return r;
  }

  /* bolus e volume */
  let porKg = opcoes.dose ?? regra.porKg;
  let dose, uDose = regra.unidade;
  if (adulto && regra.fixa != null) { dose = regra.fixa; r.conta.push(`Dose de adulto: ${vzpN(dose, 2)} ${uDose}`); }
  else {
    dose = porKg * P;
    r.conta.push(`${vzpN(P)} kg × ${vzpN(porKg, 3)} ${uDose}/kg = ${vzpN(dose, 2)} ${uDose}`);
    if (regra.min && dose < regra.min) { dose = regra.min; r.conta.push(`abaixo da dose mínima → ${vzpN(dose, 2)} ${uDose}`); }
  }
  if (uso.max != null && dose > uso.max) {
    r.conta.push(`passa da dose máxima → limitar a ${vzpN(uso.max, 2)} ${uDose}${ped ? " (teto = dose de adulto)" : ""}`);
    r.teto = true; dose = uso.max;
  }
  r.tipo = uso.tipo; r.unidade = uDose;
  if (uso.tipo === "volume") {
    const s = vzpSeringa(dose); const v = dose >= 50 ? Math.round(dose / 10) * 10 : vzpArred(dose, s.passo);
    if (v !== dose) r.conta.push(`arredondar → ${vzpN(v, 1)} mL`);
    r.volume = v; r.dose = v; r.resumo = `${vzpN(v, 1)} mL`;
    if (uso.ped && uso.ped.faixa && !adulto) r.faixaTexto = `Faixa ${uso.ped.faixa[0]}–${uso.ped.faixa[1]} mL/kg = ${vzpN(uso.ped.faixa[0] * P, 0)}–${vzpN(Math.min(uso.ped.faixa[1] * P, uso.max ?? Infinity), 0)} mL`;
    return r;
  }
  /* concentração: diluição-padrão ou ampola pura */
  const ap = med.apresentacao;
  const apUn = (ap.unidadeConc || "").split("/")[0];
  const doseNaUnConc = apUn ? vzpConv(dose, uDose, apUn) ?? (apUn === uDose ? dose : null) : null;
  const conc = uso.preparo && uso.preparo.concFinal ? uso.preparo.concFinal : ap.conc;
  if (conc && (doseNaUnConc != null || uDose === apUn)) {
    const dU = doseNaUnConc ?? dose;
    const volBruto = dU / conc;
    const s = vzpSeringa(volBruto);
    const vol = Math.max(s.passo, vzpArred(volBruto, s.passo));
    const doseReal = vol * conc;
    if (ap.conc && uso.preparo && uso.preparo.concFinal) r.conta.push(`${uso.preparo.texto}`);
    else if (ap.conc) r.conta.push(`${ap.rotulo.split(" — ")[0]} → ${vzpN(ap.conc, 2)} ${ap.unidadeConc}`);
    r.conta.push(`${vzpN(dU, 2)} ${apUn} ÷ ${vzpN(conc, 2)} ${apUn}/mL = ${vzpN(volBruto, 2)} mL → aspirar ${vzpN(vol, 2)} mL (${s.seringa}) = ${vzpN(doseReal, 2)} ${apUn}`);
    if (uso.preparo && uso.preparo.concFinal && ap.conc) r.conta.push(`(sem diluir seria ${vzpN(dU / ap.conc, 2)} mL da ampola de ${vzpN(ap.conc, 2)} ${ap.unidadeConc})`);
    r.volume = vol; r.dose = vzpConv(doseReal, apUn, uDose) ?? doseReal;
    r.resumo = `${vzpN(r.dose, 2)} ${uDose} = ${vzpN(vol, 2)} mL${uso.preparo && uso.preparo.concFinal ? ` da diluição (${vzpN(conc, 2)} ${apUn}/mL)` : ""}`;
  } else {
    r.dose = dose; r.resumo = `${vzpN(dose, 2)} ${uDose}`;
    if (uso.preparo) r.conta.push(uso.preparo.texto);
  }
  if (uso.preparo && !uso.preparo.concFinal && uso.preparo.texto) { r.resumo += ` — ${uso.preparo.texto.charAt(0).toLowerCase() + uso.preparo.texto.slice(1)}`; }
  if (regra.faixa && !(adulto && regra.fixa != null)) {
    const fa = Math.min(regra.faixa[0] * P, uso.max ?? Infinity), fb = Math.min(regra.faixa[1] * P, uso.max ?? Infinity);
    r.faixaTexto = `Faixa ${vzpN(regra.faixa[0], 3)}–${vzpN(regra.faixa[1], 3)} ${uDose}/kg = ${fa === fb ? `${vzpN(fa, 1)} ${uDose} (teto)` : `${vzpN(fa, 1)}–${vzpN(fb, 1)} ${uDose}`}`;
  }
  return r;
}

/* ---------- montar o caso a partir dos campos ---------- */
function vzpValor(c, k) { const f = c[k]; return f && f.valor !== undefined && f.valor !== "" ? f.valor : null; }
function vzpMontarCaso(campos, extra = {}) {
  const v = k => vzpValor(campos, k);
  const caso = { campos, extra };
  /* idade */
  const ref = v("data") || (Array.isArray(v("mensagens")) && v("mensagens")[0] ? v("mensagens")[0].data : null) || (v("dataImpressao") || "").split(" ")[0] || null;
  caso.dataRef = ref;
  const calc = v("nascimento") ? vzcIdade(v("nascimento"), ref) : null;
  let idadeEscrita = null; { const m = vzpTxt(v("idade")).match(/(\d{1,3})\s*anos?(?:\s*(\d{1,2})\s*mes(?:es)?)?(?:\s*(\d{1,2})\s*dias?)?|(\d{1,2})\s*mes/); if (m) idadeEscrita = m[1] ? +m[1] + (+m[2] || 0) / 12 + (+m[3] || 0) / 365.25 : +m[4] / 12; }
  caso.idadeCalculada = calc; caso.idadeEscrita = idadeEscrita;
  caso.idadeAnos = extra.idadeAnos != null ? extra.idadeAnos : calc ? calc.decimal : idadeEscrita;
  caso.idadeTexto = calc ? calc.texto : v("idade") || "não informada";
  caso.adulto = caso.idadeAnos != null && caso.idadeAnos >= 18;
  caso.sexo = v("sexo");
  caso.ref = caso.idadeAnos != null ? vzReferenciaSV(caso.idadeAnos) : null;
  /* textos clínicos */
  const textoClinico = ["historico", "resumo", "exameFisico", "conduta", "comorbidades", "outrasComorbidades", "medicacoes", "raioX", "examesComplementares", "gasometria", "justificativa", "cid", "especialidade", "recursoExame", "dadosAdicionais"].map(k => vzpTxt(v(k))).join(" | ");
  caso.texto = textoClinico;
  caso.medsTexto = vzpTxt(v("medicacoes")) + " " + vzpTxt(extra.medicacoesExtras);
  caso.comorbTexto = vzpTxt(v("comorbidades")) + " " + vzpTxt(v("outrasComorbidades"));
  caso.alergias = v("alergiaMed") === "SIM" ? String(v("alergiaQual") || "alergia não especificada").split(/[,;/]| e /).map(s => s.trim()).filter(Boolean) : [];
  /* SV */
  caso.sv = { pas: +v("pas") || null, pad: +v("pad") || null, fc: +v("fc") || null, fr: +v("fr") || null, glasgow: +v("glasgow") || null, spo2: +v("spo2") || null, temp: +v("temp") || null, glicemia: +extra.glicemia || null };
  caso.sv.pam = caso.sv.pas && caso.sv.pad ? Math.round((caso.sv.pas + 2 * caso.sv.pad) / 3) : null;
  caso.pesos = vzpPesos({ idadeAnos: caso.idadeAnos, pesoReal: +v("peso") || null, sexo: caso.sexo, alturaCm: +extra.alturaCm || null, obesidadeRelatada: /obesi/.test(caso.comorbTexto) });
  /* achados */
  const t = caso.texto;
  const has = re => re.test(t);
  caso.flags = {
    trauma: has(/atropel|acidente|trauma|queda|colisao|capotamento|ferimento|fratura|agress|baleado|arma|tce\b|politrauma|concussao/),
    altaEnergia: has(/alta energia|grande (?:si|ci)nergia|atropel|capotamento|ejecao|moto|automobilistic/),
    tce: has(/\btce\b|traumatismo cranio|concussao|rebaixamento|nivel de consciencia|sincope no momento|cerebral|neurocirurg|tc de cranio|hematoma (sub|extra|epi)dural/) || (caso.sv.glasgow && caso.sv.glasgow < 15 && has(/trauma|acidente|atropel|queda/)),
    fratura: has(/fratura/), fraturaMembro: (t.match(/fratura[^|.]{0,30}?\b(mie|mid|mse|msd|membro|femur|tibia|perna|braco|antebraco|pe\b|joelho)/) || [])[1] || null,
    ferimento: has(/ferimento|corte|lacera|sutura|exposicao de tecido/), sangramento: has(/sangra|hemorrag|hematoma|hemostasia/),
    semTC: has(/(tc|tomografia)[^|]{0,60}(nao|sem)|nao (realizad|dispo)[^|]{0,60}(tc|tomografia)|necessidade de tc/),
    rxInstabilidade: /instabilidade/.test(vzpTxt(v("raioX"))) || has(/(raio|rx\b)[^|]{0,60}instabilidade/), convulsao: has(/convuls|crise epilet|estado de mal/), epilepsia: has(/epilep/) || /carbamazepina|valpro|fenitoina|fenobarbital|levetiracetam|lamotrigina/.test(caso.medsTexto),
    vomito: has(/vomit|emese/), agitacao: has(/agita|agressiv|inquiet/), dor: has(/\bdor(es)?\b(?! a palpacao)|algia\b|fratura|ferimento|trauma|atropel/) && !/^\W*(sem|nega) (facies de )?dor/.test(t),
    sepse: has(/seps|septic|choque septico|foco infeccioso|infeccao|pneumonia|celulite|erisipela|peritonite|pielonefrite|flogistic|abscesso|meningite/),
    focoPele: has(/flogistic|celulite|erisipela|eritema|abscesso/), focoAbdome: has(/peritonite|ascite|abdome agudo|colangite/), focoPulmao: has(/pneumonia|crepita|condensa|secrecao purulenta/), focoUrina: has(/pielonefr|infeccao urinaria|\bitu\b/),
    cirrose: /cirrose|hepatopat/.test(caso.comorbTexto + t), dpoc: /enfisema|dpoc|doenca pulmonar obstrutiva|bronquite cronica/.test(caso.comorbTexto + t),
    cancer: /\b(ca|cancer|neoplasia|carcinoma|tumor)\b/.test(caso.comorbTexto + " " + t), metastase: /metasta/.test(caso.comorbTexto + t), metastaseColuna: /metasta[^|.]{0,40}coluna|coluna[^|.]{0,30}metasta/.test(t),
    ascite: has(/ascit|anasarc|piparote/), anasarca: has(/anasarc|edema 4\+/), crepitacao: has(/crepita/), sopro: has(/sopro/),
    esforcoResp: has(/esforco respiratorio|desconforto respiratorio|tiragem|uso de musculatura acessoria|dispneia intensa|insuficiencia respiratoria/),
    hipotensoTexto: has(/hipotens|choque|instabilidade hemodinamica|instavel hemodinamic|pa inaudivel/), taquiTexto: has(/taquicard/),
    rebaixadoTexto: has(/rebaixamento|sonolent|torporos|coma\b|\bmen\b|confus|desorientad/), transfusoes: has(/transfus|hemoconcentrado|concentrado de hemacias|plaquetas/),
    ceftriaxonaDada: has(/ceftriax/), atbNome: (t.match(/\b(ceftriaxon\w*|cefalotina|cefazolina|cefepim\w*|piperacilina\w*|meropenem|ciprofloxacin\w*|amoxicilina\w*|azitromicina|clindamicina|vancomicina|oxacilina)\b/) || [])[1] || null,
    down: /down|trissomia/.test(caso.comorbTexto + t), autismo: /autis|tea\b|espectro autista/.test(caso.comorbTexto + t), obesidade: /obesi/.test(caso.comorbTexto) || caso.pesos.obeso,
    cardiopatia: /cardiopat|cia\b|civ\b|davsa|insuficiencia cardiaca|sopro/.test(caso.comorbTexto), asma: /asma|bronquite/.test(caso.comorbTexto),
    iot: !!extra.iot || has(/intubad|\biot\b|tubo orotraqueal|tot\b/), atb: has(/\batb\b|antibiotic|cefalotina|cefazolina|ceftriaxona/),
    o2: /mascara|venturi|cateter|o2|oxigen/.test(vzpTxt(v("suporteO2")) + " " + vzpTxt(v("spo2ExameFisico")) + " " + t)
  };
  return caso;
}

/* ---------- gravidade ---------- */
function vzpGravidade(caso) {
  const g = { itens: [], choque: null, tce: null, resp: null, nivel: "estavel" };
  const { sv, ref, idadeAnos } = caso;
  if (ref && sv.pas) {
    const indice = sv.fc ? sv.fc / sv.pas : null;
    const siLim = idadeAnos == null ? 0.9 : idadeAnos < 7 ? 1.2 : idadeAnos < 13 ? 1.0 : 0.9;
    const taqui = sv.fc && sv.fc > ref.fc[1];
    if (sv.pas < ref.pasMin) g.choque = { grau: "Choque DESCOMPENSADO (hipotensivo)", criterio: `PAS ${sv.pas} mmHg < ${ref.pasMin} mmHg (limite de hipotensão para ${ref.faixa}, ${caso.adulto ? "ATLS/SSC" : "PALS"})${taqui ? ` + FC ${sv.fc} bpm acima do normal (${ref.fc[0]}–${ref.fc[1]})` : ""}${indice ? `; índice de choque ${vzpN(indice, 2)} (> ${vzpN(siLim, 1)} = alterado${caso.adulto ? "" : ", SIPA"})` : ""}`, nivel: 3 };
    else if (taqui && indice && indice > siLim) g.choque = { grau: "Choque COMPENSADO provável", criterio: `PA preservada (${sv.pas} mmHg), mas FC ${sv.fc} bpm acima do normal e índice de choque ${vzpN(indice, 2)} > ${vzpN(siLim, 1)}`, nivel: 2 };
  }
  const f = caso.flags;
  if (!g.choque && f.hipotensoTexto && !(sv.pas && ref && sv.pas >= ref.pasMin)) g.choque = { grau: "CHOQUE (descrito na história)", criterio: `A história descreve ${/instabilidade/.test(caso.texto) ? "instabilidade hemodinâmica" : "hipotensão"}${f.taquiTexto ? " e taquicardia" : ""}, mas a PA não está em números — AFERIR antes de sair`, nivel: 3 };
  if (g.choque) {
    if (f.trauma) g.choque.causa = "No trauma, presumir HEMORRÁGICO até prova em contrário (sangramento externo, pelve, abdome, tórax, ossos longos)";
    else if (f.sepse) {
      const focos = [f.focoPele && "pele/partes moles (sinais flogísticos)", f.focoAbdome && (f.cirrose && f.ascite ? "abdome — peritonite bacteriana espontânea (cirrose com ascite)" : "abdome"), f.focoPulmao && "pulmão (crepitações)", f.focoUrina && "urinário"].filter(Boolean);
      g.choque.grau = g.choque.grau.replace(/^Choque|^CHOQUE/, "CHOQUE SÉPTICO");
      g.choque.causa = `Choque séptico provável${focos.length ? ` — focos possíveis: ${focos.join("; ")}` : " — foco não definido"}${f.cirrose ? ". Cirrose: reserva baixa, coagulopatia e risco de sangramento" : ""}`;
    }
  }
  if (sv.glasgow) {
    const gl = sv.glasgow;
    const cls = gl <= 8 ? ["TCE GRAVE", 3] : gl <= 12 ? ["TCE MODERADO", 2] : gl <= 14 ? ["TCE leve (Glasgow < 15)", 1] : null;
    if (cls && (caso.flags.tce || caso.flags.trauma)) g.tce = { grau: cls[0], criterio: `Glasgow ${gl} (${gl <= 8 ? "≤ 8" : gl <= 12 ? "9–12" : "13–14"}) após trauma${caso.flags.semTC ? "; SEM tomografia — lesão intracraniana não descartada" : ""}`, nivel: cls[1] };
    else if (cls) g.tce = { grau: `Rebaixamento de consciência (Glasgow ${gl})`, criterio: "sem trauma descrito", nivel: cls[1] };
    if (g.tce && g.choque && (caso.flags.tce || caso.flags.trauma)) g.tce.criterio += ". Hipotensão + TCE: cada episódio de PAS baixa aumenta a lesão cerebral secundária (mortalidade ~2×)";
  }
  const aa = caso.campos.spo2Condicao && /ambiente|aa/i.test(caso.campos.spo2Condicao.valor);
  if (sv.spo2 && sv.spo2 < 92) g.resp = { grau: caso.flags.esforcoResp ? "INSUFICIÊNCIA RESPIRATÓRIA" : "Hipoxemia", criterio: `SpO₂ ${sv.spo2}%${aa ? " em ar ambiente" : ""}${caso.flags.esforcoResp ? " com esforço respiratório" : ""}${caso.flags.dpoc ? " (DPOC/enfisema: alvo 88–92%)" : ""}`, nivel: sv.spo2 < 88 || caso.flags.esforcoResp ? 3 : 2 };
  else if (caso.flags.esforcoResp) g.resp = { grau: "Desconforto respiratório", criterio: "esforço respiratório descrito na história", nivel: 2 };
  if (caso.flags.rebaixadoTexto && !g.tce && !sv.glasgow) g.itens.push("Alteração de consciência descrita (sem Glasgow numérico) — aferir Glasgow");
  if (ref && sv.fr && sv.fr > ref.fr[1]) g.itens.push(`FR ${sv.fr} irpm acima do normal para ${ref.faixa} (${ref.fr[0]}–${ref.fr[1]})`);
  if (sv.temp && sv.temp >= 38) g.itens.push(`Febre ${vzpN(sv.temp)} °C`); if (sv.temp && sv.temp < 35) g.itens.push(`Hipotermia ${vzpN(sv.temp)} °C — piora coagulopatia no trauma`);
  const max = Math.max(0, ...[g.choque, g.tce, g.resp].filter(Boolean).map(x => x.nivel));
  g.nivel = max >= 3 ? "critico" : max === 2 ? "grave" : max === 1 ? "potencialmente grave" : "estavel";
  g.rotulo = { critico: "CRÍTICO — risco imediato de morte", grave: "GRAVE — alto risco de piora no transporte", "potencialmente grave": "Potencialmente grave", estavel: "Sem critério de gravidade nos dados lidos" }[g.nivel];
  g.uti = max >= 2;
  return g;
}

/* ---------- inconsistências da ficha ---------- */
function vzpInconsistencias(caso, grav) {
  const c = caso.campos, out = [];
  const v = k => vzpValor(c, k);
  if (v("gravidadeUTI") === "NÃO" && grav.uti) out.push({ nivel: "alto", texto: `A ficha marca "Sinais e sintomas de gravidade que justifiquem UTI: NÃO", mas há ${[grav.choque && `${grav.choque.grau.toLowerCase()} (PA ${caso.sv.pas}x${caso.sv.pad})`, grav.tce && `${grav.tce.grau} (Glasgow ${caso.sv.glasgow})`, grav.resp && grav.resp.grau].filter(Boolean).join(" e ")}. O caso TEM critério de UTI — informar a regulação e o destino.` });
  const sp = v("spo2ExameFisico"), spTab = v("spo2");
  if (sp && spTab && /mascara|venturi|cateter|l\/min/i.test(sp) && v("spo2Condicao")) out.push({ nivel: "medio", texto: `SpO₂ da tabela: ${spTab}% em AR AMBIENTE (AA) × exame físico: SAT ${sp}${v("suporteO2") ? ` × suporte em uso: ${v("suporteO2")}` : ""}. Os registros não batem — considerar que a paciente DEPENDE de O₂ (não retirar no transporte) e reconferir a SpO₂ em ar ambiente só se seguro.` });
  else if (sp && v("suporteO2") && /ar ambiente|aa\b/i.test(sp) && !/nao|nenhum/i.test(v("suporteO2"))) out.push({ nivel: "medio", texto: `Exame físico diz ar ambiente, mas "suporte de oxigenação em uso: ${v("suporteO2")}".` });
  if (caso.flags.rxInstabilidade) out.push({ nivel: "alto", texto: `Raio-X: "${v("raioX") || "não realizado por instabilidade"}" — a própria ficha reconhece INSTABILIDADE HEMODINÂMICA. Pendências de imagem (TC de crânio, RX de membro/coluna/tórax/pelve) devem ir na passagem de caso.` });
  const soAnos = caso.idadeEscrita != null && Number.isInteger(caso.idadeEscrita);
  if (caso.idadeCalculada && caso.idadeEscrita != null && (soAnos ? caso.idadeCalculada.anos !== caso.idadeEscrita : Math.abs(caso.idadeCalculada.decimal - caso.idadeEscrita) > 0.1)) out.push({ nivel: "medio", texto: `Idade escrita (${v("idade")}) diferente da calculada pelo nascimento ${v("nascimento")} ${caso.dataRef ? ` na data ${caso.dataRef}` : " (calculada para hoje)"} (${caso.idadeCalculada.texto}). Conferir — muda dose e tamanho de material.` });
  if (!caso.idadeCalculada && !caso.idadeEscrita) out.push({ nivel: "alto", texto: "Idade não encontrada: doses, tubo e metas dependem dela." });
  for (const a of caso.pesos.alertas) out.push({ nivel: caso.pesos.real ? "medio" : "alto", texto: a });
  if (v("alergiaMed") === "SIM" && !v("alergiaQual")) out.push({ nivel: "alto", texto: "Alergia a medicamento marcada SIM, mas sem dizer a qual — perguntar antes de administrar qualquer remédio." });
  if (caso.flags.tce && caso.flags.semTC) out.push({ nivel: "medio", texto: "TCE sem tomografia: o destino precisa de TC na chegada (pendência principal)." });
  if (caso.sv.temp && caso.sv.temp >= 36 && caso.sv.temp < 37.5 && grav.choque && caso.flags.trauma) {/* ok */}
  if (caso.flags.atb && !/\d{1,2}[:h]\d{2}/.test(vzpTxt(v("conduta")))) out.push({ nivel: "baixo", texto: "Antibiótico de ataque citado sem nome/hora — perguntar qual e a que horas (para não repetir nem atrasar a próxima dose)." });
  if (/expansao volemica|volume|soro/.test(vzpTxt(v("conduta"))) && !/\d+\s*ml/.test(vzpTxt(v("conduta")))) out.push({ nivel: "baixo", texto: "Expansão volêmica citada sem volume nem horário — perguntar quanto já recebeu (decide se o próximo passo é sangue/vasopressor)." });
  if (grav.choque && !caso.sv.pas) out.push({ nivel: "alto", texto: "Choque descrito sem PA em números: aferir PA e FC antes de sair (as metas e o vasopressor dependem disso)." });
  const faltam = [!caso.sv.fc && "FC", !caso.sv.fr && "FR", !caso.sv.glasgow && "Glasgow", !caso.sv.spo2 && "SpO₂", !caso.sv.temp && "temperatura"].filter(Boolean);
  if (faltam.length) out.push({ nivel: "medio", texto: `Sinais vitais não informados: ${faltam.join(", ")}.` });
  if (caso.campos.spo2Condicao && /ambiente|aa/i.test(caso.campos.spo2Condicao.valor) && caso.sv.spo2 < 92 && /oxigen|o2|mascara|cateter/.test(caso.texto)) out.push({ nivel: "medio", texto: `SpO₂ ${caso.sv.spo2}% é em ar ambiente; a ficha cita oxigenoterapia, mas não diz a SpO₂ COM oxigênio. Medir antes de sair — decide a via aérea.` });
  if (caso.flags.transfusoes) out.push({ nivel: "medio", texto: "Recebeu transfusões (hemácias/plaquetas): pedir hemograma e coagulograma recentes; risco de sangramento em punções e na IOT." });
  const sexoProv = c.sexo && c.sexo.conf === "provavel" && /^texto/.test(c.sexo.trecho || "");
  if (sexoProv) out.push({ nivel: "baixo", texto: `Sexo deduzido pelo texto (${String(c.sexo.trecho).replace(/^texto: /, "")}) — o campo "Sexo" não foi lido. Conferir.` });
  return out;
}

/* ---------- alertas de comorbidade e medicação ---------- */
function vzpAlertasComorb(caso) {
  const out = [], f = caso.flags;
  if (f.down) out.push({ titulo: "Síndrome de Down", itens: [
    "INSTABILIDADE ATLANTOAXIAL (C1–C2): no trauma, colar cervical OBRIGATÓRIO e prancha/maca a vácuo; na IOT, estabilização manual em linha — evitar hiperextensão (preferir videolaringoscópio).",
    "VIA AÉREA DIFÍCIL prevista: macroglossia, pescoço curto, hipotonia, palato ogival; ESTENOSE SUBGLÓTICA frequente → separar tubo 0,5–1 mm MENOR que o calculado.",
    "APNEIA OBSTRUTIVA do sono: obstrui com sedação/rebaixamento — posicionar, cânula de Guedel/nasofaríngea pronta, monitorar SpO₂ e capnografia.",
    "CARDIOPATIA CONGÊNITA em ~40–50% (DSAV, CIV, CIA): perguntar se tem/corrigida; cuidado com sobrecarga de volume e hipertensão pulmonar.",
    "Hipotireoidismo é comum (pode somar bradicardia/hipotermia)."], fonte: "AAP — Health Supervision for Children and Adolescents With Down Syndrome (2022); ATLS 10ª ed." });
  if (f.autismo) out.push({ titulo: "Autismo (TEA)", itens: [
    "COMUNICAÇÃO: o exame neurológico e a dor ficam difíceis de avaliar — comparar com o BASAL (perguntar ao acompanhante como ela é normalmente: fala? responde a comandos?).",
    "AGITAÇÃO: reduzir estímulos (luz, sirene se possível, poucas pessoas falando), acompanhante junto, objeto de conforto; explicar cada procedimento.",
    "Antes de sedar, procurar CAUSA: dor, hipóxia, bexiga cheia, hipoglicemia, HIC. Agitação nova num TCE pode ser piora neurológica.",
    "CONTENÇÃO: só se necessária, mecânica acolchoada e documentada, nunca prona; reavaliar a cada 15 min."], fonte: "AAP — Autism Spectrum Disorder clinical report (2020); ACEP agitação (2023)" });
  if (f.obesidade) {
    const p = caso.pesos;
    out.push({ titulo: "Obesidade — qual peso usar", itens: [
      `Peso real ${vzpN(p.real)} kg · peso ideal ≈ ${vzpN(p.ideal)} kg (${p.metodoIdeal}) · peso ajustado ≈ ${vzpN(p.ajustado)} kg (ideal + 0,4 × excesso).`,
      "PESO REAL: succinilcolina, anticonvulsivantes de ataque (midazolam/levetiracetam/fenitoína, com teto), ácido tranexâmico, cefazolina, vasopressores (titulados).",
      "PESO IDEAL: indutores (cetamina, etomidato), rocurônio, opioides, cristaloide em bolus, salina 3%, sedação contínua.",
      "Em toda dose por kg, o teto é a dose de adulto.",
      "Via aérea: dessatura rápido → pré-oxigenar 3–5 min, cabeceira elevada/rampa, cânula nasal 15 L/min durante a laringoscopia (oxigenação apneica)."], fonte: "SOBA — Society for Obesity and Bariatric Anaesthesia (2021); Walls (2022)" });
  }
  if (f.cirrose) out.push({ titulo: "Cirrose hepática", itens: [
    "COAGULOPATIA e PLAQUETOPENIA: punções compressíveis, evitar via IM, cuidado com sangramento na IOT/sondagem; hemorragia digestiva (varizes) é complicação típica.",
    f.ascite && f.sepse ? "Ascite + sepse: suspeitar de PERITONITE BACTERIANA ESPONTÂNEA (paracentese diagnóstica no destino)." : "Com ascite e febre/dor abdominal: pensar em peritonite bacteriana espontânea.",
    "VOLUME em alíquotas pequenas (ascite/anasarca): vasopressor cedo. Albumina é preferida ao cristaloide em volume na cirrose (no destino).",
    "ENCEFALOPATIA: rebaixamento pode ser hepático, séptico ou hipoglicêmico — glicemia sempre. Benzodiazepínicos e opioides em dose menor (metabolismo hepático lento).",
    "Hipoglicemia e lesão renal (síndrome hepatorrenal) são comuns: glicemia a cada hora, controlar diurese."], fonte: "EASL — Clinical Practice Guidelines on decompensated cirrhosis (2018); Surviving Sepsis Campaign (2021)" });
  if (f.dpoc) out.push({ titulo: "Enfisema / DPOC", itens: [
    "ALVO de SpO₂ 88–92%: O₂ a mais pode causar retenção de CO₂ (sonolência, piora do nível). Preferir Venturi titulada a máscara com reservatório, salvo SpO₂ < 88%.",
    "Ventilação (se intubar): volume corrente 6–8 mL/kg do peso predito, FR 10–12, tempo expiratório longo (relação I:E 1:3–1:4) — risco de auto-PEEP e hipotensão.",
    "Pneumotórax ao ventilar com pressão (bolhas de enfisema): piora súbita da SpO₂ e da PA → descomprimir.",
    "Broncodilatador inalatório (salbutamol + ipratrópio) se houver sibilância."], fonte: "GOLD (2024); BTS — Emergency oxygen guideline (2017)" });
  if (f.cancer) out.push({ titulo: f.metastase ? "Câncer com metástase" : "Câncer", itens: [
    "Antes de medidas invasivas (IOT, UTI), confirmar com paciente/família os OBJETIVOS DE CUIDADO e se há diretiva antecipada ou acompanhamento paliativo — registrar.",
    f.metastaseColuna ? "Metástase na coluna: mobilizar em bloco (risco de fratura patológica/compressão medular); perguntar força e sensibilidade nas pernas antes de sair." : "Metástase óssea: mobilizar com cuidado (fratura patológica).",
    "Risco de hipercalcemia (rebaixamento, desidratação) e de trombose; neutropenia se em quimioterapia (sepse grave)."], fonte: "ASCO/ESMO — cuidados paliativos integrados; MASCC — sepse no paciente oncológico" });
  if (f.transfusoes) out.push({ titulo: "Transfusões recentes", itens: ["Plaquetas recentes sugerem plaquetopenia: evitar IM, comprimir punções; sangramento na IOT/sonda.", "Levar tipagem e resultados se houver; avisar o destino (pode precisar de hemocomponentes)."], fonte: "ATLS 10ª ed.; AABB" });
  if (f.cardiopatia) out.push({ titulo: "Cardiopatia", itens: ["Volume em alíquotas menores (10 mL/kg) com reavaliação de crepitação/hepatomegalia."], fonte: "PALS (AHA, 2020)" });
  if (f.asma) out.push({ titulo: "Asma", itens: ["Na IOT, preferir cetamina; ventilar com tempo expiratório longo."], fonte: "GINA (2024)" });
  for (const m of VZT_MEDS_CRONICOS) { const hit = m.chaves.filter(k => caso.medsTexto.includes(vzcNorm(k))); if (hit.length) out.push({ titulo: `${m.nome} (uso contínuo)`, itens: m.alertas, fonte: m.fonte }); }
  /* QT somado */
  const qt = ["risperidona", "fluoxetina", "haloperidol", "quetiapina", "citalopram", "escitalopram", "amiodarona", "azitromicina", "metadona", "ondansetrona"].filter(k => caso.medsTexto.includes(k));
  if (qt.length >= 2) out.push({ titulo: `QT longo: ${qt.join(" + ")}`, itens: [
    "Dois ou mais remédios que prolongam o QT: monitor cardíaco contínuo; ECG de 12 derivações no destino.",
    "NÃO acrescentar haloperidol. Ondansetrona: só na menor dose, lenta, com monitor.",
    "Manter potássio e magnésio normais (pedir no destino). Torsades: sulfato de magnésio + desfibrilação se sem pulso."], fonte: "CredibleMeds — QTdrugs list; AHA/ACCF — Prevention of Torsade de Pointes (2010)" });
  if (f.epilepsia || /carbamazepina/.test(caso.medsTexto)) out.push({ titulo: "Risco de convulsão", itens: [
    "TCE + anticonvulsivante de uso contínuo + antipsicótico/ISRS (baixam o limiar): risco aumentado de crise no transporte.",
    "Perguntar se tomou as doses do dia. Midazolam aspirado e identificado ANTES de sair."], fonte: "Brain Trauma Foundation (2019); AES (2016)" });
  return out;
}

/* ---------- via aérea ---------- */
function vzpViaAerea(caso, grav, extra = {}) {
  const gl = caso.sv.glasgow, f = caso.flags;
  const razoes = [], considerar = [];
  if (f.iot) return { decisao: "JÁ INTUBADO", texto: "Conferir: posição do tubo (cm na rima), capnografia em curva, fixação, sedação contínua e analgesia.", razoes, considerar };
  if (gl && gl <= 8) razoes.push(`Glasgow ${gl} ≤ 8`);
  if (extra.quedaGlasgow) razoes.push("Queda de ≥ 2 pontos no Glasgow");
  if (extra.naoProtege) razoes.push("Não protege a via aérea (vômito, secreção, ronco, sem tosse)");
  const aa = caso.campos.spo2Condicao && /ambiente|aa/i.test(caso.campos.spo2Condicao.valor);
  if (caso.sv.spo2 && caso.sv.spo2 < 90 && f.o2 && !aa) razoes.push(`SpO₂ ${caso.sv.spo2}% mesmo com O₂`);
  else if (caso.sv.spo2 && caso.sv.spo2 < 90) considerar.push(`SpO₂ ${caso.sv.spo2}% em ar ambiente: medir de novo COM O₂${f.dpoc ? " (alvo 88–92%)" : ""}; se continuar < 90% ou com esforço respiratório → via aérea definitiva antes de sair`);
  if (f.esforcoResp) considerar.push("Esforço respiratório intenso: cansaço e parada respiratória podem acontecer no caminho" + (f.dpoc ? "; na DPOC, a VNI é opção só se consciente e colaborativo e o transporte comportar" : ""));
  if (f.rebaixadoTexto && !gl) considerar.push("Alteração de consciência sem Glasgow em números: aferir");
  if (f.ascite) considerar.push("Ascite volumosa: menos reserva respiratória e risco de aspiração — cabeceira elevada; se intubar, pré-oxigenar bem");
  if (f.cancer && f.metastase) considerar.push("Câncer metastático: confirmar objetivos de cuidado com a família antes de intubar");
  if (gl && gl <= 12) considerar.push(f.tce ? `Glasgow ${gl}: sem indicação absoluta, mas é TCE moderado${f.semTC ? " SEM TC" : ""} — pode piorar no caminho` : `Glasgow ${gl}: rebaixamento — vigiar proteção da via aérea`);
  if (grav.choque) considerar.push("Choque: a SRI pode precipitar PCR — se intubar, corrigir PA antes (volume, noradrenalina pronta), cetamina 1 mg/kg");
  const tempo = +extra.tempoTransporteMin || null;
  if (tempo && tempo >= 45 && (gl && gl <= 12 || grav.choque)) considerar.push(`Transporte longo (${tempo} min) com piora esperada — intubar na origem, em ambiente controlado, é mais seguro que na ambulância`);
  else if (!tempo) considerar.push("Informe o tempo estimado de transporte: transporte longo + piora esperada favorece intubar antes de sair");
  if (f.vomito) considerar.push("Vômito relatado: risco de broncoaspiração");
  if (f.agitacao || f.autismo) considerar.push("Agitação/autismo: se a agitação impedir o transporte seguro (ou exigir sedação profunda), a via aérea definitiva pode ser mais segura");
  if (f.down) considerar.push("Síndrome de Down: via aérea difícil prevista — se for intubar, fazer NA ORIGEM, com o melhor material e o profissional mais experiente; nunca 'de surpresa' na ambulância");
  if (f.obesidade) considerar.push("Obesidade: dessaturação rápida na apneia");
  const decisao = razoes.length ? "INTUBAR ANTES DE SAIR" : considerar.length >= 3 ? "DISCUTIR / CONSIDERAR IOT ANTES DE SAIR" : "Sem indicação de IOT agora — reavaliar";
  return { decisao, razoes, considerar, texto: razoes.length ? `Indicação: ${razoes.join("; ")}.` : "Critérios absolutos (Glasgow ≤ 8, queda ≥ 2, não protege a via aérea, hipoxemia refratária) AUSENTES nos dados lidos.",
    regra: "Intubar antes de sair se: Glasgow ≤ 8 · queda ≥ 2 pontos · não protege a via aérea · hipoxemia/hipoventilação · transporte longo com piora esperada.",
    fonte: "ATLS 10ª ed. (2018); Brain Trauma Foundation (2016/2019); PALS (AHA, 2020)" };
}

function vzpKitViaAerea(caso) {
  const idade = caso.idadeAnos, p = caso.pesos, f = caso.flags;
  const can = idade != null ? vzCanula({ idadeAnos: idade, pesoKg: p.real, sexo: caso.sexo }) : { ok: false };
  const kit = [];
  if (can.ok) {
    kit.push(["Tubo traqueal", can.tubo + (f.down ? ` · SÍNDROME DE DOWN: separar também 0,5 e 1 mm MENORES (estenose subglótica)` : "")]);
    kit.push(["Profundidade", can.profundidade]); kit.push(["Lâmina", can.lamina + "; videolaringoscópio se houver" + (f.down ? " (preferir: menor extensão do pescoço)" : "")]);
  }
  const pesoML = p.obeso && p.ideal ? p.ideal : p.real;
  if (pesoML) {
    const ml = pesoML < 5 ? "1" : pesoML < 10 ? "1,5" : pesoML < 20 ? "2" : pesoML < 30 ? "2,5" : pesoML < 50 ? "3" : pesoML < 70 ? "4" : pesoML < 100 ? "5" : "6";
    const ml2 = p.obeso && p.real ? (p.real < 50 ? "3" : p.real < 70 ? "4" : "5") : null;
    kit.push(["Máscara laríngea", `nº ${ml}${ml2 && ml2 !== ml ? ` e nº ${ml2}` : ""} (pelo peso${p.obeso ? " ideal e real" : ""}) — resgate se não intubar`]);
  }
  if (can.ok) { const id = parseFloat(String(can.tubo).replace(",", ".")); if (id) kit.push(["Sonda de aspiração", `${Math.floor(id * 2)} Fr (2 × diâmetro do tubo) + aspirador rígido (Yankauer) e aspirador portátil carregado`]); }
  kit.push(["Cânula orofaríngea (Guedel)", idade != null && idade < 1 ? "000–0 (medir)" : idade < 5 ? "0–1 (medir)" : idade < 12 ? "2 (medir)" : "3–4 (medir)" + ": da comissura labial ao ângulo da mandíbula"]);
  kit.push(["Bolsa-válvula-máscara", (p.real && p.real >= 30) || idade >= 8 ? "Adulto (1.600 mL) com reservatório; máscara adulto pequena/média" : "Pediátrica (500 mL) com reservatório; máscara que cubra nariz e boca"]);
  if (f.trauma) kit.push(["Colar cervical", (f.down ? "OBRIGATÓRIO (instabilidade atlantoaxial). " : "") + (idade != null && idade < 8 ? "Pediátrico — medir (ombro ao ângulo da mandíbula)" : "Medir pelos dedos (trapézio ao ângulo da mandíbula); adulto/regulável") + " + prancha/maca a vácuo, coxins laterais"]);
  kit.push(["Também", "Bougie/fio-guia; capnógrafo; fixador de tubo; cânula nasal para O₂ apneico; seringa 10 mL para balonete; plano B (máscara laríngea) e C (cricotireoidostomia por punção se < 10–12 anos; cirúrgica acima)"]);
  return { kit, fonte: "AHA — PALS (2020); Difficult Airway Society — Paediatric guidelines (2015); bula LMA (tamanho por peso)" };
}

/* ---------- escolha das linhas da tabela ---------- */
function vzpMedicacoes(caso, grav, extra = {}) {
  const f = caso.flags, sv = caso.sv;
  const ctx = { idadeAnos: caso.idadeAnos, pesos: caso.pesos, alergias: caso.alergias, medsTexto: caso.medsTexto };
  const hipotenso = !!(grav.choque && grav.choque.nivel >= 3);
  const naoSair = [], terMao = [], naoUsar = [];
  const add = (lista, med, uso, porque, op = {}) => { const d = vzpDose(med, uso, ctx, op); if (!d) return; d.porque = porque; d.grupo = op.grupo || ""; (d.bloqueios.length ? naoUsar : lista).push(d); };
  /* volume / choque */
  const sobrecarga = f.cirrose && f.ascite || f.anasarca || f.crepitacao || f.cardiopatia || /insuficiencia cardiaca|renal/.test(caso.comorbTexto);
  if (grav.choque) {
    if (sobrecarga) add(naoSair, "sf09", "cauteloso", `${grav.choque.grau}: volume em ALÍQUOTAS (${[f.ascite && "ascite", f.anasarca && "anasarca", f.crepitacao && "crepitações", f.cardiopatia && "cardiopatia"].filter(Boolean).join(", ") || "risco de sobrecarga"}) — reavaliar após cada uma`, { grupo: "Cristaloide em bolus" });
    else add(naoSair, "sf09", "bolus", `${grav.choque.grau}: bolus e reavaliar (PA, FC, TEC, consciência)`, { grupo: "Cristaloide em bolus" });
    add(naoSair, "noradrenalina", "infusao", `PAS-alvo não atingida após volume${f.tce ? " (no TCE a hipotensão não pode esperar)" : ""} — solução PRONTA e identificada antes de sair`, { grupo: "Vasopressor" });
    if (f.trauma) add(terMao, "hemacias", "trauma", "Se não responder a 1–2 bolus (choque hemorrágico) — levar se a unidade tiver", { grupo: "Sangue" });
    add(terMao, "adrenalina", "infusao", "Choque refratário à noradrenalina / bradicardia com hipoperfusão", { grupo: "Vasopressor 2" });
    if (f.sepse) add(terMao, "hidrocortisona", "choque", "Choque séptico que continua precisando de noradrenalina", { grupo: "Corticoide" });
  }
  if (f.sepse) {
    if (f.atbNome) add(terMao, f.ceftriaxonaDada ? "ceftriaxona" : "ceftriaxona", "sepse", `JÁ recebeu ${f.atbNome.toUpperCase()} na origem — anotar a HORA e não repetir no transporte (próxima dose no destino)${f.ceftriaxonaDada ? "" : "; ceftriaxona fica só como referência"}`, { grupo: "Antibiótico" });
    else add(naoSair, "ceftriaxona", "sepse", "Sepse sem antibiótico registrado: dar na 1ª hora (opção empírica comunitária; ajustar ao foco/protocolo)", { grupo: "Antibiótico" });
  }
  /* via aérea */
  const va = vzpViaAerea(caso, grav, extra);
  if (!f.iot && (sv.glasgow && sv.glasgow <= 12 || grav.choque || grav.resp || f.down || /INTUBAR|DISCUTIR/.test(va.decisao))) {
    const lista = /INTUBAR/.test(va.decisao) || (sv.glasgow && sv.glasgow <= 12) || (grav.resp && grav.resp.nivel >= 3) ? naoSair : terMao;
    add(lista, "cetamina", "sri", hipotenso ? "Indutor na SRI — choque: 1 mg/kg (não 2)" : "Indutor na SRI", { grupo: "Kit SRI" });
    add(lista, "rocuronio", "sri", "Bloqueador na SRI" + (/carbamazepina|fenitoina/.test(caso.medsTexto) ? " (carbamazepina: efeito mais curto)" : ""), { grupo: "Kit SRI" });
    add(terMao, "succinilcolina", "sri", "Alternativa ao rocurônio (sem contraindicação aparente — CONFERIR a lista)", { grupo: "Kit SRI" });
    add(terMao, "etomidato", "sri", "Alternativa à cetamina", { grupo: "Kit SRI" });
    if (!caso.adulto) add(terMao, "atropina", "bradicardia", "Bradicardia na laringoscopia (pediatria)", { grupo: "Kit SRI" });
    add(terMao, "fentanil", "sedacao", "Analgossedação contínua APÓS a IOT", { grupo: "Pós-IOT" });
    add(terMao, "midazolam", "sedacao", "Sedação contínua APÓS a IOT (no choque, começar pela menor dose)" + (f.cirrose ? " — CIRROSE: metade da dose, efeito prolongado" : ""), { grupo: "Pós-IOT" });
  } else if (f.iot) {
    add(naoSair, "fentanil", "sedacao", "Analgossedação contínua (intubado)", { grupo: "Sedação" });
    add(naoSair, "midazolam", "sedacao", "Sedação contínua (intubado)", { grupo: "Sedação" });
    add(terMao, "rocuronio", "sri", "Reintubação / assincronia grave", { grupo: "Kit SRI" });
    add(terMao, "cetamina", "sri", "Reintubação", { grupo: "Kit SRI" });
  }
  /* TCE / HIC */
  if (f.tce && sv.glasgow && sv.glasgow <= 12) {
    add(naoSair, "salina3", "hic", "Hiperosmolar para sinais de herniação (anisocoria, queda do Glasgow ≥ 2, Cushing) — PREPARADA antes de sair", { grupo: "Hiperosmolar" });
    if (hipotenso || grav.choque) add(naoUsar, "manitol", "hic", "Manitol", { contraindicacoesAtivas: [`Hipotensão/choque (PA ${sv.pas}x${sv.pad}): manitol é diurético e piora a hipovolemia → usar SALINA 3%.`] });
    else add(terMao, "manitol", "hic", "Alternativa à salina 3% se PA normal", { grupo: "Hiperosmolar" });
  }
  /* convulsão */
  if (f.tce || f.convulsao || f.epilepsia) {
    add(naoSair, "midazolam", "convulsao", "Crise ≥ 5 min ou repetida (TCE + risco de crise)", { grupo: "Anticonvulsivante" });
    add(terMao, "levetiracetam", "convulsao", "2ª linha" + (/carbamazepina/.test(caso.medsTexto) ? " — PREFERIDO (em uso de carbamazepina)" : ""), { grupo: "Anticonvulsivante 2ª linha" });
    if (/carbamazepina/.test(caso.medsTexto)) add(terMao, "fenitoina", "convulsao", "Só se não houver levetiracetam — interação com carbamazepina", { grupo: "Anticonvulsivante 2ª linha" });
    else add(terMao, "fenitoina", "convulsao", "2ª linha (alternativa)", { grupo: "Anticonvulsivante 2ª linha" });
    add(terMao, "diazepam", "convulsao", "Alternativa ao midazolam", { grupo: "Anticonvulsivante" });
  }
  /* antifibrinolítico */
  if (f.trauma && (grav.choque || f.sangramento || (f.tce && sv.glasgow && sv.glasgow <= 12))) {
    const horas = extra.horasDesdeTrauma != null && extra.horasDesdeTrauma !== "" ? +extra.horasDesdeTrauma : null;
    if (horas != null && horas > 3) add(naoUsar, "acido_tranexamico", "trauma", "Ácido tranexâmico", { contraindicacoesAtivas: [`Mais de 3 h desde o trauma (${vzpN(horas)} h): NÃO iniciar.`] });
    else add(naoSair, "acido_tranexamico", "trauma", horas != null ? `Dentro da janela (${vzpN(horas)} h do trauma) — se ainda não recebeu` : "SÓ se dentro de 3 h do trauma (hora do acidente NÃO informada na ficha — perguntar) e se ainda não recebeu", { grupo: "Antifibrinolítico" });
  }
  /* analgesia */
  if (f.dor || f.trauma) {
    add(naoSair, "fentanil", "analgesia", grav.choque ? "Analgesia — no choque, 0,5 mcg/kg e repetir" : "Analgesia", { grupo: "Analgesia", dose: grav.choque ? 0.5 : undefined });
    add(terMao, "cetamina", "analgesia", "Analgesia alternativa (instável)", { grupo: "Analgesia" });
    if (grav.choque) { add(naoUsar, "dipirona", "analgesia", "Dipirona", { contraindicacoesAtivas: ["Hipotensão: dipirona IV pode baixar ainda mais a PA."] }); add(naoUsar, "morfina", "analgesia", "Morfina", { contraindicacoesAtivas: ["Hipotensão: morfina libera histamina — preferir fentanil."] }); }
    else add(terMao, "dipirona", "analgesia", "Dor leve/moderada", { grupo: "Analgesia" });
  }
  if (grav.choque && !(f.dor || f.trauma) && caso.sv.temp >= 37.8) add(naoUsar, "dipirona", "analgesia", "Dipirona", { contraindicacoesAtivas: ["Choque com febre: dipirona IV pode derrubar a PA — usar medidas físicas; antitérmico após estabilizar."] });
  /* antiemético */
  if (f.tce || f.vomito || f.trauma) add(naoSair, "ondansetrona", "vomito", "Vômito no TCE aumenta a PIC e o risco de aspiração" + (/risperidona|fluoxetina/.test(caso.medsTexto) ? " — QT: menor dose, lenta, com monitor; NÃO usar metoclopramida (extrapiramidal com risperidona) nem haloperidol" : ""), { grupo: "Antiemético" });
  /* agitação */
  if (f.autismo || f.agitacao || f.tce) {
    add(terMao, "midazolam", "agitacao", "Agitação com risco, após medidas não farmacológicas e busca de causa", { grupo: "Agitação" });
    add(terMao, "cetamina", "agitacao", "Agitação grave refratária (via aérea preparada)", { grupo: "Agitação" });
    if (/risperidona|fluoxetina|haloperidol/.test(caso.medsTexto)) naoUsar.push({ nome: "Haloperidol", bloqueios: ["Soma QT com risperidona/fluoxetina e baixa o limiar convulsivo — evitar."], fonte: "CredibleMeds — QTdrugs list; bula Haldol" });
  }
  /* antibiótico */
  if (f.fratura || f.ferimento) add(terMao, "cefazolina", "fratura_exposta", f.atb ? "JÁ recebeu ATB de ataque na origem — repetir só no horário (conferir qual e quando)" : "Ferimento extenso / fratura exposta", { grupo: "Antibiótico" });
  /* metabólico / PCR — sempre */
  add(terMao, "glicose10", "hipoglicemia", "Se glicemia < 60 mg/dL (medir antes de sair)", { grupo: "Glicemia" });
  add(terMao, "adrenalina", "pcr", "PCR", { grupo: "PCR" });
  add(terMao, "amiodarona", "pcr", "PCR em FV/TV sem pulso", { grupo: "PCR" });
  /* sem duplicar o mesmo uso */
  const uniq = arr => arr.filter((d, i) => arr.findIndex(x => (x.id || x.nome) === (d.id || d.nome)) === i);
  const ns = uniq(naoSair); const tm = uniq(terMao).filter(d => !ns.some(x => x.id === d.id));
  return { naoSair: ns, terMao: tm, naoUsar: uniq(naoUsar), viaAerea: va };
}

/* ---------- monitorização ---------- */
function vzpMonitorizacao(caso, grav, meds) {
  const ref = caso.ref || vzReferenciaSV(18); const idade = caso.idadeAnos ?? 18; const f = caso.flags;
  const dose = id => { const d = [...meds.naoSair, ...meds.terMao].find(x => x.id === id); return d ? `${d.nome}: ${d.resumo}` : ""; };
  const pamMin = Math.round(idade < 10 ? 40 + 1.5 * idade : Math.min(65, 40 + 1.5 * idade));
  const pasAlvoTce = f.tce ? (idade >= 15 ? 110 : idade >= 10 ? 100 : ref.pasMin + 10) : null;
  const pesoDiurese = caso.pesos.ideal || caso.pesos.real;
  const diurMin = caso.adulto ? 0.5 : (caso.pesos.real || 0) >= 50 && !caso.pesos.obeso ? 0.5 : 1;
  const intervaloNeuro = f.tce && caso.sv.glasgow && caso.sv.glasgow <= 12 ? 15 : 30;
  const metas = [
    ["PA sistólica", `≥ ${ref.pasMin} mmHg (mínimo para ${ref.faixa})${pasAlvoTce ? `; ALVO no TCE ≥ ${pasAlvoTce} mmHg` : ""}`, "a cada 5 min (choque) / 15 min"],
    ["PA média", `≥ ${pamMin} mmHg`, "junto com a PA"],
    ["FC", `${ref.fc[0]}–${ref.fc[1]} bpm (normal para ${ref.faixa}); alarme > ${Math.round(ref.fc[1] * 1.3)} ou < ${ref.fc[0]}`, "contínua (monitor)"],
    ["SpO₂", f.dpoc ? "88–92% (enfisema/DPOC: evitar O₂ demais → retenção de CO₂)" : f.tce ? "94–98% (evitar hipóxia E hiperóxia)" : "≥ 94%", "contínua"],
    ["EtCO₂ (se intubado)", "35–40 mmHg; 30–35 SÓ se sinal de herniação e por pouco tempo", "contínua (capnografia)"],
    ["Glasgow + pupilas", `Basal: Glasgow ${caso.sv.glasgow ?? "?"}. Registrar tamanho e reação das pupilas`, `a cada ${intervaloNeuro} min${f.tce ? "; a cada 5 min se mudar" : ""}`],
    ["Glicemia", "80–180 mg/dL", "antes de sair e a cada 60 min"],
    ["Temperatura", "36–37,5 °C (evitar hipotermia no trauma e febre no TCE); manta térmica", "a cada 30 min"],
    ["Diurese (se sonda)", `≥ ${diurMin} mL/kg/h ≈ ${vzpN(diurMin * pesoDiurese, 0)} mL/h`, "a cada hora"],
    ["Perfusão / TEC", "TEC ≤ 2 s, pulsos periféricos cheios, extremidades quentes", "a cada 15 min"]
  ];
  if (f.ferimento) metas.push(["Sangramento das suturas", "Curativo seco; marcar a borda da mancha com caneta", "a cada 15 min"]);
  if (f.fratura) metas.push([`Membro fraturado${f.fraturaMembro ? ` (${f.fraturaMembro.toUpperCase()})` : ""}`, "Pulso distal, cor, temperatura, dor desproporcional (síndrome compartimental); imobilizado", "a cada 30 min"]);
  const gatilhos = [];
  gatilhos.push([`PAS < ${ref.pasMin} mmHg${caso.adulto ? " ou PAM < 65" : ""} ou TEC > 2 s`, `${dose("sf09:cauteloso") ? "Alíquota de volume (se sem crepitação nova): " + dose("sf09:cauteloso") : "Novo bolus: " + (dose("sf09:bolus") || "cristaloide 20 mL/kg")}; se persistir → noradrenalina (${dose("noradrenalina:infusao") || "ver tabela"})${f.trauma ? "; no trauma, pensar em sangue" : ""}.`]);
  if (f.tce) gatilhos.push(["Anisocoria, pupila fixa, queda do Glasgow ≥ 2, ou PA alta + FC baixa (Cushing)", `HERNIAÇÃO: cabeceira 30° (alinhada), ${dose("salina3:hic") || "salina 3%"}; IOT; EtCO₂ 30–35 por curto tempo; avisar o destino.`]);
  if (f.tce || f.epilepsia) gatilhos.push(["Convulsão ≥ 5 min", `${dose("midazolam:convulsao")}; repetir 1× em 5 min; depois ${dose("levetiracetam:convulsao") || "2ª linha"}; checar glicemia.`]);
  if (f.sepse && grav.choque) gatilhos.push([`PAM < 65 mmHg com noradrenalina subindo (> 0,25 mcg/kg/min)`, `Choque séptico refratário: ${dose("hidrocortisona:choque") || "hidrocortisona"} ; considerar adrenalina (${dose("adrenalina:infusao") || "ver tabela"}); checar glicemia e sangramento.`]);
  if (f.dpoc) gatilhos.push(["Sonolência nova ou SpO₂ > 92% com O₂ alto", "Retenção de CO₂: baixar o O₂ para SpO₂ 88–92%; se rebaixar ou FR cair → ventilar com bolsa e intubar."]);
  if (f.cirrose) gatilhos.push(["Vômito com sangue / melena / queda da PA", "Hemorragia digestiva (varizes): 2 acessos calibrosos, cabeceira elevada, proteger via aérea; avisar o destino (endoscopia, hemocomponentes)."]);
  gatilhos.push([`SpO₂ < ${f.dpoc ? 88 : f.tce ? 94 : 92}%`, "Checar via aérea (posição, aspirar), O₂ por máscara com reservatório 10–15 L/min, ventilar com bolsa se FR baixa; se intubado: DOPE (deslocamento, obstrução, pneumotórax, equipamento)."]);
  gatilhos.push(["Vômito", `${f.trauma ? "Lateralizar EM BLOCO (colar)" : "Lateralizar"}, aspirar${dose("ondansetrona:vomito") ? "; " + dose("ondansetrona:vomito") : "; antiemético conforme disponível (atenção ao QT)"}.`]);
  gatilhos.push(["Glicemia < 60 mg/dL", dose("glicose10:hipoglicemia")]);
  if (f.autismo || f.tce) gatilhos.push(["Agitação nova", `Procurar causa (hipóxia, dor, bexiga, glicemia, HIC); reduzir estímulos; se risco: ${dose("midazolam:agitacao")}.`]);
  gatilhos.push(["FC acima do alarme", f.trauma ? "Pensar em sangramento oculto/hipovolemia: reavaliar PA, TEC, curativos, abdome, pelve." : "Procurar causa: hipovolemia, sangramento, febre, dor, hipóxia, arritmia (monitor); reavaliar PA e perfusão."]);
  if (f.fratura) gatilhos.push(["Pulso distal ausente ou membro frio/pálido", "Realinhar com tração suave e reimobilizar; se não voltar, avisar o destino (urgência vascular/ortopédica)."]);
  return { metas, gatilhos, fonte: "PALS (AHA, 2020); Brain Trauma Foundation — Pediatric (2019) e Adulto (2016); ATLS 10ª ed. (2018)" };
}

/* ---------- complicações ---------- */
function vzpComplicacoes(caso, grav, meds) {
  const f = caso.flags; const out = [];
  const dose = id => { const d = [...meds.naoSair, ...meds.terMao].find(x => x.id === id); return d ? `${d.nome}: ${d.resumo}` : null; };
  const L = (titulo, prob, sinais, conduta) => out.push({ titulo, prob, sinais, conduta: conduta.filter(Boolean) });
  if (f.tce) L("Herniação cerebral / hipertensão intracraniana", (caso.sv.glasgow || 15) <= 12 ? 3 : 2, "Queda do Glasgow ≥ 2, anisocoria ou pupila fixa, postura em extensão, bradicardia + hipertensão + respiração irregular (Cushing), vômitos em jato", ["Cabeceira 30°, cabeça alinhada, colar sem apertar as jugulares", dose("salina3:hic"), "IOT (se ainda não) e EtCO₂ 30–35 por curto tempo", "Corrigir hipotensão e hipóxia (os dois matam o cérebro)", "Avisar o destino: neurocirurgia pronta"]);
  if (grav.choque && !f.trauma) L("Choque refratário", 3, "PA baixa apesar de volume e noradrenalina, TEC > 3 s, pulso fino, rebaixamento, pele mosqueada", [
    dose("noradrenalina:infusao") && "Subir a noradrenalina: " + dose("noradrenalina:infusao"), f.sepse && dose("hidrocortisona:choque"), dose("adrenalina:infusao") && "Sem resposta: " + dose("adrenalina:infusao"),
    "Checar glicemia, sangramento (cirrose/plaquetopenia), pneumotórax (se ventilado) e tamponamento", "Avisar o destino: UTI pronta na chegada"]);
  if (grav.resp || f.esforcoResp) L("Insuficiência respiratória / parada respiratória", grav.resp && grav.resp.nivel >= 3 ? 3 : 2, `Cansaço (respiração superficial, FR caindo), SpO₂ < ${f.dpoc ? 88 : 90}% com O₂, rebaixamento, cianose${f.dpoc ? ", sonolência por CO₂" : ""}`, [
    "Cabeceira elevada, aspirar, O₂ titulado" + (f.dpoc ? " (alvo 88–92%)" : ""), "Ventilar com bolsa-válvula-máscara", dose("cetamina:sri") && "IOT: " + dose("cetamina:sri") + " + " + (dose("rocuronio:sri") || "bloqueador"),
    f.dpoc ? "Ventilar devagar (FR 10–12, expiração longa); se PA cair após IOT, desconectar 30 s (auto-PEEP)" : "Após IOT: capnografia e sedação contínua"]);
  if (f.cirrose) L("Hemorragia digestiva (varizes)", 2, "Hematêmese, melena, queda da PA, taquicardia", ["2 acessos calibrosos; volume em alíquotas", "Proteger via aérea (aspiração/IOT se hematêmese volumosa)", "Avisar o destino: endoscopia e hemocomponentes"]);
  if (f.cirrose || f.sepse) L("Encefalopatia / hipoglicemia", f.cirrose ? 2 : 1, "Confusão, sonolência, agitação, flapping", ["Glicemia capilar", dose("glicose10:hipoglicemia") && "Se < 60 mg/dL: " + dose("glicose10:hipoglicemia"), "Proteger via aérea se Glasgow cair", "Evitar sedativos"]);
  if (grav.choque && f.trauma) L("Choque refratário", 3, "PAS abaixo do mínimo apesar de 40 mL/kg, TEC > 3 s, pulso fino, rebaixamento, lactato alto", [dose("sf09:bolus") && "Já fez 2 bolus? → sangue (" + (dose("hemacias:trauma") || "concentrado de hemácias 10 mL/kg") + ")", dose("noradrenalina:infusao"), dose("adrenalina:infusao") && "Sem resposta: " + dose("adrenalina:infusao"), "Procurar sangramento oculto: abdome, pelve (amarrar lençol no trocânter), tórax, fêmur", dose("acido_tranexamico:trauma") && "Se < 3 h: " + dose("acido_tranexamico:trauma")]);
  if (f.tce || f.epilepsia || f.convulsao) L("Convulsão", f.epilepsia ? 3 : 2, "Movimentos tônico-clônicos, desvio do olhar, piora súbita do nível, dessaturação", ["Proteger, lateralizar em bloco, O₂, aspirar", dose("midazolam:convulsao"), dose("levetiracetam:convulsao") && "Persistiu 5 min após a 2ª dose de benzodiazepínico: " + dose("levetiracetam:convulsao"), "Glicemia capilar", "Pensar em HIC (piora do TCE) e hiponatremia (carbamazepina)"]);
  if (f.ferimento || f.trauma) L("Sangramento (suturas, oculto)", f.ferimento ? 2 : 1, "Curativo encharcando, FC subindo, PA caindo, palidez", ["Compressão direta firme; torniquete se sangramento arterial de membro", "Reforçar curativo, não retirar", dose("acido_tranexamico:trauma") && "Se < 3 h: " + dose("acido_tranexamico:trauma"), "Tratar como choque se PA cair"]);
  if ((caso.sv.glasgow && caso.sv.glasgow <= 12) || f.vomito) L("Broncoaspiração", (caso.sv.glasgow || 15) <= 10 ? 3 : 2, "Vômito com rebaixamento, tosse/engasgo, queda da SpO₂, roncos novos", ["Lateralizar em bloco, aspirar (sonda rígida)", dose("ondansetrona:vomito") && "Prevenir: " + dose("ondansetrona:vomito"), "Considerar IOT se não protege a via aérea", "Não dar nada por boca"]);
  if (f.autismo || f.tce || f.agitacao) L("Agitação", f.autismo ? 2 : 1, "Arrancar acesso/colar/curativo, debater-se na maca", ["Procurar causa (hipóxia, dor, bexiga, hipoglicemia, HIC)", "Acompanhante perto, pouca luz e ruído, falar com calma", dose("midazolam:agitacao"), dose("cetamina:agitacao") && "Refratária com risco: " + dose("cetamina:agitacao"), "Evitar haloperidol (QT/limiar convulsivo)"]);
  if (f.iot) L("Extubação acidental / deslocamento do tubo", 2, "Perda da curva de capnografia, voz/choro, distensão gástrica, queda da SpO₂", ["Ventilar com bolsa-máscara (ou máscara laríngea)", "Reintubar com o kit (ver Kit SRI)", "Fixação dupla e sedação adequada"]);
  L("Parada cardiorrespiratória", grav.nivel === "critico" ? 2 : 1, "Sem pulso central, sem respiração, ritmo de parada no monitor", ["RCP de alta qualidade (100–120/min, 1/3 do tórax; 15:2 com 2 socorristas em < 18 anos sem via aérea avançada)", dose("adrenalina:pcr") && dose("adrenalina:pcr") + " a cada 3–5 min", dose("amiodarona:pcr") && "FV/TV sem pulso: choque 2 J/kg → 4 J/kg (máx. 10 J/kg ou dose de adulto); " + dose("amiodarona:pcr"), "Causas: hipovolemia (sangue), hipóxia, herniação, pneumotórax hipertensivo (trauma), hipotermia, hipoglicemia"]);
  return out.sort((a, b) => b.prob - a.prob);
}

/* ---------- resumo e SBAR ---------- */
function vzpResumo(caso, grav) {
  const v = k => vzpValor(caso.campos, k);
  const f = caso.flags, sv = caso.sv;
  const sexo = caso.sexo === "F" ? "Feminina" : caso.sexo === "M" ? "Masculino" : "Sexo não informado";
  const idade = caso.idadeAnos != null ? (caso.idadeAnos < 1 ? `${Math.round(caso.idadeAnos * 12)} meses` : `${Math.floor(caso.idadeAnos)} anos`) : "idade não informada";
  const comorbCampo = v("comorbidades");
  const comorb = comorbCampo ? String(comorbCampo).replace(/\s*\/\s*/g, ", ").toLowerCase().replace(/\bdown\b/g, "Down").replace(/\b(dpoc|hiv|avc|has|dm|drc|icc)\b/g, m => m.toUpperCase()) : [f.down && "síndrome de Down", f.autismo && "autismo", f.obesidade && "obesidade", f.cardiopatia && "cardiopatia"].filter(Boolean).join(", ");
  const meds = v("medicacoes");
  const evBase = [f.altaEnergia && f.trauma ? "trauma de alta energia" : f.trauma ? "trauma" : null, /atropel/.test(caso.texto) && "(atropelamento)"].filter(Boolean).join(" ");
  const evPartes = [f.tce && "TCE", f.ferimento && (/sutura/.test(caso.texto) ? "ferimento extenso suturado" : "ferimento"), f.fratura && `suspeita de fratura${f.fraturaMembro ? " em " + f.fraturaMembro.toUpperCase() : ""}`].filter(Boolean);
  let ev = evBase + (evPartes.length ? (evBase ? " com " : "") + (evPartes.length > 1 ? evPartes.slice(0, -1).join(", ") + " e " + evPartes[evPartes.length - 1] : evPartes[0]) : "");
  if (!f.trauma) {
    const c = [f.sepse && "sepse", f.esforcoResp && "insuficiência respiratória", f.ascite && "ascite/anasarca", f.rebaixadoTexto && "alteração de consciência", f.convulsao && "convulsão"].filter(Boolean);
    ev = c.length ? c.join(", ") : "";
  }
  const svs = [sv.pas && `PA ${sv.pas}x${sv.pad ?? "?"}`, sv.fc && `FC ${sv.fc}`, sv.fr && `FR ${sv.fr}`, sv.spo2 && `SpO₂ ${sv.spo2}%${caso.campos.spo2Condicao && /ambiente|aa/i.test(caso.campos.spo2Condicao.valor) ? " AA" : v("suporteO2") ? ` (${String(v("suporteO2")).toLowerCase()})` : ""}`, sv.glasgow && `Glasgow ${sv.glasgow}`, sv.temp != null && `T ${vzpN(sv.temp)} °C`].filter(Boolean);
  const descr = [!sv.pas && f.hipotensoTexto && "hipotenso", !sv.fc && f.taquiTexto && "taquicárdico"].filter(Boolean);
  const l1 = `${sexo}, ${idade}${caso.pesos.real ? `, ${vzpN(caso.pesos.real)} kg` : ""}${comorb ? ` — ${comorb}` : ""}${meds ? `; em uso de ${String(meds).toLowerCase()}` : ""}.`;
  const l2 = `${ev ? ev.charAt(0).toUpperCase() + ev.slice(1) + ". " : ""}${svs.length ? svs.join(", ") : "Sinais vitais não informados em números"}${descr.length ? ` (descrito: ${descr.join(", ")})` : ""}.`;
  const l3 = `${[grav.choque && grav.choque.grau, grav.tce && grav.tce.grau, grav.resp && grav.resp.grau].filter(Boolean).join(" + ") || grav.rotulo}${f.semTC ? "; sem TC" : ""}.${v("destino") ? ` Destino: ${v("destino")}${v("especialidade") ? ` (${v("especialidade")})` : ""}.` : ""}`;
  return [l1, l2, l3];
}

function vzpSBAR(caso, grav, meds, extra = {}, registro = [], anonimo = true) {
  const v = k => vzpValor(caso.campos, k);
  const f = caso.flags;
  const r = vzpResumo(caso, grav);
  const nome = !anonimo && v("nome") ? v("nome") : null;
  const pend = [f.semTC && "TC de crânio", f.rxInstabilidade && "RX (não feito por instabilidade)", f.fratura && `RX do membro${f.fraturaMembro ? " " + f.fraturaMembro.toUpperCase() : ""}`, f.trauma && "coluna cervical (imagem)",
    f.sepse && "hemoculturas e lactato", (f.sepse || grav.resp) && "gasometria", f.cirrose && "coagulograma, plaquetas e função renal", f.cirrose && f.ascite && f.sepse && "paracentese diagnóstica", (f.trauma || f.transfusoes) && "tipagem/Hb", f.down && "ecocardiograma/cardiopatia prévia?"].filter(Boolean);
  const causa = grav.choque && grav.choque.causa ? (/séptico/i.test(grav.choque.causa) ? "Choque provavelmente séptico. " : "Choque provavelmente hemorrágico. ") : "";
  const curta = [
    `S: ${nome ? nome + ", " : ""}${r[0].replace(/; em uso.*$/, ".")} ${[grav.choque && grav.choque.grau, grav.tce && grav.tce.grau, grav.resp && grav.resp.grau].filter(Boolean).join("; ")}`.replace(/\s+/g, " ").trim(),
    `B: ${r[1]}`,
    `A: ${grav.rotulo}. ${causa}${f.down ? "Via aérea difícil prevista (Down) e colar obrigatório. " : ""}${f.dpoc ? "Enfisema/DPOC: SpO₂-alvo 88–92%. " : ""}`.trim(),
    `R: ${v("especialidade") ? v("especialidade") + " e " : ""}UTI${f.semTC ? "; TC de crânio na chegada" : ""}.`
  ].join("\n");
  const ultimo = registro.length ? registro[registro.length - 1] : null;
  const alerg = v("alergiaMed") === "SIM" ? v("alergiaQual") || "SIM (não especificada)" : v("alergiaMed") === "NÃO" ? "nega" : null;
  const svFicha = [caso.sv.pas && `PA ${caso.sv.pas}x${caso.sv.pad ?? "?"}`, caso.sv.fc && `FC ${caso.sv.fc}`, caso.sv.fr && `FR ${caso.sv.fr}`, caso.sv.spo2 && `SpO₂ ${caso.sv.spo2}%`, caso.sv.glasgow && `Glasgow ${caso.sv.glasgow}`, caso.sv.temp != null && `T ${vzpN(caso.sv.temp)} °C`].filter(Boolean).join(", ");
  const completa = [
    `PASSAGEM DE CASO — VAGA ZERO${v("ficha") ? ` · Ficha ${v("ficha")}` : ""}`,
    v("unidadeSolicitante") || v("destino") ? `Origem: ${v("unidadeSolicitante") || "—"} · Destino: ${v("destino") || "—"}${v("especialidade") ? ` · ${v("especialidade")}` : ""}` : "",
    nome ? `Paciente: ${nome}` : "Paciente: (nome omitido — anonimizado)",
    "", "SITUAÇÃO", ...r,
    "", "HISTÓRIA CLÍNICA", String(v("historico") || v("resumo") || "não informada"),
    v("comorbidades") ? `Comorbidades: ${v("comorbidades")}` : "",
    v("medicacoes") ? `Medicações em uso: ${v("medicacoes")}` : "",
    alerg ? `Alergias: ${alerg}` : "",
    v("exameFisico") && !String(v("historico") || "").includes(String(v("exameFisico")).slice(0, 40)) ? `Exame físico: ${v("exameFisico")}` : "",
    v("conduta") && !String(v("historico") || "").includes(String(v("conduta")).slice(0, 40)) ? `Feito na origem: ${v("conduta")}` : "",
    extra.feitoAntes ? `Feito antes da saída: ${extra.feitoAntes}` : "",
    "", "NO TRANSPORTE",
    registro.length ? registro.map(x => `${x.hora} — ${[x.pa && "PA " + x.pa, x.fc && "FC " + x.fc, x.spo2 && "SpO₂ " + x.spo2 + "%", x.glasgow && "Glasgow " + x.glasgow, x.pupilas && "pupilas " + x.pupilas, x.glicemia && "glicemia " + x.glicemia, x.obs].filter(Boolean).join(", ")}`).join("\n") : "(sem registros de transporte)",
    "", "SINAIS VITAIS",
    `Na saída (ficha): ${svFicha || "não informados em números"}`,
    `Na chegada: ${ultimo ? `${ultimo.hora} — ${[ultimo.pa && "PA " + ultimo.pa, ultimo.fc && "FC " + ultimo.fc, ultimo.spo2 && "SpO₂ " + ultimo.spo2 + "%", ultimo.glasgow && "Glasgow " + ultimo.glasgow].filter(Boolean).join(", ")}` : "(registrar)"}`,
    "", `DISPOSITIVOS: ${extra.dispositivos || [f.o2 && (v("suporteO2") || "O₂"), f.trauma && "colar cervical", f.iot && "tubo traqueal"].filter(Boolean).join(", ") || "(registrar acessos, sondas, colar, tala)"}`,
    pend.length ? `PENDÊNCIAS: ${pend.join(", ")}` : "",
    v("medicoTransporte") ? `Médico do transporte: ${v("medicoTransporte")}` : ""
  ].filter((x, i, a) => x !== "" || (a[i - 1] !== "" && a[i + 1] !== undefined)).join("\n").replace(/\n{3,}/g, "\n\n");
  return { curta, completa };
}

/* ---------- tudo junto ---------- */
function vzpGerarPlano(campos, extra = {}) {
  const caso = vzpMontarCaso(campos, extra);
  const grav = vzpGravidade(caso);
  const meds = vzpMedicacoes(caso, grav, extra);
  return {
    caso, grav, resumo: vzpResumo(caso, grav), inconsistencias: vzpInconsistencias(caso, grav), alertas: vzpAlertasComorb(caso),
    viaAerea: meds.viaAerea, kit: vzpKitViaAerea(caso), meds, monitor: vzpMonitorizacao(caso, grav, meds), complicacoes: vzpComplicacoes(caso, grav, meds)
  };
}

if (typeof module !== "undefined") module.exports = { vzpGerarPlano, vzpDose, vzpPesos, vzpMontarCaso, vzpGravidade, vzpSBAR, vzpResumo, vzpSeringa };
