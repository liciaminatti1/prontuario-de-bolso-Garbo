/* Aba Pré-natal (rota #prenatal): busca no material, idade gestacional e ações por IG, estratificação de risco
   (MS 2022) e guia completo (síntese do curso IFF/Fiocruz + MS). Dados da gestante só na memória desta aba. */

const PN_ABAS = [["gestante", "Gestante (IG e condutas)"], ["risco", "Estratificação de risco"], ["guia", "Guia do pré-natal"]];
const PN_FICHAS_SECAO = {
  0: ["prenatal-baixo-risco"], 1: ["diagnostico-gestacao", "exames-prenatal", "prenatal-baixo-risco"], 2: ["prenatal-baixo-risco"],
  3: ["suplementacao-gestacao", "vacinacao-gestacao"], 4: ["prenatal-baixo-risco", "obesidade"], 5: ["nauseas-vomitos-gestacao"],
  6: ["vaginose-bacteriana", "candidiase-vulvovaginal", "tricomoniase", "vulvovaginites", "cervicite-uretrite"],
  7: ["sifilis", "itu-gestante", "hiv-gestacao", "hepatite-b-gestacao", "toxoplasmose-gestacao", "dengue", "malaria"],
  8: ["hipertensao-gestacao"], 9: ["diabetes-gestacao"], 10: ["anemia-gestacao"], 11: ["tireoide-gestacao"],
  12: ["vitalidade-fetal", "restricao-crescimento-fetal"], 13: ["trabalho-parto-prematuro"],
  14: ["gestante-na-urgencia", "abortamento", "gravidez-ectopica", "sangramento-segunda-metade", "rotura-membranas", "hipertensao-gestacao"],
  15: ["depressao-ansiedade", "transtornos-puerperais", "violencia-sexual", "uso-alcool"], 16: ["anticoncepcao"],
  17: ["consulta-puerperal", "mastite", "amamentacao-problemas", "infeccao-puerperal", "sepse-materna"]
};
let PN_ESTADO = { aba: "gestante", dum: "", usgData: "", usgSem: "", usgDias: "", risco: [], busca: "" };
let PN_TRECHOS = null, PN_SECOES = null;
const pnIndice = () => {
  if (!PN_TRECHOS) { PN_TRECHOS = pnTrechos(PN_MATERIAL); PN_SECOES = pnSecoes(PN_MATERIAL); }
  return PN_TRECHOS;
};
const pnNumSecao = titulo => { const m = String(titulo).match(/^(\d+)\./); return m ? +m[1] : 0; };
const pnFichasDe = ids => (ids || []).map(id => typeof fichaPorId === "function" ? fichaPorId(id) : null).filter(Boolean);
const pnChipsFichas = ids => { const fs = pnFichasDe(ids); return fs.length ? `<div class="hp-chips pn-fichas">${fs.map(f => `<a class="cchip" href="#${f.id}">${esc(f.titulo)}</a>`).join("")}</div>` : ""; };

function telaPrenatal(aba) {
  if (aba) PN_ESTADO.aba = aba;
  const e = PN_ESTADO, k = PN_ABAS.some(a => a[0] === e.aba) ? e.aba : "gestante";
  pnIndice();
  $app.innerHTML = `<div class="view prenatal">
    <div class="f-head"><h2>Pré-natal na APS</h2><p>Como no SUS: captação, calendário, exames por trimestre, estratificação de risco (MS 2022), suplementação, vacinas e condutas. Baseado nas diretrizes do Ministério da Saúde e na síntese do curso Cuidado Pré-natal na APS (IFF/Fiocruz).</p></div>
    <section class="vz-card pn-busca">
      <form id="pn-form-busca" autocomplete="off" role="search">
        <label class="campo largo" for="pn-q"><span>Pergunte ou pesquise no material do pré-natal</span>
          <span class="pn-busca-linha"><input id="pn-q" type="search" value="${esc(e.busca)}" placeholder="Ex.: dose do sulfato de magnésio · sífilis tratamento · TOTG · vacina dTpa"><button class="seg" type="submit">${ic("busca")} Buscar</button></span></label>
      </form>
      <div id="pn-res" aria-live="polite"></div>
    </section>
    <nav class="tabs ex-tabs" role="tablist">${PN_ABAS.map(([c, n]) => `<button role="tab" data-pntab="${c}" aria-selected="${c === k}">${n}</button>`).join("")}</nav>
    <div id="pn-conteudo">${({ gestante: pnAbaGestante, risco: pnAbaRisco, guia: pnAbaGuia })[k]()}</div>
    <p class="disclaimer">Apoio à decisão. Trechos marcados <span class="pn-compl">COMPL</span> foram completados com protocolos oficiais (MS 2022, PCDT): conferir na versão vigente. Registre condutas no prontuário e na Caderneta da Gestante.</p>
  </div>`;
  $app.querySelectorAll("[data-pntab]").forEach(b => b.onclick = () => { PN_ESTADO.aba = b.dataset.pntab; telaPrenatal(); });
  document.getElementById("pn-form-busca").onsubmit = ev => { ev.preventDefault(); pnMostrarBusca(); };
  document.getElementById("pn-q").addEventListener("input", ev => { PN_ESTADO.busca = ev.target.value; clearTimeout(pnMostrarBusca.t); pnMostrarBusca.t = setTimeout(pnMostrarBusca, 300); });
  if (e.busca.trim()) pnMostrarBusca();
  ({ gestante: pnLigarGestante, risco: pnLigarRisco, guia: pnLigarGuia })[k]();
  ligarCopias();
  if (location.hash.includes("~")) { const alvo = document.getElementById(location.hash.split("~")[1]); if (alvo) { alvo.open = true; alvo.scrollIntoView(); } }
}

