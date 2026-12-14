/* Pré-natal — lógica sem tela (testável no Node): idade gestacional, agenda por IG, estratificação de risco,
   leitura do material em trechos, busca e conversão de Markdown simples para HTML. */

const pnNorm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const pnEsc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PN_DIA = 864e5;
const pnData = iso => { if (!iso) return null; const d = new Date(iso + "T12:00:00"); return isNaN(d) ? null : d; };
const pnISO = d => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
const pnBR = d => d ? new Date(d).toLocaleDateString("pt-BR") : "";
const pnIGTexto = dias => dias === null ? "—" : `${Math.floor(dias / 7)} semanas e ${dias % 7} dia${dias % 7 === 1 ? "" : "s"}`;

/* ---------- idade gestacional ----------
   Datação pela DUM e/ou USG. Se as duas existem, vale a USG quando a diferença passa do limite para a IG da USG (ACOG 2017). */
function pnLimiteUSG(igUsgDias) {
  const s = igUsgDias / 7;
  return s < 9 ? 5 : s < 14 ? 7 : s < 16 ? 7 : s < 22 ? 10 : s < 28 ? 14 : 21;
}
function pnCalcularIG({ dum, usgData, usgSem, usgDias, hoje }) {
  const h = pnData(hoje) || new Date(new Date().toISOString().slice(0, 10) + "T12:00:00");
  const d = pnData(dum);
  const igDum = d ? Math.round((h - d) / PN_DIA) : null;
  let igUsg = null, igUsgNaData = null;
  const du = pnData(usgData);
  if (du && usgSem !== "" && usgSem !== undefined && usgSem !== null && !isNaN(+usgSem)) {
    igUsgNaData = (+usgSem) * 7 + (+usgDias || 0);
    igUsg = igUsgNaData + Math.round((h - du) / PN_DIA);
  }
  let ig = null, base = "", nota = "";
  if (igDum !== null && igUsg !== null) {
    const dif = Math.abs(igDum - igUsg), lim = pnLimiteUSG(igUsgNaData);
    if (dif > lim) { ig = igUsg; base = "USG"; nota = `DUM e USG diferem ${dif} dias (limite ${lim} dias para a IG da USG): datar pela USG.`; }
    else { ig = igDum; base = "DUM"; nota = `DUM confirmada pela USG (diferença de ${dif} dias).`; }
  } else if (igUsg !== null) { ig = igUsg; base = "USG"; }
  else if (igDum !== null) { ig = igDum; base = "DUM"; }
  if (ig === null) return null;
  const dpp = new Date(h.getTime() + (280 - ig) * PN_DIA);
  const sem = ig / 7;
  return { dias: ig, sem, texto: pnIGTexto(ig), base, nota, dpp, trimestre: sem < 14 ? 1 : sem < 28 ? 2 : 3,
    invalida: ig < 0 || ig > 44 * 7 };
}

/* Próxima consulta: mensal até 28 sem, quinzenal 28–36, semanal após 36 (MS); ≥ 41 sem → maternidade. */
function pnProximaConsulta(igDias, hoje) {
  const s = igDias / 7, h = pnData(hoje) || new Date();
  if (s >= 41) return { quando: "Hoje", texto: "IG ≥ 41 semanas: encaminhar à maternidade para avaliação de indução." };
  const intervalo = s < 28 ? 28 : s < 36 ? 14 : 7;
  return { quando: pnBR(new Date(h.getTime() + intervalo * PN_DIA)), texto: s < 28 ? "Mensal até 28 semanas" : s < 36 ? "Quinzenal de 28 a 36 semanas" : "Semanal após 36 semanas" };
}

