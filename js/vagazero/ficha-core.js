/* Vaga Zero — leitura da "Impressão de Ficha" do sistema de regulação da SES-MS (CORE).
   Entrada: texto já extraído (PDF/OCR de todas as páginas e fotos, juntas). Saída: campos com
   { valor, original, conf: "certo" | "provavel" | "nao", trecho }. NUNCA inventa: campo não encontrado = conf "nao".
   Robusto a: rótulo e valor em linhas diferentes, rótulos lado a lado (alinhamento por coluna), erros de OCR
   e de digitação (comparação aproximada), quebras de página e blocos repetidos. */

const vzcNorm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const vzcLimpa = s => String(s || "").replace(/[|“”"'´`~^]+/g, " ").replace(/\s+/g, " ").trim();
function vzcLev(a, b) {
  if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
/* Procura o rótulo no início da linha (até 8 caracteres de ruído antes), aceitando erros de OCR. */
function vzcAchaRotulo(linhaNorm, rotulo) {
  const L = linhaNorm.replace(/^[^a-z0-9]+/, "");
  const desloc = linhaNorm.length - L.length;
  if (L.startsWith(rotulo)) return { pos: desloc, fim: desloc + rotulo.length };
  const tol = rotulo.length >= 14 ? 3 : rotulo.length >= 8 ? 2 : rotulo.length >= 5 ? 1 : 0;
  if (!tol) return null;
  for (let ini = 0; ini <= Math.min(8, L.length - 1); ini++) {
    if (ini > 0 && /[a-z0-9]/.test(L[ini - 1])) continue; /* só começa no início de uma palavra ("unidade" não contém o rótulo "idade") */
    const pedaco = L.slice(ini, ini + rotulo.length);
    if (pedaco.length >= rotulo.length - 1 && vzcLev(pedaco, rotulo) <= tol) return { pos: desloc + ini, fim: desloc + ini + rotulo.length };
  }
  return null;
}

/* Correções de digitação e de OCR comuns nas fichas (o original é guardado). */
const VZC_CORRECOES = [
  [/\bcer?bamaz[ae]p[ai]n[iae]?\b|\bcarbamazepin[ai]?\b|\bcarbamazapina\b/gi, "carbamazepina"], [/\brisperidon[ae]\b/gi, "risperidona"], [/\bfluox[ei]tin[ae]\b/gi, "fluoxetina"],
  [/\bhipocrad[ao]\b/gi, "hipocorada"], [/\bs[ií]ndrome de dow\b/gi, "síndrome de Down"], [/\bsindrome down\b/gi, "síndrome de Down"],
  [/\b(?:grande|alta) sinergia\b/gi, "alta energia cinética"], [/\b(?:grande|alta) cinergia\b/gi, "alta energia cinética"],
  [/\bem homeostasia\b/gi, "em hemostasia"], [/\bhemoestasia\b/gi, "hemostasia"], [/\boxigeni?oterapia\b/gi, "oxigenoterapia"],
  [/\badipodo\b/gi, "adiposo"], [/\bfaceis de dor\b/gi, "fácies de dor"], [/\bwhats?aa?p+\b/gi, "WhatsApp"], [/\bnev?urocirurgia\b/gi, "neurocirurgia"],
  [/\bneurologica\b(?=\s*$)/gi, "neurológica"], [/\bcercade\b/gi, "cerca de"], [/\bTEC\s*[><]+\s*<?\s*3\s*S\b/gi, "TEC < 3 s"], [/\binstituclonalizado\b/gi, "institucionalizado"]
];
const VZC_ABREV = [
  [/\bMEG\b/, "mau estado geral"], [/\bBEG\b/, "bom estado geral"], [/\bREG\b/, "regular estado geral"], [/\bAAA\b/, "acianótica, anictérica, afebril"],
  [/\bRCR\s*2T\b/i, "ritmo cardíaco regular em 2 tempos"], [/\bBNF\b/, "bulhas normofonéticas"], [/\bMV\s*\+\s*SRA\b/i, "murmúrio vesicular presente sem ruídos adventícios"],
  [/\bRHA\s*\+/i, "ruídos hidroaéreos presentes"], [/\bMIE\b/, "membro inferior esquerdo"], [/\bMID\b/, "membro inferior direito"], [/\bMSE\b/, "membro superior esquerdo"],
  [/\bMSD\b/, "membro superior direito"], [/\bATB\b/, "antibiótico"], [/\bTEC\b/, "tempo de enchimento capilar"], [/\bTCE\b/, "traumatismo cranioencefálico"]
];
function vzcCorrigir(texto) {
  let t = String(texto || ""); const mudancas = [];
  for (const [re, novo] of VZC_CORRECOES) t = t.replace(re, m => { if (vzcNorm(m) !== vzcNorm(novo)) mudancas.push(`${m} → ${novo}`); return novo; });
  return { texto: t, mudancas: [...new Set(mudancas)] };
}
function vzcAbreviacoes(texto) {
  return VZC_ABREV.filter(([re]) => re.test(texto)).map(([re, s]) => `${texto.match(re)[0].trim()} = ${s}`);
}

/* Rótulos de valor curto (linha). Ordem importa: o mais específico primeiro. */
const VZC_ROTULOS = [
  ["nascimento", ["data de nascimento"]], ["municipioPaciente", ["municipio do paciente"]], ["crmRegulador", ["crm regulador atual"]],
  ["medicoRegulador", ["medico regulador atual", "medico regulador"]], ["unidadeRegulacao", ["unidade de regulacao atual"]],
  ["unidadeSolicitante", ["unidade solicitante"]], ["medicoSolicitante", ["profissional solicitante"]], ["nomeMae", ["nome da mae"]],
  ["nomeSocial", ["nome social"]], ["nome", ["nome do paciente"]], ["municipio", ["municipio"]], ["idade", ["idade"]], ["sexo", ["sexo"]],
  ["hora", ["hora"]], ["crmSolicitante", ["crm"]], ["unidadeReceptora", ["unidade receptora"]], ["profissionalReceptor", ["profissional receptor"]],
  ["dataContato", ["data de contato"]], ["telefone", ["telefone"]], ["cns", ["cns"]], ["planoSaude", ["plano de saude"]], ["padCampo", ["pad"]],
  ["macro", ["macrorregiao"]], ["micro", ["microrregiao"]], ["outrosTel", ["outros telefones"]], ["data", ["data"]]
];
/* Cabeçalhos de blocos de texto livre e cabeçalhos que só encerram blocos. */
const VZC_BLOCOS = [
  ["historico", ["historico com data de inicio dos sintomas", "historico com data de inicio", "historico"]],
  ["outrasComorbidades", ["outras comorbidades"]], ["medicacoes", ["medicacoes referentes as comorbidades", "medicacoes em uso", "medicamentos em uso", "medicacoes de uso continuo"]],
  ["comorbidades", ["comorbidades"]], ["raioX", ["raio - x", "raio-x", "raio x"]], ["gasometria", ["gasometria arterial", "gasometria"]],
  ["resumo", ["resumo clinico"]], ["exameFisico", ["exame fisico"]], ["examesComplementares", ["exames complementares"]],
  ["conduta", ["conduta tomada", "conduta"]], ["dadosAdicionais", ["dados adicionais"]]
];
const VZC_FIM = ["arquivos", "dados do historico", "nenhum historico", "cid 1", "cid 2", "1o recurso", "1º recurso", "2o recurso", "2º recurso", "especialidade", "recursos solicitados",
  "unidade receptora", "data de contato", "profissional receptor", "dados clinicos", "ficha pediatria", "ficha adulto", "ficha obstetrica", "ficha neonatal", "impressao de ficha",
  "violencia domestica", "internacoes previas", "esta com tosse", "alergia a medicamentos", "sinais e sintomas de gravidade", "governo do", "about:blank", "suporte de oxigenacao",
  "descricao", "arquivo", "identificacao", "historico de recursos", "unidade de regulacao"];

/* Sinais vitais: rótulo do cabeçalho da tabela → campo e padrão do valor. */
const VZC_SV = [
  ["pa", ["p.a.", "p.a", "pa", "pressao arterial"], /(\d{2,3})\s*[x×X*]\s*(\d{2,3})/],
  ["fc", ["fc", "frequencia cardiaca"], /(\d{2,3})/], ["fr", ["fr", "frequencia respiratoria"], /(\d{1,3})/],
  ["glasgow", ["glasgow", "gcs"], /\b(1[0-5]|[3-9])\b/], ["spo2", ["sat.o2 aa", "sat.o2", "sat o2", "sato2", "spo2", "sat"], /(\d{2,3})/],
  ["temp", ["temperatura", "temp"], /(\d{2})[.,](\d{1,3})/], ["peso", ["peso"], /(\d{1,3})(?:[.,](\d{1,3}))?/]
];

function vzcPlausivel(campo, v) {
  const lim = { pas: [30, 260], pad: [15, 180], fc: [20, 260], fr: [4, 90], glasgow: [3, 15], spo2: [40, 100], temp: [30, 43], peso: [0.3, 350] }[campo];
  return !lim || (v >= lim[0] && v <= lim[1]);
}

function vzcExtrair(textoBruto) {
  const linhasO = String(textoBruto || "").replace(/\r/g, "").split("\n").map(l => l.replace(/\t/g, "    ").replace(/\s+$/, ""));
  const linhas = linhasO.filter(l => l.trim());
  const norm = linhas.map(vzcNorm);
  const F = {}; /* campo → { valor, original, conf, trecho } */
  const set = (campo, valor, conf, trecho, extra = {}) => {
    if (valor === null || valor === undefined || valor === "") return;
    const atual = F[campo];
    const peso = { certo: 2, provavel: 1 };
    if (atual && peso[atual.conf] >= peso[conf]) { if (String(atual.valor) !== String(valor)) (atual.alternativas ||= []).push(valor); return; }
    F[campo] = { valor, conf, trecho: vzcLimpa(trecho).slice(0, 200), ...extra };
  };
  const ehRotuloQualquer = n => VZC_ROTULOS.some(([, rs]) => rs.some(r => vzcAchaRotulo(n, r))) || VZC_BLOCOS.some(([, rs]) => rs.some(r => vzcAchaRotulo(n, r))) || VZC_FIM.some(r => vzcAchaRotulo(n, r)) || VZC_SV.some(([, rs]) => rs.some(r => new RegExp(`^\\W*${r.replace(/\./g, "\\.")}\\b`).test(n)));
  /* Segmentos de uma linha separados por 2+ espaços, com a coluna de início. */
  const segmentos = l => { const out = []; const re = /\S(?:.*?\S)?(?=\s{2,}|$)/g; let m; while ((m = re.exec(l))) out.push({ col: m.index, txt: m[0] }); return out; };

  /* 1) Rótulos de linha (um ou vários lado a lado). */
  for (let i = 0; i < linhas.length; i++) {
    const segs = segmentos(linhas[i]);
    const rotsLinha = [];
    for (const s of segs) {
      const sn = vzcNorm(s.txt);
      for (const [campo, rs] of VZC_ROTULOS) {
        const r = rs.find(x => { const a = vzcAchaRotulo(sn, x); return a && a.pos <= 2 && sn.replace(/[^a-z0-9 ]/g, "").trim().length <= x.length + 30; });
        if (!r) continue;
        if (campo === "data" && !/^\W*data\s*$/.test(sn) && !/^\W*data\s*[:\d]/.test(sn)) break;
        if (campo === "crmSolicitante" && /regulador/.test(sn)) break;
        const resto = s.txt.slice(vzcAchaRotulo(sn, r).fim).replace(/^[\s:.\-–]+/, "").trim();
        rotsLinha.push({ campo, col: s.col, resto, seg: s.txt });
        break;
      }
    }
    if (!rotsLinha.length) continue;
    /* valor na mesma linha */
    rotsLinha.filter(r => r.resto && r.resto.length > 1).forEach(r => set(r.campo, r.resto, "certo", r.seg));
    const semValor = rotsLinha.filter(r => !r.resto || r.resto.length <= 1);
    if (!semValor.length) continue;
    /* valores na(s) linha(s) seguinte(s): até achar uma que não seja rótulo */
    const j = i + 1;
    if (j >= linhas.length) continue;
    /* a linha de baixo é outro rótulo: este rótulo ficou vazio na ficha (não "puxa" o valor do vizinho) */
    if (segmentos(linhas[j]).every(s => ehRotuloQualquer(vzcNorm(s.txt)))) continue;
    const vals = segmentos(linhas[j]).filter(s => !ehRotuloQualquer(vzcNorm(s.txt)));
    if (!vals.length) continue;
    /* menos valores do que rótulos (o OCR perde a posição): campos que quase sempre vêm vazios cedem a vez */
    const RAROS = ["nomeSocial", "outrosTel", "planoSaude", "cns", "padCampo", "telefone"];
    if (vals.length < semValor.length && vals.length === semValor.filter(r => !RAROS.includes(r.campo)).length) {
      semValor.filter(r => !RAROS.includes(r.campo)).forEach((r, k) => set(r.campo, vals[k].txt, Math.abs(r.col - vals[k].col) <= 2 ? "certo" : "provavel", `${linhas[i].trim()} → ${linhas[j].trim()}`));
      continue;
    }
    if (semValor.length === 1 && rotsLinha.length === 1) {
      let v = vals.map(s => s.txt).join(" ");
      /* valores que continuam na linha de baixo (ex.: unidade solicitante em 2 linhas) */
      if (["unidadeSolicitante", "unidadeReceptora"].includes(semValor[0].campo) && linhas[j + 1] && !ehRotuloQualquer(norm[j + 1]) && /^[A-ZÀ-Ü0-9 \-]{4,}$/.test(linhas[j + 1].trim())) v += " " + linhas[j + 1].trim();
      set(semValor[0].campo, v, "certo", `${linhas[i].trim()} → ${linhas[j].trim()}`);
    } else {
      /* vários rótulos: cada valor vai para o rótulo de coluna mais próxima */
      for (const v of vals) {
        const alvo = rotsLinha.reduce((a, b) => Math.abs(b.col - v.col) < Math.abs(a.col - v.col) ? b : a);
        if (semValor.includes(alvo)) set(alvo.campo, v.txt, Math.abs(alvo.col - v.col) <= 2 ? "certo" : "provavel", `${linhas[i].trim()} → ${linhas[j].trim()}`);
      }
    }
  }

  /* 2) Sinais vitais: tabela (cabeçalho + valores alinhados) e, como reforço, varredura por unidade. */
  const sv = {};
  const addSV = (campo, valor, conf, trecho) => { if (!vzcPlausivel(campo, valor)) return; if (!sv[campo] || (sv[campo].conf === "provavel" && conf === "certo")) sv[campo] = { valor, conf, trecho }; else if (sv[campo].valor !== valor && conf === "certo" && sv[campo].conf === "certo") (sv[campo].alt ||= []).push(valor); };
  for (let i = 0; i < linhas.length - 1; i++) {
    const segs = segmentos(linhas[i]);
    const cab = [];
    for (const s of segs) {
      const sn = vzcNorm(s.txt).replace(/\s+/g, " ").trim();
      for (const [campo, rs, re] of VZC_SV) {
        const r = rs.find(x => sn === x || sn.startsWith(x + " ") || (x.length >= 6 && vzcLev(sn.slice(0, x.length), x) <= 1));
        if (r) { cab.push({ campo, col: s.col, re, txt: s.txt }); break; }
      }
    }
    if (cab.length < 2) continue;
    let j = i + 1; while (j < linhas.length && !/\d/.test(linhas[j])) j++;
    if (j >= linhas.length || j > i + 3) continue;
    const vals = segmentos(linhas[j]);
    for (const v of vals) {
      const alvo = cab.reduce((a, b) => Math.abs(b.col - v.col) < Math.abs(a.col - v.col) ? b : a);
      const m = v.txt.match(alvo.re); if (!m) continue;
      const tr = `${alvo.txt} → ${v.txt}`;
      if (alvo.campo === "pa") { addSV("pas", +m[1], "certo", tr); addSV("pad", +m[2], "certo", tr); }
      else if (alvo.campo === "temp") addSV("temp", +`${m[1]}.${m[2]}`, "certo", tr);
      else if (alvo.campo === "peso") addSV("peso", m[2] !== undefined ? +`${m[1]}.${m[2]}` : +m[1], "certo", tr);
      else addSV(alvo.campo, +m[1], "certo", tr);
    }
  }
  const tudo = linhas.join("\n"), tn = vzcNorm(tudo);
  const busca = (re, fn) => { const g = new RegExp(re.source, "g" + (re.flags.replace("g", ""))); let m; while ((m = g.exec(tn))) fn(m, tudo.substr(Math.max(0, m.index - 30), m[0].length + 60)); };
  busca(/\b(\d{2,3})\s*[x×*]\s*(\d{2,3})\s*mm\s*h\s*[gq9]/, (m, tr) => { addSV("pas", +m[1], "provavel", tr); addSV("pad", +m[2], "provavel", tr); });
  busca(/\b(\d{2,3})\s*(?:bpm|bom|bprn|bpn|bpm\))\b/, (m, tr) => addSV("fc", +m[1], "provavel", tr));
  busca(/\b(\d{1,2})\s*(?:rpm|irpm|ipm|mrm|r?pm)\b/, (m, tr) => addSV("fr", +m[1], "provavel", tr));
  busca(/\b(\d{2,3})\s*\(\s*%\s*\)/, (m, tr) => addSV("spo2", +m[1], "provavel", tr));
  busca(/\b(3\d|4[0-3])[.,](\d)\d{0,2}\s*[º°o]\s*c\b/, (m, tr) => addSV("temp", +`${m[1]}.${m[2]}`, "provavel", tr));
  busca(/\b(\d{1,3})[.,](\d{3})\s*kg\b/, (m, tr) => addSV("peso", +`${m[1]}.${m[2]}`, "provavel", tr));
  busca(/\bpeso\s*:?\s*(\d{1,3}(?:[.,]\d{1,3})?)\s*kg\b/, (m, tr) => addSV("peso", +m[1].replace(",", "."), "provavel", tr));
  busca(/\bglasgow\s*(?:de|:|=)?\s*(1[0-5]|[3-9])\b/, (m, tr) => addSV("glasgow", +m[1], "provavel", tr));
  busca(/\b(?:spo2|sat(?:uracao)?(?:\s*o2)?|so2)\s*:?\s*(?:de\s*)?(\d{2,3})\s*%\s*(aa\b|ar ambiente)?/, (m, tr) => { if (m[2] || !/mascara|cateter|venturi|l\/min|o2 /.test(tn.substr(m.index + m[0].length, 25))) { addSV("spo2", +m[1], "provavel", tr); if (m[2]) sv.spo2Aa = true; } });
  busca(/\b(?:t|tax|temp(?:eratura)?)\s*:?\s*(3\d|4[0-3])[.,](\d)\s*(?:[º°o]\s*c)?\b/, (m, tr) => addSV("temp", +`${m[1]}.${m[2]}`, "provavel", tr));
  busca(/\b(?:pa|pressao arterial)\s*:?\s*(\d{2,3})\s*[x×/]\s*(\d{2,3})\b/, (m, tr) => { addSV("pas", +m[1], "provavel", tr); addSV("pad", +m[2], "provavel", tr); });
  busca(/\bfc\s*:?\s*(\d{2,3})\b/, (m, tr) => addSV("fc", +m[1], "provavel", tr));
  busca(/\bfr\s*:?\s*(\d{1,2})\b/, (m, tr) => addSV("fr", +m[1], "provavel", tr));
  const spo2Aa = sv.spo2Aa; delete sv.spo2Aa;
  for (const [k, v] of Object.entries(sv)) set(k, v.valor, v.conf, v.trecho, v.alt ? { alternativas: v.alt } : {});
  if (spo2Aa) set("spo2Condicao", "ar ambiente (AA)", "certo", "SpO₂ …% AA");
  /* SpO2 do exame físico com suporte: "SAT 97% EM MASCARA 7L/MIN" (diferente da SpO2 da tabela "AA") */
  busca(/\bsat(?:uracao)?(?:\s*o2)?\s*:?\s*(\d{2,3})\s*%\s*(?:em\s+)?(mascara[^,.\n]{0,30}?|cateter[^,.\n]{0,25}?|ar ambiente|aa\b|venturi[^,.\n]{0,20}?)?\s*(\d{1,2}\s*l\s*\/?\s*min)?/, (m, tr) => set("spo2ExameFisico", `${m[1]}%${m[2] ? " em " + m[2].trim() : ""}${m[3] ? " " + m[3].replace(/\s+/g, "") : ""}`, "certo", tr));
  if (/sat\.?\s*o2\s*aa/.test(tn)) set("spo2Condicao", "ar ambiente (AA), segundo a tabela", "provavel", "SAT.O2 AA");

  /* 3) Datas, números e códigos. */
  busca(/\b(\d{1,3})\s*anos?\s*(\d{1,2})\s*mes(?:es)?\s*(\d{1,2})\s*dias?\b/, (m, tr) => set("idade", `${m[1]} anos ${m[2]} meses ${m[3]} dias`, "certo", tr));
  { const m = tudo.slice(0, 200).match(/(\d{2}\/\d{2}\/\d{4}),?\s+(\d{2}:\d{2})/); if (m) set("dataImpressao", `${m[1]} ${m[2]}`, "provavel", m[0]); }
  busca(/\b([a-z]{2}-\d{5,8}-\d{2})\b/, (m, tr) => set("ficha", m[1].toUpperCase(), "certo", tr));
  busca(/(\d{2}\/\d{2}\/\d{4})\s+(\d{2}:\d{2}(?::\d{2})?)\s*-\s*pad\b/, (m, tr) => { set("data", m[1], "certo", tr); set("hora", m[2], "certo", tr); });
  if (F.nascimento) { const m = String(F.nascimento.valor).match(/\d{2}\/\d{2}\/\d{4}/); if (m) F.nascimento.valor = m[0]; else delete F.nascimento; }
  if (F.data) { const m = String(F.data.valor).match(/\d{2}\/\d{2}\/\d{4}/); if (m) F.data.valor = m[0]; else delete F.data; }
  if (F.hora) { const m = String(F.hora.valor).match(/\d{1,2}:\d{2}(?::\d{2})?/); if (m) F.hora.valor = m[0]; else delete F.hora; }
  if (F.idade) { const m = vzcNorm(F.idade.valor).match(/(\d{1,3})\s*anos?(?:\s*(\d{1,2})\s*mes(?:es)?)?(?:\s*(\d{1,2})\s*dias?)?|(\d{1,2})\s*mes(?:es)?|(\d{1,2})\s*dias?/); if (m) F.idade.valor = F.idade.valor.match(/\d.*?(?:dias?|mes(?:es)?|anos?)(?:\s+\d+\s*(?:mes(?:es)?|dias?))*/i)?.[0] || F.idade.valor; else delete F.idade; }
  for (const k of ["cns", "planoSaude", "nomeSocial", "outrosTel"]) if (F[k] && /anos|meses|dias|nao informado/i.test(vzcNorm(F[k].valor)) && k !== "planoSaude") delete F[k];
  if (F.cns && !/\d{6,}/.test(String(F.cns.valor).replace(/\s/g, ""))) delete F.cns;
  for (const k of ["unidadeReceptora", "unidadeSolicitante", "medicoSolicitante", "nome", "nomeMae", "medicoRegulador"]) if (F[k]) {
    /* tira pedaços que são rótulos mal lidos ("Profissinnal Dacanta" = Profissional Receptor) */
    const v = String(F[k].valor).split(/\s{2,}|(?=\bprofiss)|(?=\bdata de contato)/i).filter(p => !/^(profis|data de cont|crm)/i.test(vzcNorm(p).trim()) && vzcLev(vzcNorm(p).trim().split(" ")[0] || "", "profissional") > 3).join(" ").replace(/[,;:]+$/, "").trim();
    if ((v.match(/[A-Za-zÀ-ú]/g) || []).length < 4) delete F[k]; else F[k].valor = v;
  }
  if (F.sexo) { const v = vzcNorm(F.sexo.valor); if (/^f|femin/.test(v)) F.sexo.valor = "F"; else if (/^m|mascul/.test(v)) F.sexo.valor = "M"; else delete F.sexo; }
  if (!F.idade) busca(/\b(\d{1,3})\s*anos?\s*(?:de idade)?\b(?!\s*(?:atras|antes))/, (m, tr) => { if (+m[1] <= 110 && !/\b(ha|a|por|durante|de)\s*$/.test(tn.slice(Math.max(0, m.index - 8), m.index))) set("idade", `${m[1]} anos`, "provavel", tr); });
  if (!F.sexo) busca(/\bsexo\s*:?\s*(feminino|masculino)\b/, (m, tr) => set("sexo", m[1] === "feminino" ? "F" : "M", "certo", tr));
  if (!F.sexo) { const f = /\b(portadora|paciente do sexo feminino|gestante|puerpera|menina|ela |idosa|gravida|utero|ovario|mama)\b/.test(tn), mm = /\b(portador|paciente do sexo masculino|menino|idoso|prostata|prostatico|testicul)\b/.test(tn); if (f !== mm) set("sexo", f ? "F" : "M", "provavel", "texto: termos " + (f ? "femininos (ex.: portadora, útero, mama)" : "masculinos (ex.: portador, próstata)")); }
  for (const k of ["crmSolicitante", "crmRegulador"]) if (F[k]) { const m = String(F[k].valor).match(/\d{3,7}/); if (m) F[k].valor = m[0]; else delete F[k]; }

  /* 4) Perguntas sim/não. */
  const simNao = (campo, re) => busca(re, (m, tr) => set(campo, /^s/.test(m[1]) ? "SIM" : "NÃO", "certo", tr));
  simNao("alergiaMed", /alergia a medicamentos\??\s*:?\s*(sim|nao)/); simNao("gravidadeUTI", /justificar\s+internacao\s+em\s+uti\??\s*:?\s*(sim|nao)/);
  simNao("violencia", /violencia domestica\s*:?\s*(sim|nao)/); simNao("abusoSexual", /abuso sexual\s*:?\s*(sim|nao)/);
  simNao("internacoesPrevias", /internacoes previas\??\s*:?\s*(sim|nao)/); simNao("tosse", /esta com tosse\??\s*:?\s*(sim|nao)/);
  busca(/alergia a medicamentos\??\s*:?\s*sim[\s,:-]*([^\n]{3,80})/, (m) => set("alergiaQual", tudo.substr(m.index + m[0].indexOf(m[1]), m[1].length).trim(), "certo", m[0]));
  busca(/suporte de oxigenacao em uso\s*:?\s*([^\n]{3,60})/, (m, tr) => set("suporteO2", vzcLimpa(tudo.substr(m.index + m[0].indexOf(m[1]), m[1].length)), "certo", tr));

  /* 5) Blocos de texto livre. */
  const blocos = {};
  let atual = null;
  const ruido = l => { const s = l.replace(/[^A-Za-zÀ-ú0-9]/g, ""); const palavras = (l.match(/[A-Za-zÀ-ú]{3,}/g) || []).length; return s.length < 4 || palavras < 2 && !/\d/.test(l) || s.length / Math.max(1, l.replace(/\s/g, "").length) < 0.6; };
  const cabBloco = sn => { for (const [campo, rs] of VZC_BLOCOS) for (const r of rs) { const a = vzcAchaRotulo(sn, r); if (a && a.pos <= 8 && sn.slice(a.fim).replace(/[^a-z0-9]/g, "").length <= 30) return campo; } return null; };
  let colunas = null; /* dois blocos lado a lado (ex.: "Medicações ...    RAIO - X") */
  for (let i = 0; i < linhas.length; i++) {
    const n = norm[i];
    const segsL = segmentos(linhas[i]);
    if (segsL.length >= 2) {
      const cabs = segsL.map(sg => ({ col: sg.col, campo: cabBloco(vzcNorm(sg.txt)) }));
      if (cabs.filter(c => c.campo).length >= 2) { colunas = cabs.filter(c => c.campo); colunas.forEach(c => blocos[c.campo] ||= []); atual = null; continue; }
    }
    if (colunas) {
      const fimCol = cabBloco(n) || VZC_FIM.some(r => { const a = vzcAchaRotulo(n, r); return a && a.pos <= 8; });
      if (!fimCol) { for (const sg of segsL) { if (ruido(sg.txt)) continue; const alvo = colunas.reduce((x, y) => Math.abs(y.col - sg.col) < Math.abs(x.col - sg.col) ? y : x); blocos[alvo.campo].push(vzcLimpa(sg.txt)); } continue; }
      colunas = null;
    }
    let achou = null, fimRot = 0;
    for (const [campo, rs] of VZC_BLOCOS) {
      for (const r of rs) { const a = vzcAchaRotulo(n, r); if (a && a.pos <= 8) { const resto = n.slice(a.fim).replace(/[^a-z0-9]/g, ""); if (resto.length <= 30 || /^[\s:]/.test(n.slice(a.fim))) { achou = campo; fimRot = a.fim; } break; } }
      if (achou) break;
    }
    if (achou) {
      atual = achou; blocos[atual] ||= [];
      const resto = linhas[i].slice(fimRot).replace(/^[\s:—–\-|>]+/, "").replace(/[—–\-]{3,}.*$/, "").trim();
      if (resto.length > 3 && !ruido(resto) && /[A-Za-zÀ-ú]{4,}/.test(resto)) blocos[atual].push(resto);
      continue;
    }
    if (VZC_FIM.some(r => { const a = vzcAchaRotulo(n, r); return a && a.pos <= 8; }) || /^\d{2}\/\d{2}\/\d{4},\s*\d{2}[:\-]\d{2}/.test(n) || /^\s*\d\s*\/\s*\d\s*$/.test(n)) { atual = null; continue; }
    if (VZC_ROTULOS.some(([c, rs]) => rs.some(r => { const a = vzcAchaRotulo(n, r); return a && a.pos <= 2 && n.length < r.length + 40; })) && atual !== "dadosAdicionais") { atual = null; continue; }
    if (atual && !ruido(linhas[i])) blocos[atual].push(vzcLimpa(linhas[i]));
  }
  for (const [campo, arr] of Object.entries(blocos)) {
    /* remove trechos repetidos (fichas repetem histórico no resumo e cortam frases na quebra de página) */
    const vistos = []; const linhasUnicas = arr.filter(l => { const k = vzcNorm(l).replace(/[^a-z0-9]/g, ""); if (k.length < 3 || vistos.some(v => v.includes(k) || k.includes(v) && v.length > 20)) return false; vistos.push(k); return true; });
    const limpaIni = l => l.replace(/^[^A-Za-zÀ-ú0-9\[(]+/, "").replace(/^[a-zà-ú]{1,2}\s+(?=[A-ZÀ-Ü]{2})/, "").replace(/^B(?=N[ÃA]O\b)/, "");
    let partes = linhasUnicas.map(limpaIni).filter(Boolean);
    /* RAIO-X fica ao lado de "Medicações" na ficha: o OCR mistura as colunas */
    if (campo === "medicacoes") { const rx = partes.filter(l => /^n[aã]o realiz/i.test(l) || /instabilidade/i.test(l)); if (rx.length) { partes = partes.filter(l => !rx.includes(l)); (blocos.raioX ||= []).push(...rx); } }
    if (campo === "comorbidades") partes = partes.map(l => l.replace(/-?\s*outras comorbidades/i, "").replace(/^[\[\-\s]+/, "").replace(/\s*-\s*/g, ", ").replace(/,\s*$/, "")).filter(Boolean);
    let txt = partes.join(" ").replace(/\s+/g, " ").trim();
    /* letras soltas minúsculas no meio de texto em CAIXA ALTA são lixo do OCR (bordas, sombras) */
    if ((txt.match(/[A-ZÀ-Ü]/g) || []).length > 3 * (txt.match(/[a-zà-ü]/g) || []).length) txt = txt.replace(/(^|\s)[a-z](?=\s|$)/g, "$1").replace(/\s+[^\sA-Za-zÀ-ú0-9]{1,2}$/, "").replace(/,{2,}/g, ",").replace(/\s+/g, " ").trim();
    if (txt) set(campo, txt, "certo", `Bloco "${campo}"`);
  }
  if (blocos.raioX && !F.raioX) { const t = blocos.raioX.map(l => l.replace(/^[^A-Za-zÀ-ú0-9]+/, "").replace(/^B(?=N[ÃA]O\b)/, "")).join(" ").trim(); if (t) set("raioX", t, "provavel", "Coluna RAIO-X (misturada com Medicações no OCR)"); }
  /* Raio-X / gasometria / exames: "NÃO REALIZADOS..." vira exame não feito. */
  /* Medicação e comorbidade às vezes vêm só em "Dados clínicos" livres. */

  /* 6) Dados adicionais: mensagens do regulador, vaga liberada e destino. */
  const msgs = [];
  { const g = /\[(\d{2}\/\d{2}\/\d{4})\s*(?:as|às)\s*(\d{2}:\d{2})\s*por\s*([^\]]+)\]\s*([\s\S]*?)(?=\[\d{2}\/\d{2}\/\d{4}\s*(?:as|às)|\n\s*(?:arquivos?|descricao|nenhum historico|cid\s*1)\b|$)/gi; let m;
    while ((m = g.exec(tudo))) msgs.push({ data: m[1], hora: m[2], autor: vzcLimpa(m[3]), texto: vzcLimpa(m[4]).slice(0, 400) }); }
  if (msgs.length) set("mensagens", msgs, "certo", `${msgs.length} mensagem(ns) do regulador`);
  for (const ms of msgs) {
    const t = vzcNorm(ms.texto);
    if (/vaga\s+(liberada|autorizada|concedida|aceita)|aceito|aceite/.test(t)) {
      set("vagaLiberada", `Sim — ${ms.data} ${ms.hora}`, "certo", ms.texto);
      const d = ms.texto.match(/informo\s+(?:o\s+|a\s+)?(.+?)\s*(?:\(|\bvia\b|\bsobre\b)/i) || ms.texto.match(/(hospital[^.,;()]{3,60})/i);
      if (d) set("destino", vzcLimpa(d[1]), "certo", ms.texto);
    }
    const md = ms.texto.match(/\b(?:dr\.?|dra\.?)\s*([A-ZÀ-Üa-zà-ü .]{5,60}?)\s*crm\s*:?\s*(\d{3,7})/i);
    if (md) set("medicoTransporte", `${vzcLimpa(md[1])} — CRM ${md[2]}`, "provavel", ms.texto);
    if (!F.destino) { const h = ms.texto.match(/(hospital (?:da |de |do )?[A-ZÀ-Üa-zà-ü ]{3,40}?)(?:\s+sobre|\s+via|[.,;]|$)/i); if (h && /encaminhamento|vaga|referencia/.test(t)) set("destino", vzcLimpa(h[1]), "provavel", ms.texto); }
  }

  /* 7) CID, recurso, especialidade, justificativa e prioridade. */
  busca(/cid\s*1?\s*\n?\s*[-:]?\s*([a-z]?\s*\d{2,3}[.,]?\d?)\s*-\s*([a-z][a-z ]{3,60})/, (m) => {
    const orig = tudo.substr(m.index + m[0].indexOf(m[1]), m[0].length - m[0].indexOf(m[1])).split("\n")[0].trim();
    const cod = m[1].replace(/\s/g, "").toUpperCase();
    set("cid", vzcLimpa(orig), /^[A-Z]\d{2}/.test(cod) ? "certo" : "provavel", orig);
  });
  if (!F.cid) busca(/\b([a-z]?\d{2,3})\s*-\s*(concussao|traumatismo|fratura|contusao|hemorragia|hematoma|ferimento|politraumatismo|[a-z]{6,}\s+[a-z]{4,})[a-z ]{0,40}/, (m) => {
    const orig = tudo.substr(m.index, m[0].length).trim(); if (/cid|recurso|especialidade/.test(vzcNorm(tudo.substr(Math.max(0, m.index - 80), 80)))) set("cid", vzcLimpa(orig), /^[a-z]\d{2}/.test(m[1]) ? "certo" : "provavel", orig);
  });
  if (!F.cid) {
    /* código parcialmente ilegível (dedo, dobra, corte): usa o nome escrito e indica o código da CID-10 correspondente, marcado como "provável" */
    const CID_NOMES = [["concussao cerebral", "S06.0"], ["edema cerebral traumatico", "S06.1"], ["traumatismo cerebral difuso", "S06.2"], ["hemorragia epidural", "S06.4"], ["hemorragia subdural", "S06.5"],
      ["hemorragia subaracnoide traumatica", "S06.6"], ["traumatismo intracraniano", "S06.9"], ["fratura do cranio", "S02.9"], ["fratura do femur", "S72.9"], ["fratura da perna", "S82.9"],
      ["politraumatismo", "T07"], ["traumatismos multiplos", "T07"], ["avc isquemico", "I63.9"], ["infarto cerebral", "I63.9"], ["hemorragia intracerebral", "I61.9"], ["infarto agudo do miocardio", "I21.9"],
      ["sepse", "A41.9"], ["choque septico", "R57.2"], ["estado de mal epileptico", "G41.9"], ["queimadura", "T30.0"], ["apendicite aguda", "K35.8"]];
    for (let i = 0; i < linhas.length; i++) {
      const m = norm[i].match(/^\W*([a-z]?\s?\d{1,3}(?:\.\d)?)\s*-\s*([a-z][a-z ]{5,60})/); if (!m) continue;
      const nome = m[2].trim(); const hit = CID_NOMES.find(([n]) => nome.startsWith(n) || vzcLev(nome.slice(0, n.length), n) <= 2);
      if (!hit) continue;
      const legivel = /^[a-z]\d{2}/.test(m[1].replace(/\s/g, ""));
      set("cid", `${legivel ? m[1].replace(/\s/g, "").toUpperCase() : hit[1]} - ${linhas[i].replace(/^[^A-Za-zÀ-ú0-9]+/, "").replace(/^[A-Z]?\s?\d{1,3}(?:\.\d)?\s*-\s*/, "").trim()}`, "provavel", linhas[i].trim(),
        legivel ? {} : { obs: `Código lido "${m[1]}" (incompleto). Pelo nome, CID-10 ${hit[1]} — conferir na ficha.` });
      break;
    }
  }
  const ESPEC = ["neurocirurgia", "ortopedia", "cirurgia geral", "cirurgia pediatrica", "uti pediatrica", "uti adulto", "uti neonatal", "cardiologia", "hemodinamica", "obstetricia", "neurologia", "pediatria", "clinica medica", "cirurgia vascular", "cirurgia toracica", "queimados", "nefrologia", "psiquiatria", "oncologia", "infectologia", "urologia", "oftalmologia", "otorrinolaringologia", "bucomaxilofacial", "cirurgia plastica"];
  busca(/especialidade\s*[-:]\s*([a-z ]{4,40})/, (m, tr) => {
    const bruto = m[1].trim(); const best = ESPEC.map(e => [e, vzcLev(bruto.slice(0, e.length + 1).trim(), e)]).sort((a, b) => a[1] - b[1])[0];
    set("especialidade", best[1] <= 3 ? best[0].replace(/\b\w/g, c => c.toUpperCase()) : bruto.toUpperCase(), best[1] === 0 ? "certo" : "provavel", tr, best[1] > 0 && best[1] <= 3 ? { original: bruto.toUpperCase() } : {});
  });
  busca(/(?:2o|2º)?\s*recurso[\s\S]{0,40}?exame\s*[-:]\s*([a-z ]{4,50})/, (m, tr) => set("recursoExame", vzcLimpa(m[1]).toUpperCase(), "certo", tr));
  if (!F.recursoExame) busca(/\b(tomografia computadorizada|ressonancia magnetica|angiotomografia|tc de cranio)\b/, (m, tr) => set("recursoExame", m[1].toUpperCase(), "provavel", tr));
  busca(/(?:classificacao de atendimento|prioridade)\s*:?\s*(\d\.\d)?\s*-?\s*(resolver em[^\n]{3,30})?/, (m, tr) => { if (m[1] || m[2]) set("prioridade", vzcLimpa(`${m[1] || ""} ${m[2] ? "- " + m[2] : ""}`), "certo", tr); });
  if (!F.prioridade) busca(/\b(\d\.\d)\s*-\s*(resolver em [^\n]{3,30})/, (m, tr) => set("prioridade", `${m[1]} - ${m[2]}`, "provavel", tr));
  busca(/([^\n]{0,40}(?:sinais de|necessit|apos trauma)[^\n]{10,160})/, (m, tr) => { if (/tce|trauma|avaliacao|necessit/.test(m[1]) && !F.justificativa) set("justificativa", vzcLimpa(tudo.substr(m.index, m[1].length)), "provavel", tr); });

  /* 8) Correções e abreviações nos textos livres (o original fica guardado). */
  for (const k of ["historico", "resumo", "exameFisico", "conduta", "comorbidades", "outrasComorbidades", "medicacoes", "raioX", "gasometria", "examesComplementares", "justificativa"]) {
    if (!F[k]) continue;
    const c = vzcCorrigir(F[k].valor);
    if (c.mudancas.length) { F[k].original = F[k].valor; F[k].valor = c.texto; F[k].correcoes = c.mudancas; }
    const ab = vzcAbreviacoes(F[k].valor); if (ab.length) F[k].abreviacoes = ab;
  }
  /* Nomes de remédios reconhecidos. */
  if (F.medicacoes) F.medicacoes.lista = F.medicacoes.valor.split(/[,;/+]| e /i).map(x => x.trim()).filter(x => x.length > 2);
  return { campos: F, linhas: linhas.length, texto: tudo };
}

/* Só o essencial para o plano: nome, idade, sexo, sinais vitais, peso, medicações em uso, comorbidades e
   história clínica (um texto só). Medicações e comorbidades que só aparecem dentro da história são puxadas de lá. */
const VZC_COMORB = [[/\benfisema\b/, "enfisema pulmonar"], [/\bdpoc\b|doenca pulmonar obstrutiva/, "DPOC"], [/\basma\b/, "asma"], [/\bcirrose\b|hepatopat/, "cirrose hepática"],
  [/\b(ca|cancer|neoplasia|carcinoma|tumor)\b[^/.,;]{0,30}/, null], [/metasta/, "metástase"], [/\bhas\b|hipertens(ao|o) arterial|hipertens[ao]\b/, "hipertensão arterial"], [/\bdm\b|diabet/, "diabetes"],
  [/insuficiencia cardiaca|\bicc\b|\bic\b/, "insuficiência cardíaca"], [/\bdrc\b|insuficiencia renal|doenca renal cronica|dialise|hemodialise/, "doença renal crônica"], [/\bavc\b|\bave\b|acidente vascular/, "AVC prévio"],
  [/epilep/, "epilepsia"], [/obesi/, "obesidade"], [/sindrome de dow|\bdown\b|trissomia/, "síndrome de Down"], [/autis/, "autismo"], [/cardiopat/, "cardiopatia"], [/\bhiv\b|aids/, "HIV"],
  [/fibrilacao atrial|\bfa\b/, "fibrilação atrial"], [/coronariopat|\biam\b previo|infarto previo/, "doença coronariana"], [/demencia|alzheimer/, "demência"], [/etilis/, "etilismo"], [/tabagis/, "tabagismo"], [/gestante|gravidez|gestacao/, "gestação"]];
function vzcEssenciais(F, textoBruto = "") {
  const E = {};
  const pega = (k, nk = k) => { if (F[k]) E[nk] = { ...F[k] }; };
  ["nome", "nascimento", "data", "dataImpressao", "mensagens", "idade", "sexo", "peso", "pas", "pad", "fc", "fr", "glasgow", "spo2", "spo2Condicao", "temp", "alergiaMed", "alergiaQual"].forEach(k => pega(k));
  /* história clínica = histórico (ou resumo) + exame físico + conduta, sem repetir */
  const partes = [];
  const add = (txt, rot) => { if (!txt) return; const n = vzcNorm(txt).replace(/[^a-z0-9]/g, ""); if (partes.some(p => vzcNorm(p).replace(/[^a-z0-9]/g, "").includes(n.slice(0, 80)))) return; partes.push(rot ? `${rot}: ${txt}` : txt); };
  const h = F.historico && F.historico.valor, r = F.resumo && F.resumo.valor;
  add(h && r ? (String(r).length > String(h).length ? r : h) : h || r);
  add(F.exameFisico && F.exameFisico.valor, "Exame físico");
  add(F.examesComplementares && F.examesComplementares.valor, "Exames");
  add(F.conduta && F.conduta.valor, "Conduta");
  if (!partes.length && String(textoBruto).trim()) {
    /* sem seções reconhecidas (texto colado solto): o texto todo é a história, sem as linhas de rótulos */
    const livre = String(textoBruto).split("\n").map(l => l.trim()).filter(l => l && !/^(nome|data de nascimento|idade|sexo|peso|p\.?a\.?|fc|fr|glasgow|sat|temperatura)\b/i.test(l) && (l.match(/[A-Za-zÀ-ú]{3,}/g) || []).length >= 3).join(" ");
    if (livre) { const c = vzcCorrigir(livre); partes.push(c.texto); }
  }
  if (partes.length) E.historico = { valor: partes.join(" / "), conf: "certo", trecho: "Histórico / resumo / exame físico / conduta da ficha" };
  const hist = vzcNorm(partes.join(" "));
  /* medicações em uso */
  if (F.medicacoes) E.medicacoes = { ...F.medicacoes };
  else {
    const m = hist.match(/\b(?:muc|medicac(?:ao|oes) (?:de )?uso continuo|uso continuo|em uso de|faz uso de|usa)\s*:?\s*([^/\n]{3,120}?)(?=\s*\/|\s*\n|\.\s|$)/);
    if (m && !/^nega|^nenhum|^sem\b/.test(m[1].trim())) { const c = vzcCorrigir(m[1].trim()); E.medicacoes = { valor: c.texto, conf: "provavel", trecho: `da história: "${m[0].trim().slice(0, 100)}"` }; }
  }
  /* comorbidades */
  const comorb = [F.comorbidades && F.comorbidades.valor, F.outrasComorbidades && F.outrasComorbidades.valor].filter(Boolean).join(", ");
  const achadas = [];
  const ORGAO = { prostata: "próstata", pulmao: "pulmão", figado: "fígado", utero: "útero", estomago: "estômago", pancreas: "pâncreas", colon: "cólon", mama: "mama", reto: "reto", bexiga: "bexiga", rim: "rim", ovario: "ovário", esofago: "esôfago", tireoide: "tireoide", cerebro: "cérebro", pele: "pele", colo: "colo do útero" };
  for (const [re, nome] of VZC_COMORB) {
    const m = hist.match(re); if (!m) continue;
    if (nome === "metástase") { const mm = hist.match(/metasta\w*\s*(?:para|em|na|no|de)?\s*(?:a\s+|o\s+)?([a-z]+(?:\s+(?:lombar|toracica|cervical|hepatica|ossea|pulmonar|cerebral))?)/); achadas.push(mm && mm[1] && !/^(com|e|sem)$/.test(mm[1]) ? `metástase em ${mm[1]}` : "metástase"); continue; }
    if (nome) { achadas.push(nome); continue; }
    const mc = hist.match(/\b(?:ca|cancer|neoplasia|carcinoma|tumor)\s*(?:maligno\s*)?(?:de|da|do)?\s*([a-z]+)/);
    achadas.push(mc && ORGAO[mc[1]] ? `câncer de ${ORGAO[mc[1]]}` : "câncer");
  }
  if (comorb) E.comorbidades = { valor: comorb, conf: "certo", trecho: "campos Comorbidades da ficha" };
  else if (achadas.length) E.comorbidades = { valor: [...new Set(achadas)].join(", "), conf: "provavel", trecho: "termos encontrados na história clínica" };
  return E;
}

/* Idade a partir do nascimento, na data da ficha. */
function vzcIdade(nascimento, dataRef) {
  const p = s => { const m = String(s || "").match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; };
  const n = p(nascimento), h = p(dataRef) || new Date();
  if (!n || n > h) return null;
  let a = h.getFullYear() - n.getFullYear(), m = h.getMonth() - n.getMonth(), d = h.getDate() - n.getDate();
  if (d < 0) { m--; d += new Date(h.getFullYear(), h.getMonth(), 0).getDate(); }
  if (m < 0) { a--; m += 12; }
  return { anos: a, meses: m, dias: d, decimal: a + m / 12 + d / 365.25, texto: `${a} anos ${m} meses ${d} dias` };
}

if (typeof module !== "undefined") module.exports = { vzcExtrair, vzcEssenciais, vzcIdade, vzcCorrigir, vzcAbreviacoes, vzcLev, vzcNorm };