/* ---------- busca ---------- */
function pnMostrarBusca() {
  const q = (document.getElementById("pn-q") || {}).value || "";
  PN_ESTADO.busca = q;
  const $r = document.getElementById("pn-res"); if (!$r) return;
  if (!q.trim()) { $r.innerHTML = ""; return; }
  const { termos, res } = pnBuscar(pnIndice(), q, 6);
  /* Fichas clínicas de obstetrícia que combinam com a pergunta. */
  const fichas = typeof FICHAS !== "undefined" ? FICHAS.filter(f => f.especialidade === "ginecologia-obstetricia" || Object.values(PN_FICHAS_SECAO).flat().includes(f.id)).map(f => {
    const txt = pnNorm(`${f.titulo} ${f.palavrasChave || ""}`); let p = 0;
    termos.forEach((t, i) => { if (txt.includes(t)) p += i < termos.length ? 2 : 1; }); return { f, p };
  }).filter(x => x.p >= 2).sort((a, b) => b.p - a.p).slice(0, 4) : [];
  if (!res.length && !fichas.length) { $r.innerHTML = `<p class="empty">Nada encontrado para “${esc(q)}”. Tente outras palavras (ex.: o nome do exame, do remédio ou da condição).</p>`; return; }
  $r.innerHTML = `${res.length ? `<p class="note">${res.length} trecho${res.length > 1 ? "s" : ""} do material, do mais relevante para o menos:</p>` : ""}
    ${res.map(({ tr }, i) => `<article class="pn-achado ${i === 0 ? "pn-top" : ""}">
      <header><b>${esc(tr.secao.replace(/\*+/g, ""))}</b>${tr.sub ? ` › ${esc(tr.sub.replace(/\*+/g, ""))}` : ""}<a class="link-btn" href="#prenatal~${tr.secaoId}" data-pnir="${tr.secaoId}">ver seção →</a></header>
      <div class="pn-md">${pnDestacar(pnMarkdown(tr.md), termos)}</div>
    </article>`).join("")}
    ${fichas.length ? `<p class="note">Fichas clínicas relacionadas:</p><div class="hp-chips">${fichas.map(({ f }) => `<a class="cchip" href="#${f.id}">${esc(f.titulo)}</a>`).join("")}</div>` : ""}`;
  $r.querySelectorAll("[data-pnir]").forEach(a => a.onclick = ev => {
    ev.preventDefault(); PN_ESTADO.aba = "guia"; telaPrenatal();
    const d = document.getElementById(a.dataset.pnir); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth" }); }
  });
}