/* Ações do pré-natal por IG (MS 2022, Rede Alyne, síntese do curso). Cada item: [semana inicial, semana final, texto, grupo]. */
const PN_AGENDA = [
  [0, 12, "Captação até 12 semanas (indicador de qualidade); estratificar o risco em toda consulta", "Consulta"],
  [0, 14, "Exames da 1ª consulta e testes rápidos (HIV, sífilis, hepatites B e C) na própria consulta", "Exames"],
  [0, 14, "USG obstétrica de 1º trimestre (datação); se disponível, 11–14 semanas", "Exames"],
  [0, 42, "Ácido fólico 0,4 mg/dia até o fim da gestação (4–5 mg/dia se alto risco de defeito do tubo neural)", "Suplementos"],
  [0, 42, "Sulfato ferroso: 40 mg de ferro elementar/dia (profilaxia) — dose terapêutica se Hb < 11", "Suplementos"],
  [12, 42, "Carbonato de cálcio 1.250 mg 2 comprimidos/dia a partir de 12 semanas (NT MS 251/2024), ≥ 2 h longe do ferro", "Suplementos"],
  [12, 16, "AAS 100–150 mg à noite (12 a 36 semanas) se fator de alto risco para pré-eclâmpsia ou ≥ 2 moderados — iniciar idealmente antes de 16 semanas", "Suplementos"],
  [0, 42, "Vacinas inativadas: influenza (anual), hepatite B (completar esquema), covid-19 conforme PNI", "Vacinas"],
  [18, 24, "USG morfológica de 2º trimestre, se disponível (obrigatória na obesidade)", "Exames"],
  [19, 24, "Colo uterino por USG transvaginal quando houver risco de parto prematuro (colo < 25 mm → progesterona vaginal 200 mg)", "Exames"],
  [20, 42, "dTpa: 1 dose a partir de 20 semanas, em toda gestação", "Vacinas"],
  [20, 42, "Altura uterina na curva a cada consulta (não confiável se IMC > 35, mioma, gemelar ou polidrâmnio)", "Consulta"],
  [24, 29, "TOTG 75 g (jejum ≥ 92, 1 h ≥ 180, 2 h ≥ 153 = DMG) se glicemia de jejum inicial < 92", "Exames"],
  [24, 42, "Rh negativo: Coombs indireto (mensal a partir de 24–28 semanas se o 1º foi negativo)", "Exames"],
  [24, 42, "Perguntar sobre movimentos fetais em toda consulta (redução → maternidade); BCF 110–160 bpm", "Consulta"],
  [28, 42, "Exames do 3º trimestre: hemograma, sífilis, HIV, HBsAg, toxoplasmose (se suscetível), urina tipo 1 e urocultura", "Exames"],
  [28, 37, "Vacina VSR (Abrysvo) no SUS — conferir no informe do PNI a janela de IG vigente", "Vacinas"],
  [28, 36, "Consultas quinzenais", "Consulta"],
  [35, 38, "Estreptococo do grupo B: profilaxia por fatores de risco (MS); swab 35–37 semanas onde houver rastreio universal", "Exames"],
  [36, 42, "Consultas semanais; plano de parto; vinculação à maternidade", "Consulta"],
  [36, 42, "Herpes genital: supressão com aciclovir 400 mg 8/8 h a partir de 36 semanas", "Suplementos"],
  [41, 44, "IG ≥ 41 semanas: encaminhar à maternidade", "Consulta"]
];
function pnAcoes(igDias) {
  const s = igDias / 7;
  return PN_AGENDA.filter(([a, b]) => s >= a && s < b).map(([, , t, g]) => ({ t, g }));
}

/* Exames por momento (para o pedido no timbrado). */
const PN_EXAMES = {
  "1º trimestre / 1ª consulta": ["Hemograma completo", "Tipagem sanguínea ABO e fator Rh", "Coombs indireto (se Rh negativo)", "Glicemia de jejum", "VDRL e/ou teste rápido de sífilis", "Teste rápido de HIV (anti-HIV 1 e 2)", "Toxoplasmose IgG e IgM", "HBsAg (ou teste rápido de hepatite B)", "Anti-HCV (ou teste rápido de hepatite C)", "HTLV 1 e 2 (sorologia)", "Urina tipo 1 (EAS)", "Urocultura com antibiograma", "Eletroforese de hemoglobina (se mulher negra, história familiar de doença falciforme ou anemia crônica)", "Ultrassonografia obstétrica de 1º trimestre"],
  "24 a 28 semanas": ["Teste oral de tolerância à glicose 75 g (jejum, 1 h e 2 h)", "Coombs indireto (se Rh negativo)"],
  "3º trimestre": ["Hemograma completo", "VDRL e/ou teste rápido de sífilis", "Teste rápido de HIV (anti-HIV 1 e 2)", "HBsAg (se não imune)", "Toxoplasmose IgG e IgM (se suscetível)", "Urina tipo 1 (EAS)", "Urocultura com antibiograma", "Coombs indireto (se Rh negativo)"]
};

