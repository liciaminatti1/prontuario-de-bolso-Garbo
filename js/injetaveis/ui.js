/* Aba Terapia de injetáveis (rota #injetaveis): catálogo dos ativos, montagem do protocolo com checagem
   do paciente e das associações, e texto de prescrição para o receituário. Nada é salvo: o protocolo
   fica só na memória desta aba. O sistema não sugere dose: apresentação, quantidade e frequência são do prescritor. */

const INJ_ABAS = [["ativos", "Ativos"], ["protocolo", "Montar protocolo"], ["seguranca", "Segurança e fontes"]];
let INJ_ESTADO = { aba: "ativos", busca: "", grupo: "", via: "", itens: [], cond: [], aberto: "" };

const injNorm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const injAtivo = id => INJ_ATIVOS.find(a => a.id === id);
const injViasDe = a => [...new Set(a.apres.flatMap(p => p[1].split(/\s+/).filter(Boolean)))];
const injViasApres = (a, i) => (a.apres[i] || a.apres[0])[1].split(/\s+/).filter(Boolean);
const injUnidade = (a, i) => /frasco/i.test((a.apres[i] || a.apres[0])[0]) ? ["frasco", "frascos"] : ["ampola", "ampolas"];

/* ---------- lógica (sem DOM; testada em ferramentas/testar-injetaveis.js) ---------- */
function injFiltrar(busca, grupo, via) {
  const q = injNorm(busca).trim().split(/\s+/).filter(Boolean);
  return INJ_ATIVOS.filter(a => {
    if (grupo && a.grupo !== grupo) return false;
    if (via && !injViasDe(a).includes(via)) return false;
    if (!q.length) return true;
    const t = injNorm([a.nome, a.usos, a.apres.map(p => p[0]).join(" "), INJ_GRUPOS[a.grupo]].join(" "));
    return q.every(p => p.length <= 2 ? new RegExp(`(^|[^a-z0-9])${p}([^a-z0-9]|$)`).test(t) : t.includes(p));
  });
}

function injNovoItem(id) {
  const a = injAtivo(id);
  const via = injViasApres(a, 0)[0] || "";
  return { id, apres: 0, via, qtd: 1, diluicao: a.diluicao && via === "EV" ? a.diluicao : "", freq: "1 vez por semana", sessoes: 4 };
}

/* Alertas do protocolo: via, condições do paciente, associações e lidocaína. */
function injAlertas(itens, cond) {
  const out = [];
  const ids = itens.map(i => i.id);
  for (const it of itens) {
    const a = injAtivo(it.id); if (!a) continue;
    const vias = injViasApres(a, it.apres);
    if (!vias.length) out.push({ nivel: "medio", texto: `${a.nome}: o material não informa a via desta apresentação — confirmar com a farmácia.` });
    else if (it.via && !vias.includes(it.via)) out.push({ nivel: "alto", texto: `${a.nome} (${a.apres[it.apres][0]}): via ${INJ_VIAS[it.via]} não indicada para esta apresentação (vias: ${vias.join(", ")}).` });
    for (const c of cond) if (a.cuidados && a.cuidados[c]) out.push({ nivel: /contraindicad|hemólise|teratog/i.test(a.cuidados[c]) ? "alto" : "medio", texto: `${a.nome} × ${INJ_CONDICOES[c]}: ${a.cuidados[c]}` });
    if (it.via === "EV" && !it.diluicao) out.push({ nivel: "baixo", texto: `${a.nome}: informe a diluição e o tempo de infusão.` });
  }
  for (const r of INJ_INTERACOES) {
    if (r.ids && r.ids.every(x => ids.includes(x))) {
      const mesmaVia = r.ids.map(x => itens.find(i => i.id === x).via);
      if (mesmaVia.every(v => v === "EV")) out.push({ nivel: "medio", texto: r.texto });
    }
    if (r.grupo && r.grupo.filter(x => ids.includes(x)).length >= 2) out.push({ nivel: "medio", texto: r.texto });
  }
  const ordem = { alto: 0, medio: 1, baixo: 2 };
  return out.sort((x, y) => ordem[x.nivel] - ordem[y.nivel]);
}