/* ---------- gestante: IG, DPP e ações ---------- */
function pnAbaGestante() {
  const e = PN_ESTADO;
  return `<section class="vz-card"><h3>Idade gestacional e DPP</h3>
      <div class="form-doc pn-ig">
        <label class="campo"><span>DUM</span><input type="date" id="pn-dum" value="${esc(e.dum)}"></label>
        <label class="campo"><span>Data da USG</span><input type="date" id="pn-usg-data" value="${esc(e.usgData)}"></label>
        <label class="campo"><span>IG na USG</span><span class="vz-dupla"><input id="pn-usg-sem" inputmode="numeric" placeholder="sem" value="${esc(e.usgSem)}"><input id="pn-usg-dias" inputmode="numeric" placeholder="dias" value="${esc(e.usgDias)}"></span></label>
      </div>
      <p class="note">Com DUM e USG, o sistema escolhe a datação pela regra da diferença máxima conforme a IG da USG (ACOG). Os dados da gestante não são guardados.</p>
      <div id="pn-ig-res"></div>
    </section>
    <section class="vz-card"><h3>Pedidos e receitas prontos</h3>
      <div class="pn-botoes">${Object.keys(PN_EXAMES).map((m, i) => `<button class="seg" type="button" data-pnpedido="${i}">${ic("documento")} Exames — ${esc(m)}</button>`).join("")}
        <button class="seg" type="button" id="pn-rx-supl">${ic("pilula")} Receita de suplementação</button></div>
      <p class="note">Abrem no Receituário (timbrado e PDF), já preenchidos e editáveis.</p>
    </section>
    <section class="vz-card"><h3>Calendário de consultas (MS)</h3>
      <ul class="pn-lista"><li>Captação até 12 semanas · mínimo de 6–7 consultas (Rede Alyne)</li><li>Mensais até 28 semanas · quinzenais de 28 a 36 · semanais após 36</li><li>IG ≥ 41 semanas → maternidade</li><li>Puerpério: visita na 1ª semana (D5: teste do pezinho e vacinas), consulta em 7–10 dias e revisão até 42 dias</li></ul>
      ${pnChipsFichas(["prenatal-baixo-risco", "exames-prenatal", "consulta-puerperal"])}
    </section>`;
}
function pnLigarGestante() {
  const e = PN_ESTADO;
  const atualizar = () => {
    e.dum = document.getElementById("pn-dum").value; e.usgData = document.getElementById("pn-usg-data").value;
    e.usgSem = document.getElementById("pn-usg-sem").value.trim(); e.usgDias = document.getElementById("pn-usg-dias").value.trim();
    const r = pnCalcularIG({ dum: e.dum, usgData: e.usgData, usgSem: e.usgSem, usgDias: e.usgDias });
    const $r = document.getElementById("pn-ig-res");
    if (!r) { $r.innerHTML = `<p class="empty">Informe a DUM ou os dados da USG.</p>`; return; }
    if (r.invalida) { $r.innerHTML = `<p class="vz-status">IG calculada fora do esperado (${esc(r.texto)}): confira as datas.</p>`; return; }
    const prox = pnProximaConsulta(r.dias);
    const acoes = pnAcoes(r.dias), grupos = [...new Set(acoes.map(a => a.g))];
    $r.innerHTML = `<div class="pn-ig-cards">
        <div class="pn-num"><small>Idade gestacional (${esc(r.base)})</small><b>${esc(r.texto)}</b><small>${r.trimestre}º trimestre</small></div>
        <div class="pn-num"><small>DPP</small><b>${pnBR(r.dpp)}</b><small>40 semanas</small></div>
        <div class="pn-num"><small>Próxima consulta</small><b>${esc(prox.quando)}</b><small>${esc(prox.texto)}</small></div>
      </div>
      ${r.nota ? `<p class="note">${esc(r.nota)}</p>` : ""}
      <h4>Nesta idade gestacional</h4>
      ${grupos.map(g => `<div class="pn-grupo"><b>${esc(g)}</b><ul class="pn-lista">${acoes.filter(a => a.g === g).map(a => `<li>${esc(a.t)}</li>`).join("")}</ul></div>`).join("")}
      ${blocoCopiavel(`Gestação de ${r.texto} pela ${r.base}${e.dum ? ` (DUM ${pnBR(pnData(e.dum))})` : ""}. DPP: ${pnBR(r.dpp)}.`, "Para o prontuário")}`;
    ligarCopias($r);
  };
  ["pn-dum", "pn-usg-data", "pn-usg-sem", "pn-usg-dias"].forEach(id => document.getElementById(id).addEventListener("input", atualizar));
  atualizar();
  $app.querySelectorAll("[data-pnpedido]").forEach(b => b.onclick = () => {
    const momento = Object.keys(PN_EXAMES)[+b.dataset.pnpedido];
    const r = pnCalcularIG({ dum: e.dum, usgData: e.usgData, usgSem: e.usgSem, usgDias: e.usgDias });
    const alto = pnEstratificar(pnMarcados()).nivel === "alto";
    RX_ESTADO = rxEstadoVazio();
    Object.assign(RX_ESTADO, { tipo: "exames", itens: PN_EXAMES[momento].map(n => rxNovoItem({ nome: n })),
      hd: `Gestação${r && !r.invalida ? ` de ${r.texto}` : ""} — pré-natal de ${alto ? "alto risco" : "risco habitual"} (${momento})`, cid: alto ? "Z35.9" : "Z34.9",
      aviso: `Pedido do pré-natal (${momento}). Retire os itens que não se aplicam.` });
    ir("receituario");
  });
  document.getElementById("pn-rx-supl").onclick = () => {
    const r = pnCalcularIG({ dum: e.dum, usgData: e.usgData, usgSem: e.usgSem, usgDias: e.usgDias });
    const calcio = !r || r.dias >= 12 * 7;
    const texto = `USO ORAL\n1. Ácido fólico 0,4 mg ------------------------ 30 comprimidos\n   Tomar 1 comprimido por dia, até o fim da gestação.\n2. Sulfato ferroso 40 mg de ferro elementar ---- 30 comprimidos\n   Tomar 1 comprimido por dia, 30 minutos antes do almoço, com suco de fruta cítrica.${calcio ? `\n3. Carbonato de cálcio 1.250 mg (500 mg de cálcio) ---- 60 comprimidos\n   Tomar 1 comprimido 2 vezes ao dia, a partir de 12 semanas até o parto, com intervalo de pelo menos 2 horas do sulfato ferroso.` : ""}`;
    RX_ESTADO = rxEstadoVazio(); rxPreencher(texto, "suplementação do pré-natal (MS)", true);
    RX_ESTADO.orientacoes = "Ácido fólico 0,4 mg/dia (4–5 mg se alto risco de defeito do tubo neural). Cálcio a partir de 12 semanas (NT MS 251/2024), longe do ferro.";
    ir("receituario");
  };
}