/* ---------- estratificação de risco (MS 2022 — síntese do curso) ---------- */
const PN_RISCO = [
  ["Características individuais e sociodemográficas", "intermediario", ["Idade < 15 ou > 35 anos", "Trabalho desfavorável (esforço, carga horária, agentes nocivos, estresse)", "Indício de violência", "Situação conjugal insegura, pouco apoio familiar ou baixa capacidade de autocuidado", "Não aceitação da gestação", "Escolaridade < 5 anos", "Uso de medicação teratogênica", "Altura < 1,45 m", "IMC < 18,5 ou 30–39,9", "Depressão ou ansiedade leve", "Uso ocasional de drogas", "Álcool sem dependência", "Tabagismo com baixa dependência", "Situação de rua, indígena, quilombola ou migrante", "Gestante negra (preta ou parda)"]],
  ["Características individuais e sociodemográficas", "alto", ["Álcool com dependência", "Tabagismo com dependência elevada", "Dependência ou abuso de drogas", "IMC ≥ 40, desnutrição, carências nutricionais ou transtorno alimentar"]],
  ["História reprodutiva", "intermediario", ["Até 2 abortos precoces consecutivos", "Nuliparidade ou ≥ 5 partos", "DMG prévio", "Síndrome hipertensiva ou hemorrágica prévia sem gravidade", "Infertilidade", "≥ 2 cesáreas", "Intervalo interpartal < 2 anos", "CIUR ou macrossomia prévios", "Malformação fetal prévia"]],
  ["História reprodutiva", "alto", ["≥ 3 abortos consecutivos", "Aborto tardio ou morte perinatal", "Isoimunização Rh prévia", "Acretismo placentário prévio", "Pré-eclâmpsia grave ou HELLP prévia", "Prematuridade anterior", "Cesárea com incisão corporal", "Insuficiência istmo-cervical"]],
  ["Condições clínicas prévias", "intermediario", ["Depressão ou ansiedade leve sem medicação", "Asma controlada sem medicação contínua", "Hipotireoidismo subclínico diagnosticado na gestação"]],
  ["Condições clínicas prévias", "alto", ["Doença psiquiátrica grave", "Hipertensão arterial crônica", "Diabetes tipo 1 ou 2", "Doença genética materna", "TEV prévio", "Cardiopatia", "Pneumopatia grave (asma com medicação contínua, DPOC, fibrose cística)", "Nefropatia grave", "Hipotireoidismo clínico em tratamento ou hipertireoidismo", "Doença falciforme (exceto traço), PTI, talassemia ou coagulopatia", "Epilepsia ou AVC", "LES, SAAF ou artrite reumatoide", "Miomas > 4 cm ou submucosos, malformação uterina ou cirurgia uterina prévia", "Neoplasia", "Transplante", "Cirurgia bariátrica", "Tuberculose, hanseníase, hepatites ou condiloma extenso", "HIV"]],
  ["Intercorrências na gestação atual", "intermediario", ["Gestação por estupro", "Gemelar dicoriônica/diamniótica", "DMG controlado sem medicação e sem repercussão fetal", "Hipertensão gestacional ou pré-eclâmpsia sem sinais de gravidade", "ITU (até 2) ou 1 pielonefrite", "Ganho de peso inadequado", "Sífilis (exceto terciária, refratária ou com USG suspeita)", "Toxoplasmose aguda sem repercussão fetal", "Herpes", "Suspeita de dengue, zika ou chikungunya", "Suspeita de restrição de crescimento fetal", "Feto > percentil 90", "Anemia (Hb 9–11 g/dL)"]],
  ["Intercorrências na gestação atual", "alto", ["ITU de repetição (≥ 3 baixas ou ≥ 2 pielonefrites)", "Sífilis terciária ou refratária", "Toxoplasmose com repercussão fetal", "Rubéola", "Citomegalovírus", "HIV diagnosticado na gestação", "Restrição de crescimento fetal confirmada", "Alteração do líquido amniótico", "Isoimunização", "Insuficiência istmo-cervical na gestação atual", "Trabalho de parto prematuro inibido", "Anemia Hb < 9 g/dL ou refratária", "Hemorragias", "Placenta prévia (> 22 semanas)", "Acretismo", "Colestase (prurido ou icterícia)", "Malformação ou arritmia fetal"]]
];
const PN_NIVEL = {
  habitual: { nome: "Risco habitual", onde: "Acompanhamento na APS (UBS).", cls: "vz-ok" },
  intermediario: { nome: "Risco intermediário", onde: "APS + apoio da eMulti e do PNAR quando necessário.", cls: "vz-atencao" },
  alto: { nome: "Alto risco", onde: "Encaminhar ao PNAR, sem sair da APS (cuidado compartilhado; a UBS continua coordenando).", cls: "vz-critico" }
};
/* Estratificação absoluta: vale o critério de maior risco. */
function pnEstratificar(marcados) {
  const alto = marcados.filter(m => m.nivel === "alto"), inter = marcados.filter(m => m.nivel === "intermediario");
  const nivel = alto.length ? "alto" : inter.length ? "intermediario" : "habitual";
  return { nivel, ...PN_NIVEL[nivel], alto, inter, total: marcados.length };
}