/* Texto da prescrição, agrupado por via, no formato que o receituário lê. */
function injTextoProtocolo(itens) {
  const porVia = {};
  for (const it of itens) (porVia[it.via || "?"] ||= []).push(it);
  const blocos = [];
  let n = 0;
  for (const via of ["EV", "IM", "SC", "ID", "?"]) {
    if (!porVia[via]) continue;
    const linhas = [via === "?" ? "VIA A DEFINIR" : INJ_VIA_RX[via]];
    for (const it of porVia[via]) {
      const a = injAtivo(it.id); const ap = a.apres[it.apres] || a.apres[0];
      const qtd = Math.max(1, +it.qtd || 1), ses = Math.max(1, +it.sessoes || 1);
      const [un1, unN] = injUnidade(a, it.apres);
      const total = qtd * ses;
      const nomeAp = `${a.nome} ${ap[0]}`.replace(/\s+/g, " ");
      linhas.push(`${++n}. ${nomeAp} (manipulado) ---- ${total} ${total === 1 ? un1 : unN}`);
      const partes = [`Aplicar ${qtd} ${qtd === 1 ? un1 : unN}${via !== "?" ? ` por via ${INJ_VIAS[via].toLowerCase()}` : ""}`];
      if (it.diluicao) partes.push(it.diluicao.replace(/\.$/, "").replace(/^[A-ZÁÉÍÓÚ](?![A-Z0-9])/, m => m.toLowerCase()));
      if (it.freq) partes.push(it.freq);
      partes.push(`${ses} ${ses === 1 ? "sessão" : "sessões"}`);
      linhas.push(`   ${partes.join(", ")}.`);
    }
    blocos.push(linhas.join("\n"));
  }
  return blocos.join("\n\n");
}

/* ---------- tela ---------- */
function telaInjetaveis(aba) {
  if (aba) INJ_ESTADO.aba = aba;
  const e = INJ_ESTADO, k = INJ_ABAS.some(x => x[0] === e.aba) ? e.aba : "ativos";
  $app.innerHTML = `<div class="view injetaveis">
    <div class="f-head"><h2>Terapia de injetáveis</h2><p>Ativos manipulados para uso EV, IM, SC e ID: apresentações, vias, indicações descritas pelo fornecedor, efeitos adversos, contraindicações e o nível de evidência. Monte o protocolo, cheque o paciente e leve a prescrição ao receituário.</p></div>
    <p class="aviso inj-aviso">${ic("alerta")} As indicações são as do material do fornecedor; muitas têm evidência limitada. O sistema não sugere dose — apresentação, número de ampolas e frequência são decisão do prescritor.</p>
    <nav class="tabs ex-tabs" role="tablist">${INJ_ABAS.map(([c, n]) => `<button role="tab" data-injtab="${c}" aria-selected="${c === k}">${n}${c === "protocolo" && e.itens.length ? ` <span class="badge inj-badge">${e.itens.length}</span>` : ""}</button>`).join("")}</nav>
    <div id="inj-conteudo"></div>
    <p class="disclaimer">Apoio à decisão — conferir doses e condutas antes de administrar. Material de referência: descritivos técnicos de farmácia de manipulação; notas de evidência e de segurança acrescentadas com as fontes da aba "Segurança e fontes".</p>
  </div>`;
  $app.querySelectorAll("[data-injtab]").forEach(b => b.onclick = () => { INJ_ESTADO.aba = b.dataset.injtab; telaInjetaveis(); window.scrollTo(0, 0); });
  ({ ativos: injAbaAtivos, protocolo: injAbaProtocolo, seguranca: injAbaSeguranca })[k]();
}

function injBadgeEvid(a) {
  const [rot, expl] = INJ_EVID[a.evid] || INJ_EVID.limitada;
  return `<span class="tag inj-evid ${a.evid}" title="${esc(expl)}">${rot}</span>`;
}
const injViasChips = vias => vias.length ? vias.map(v => `<span class="chip inj-via">${v}</span>`).join("") : `<span class="chip">via não informada</span>`;