/* ---------- estratificação de risco ---------- */
const pnMarcados = () => PN_ESTADO.risco.map(k => { const [g, i] = k.split(":").map(Number); const [, nivel, itens] = PN_RISCO[g]; return { nivel, texto: itens[i], grupo: PN_RISCO[g][0] }; });
function pnAbaRisco() {
  const grupos = [...new Set(PN_RISCO.map(r => r[0]))];
  return `<section class="vz-card pn-risco-res" id="pn-risco-res"></section>
    ${grupos.map(g => `<section class="vz-card"><h3>${esc(g)}</h3>
      ${PN_RISCO.map((r, gi) => r[0] !== g ? "" : `<div class="pn-nivel"><span class="tag ${r[1] === "alto" ? "ci" : "adj"}">${r[1] === "alto" ? "Alto risco" : "Intermediário"}</span>
        <div class="pn-checks">${r[2].map((t, i) => `<label class="chk"><input type="checkbox" data-pnrisco="${gi}:${i}" ${PN_ESTADO.risco.includes(`${gi}:${i}`) ? "checked" : ""}> ${esc(t)}</label>`).join("")}</div></div>`).join("")}
    </section>`).join("")}
    <p class="note">Risco não significa encaminhar automaticamente: considerar a capacidade da equipe, o desejo da gestante e a rede disponível. Reestratificar em toda consulta.</p>`;
}
function pnLigarRisco() {
  const desenhar = () => {
    const r = pnEstratificar(pnMarcados());
    const lista = arr => arr.map(m => m.texto).join("; ");
    const texto = `Estratificação de risco gestacional (MS 2022): ${r.nome.toUpperCase()}.${r.alto.length ? ` Critérios de alto risco: ${lista(r.alto)}.` : ""}${r.inter.length ? ` Critérios de risco intermediário: ${lista(r.inter)}.` : ""} Conduta: ${r.onde}`;
    document.getElementById("pn-risco-res").innerHTML = `<div class="pn-risco-topo"><span class="vz-cont ${r.cls}">${esc(r.nome)}</span><span>${esc(r.onde)}</span></div>
      <p class="note">Estratificação absoluta: vale o critério de maior risco, e a gestante não volta a ser de risco habitual nesta gestação. A APS segue coordenando o cuidado.</p>
      ${r.total ? blocoCopiavel(texto, "Para o prontuário") : `<p class="note">Marque os critérios presentes. Sem nenhum: risco habitual.</p>`}`;
    ligarCopias(document.getElementById("pn-risco-res"));
  };
  $app.querySelectorAll("[data-pnrisco]").forEach(cb => cb.onchange = () => {
    const k = cb.dataset.pnrisco;
    PN_ESTADO.risco = cb.checked ? [...new Set([...PN_ESTADO.risco, k])] : PN_ESTADO.risco.filter(x => x !== k);
    desenhar();
  });
  desenhar();
}

/* ---------- guia ---------- */
function pnAbaGuia() {
  return `<section class="vz-card"><h3>Seções</h3><div class="hp-chips pn-toc">${PN_SECOES.map(s => `<a class="cchip" href="#prenatal~${s.id}" data-pnsec="${s.id}">${esc(s.titulo.replace(/\*+/g, "").replace(/\[COMPL[^\]]*\]/g, "").trim())}</a>`).join("")}</div></section>
    ${PN_SECOES.map(s => `<details class="vz-card pn-secao" id="${s.id}"><summary><b>${esc(s.titulo.replace(/\*+/g, "").replace(/\[COMPL[^\]]*\]/g, "").trim())}</b></summary>
      <div class="pn-md">${pnMarkdown(s.md)}</div>
      ${pnChipsFichas(PN_FICHAS_SECAO[pnNumSecao(s.titulo)])}
    </details>`).join("")}`;
}
function pnLigarGuia() {
  $app.querySelectorAll("[data-pnsec]").forEach(a => a.onclick = ev => {
    ev.preventDefault(); const d = document.getElementById(a.dataset.pnsec); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth" }); }
  });
}