/* ---------- material: trechos e Markdown ---------- */
function pnInline(t) {
  return pnEsc(t)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\[COMPL([^\]]*)\]/g, '<span class="pn-compl" title="Conteúdo completado com protocolo oficial: conferir na versão vigente">COMPL$1</span>')
    .replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,;:]|$)/g, "$1<i>$2</i>");
}
function pnMarkdown(md) {
  const L = String(md || "").split("\n"); let h = "", i = 0;
  const lista = () => {
    let out = "", pilha = [];
    while (i < L.length && /^\s*(-|\d+\.)\s+/.test(L[i])) {
      const m = L[i].match(/^(\s*)(-|\d+\.)\s+(.*)$/), nivel = Math.floor(m[1].length / 2), tag = m[2] === "-" ? "ul" : "ol";
      while (pilha.length > nivel + 1) out += `</li></${pilha.pop()}>`;
      if (pilha.length === nivel + 1) out += "</li>";
      while (pilha.length < nivel + 1) { out += `<${tag}>`; pilha.push(tag); }
      out += `<li>${pnInline(m[3])}`; i++;
    }
    while (pilha.length) out += `</li></${pilha.pop()}>`;
    return out;
  };
  while (i < L.length) {
    const l = L[i];
    if (!l.trim() || /^---+\s*$/.test(l)) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,6})\s+(.*)$/))) { const n = Math.min(6, m[1].length + 1); h += `<h${n}>${pnInline(m[2])}</h${n}>`; i++; continue; }
    if (/^\s*\|/.test(l)) {
      const linhas = []; while (i < L.length && /^\s*\|/.test(L[i])) { linhas.push(L[i]); i++; }
      const cel = r => r.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
      const corpo = linhas.filter((r, k) => !(k === 1 && /^[\s|:-]+$/.test(r)));
      h += `<div class="table-wrap"><table><thead><tr>${cel(corpo[0]).map(c => `<th>${pnInline(c)}</th>`).join("")}</tr></thead><tbody>${corpo.slice(1).map(r => `<tr>${cel(r).map(c => `<td>${pnInline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      continue;
    }
    if (/^\s*(-|\d+\.)\s+/.test(l)) { h += lista(); continue; }
    if (/^>\s?/.test(l)) { let q = []; while (i < L.length && /^>\s?/.test(L[i])) { q.push(L[i].replace(/^>\s?/, "")); i++; } h += `<blockquote>${pnInline(q.join(" "))}</blockquote>`; continue; }
    const p = []; while (i < L.length && L[i].trim() && !/^(#{1,6}\s|\s*\||\s*(-|\d+\.)\s|>|---)/.test(L[i])) { p.push(L[i]); i++; }
    h += `<p>${pnInline(p.join(" "))}</p>`;
  }
  return h;
}
/* Seções (##) e trechos (### e itens de lista de 1º nível com negrito) para a busca. */
function pnSecoes(md) {
  const secoes = []; let atual = null;
  for (const l of String(md).split("\n")) {
    const m = l.match(/^##\s+(.*)$/);
    if (m) { atual = { titulo: m[1].trim(), id: "pn-" + pnNorm(m[1]).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), md: "" }; secoes.push(atual); continue; }
    if (/^#\s/.test(l)) continue;
    if (atual) atual.md += l + "\n";
  }
  return secoes;
}
function pnTrechos(md) {
  const out = [];
  for (const s of pnSecoes(md)) {
    let sub = null, buf = [];
    const fechar = () => { const txt = buf.join("\n").trim(); if (txt) out.push({ secao: s.titulo, secaoId: s.id, sub, md: txt }); buf = []; };
    const linhas = s.md.split("\n");
    for (let k = 0; k < linhas.length; k++) {
      const l = linhas[k];
      const m3 = l.match(/^###\s+(.*)$/);
      if (m3) { fechar(); sub = m3[1].trim(); continue; }
      /* Parágrafo em negrito isolado (ex.: "**Diagnóstico**") abre um subtrecho. */
      const mb = l.match(/^\*\*([^*]+)\*\*(.*)$/);
      if (mb) { fechar(); sub = mb[1].replace(/[:\s]+$/, "").trim(); if (mb[2].trim()) buf.push(l); continue; }
      /* Item de lista de 1º nível com subitens: vira um trecho próprio. */
      if (/^- /.test(l) && k + 1 < linhas.length && /^\s{2,}-/.test(linhas[k + 1])) {
        fechar(); buf.push(l); k++;
        while (k < linhas.length && /^\s{2,}\S/.test(linhas[k])) { buf.push(linhas[k]); k++; }
        k--; fechar(); continue;
      }
      /* Linha de tabela com cabeçalho: cada linha vira um trecho com o cabeçalho. */
      if (/^\s*\|/.test(l)) {
        const tab = []; while (k < linhas.length && /^\s*\|/.test(linhas[k])) { tab.push(linhas[k]); k++; } k--;
        fechar();
        const cab = tab[0], sep = tab[1];
        tab.slice(2).forEach(r => out.push({ secao: s.titulo, secaoId: s.id, sub, md: [cab, sep, r].join("\n") }));
        continue;
      }
      buf.push(l);
      if (!l.trim() && buf.join("").length > 900) fechar();
    }
    fechar();
  }
  return out.map((t, i) => ({ ...t, i, busca: pnNorm(`${t.secao} ${t.sub || ""} ${t.md}`.replace(/[*|#>]/g, " ")) }));
}

/* ---------- busca ---------- */
const PN_PARADAS = new Set("a o as os de da do das dos e em no na nos nas um uma para por com sem que qual quais como quando onde se ao aos the eu ela ele pode posso devo deve fazer faco faz ser esta esse essa isso tem ter sobre gestante gestantes gestacao gravida gravidez pre natal prenatal paciente qto quanto quanta dose mg".split(" "));
const PN_SINONIMOS = {
  enjoo: ["nauseas", "vomitos"], enjoos: ["nauseas", "vomitos"], vomito: ["vomitos", "nauseas"], azia: ["pirose", "drge"], queimacao: ["pirose"],
  pressao: ["hipertensao", "pa"], hipertensa: ["hipertensao", "hac"], pe: ["pre-eclampsia", "eclampsia"], eclampsia: ["eclampsia", "sulfato de magnesio"],
  diabetes: ["dmg", "totg", "glicemia"], glicose: ["totg", "glicemia"], acucar: ["glicemia", "dmg"],
  anemia: ["hb", "ferro", "sulfato ferroso"], ferro: ["sulfato ferroso", "ferro"], hemoglobina: ["hb", "anemia"],
  sifilis: ["sifilis", "penicilina", "vdrl"], vdrl: ["sifilis"], hiv: ["hiv", "tarv"], toxo: ["toxoplasmose"], gato: ["toxoplasmose"],
  urina: ["itu", "urocultura", "urinaria"], itu: ["infeccao urinaria", "urocultura", "bacteriuria"], cistite: ["itu", "bacteriuria"],
  corrimento: ["vaginose", "candidiase", "tricomoniase"], coceira: ["candidiase", "prurido"], candida: ["candidiase"],
  vacina: ["vacinas", "dtpa", "influenza", "hepatite b"], vacinas: ["dtpa", "influenza"], gripe: ["influenza", "oseltamivir"],
  folico: ["acido folico"], calcio: ["carbonato de calcio", "calcio"], vitamina: ["vitamina", "polivitaminico"],
  tireoide: ["tsh", "hipotireoidismo", "levotiroxina"], peso: ["ganho de peso", "imc"], obesa: ["obesidade", "imc"],
  sangramento: ["sangramento", "hemorragias", "dpp", "placenta previa"], bolsa: ["rpm", "perda de liquido"], contracao: ["tpp", "contracoes"],
  prematuro: ["prematuridade", "tpp", "progesterona"], depressao: ["depressao", "epds", "isrs"], tristeza: ["depressao", "blues"],
  alcool: ["alcool", "t-ace"], cigarro: ["tabagismo"], fumo: ["tabagismo"], droga: ["drogas", "substancias"], violencia: ["violencia", "notificacao"],
  amamentacao: ["mamas", "mastite", "aleitamento"], mama: ["mastite", "mamas", "ingurgitamento"], peito: ["mamas", "mastite"],
  puerperio: ["puerperio", "puerperal"], laqueadura: ["laqueadura", "planejamento"], anticoncepcional: ["planejamento reprodutivo", "diu", "contracepcao"],
  dengue: ["arboviroses", "dengue"], zika: ["arboviroses"], malaria: ["malaria", "cloroquina"], hepatite: ["hepatite b", "hepatite c", "hbsag"],
  exames: ["exames de rotina", "totg"], rotina: ["exames de rotina"], risco: ["estratificacao", "alto", "intermediario"], pnar: ["alto risco", "pnar"],
  consulta: ["calendario de consultas", "consultas"], consultas: ["calendario de consultas"], ig: ["semanas"], dpp: ["dum"], cefaleia: ["cefaleia", "red flags"], dor: ["dor", "lombalgia", "cefaleia"],
  aas: ["aas", "pre-eclampsia"], aspirina: ["aas"], rh: ["rh", "anti-d", "coombs"], ictericia: ["ictericia", "kramer", "colestase"], bebe: ["recem-nascido", "rn"]
};
/* Radical simples em português (tratamento/tratar → trat; vacinas → vacin). */
function pnRadical(t) {
  if (t.length <= 4 || /\d/.test(t)) return t;
  const r = t.replace(/(amentos?|imentos?|acoes|icoes|acao|icao|mente|ados?|adas?|idos?|idas?|ar|er|ir|os|as|es|o|a|e|s)$/, "");
  return r.length >= 4 ? r : t.slice(0, 4);
}
function pnTermos(consulta) {
  const brutos = pnNorm(consulta).replace(/[^a-z0-9,.\s/-]/g, " ").split(/\s+/).filter(t => t && !PN_PARADAS.has(t) && (t.length > 1 || /\d/.test(t)));
  const base = [...new Set(brutos.map(pnRadical))];
  const extra = [];
  for (const t of brutos) (PN_SINONIMOS[t] || []).forEach(s => extra.push(s));
  return { base, extra: [...new Set(extra)].filter(x => !base.includes(x)) };
}
function pnBuscar(trechos, consulta, max = 8) {
  const { base, extra } = pnTermos(consulta);
  if (!base.length) return { termos: [], res: [] };
  const fraseNorm = pnNorm(consulta).trim();
  const contar = (txt, t) => { const m = txt.match(new RegExp(`(^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "g")); return m ? m.length : 0; };
  const res = [];
  for (const tr of trechos) {
    let pts = 0, cobertos = 0;
    const cab = pnNorm(`${tr.secao} ${tr.sub || ""}`);
    for (const t of base) {
      const n = contar(tr.busca, t);
      if (n) { cobertos++; pts += 3 + Math.min(n, 4); if (contar(cab, t)) pts += 4; }
    }
    for (const t of extra) { const n = contar(tr.busca, t); if (n) { pts += 1.5 + Math.min(n, 3) * 0.5; if (contar(cab, t)) pts += 2; } }
    if (!pts) continue;
    pts *= 0.5 + cobertos / base.length;
    if (fraseNorm.length > 8 && tr.busca.includes(fraseNorm)) pts += 10;
    pts /= 1 + tr.md.length / 2500;
    if (/lacunas/.test(pnNorm(tr.sub || ""))) pts *= 0.3;
    res.push({ tr, pts });
  }
  res.sort((a, b) => b.pts - a.pts);
  return { termos: [...base, ...extra], res: res.slice(0, max) };
}
function pnDestacar(html, termos) {
  if (!termos.length) return html;
  const partes = html.split(/(<[^>]+>)/);
  const pad = termos.filter(t => t.length > 1).sort((a, b) => b.length - a.length).map(t => t.split("").map(c => {
    const v = { a: "[aáàâã]", e: "[eéê]", i: "[ií]", o: "[oóôõ]", u: "[uúü]", c: "[cç]" }[c];
    return v || c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }).join(""));
  if (!pad.length) return html;
  const re = new RegExp(`(${pad.join("|")})`, "gi");
  return partes.map(p => p.startsWith("<") ? p : p.replace(re, "<mark>$1</mark>")).join("");
}

if (typeof module !== "undefined") module.exports = { pnCalcularIG, pnProximaConsulta, pnAcoes, PN_EXAMES, PN_RISCO, pnEstratificar, pnMarkdown, pnSecoes, pnTrechos, pnBuscar, pnTermos, pnDestacar, pnLimiteUSG };