function injAbaAtivos() {
  const e = INJ_ESTADO;
  const $c = document.getElementById("inj-conteudo");
  $c.innerHTML = `
    <section class="vz-card inj-filtros">
      <label class="campo largo" for="inj-q"><span>Buscar ativo, indicação ou composição</span>
        <input id="inj-q" type="search" value="${esc(e.busca)}" placeholder="Ex.: vitamina D · queda de cabelo · magnésio · lipólise" autocomplete="off"></label>
      <div class="seg-row" role="group" aria-label="Grupo">
        <button class="seg" data-grupo="" aria-pressed="${!e.grupo}">Todos</button>
        ${Object.entries(INJ_GRUPOS).map(([g, n]) => `<button class="seg" data-grupo="${g}" aria-pressed="${e.grupo === g}">${n}</button>`).join("")}
      </div>
      <div class="seg-row" role="group" aria-label="Via">
        <button class="seg" data-via="" aria-pressed="${!e.via}">Todas as vias</button>
        ${Object.entries(INJ_VIAS).map(([v, n]) => `<button class="seg" data-via="${v}" aria-pressed="${e.via === v}">${v} · ${n}</button>`).join("")}
      </div>
    </section>
    <p class="inj-contagem" id="inj-contagem" aria-live="polite"></p>
    <div id="inj-lista" class="inj-lista"></div>`;
  const desenhar = () => {
    const lista = injFiltrar(e.busca, e.grupo, e.via);
    document.getElementById("inj-contagem").textContent = `${lista.length} de ${INJ_ATIVOS.length} ativos`;
    document.getElementById("inj-lista").innerHTML = lista.map(injCartao).join("") || `<p class="vazio">Nenhum ativo encontrado.</p>`;
    injLigarCartoes();
  };
  document.getElementById("inj-q").addEventListener("input", ev => { e.busca = ev.target.value; desenhar(); });
  $c.querySelectorAll("[data-grupo]").forEach(b => b.onclick = () => { e.grupo = b.dataset.grupo; injAbaAtivos(); });
  $c.querySelectorAll("[data-via]").forEach(b => b.onclick = () => { e.via = b.dataset.via; injAbaAtivos(); });
  desenhar();
}

function injCartao(a) {
  const noProt = INJ_ESTADO.itens.filter(i => i.id === a.id).length;
  const cuid = Object.entries(a.cuidados || {});
  return `<details class="vz-card inj-ativo" id="inj-${a.id}" ${INJ_ESTADO.aberto === a.id ? "open" : ""}>
    <summary><span class="inj-nome">${esc(a.nome)}</span><span class="inj-sum-dir">${injViasChips(injViasDe(a))}${injBadgeEvid(a)}${noProt ? `<span class="tag l1">no protocolo</span>` : ""}</span></summary>
    <div class="inj-corpo">
      <p class="inj-grupo">${esc(INJ_GRUPOS[a.grupo])}</p>
      <h4>Apresentações</h4>
      <ul class="inj-apres">${a.apres.map((p, i) => `<li><span>${esc(p[0])}</span><span class="inj-apres-dir">${injViasChips(p[1].split(/\s+/).filter(Boolean))}<button class="seg" data-add="${a.id}" data-ap="${i}">+ Protocolo</button></span></li>`).join("")}</ul>
      <h4>Indicações descritas pelo fornecedor</h4><p>${esc(a.usos)}</p>
      <p class="inj-evid-nota">${injBadgeEvid(a)} ${esc(a.evidNota || INJ_EVID[a.evid][1])}</p>
      ${a.diluicao ? `<h4>Diluição / administração</h4><p>${esc(a.diluicao)}</p>` : ""}
      <h4>Efeitos adversos</h4><p>${esc(a.efeitos)}</p>
      <h4>Contraindicações e cautelas (fornecedor)</h4><p>${esc(a.ci)}</p>
      ${cuid.length ? `<h4>Checar no paciente</h4><ul class="inj-cuid">${cuid.map(([c, t]) => `<li><b>${esc(INJ_CONDICOES[c])}:</b> ${esc(t)}</li>`).join("")}</ul>` : ""}
      ${a.atencao ? `<div class="vz-aviso inj-atencao"><b>${ic("alerta")} Atenção</b><ul>${a.atencao.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
    </div>
  </details>`;
}

function injLigarCartoes() {
  document.querySelectorAll(".inj-ativo").forEach(d => d.addEventListener("toggle", () => { if (d.open) INJ_ESTADO.aberto = d.id.slice(4); }));
  document.querySelectorAll("[data-add]").forEach(b => b.onclick = () => {
    const it = injNovoItem(b.dataset.add); it.apres = +b.dataset.ap;
    const vias = injViasApres(injAtivo(it.id), it.apres); it.via = vias.includes(it.via) ? it.via : (vias[0] || "");
    const a = injAtivo(it.id); it.diluicao = a.diluicao && it.via === "EV" ? a.diluicao : "";
    INJ_ESTADO.itens.push(it);
    b.textContent = "Adicionado ✓"; b.disabled = true;
    const tab = document.querySelector('[data-injtab="protocolo"]');
    if (tab) tab.innerHTML = `Montar protocolo <span class="badge inj-badge">${INJ_ESTADO.itens.length}</span>`;
  });
}

function injAbaProtocolo() {
  const e = INJ_ESTADO;
  const $c = document.getElementById("inj-conteudo");
  if (!e.itens.length) {
    $c.innerHTML = `<section class="vz-card"><p>Nenhum ativo no protocolo. Na aba <b>Ativos</b>, toque em <b>+ Protocolo</b> na apresentação desejada.</p>
      <button class="vz-btn-grande" data-irativos>Ver ativos</button></section>`;
    $c.querySelector("[data-irativos]").onclick = () => { e.aba = "ativos"; telaInjetaveis(); };
    return;
  }
  $c.innerHTML = `
    <section class="vz-card">
      <h3>Paciente — marque o que se aplica</h3>
      <p class="inj-sub">Nada é salvo. As condições são cruzadas com os ativos escolhidos.</p>
      <div class="inj-cond">${Object.entries(INJ_CONDICOES).map(([c, n]) => `<label class="inj-check"><input type="checkbox" data-cond="${c}" ${e.cond.includes(c) ? "checked" : ""}> ${esc(n)}</label>`).join("")}</div>
    </section>
    <section class="vz-card"><h3>Ativos do protocolo</h3><div id="inj-itens">${e.itens.map(injItemHTML).join("")}</div></section>
    <section class="vz-card" id="inj-alertas"></section>
    <section class="vz-card">
      <h3>Prescrição</h3>
      <pre class="inj-texto" id="inj-texto"></pre>
      <div class="seg-row inj-acoes">
        <button class="vz-btn-grande" id="inj-rx">${ic("receita")} Levar ao receituário</button>
        <button class="seg" id="inj-copiar">Copiar</button>
        <button class="seg" id="inj-limpar">Limpar protocolo</button>
      </div>
    </section>`;
  const atualizar = () => {
    const al = injAlertas(e.itens, e.cond);
    document.getElementById("inj-alertas").innerHTML = `<h3>Checagem</h3>` + (al.length
      ? `<ul class="inj-alertas">${al.map(x => `<li class="inj-al ${x.nivel}">${esc(x.texto)}</li>`).join("")}</ul>`
      : `<p class="vz-alerta-ok">Nenhum alerta para as condições marcadas e as associações escolhidas. Confira mesmo assim a anamnese completa.</p>`);
    document.getElementById("inj-texto").textContent = injTextoProtocolo(e.itens);
  };
  $c.querySelectorAll("[data-cond]").forEach(ch => ch.onchange = () => {
    e.cond = ch.checked ? [...new Set([...e.cond, ch.dataset.cond])] : e.cond.filter(x => x !== ch.dataset.cond);
    atualizar();
  });
  $c.querySelectorAll("[data-campo]").forEach(inp => {
    const ev = inp.tagName === "SELECT" ? "change" : "input";
    inp.addEventListener(ev, () => {
      const i = +inp.dataset.i, it = e.itens[i], campo = inp.dataset.campo;
      it[campo] = campo === "apres" ? +inp.value : inp.value;
      if (campo === "apres") {
        const vias = injViasApres(injAtivo(it.id), it.apres);
        if (!vias.includes(it.via)) it.via = vias[0] || "";
        injAbaProtocolo(); return;
      }
      if (campo === "via") {
        const a = injAtivo(it.id);
        if (it.via === "EV" && !it.diluicao && a.diluicao) { it.diluicao = a.diluicao; injAbaProtocolo(); return; }
      }
      atualizar();
    });
  });
  $c.querySelectorAll("[data-rem]").forEach(b => b.onclick = () => { e.itens.splice(+b.dataset.rem, 1); telaInjetaveis(); });
  document.getElementById("inj-limpar").onclick = () => { if (confirm("Limpar todos os ativos e condições do protocolo?")) { e.itens = []; e.cond = []; telaInjetaveis(); } };
  document.getElementById("inj-copiar").onclick = ev => {
    const t = injTextoProtocolo(e.itens), b = ev.currentTarget;
    const ok = () => { b.textContent = "Copiado"; setTimeout(() => b.textContent = "Copiar", 1500); };
    try { navigator.clipboard.writeText(t).then(ok).catch(() => {}); } catch (_) {}
  };
  document.getElementById("inj-rx").onclick = () => ir("receituario", { texto: injTextoProtocolo(e.itens), origem: "Terapia de injetáveis" });
  atualizar();
}

function injItemHTML(it, i) {
  const a = injAtivo(it.id);
  const vias = injViasApres(a, it.apres);
  const viasOpc = vias.length ? vias : Object.keys(INJ_VIAS);
  const [, unN] = injUnidade(a, it.apres);
  return `<div class="inj-item">
    <div class="inj-item-topo"><b>${i + 1}. ${esc(a.nome)}</b><button class="seg" data-rem="${i}" aria-label="Remover ${esc(a.nome)}">Remover</button></div>
    <div class="inj-grade">
      <label class="campo largo"><span>Apresentação</span><select data-campo="apres" data-i="${i}">${a.apres.map((p, j) => `<option value="${j}" ${j === it.apres ? "selected" : ""}>${esc(p[0])}</option>`).join("")}</select></label>
      <label class="campo"><span>Via</span><select data-campo="via" data-i="${i}">${viasOpc.map(v => `<option value="${v}" ${v === it.via ? "selected" : ""}>${v} · ${INJ_VIAS[v]}</option>`).join("")}</select></label>
      <label class="campo"><span>${unN[0].toUpperCase() + unN.slice(1)} por sessão</span><input type="number" min="1" step="1" inputmode="numeric" data-campo="qtd" data-i="${i}" value="${esc(it.qtd)}"></label>
      <label class="campo"><span>Frequência</span><input type="text" data-campo="freq" data-i="${i}" value="${esc(it.freq)}" placeholder="Ex.: 1 vez por semana"></label>
      <label class="campo"><span>Nº de sessões</span><input type="number" min="1" step="1" inputmode="numeric" data-campo="sessoes" data-i="${i}" value="${esc(it.sessoes)}"></label>
      <label class="campo largo"><span>Diluição e tempo de infusão${it.via === "EV" ? "" : " (se houver)"}</span><input type="text" data-campo="diluicao" data-i="${i}" value="${esc(it.diluicao)}" placeholder="${it.via === "EV" ? "Ex.: diluir em SF 0,9% 250 mL, infundir em 30 minutos" : "Ex.: associar à lidocaína na mesma seringa"}"></label>
    </div>
  </div>`;
}

function injAbaSeguranca() {
  const porEvid = k => INJ_ATIVOS.filter(a => a.evid === k).map(a => a.nome);
  document.getElementById("inj-conteudo").innerHTML = `
    <section class="vz-card"><h3>Antes de aplicar</h3><ol class="inj-regras">${INJ_REGRAS.map(r => `<li>${esc(r)}</li>`).join("")}</ol></section>
    <section class="vz-card"><h3>Nível de evidência (nota clínica)</h3>
      ${Object.entries(INJ_EVID).map(([k, [rot, expl]]) => `<p><span class="tag inj-evid ${k}">${rot}</span> ${esc(expl)}</p><p class="inj-sub">${esc(porEvid(k).join(" · "))}</p>`).join("")}
    </section>
    <section class="vz-card"><h3>Associações que pedem cuidado</h3><ul>${INJ_INTERACOES.map(r => `<li>${esc(r.texto)}</li>`).join("")}</ul></section>
    <section class="vz-card"><h3>Fontes</h3><ul class="inj-fontes">${INJ_FONTES.map(f => `<li>${esc(f)}</li>`).join("")}</ul></section>`;
}

if (typeof module !== "undefined") module.exports = { injFiltrar, injAlertas, injTextoProtocolo, injNovoItem };
