/* Vaga Zero — tela principal (rota #vagazero): Anexar ficha → Conferir dados → Plano de transporte.
   Privacidade: tudo é processado NESTE aparelho (pdf.js e Tesseract locais, em vendor/). Nada é enviado
   a servidor nem a IA externa. Nada do paciente é salvo (só memória da página): "Limpar caso" apaga tudo.
   O módulo anterior (calculadora livre, guias, complicações por categoria) segue em #vagazero-completo. */

let VZN = vznVazio();
function vznVazio() { return { etapa: "anexar", texto: "", campos: {}, extra: {}, plano: null, aba: "resumo", registro: [], prontos: {}, status: "", incluirNome: false, arquivos: [] }; }

const VZN_CONF = { certo: ["✓", "lido com certeza", "ok"], provavel: ["?", "provável — conferir", "warn"], nao: ["✗", "não encontrado", "alarm"], editado: ["✎", "editado por você", "info"] };
const VZN_GRUPOS = [
  ["Identificação", [["data", "Data"], ["hora", "Hora"], ["ficha", "Nº da ficha"], ["unidadeSolicitante", "Unidade solicitante"], ["municipio", "Município (origem)"], ["medicoSolicitante", "Médico solicitante"], ["crmSolicitante", "CRM solicitante"],
    ["medicoRegulador", "Médico regulador"], ["crmRegulador", "CRM regulador"], ["unidadeReceptora", "Unidade receptora"], ["nome", "Nome do paciente", "sens"], ["nomeMae", "Nome da mãe", "sens"],
    ["nascimento", "Nascimento"], ["idade", "Idade (escrita)"], ["sexo", "Sexo (F/M)"], ["peso", "Peso (kg)"]]],
  ["Sinais vitais", [["pas", "PA sistólica"], ["pad", "PA diastólica"], ["fc", "FC (bpm)"], ["fr", "FR (irpm)"], ["glasgow", "Glasgow"], ["spo2", "SpO₂ (%) da tabela"], ["spo2Condicao", "Condição da SpO₂ da tabela"], ["spo2ExameFisico", "SpO₂ no exame físico"], ["suporteO2", "Suporte de O₂"], ["temp", "Temperatura (°C)"]]],
  ["Quadro clínico", [["historico", "Histórico", "longo"], ["exameFisico", "Exame físico", "longo"], ["comorbidades", "Comorbidades"], ["outrasComorbidades", "Outras comorbidades"], ["medicacoes", "Medicações contínuas"],
    ["alergiaMed", "Alergia a medicamentos (SIM/NÃO)"], ["alergiaQual", "Alergia — a quê"], ["raioX", "Raio-X"], ["gasometria", "Gasometria"], ["examesComplementares", "Exames complementares", "longo"], ["conduta", "Conduta na origem", "longo"], ["resumo", "Resumo clínico", "longo"]]],
  ["Regulação", [["gravidadeUTI", "Ficha diz: gravidade p/ UTI"], ["vagaLiberada", "Vaga liberada"], ["destino", "Hospital de destino"], ["medicoTransporte", "Médico do transporte"], ["cid", "CID"], ["especialidade", "Especialidade / recurso"], ["recursoExame", "Exame solicitado"], ["justificativa", "Justificativa"], ["prioridade", "Prioridade"]]]
];
const VZN_EXTRAS = [["horasDesdeTrauma", "Horas desde o trauma (decide o ácido tranexâmico)", "number"], ["tempoTransporteMin", "Tempo estimado de transporte (min)", "number"], ["alturaCm", "Altura (cm) — refina o peso ideal", "number"],
  ["glicemia", "Glicemia capilar (mg/dL)", "number"], ["feitoAntes", "O que já foi feito (volumes, remédios e horários)", "text"], ["dispositivos", "Dispositivos (acessos, sondas, tala, colar)", "text"]];
const VZN_FLAGS = [["iot", "Já está intubado"], ["quedaGlasgow", "Glasgow caiu ≥ 2 pontos"], ["naoProtege", "Não protege a via aérea (vômito, secreção, ronco)"]];

function telaVagaZeroPlano() {
  $app.innerHTML = `<div class="view vzn">
    <div class="f-head vzn-head">
      <div><h2>Vaga Zero</h2><p>Anexe a ficha da regulação e receba o plano de transporte para conferir.</p></div>
      <div class="vzn-acoes"><button class="seg" id="vzn-limpar">Limpar caso</button><a class="seg" href="#vagazero-completo">Módulo completo</a></div>
    </div>
    <ol class="vzn-passos">${[["anexar", "Anexar"], ["conferir", "Conferir dados"], ["plano", "Plano"]].map(([k, t], i) => `<li class="${VZN.etapa === k ? "on" : ""}${["anexar", "conferir", "plano"].indexOf(VZN.etapa) > i ? " feito" : ""}"><b>${i + 1}</b> ${t}</li>`).join("")}</ol>
    <div id="vzn-corpo">${VZN.etapa === "anexar" ? vznAnexarHTML() : VZN.etapa === "conferir" ? vznConferirHTML() : vznPlanoHTML()}</div>
    <div class="vzn-rodape">Apoio à decisão — conferir doses e condutas antes de administrar.</div>
  </div>`;
  document.getElementById("vzn-limpar").onclick = () => { if (!VZN.texto && VZN.etapa === "anexar" || confirm("Apagar todos os dados deste caso da tela?")) { VZN = vznVazio(); telaVagaZeroPlano(); } };
  ({ anexar: vznLigarAnexar, conferir: vznLigarConferir, plano: vznLigarPlano })[VZN.etapa]();
}

/* ---------------- 1. ANEXAR ---------------- */
function vznAnexarHTML() {
  return `<section class="card vzn-anexar">
    <p class="vzn-privado">${ic("escudo")} A leitura é feita <b>neste aparelho</b> (PDF e reconhecimento de texto locais). Nada é enviado para servidor ou IA externa, e nada fica salvo.</p>
    <label class="vzn-arquivo"><input type="file" id="vzn-files" multiple accept="application/pdf,image/*,.heic,.heif,.pdf">
      <span>${ic("documento")} <b>Anexar ficha</b><small>PDF (todas as páginas) ou fotos (JPG, PNG, HEIC — pode mandar várias)</small></span></label>
    <label class="vzn-arquivo vzn-camera"><input type="file" id="vzn-cam" accept="image/*" capture="environment">
      <span>${ic("olho")} <b>Fotografar a ficha</b><small>Uma foto por página, com boa luz</small></span></label>
    <details class="vzn-colar" ${VZN.texto ? "open" : ""}><summary>…ou colar o texto da ficha</summary>
      <textarea id="vzn-texto" rows="8" placeholder="Cole aqui o texto copiado do sistema da regulação">${esc(VZN.texto)}</textarea>
      <button class="vz-btn-grande" id="vzn-ler-texto">Ler texto colado</button></details>
    <p id="vzn-status" class="vzn-status" aria-live="polite">${esc(VZN.status)}</p>
  </section>`;
}
function vznLigarAnexar() {
  const status = t => { VZN.status = t; const el = document.getElementById("vzn-status"); if (el) el.textContent = t; };
  const processar = async arquivos => {
    if (!arquivos.length) return;
    const partes = [];
    try {
      for (let i = 0; i < arquivos.length; i++) {
        const a = arquivos[i];
        status(`Arquivo ${i + 1} de ${arquivos.length}: ${a.name || "foto"}…`);
        const t = await vzLerArquivo(a, m => status(`Arquivo ${i + 1} de ${arquivos.length}: ${m}`));
        partes.push(t);
      }
    } catch (e) { status(`Não consegui ler: ${e.message || e}. Tente outra foto (mais luz, sem sombra, reta) ou cole o texto.`); return; }
    vznCarregarTexto(partes.join("\n\n"));
  };
  document.getElementById("vzn-files").onchange = e => processar([...e.target.files]);
  document.getElementById("vzn-cam").onchange = e => processar([...e.target.files]);
  document.getElementById("vzn-ler-texto").onclick = () => vznCarregarTexto(document.getElementById("vzn-texto").value);
}
function vznCarregarTexto(texto) {
  if (!String(texto || "").trim()) { VZN.status = "Nenhum texto encontrado."; telaVagaZeroPlano(); return; }
  VZN.texto = texto;
  VZN.campos = vzcExtrair(texto).campos;
  VZN.etapa = "conferir"; VZN.status = ""; VZN.plano = null;
  telaVagaZeroPlano(); window.scrollTo(0, 0);
}

/* ---------------- 2. CONFERIR ---------------- */
function vznValorTexto(f) { return f == null || f.valor == null ? "" : String(f.valor); }
function vznCampoHTML(k, rot, tipo) {
  const f = VZN.campos[k];
  const conf = f ? (f.editado ? "editado" : f.conf) : "nao";
  const [simb, desc, cor] = VZN_CONF[conf];
  const longo = tipo === "longo" || (f && String(f.valor || "").length > 70);
  const val = vznValorTexto(f);
  return `<div class="vzn-campo vzn-${cor}${tipo === "sens" ? " vzn-sens" : ""}">
    <label for="vzn-c-${k}"><span class="vzn-conf" title="${desc}">${simb}</span> ${esc(rot)} <small>${conf === "nao" ? "<b>não informado</b>" : desc}</small></label>
    ${longo ? `<textarea id="vzn-c-${k}" data-k="${k}" rows="3">${esc(val)}</textarea>` : `<input id="vzn-c-${k}" data-k="${k}" value="${esc(val)}" placeholder="não informado">`}
    ${f && f.original ? `<small class="vzn-orig">Na ficha estava: “${esc(String(f.original).slice(0, 160))}” · corrigido: ${esc((f.correcoes || []).join("; "))}</small>` : ""}
    ${f && f.abreviacoes ? `<small class="vzn-orig">Siglas: ${esc(f.abreviacoes.join(" · "))}</small>` : ""}
    ${f && f.obs ? `<small class="vzn-orig vzn-aviso">${esc(f.obs)}</small>` : ""}
    ${f && f.alternativas ? `<small class="vzn-orig vzn-aviso">Outro valor encontrado: ${esc(f.alternativas.join(", "))}</small>` : ""}
    ${f && f.trecho && conf !== "editado" ? `<small class="vzn-trecho">de: “${esc(String(f.trecho).slice(0, 120))}”</small>` : ""}
  </div>`;
}
function vznChecagens() {
  const caso = vzpMontarCaso(VZN.campos, VZN.extra);
  const out = [];
  if (caso.idadeCalculada) {
    const ok = caso.idadeEscrita == null || Math.abs(caso.idadeCalculada.decimal - caso.idadeEscrita) <= 0.1;
    out.push([ok ? "ok" : "alarm", `Idade calculada pelo nascimento (na data ${caso.dataRef || "de hoje"}): ${caso.idadeCalculada.texto}${caso.idadeEscrita != null ? ok ? " — confere com a escrita" : ` — DIFERENTE da escrita (${vznValorTexto(VZN.campos.idade)})` : ""}.`]);
  } else out.push(["alarm", "Sem data de nascimento: a idade usada será a escrita (conferir)."]);
  for (const a of caso.pesos.alertas) out.push([caso.pesos.real ? "warn" : "alarm", a]);
  if (caso.pesos.real && caso.pesos.ideal) out.push(["info", `Peso real ${vzpN(caso.pesos.real)} kg · ideal ≈ ${vzpN(caso.pesos.ideal)} kg · ajustado ≈ ${vzpN(caso.pesos.ajustado)} kg${caso.pesos.obeso ? " (obesidade: cada remédio usa o peso indicado na tabela)" : ""}.`]);
  const faltam = ["peso", "pas", "fc", "glasgow", "spo2"].filter(k => !VZN.campos[k]);
  if (faltam.length) out.push(["alarm", `Faltam dados essenciais: ${faltam.map(k => ({ peso: "peso", pas: "PA", fc: "FC", glasgow: "Glasgow", spo2: "SpO₂" })[k]).join(", ")}. Preencha antes de gerar o plano.`]);
  return out;
}
function vznConferirHTML() {
  const msgs = Array.isArray(VZN.campos.mensagens && VZN.campos.mensagens.valor) ? VZN.campos.mensagens.valor : [];
  const n = Object.values(VZN.campos).length;
  return `<section class="card vzn-legenda"><b>Confira antes de gerar o plano.</b> ${n} campos lidos.
      <span class="vzn-chips"><span class="vzn-chip vzn-ok">✓ lido com certeza</span><span class="vzn-chip vzn-warn">? provável — conferir</span><span class="vzn-chip vzn-alarm">✗ não encontrado</span></span>
      <p class="muted">Nada é inventado: o que não foi lido fica em branco. Corrija direto no campo.</p></section>
    <section class="card" id="vzn-checagens">${vznChecagens().map(([c, t]) => `<p class="vzn-check vzn-${c}">${esc(t)}</p>`).join("")}</section>
    ${VZN_GRUPOS.map(([g, campos]) => `<section class="card vzn-grupo"><h3>${g}</h3><div class="vzn-grade">${campos.map(([k, r, t]) => vznCampoHTML(k, r, t)).join("")}</div>
      ${g === "Regulação" && msgs.length ? `<div class="vzn-msgs"><b>Mensagens da regulação</b>${msgs.map(m => `<p><small>${esc(m.data)} ${esc(m.hora)} · ${esc(m.autor)}</small><br>${esc(m.texto)}</p>`).join("")}</div>` : ""}</section>`).join("")}
    <section class="card vzn-grupo"><h3>Complementos (não estão na ficha)</h3>
      <div class="vzn-grade">${VZN_EXTRAS.map(([k, r, t]) => `<div class="vzn-campo"><label for="vzn-x-${k}">${esc(r)}</label><input id="vzn-x-${k}" data-x="${k}" type="${t === "number" ? "number" : "text"}" inputmode="${t === "number" ? "decimal" : "text"}" value="${esc(VZN.extra[k] ?? "")}"></div>`).join("")}</div>
      <div class="vzn-flags">${VZN_FLAGS.map(([k, r]) => `<label><input type="checkbox" data-xf="${k}" ${VZN.extra[k] ? "checked" : ""}> ${esc(r)}</label>`).join("")}</div></section>
    <details class="card vzn-bruto"><summary>Texto extraído da ficha (bruto)</summary>
      <textarea id="vzn-bruto" rows="14">${esc(VZN.texto)}</textarea>
      <button class="seg" id="vzn-reler">Reler este texto (descarta as correções feitas acima)</button></details>
    <div class="vzn-barra"><button class="seg" id="vzn-voltar">← Anexar outra</button><button class="vz-btn-grande vzn-grande" id="vzn-gerar">Gerar plano</button></div>`;
}
function vznLigarConferir() {
  document.querySelectorAll("[data-k]").forEach(el => el.oninput = () => {
    const k = el.dataset.k, v = el.value.trim();
    if (!v) delete VZN.campos[k];
    else { const ant = VZN.campos[k] || {}; VZN.campos[k] = { ...ant, valor: ["pas", "pad", "fc", "fr", "glasgow", "spo2", "temp", "peso"].includes(k) ? Number(v.replace(",", ".")) || v : v, conf: "certo", editado: true }; }
    vznAtualizarChecagens();
  });
  document.querySelectorAll("[data-x]").forEach(el => el.oninput = () => { VZN.extra[el.dataset.x] = el.value; vznAtualizarChecagens(); });
  document.querySelectorAll("[data-xf]").forEach(el => el.onchange = () => { VZN.extra[el.dataset.xf] = el.checked; });
  document.getElementById("vzn-reler").onclick = () => vznCarregarTexto(document.getElementById("vzn-bruto").value);
  document.getElementById("vzn-voltar").onclick = () => { VZN.etapa = "anexar"; telaVagaZeroPlano(); };
  document.getElementById("vzn-gerar").onclick = () => { VZN.plano = vzpGerarPlano(VZN.campos, vznExtras()); VZN.etapa = "plano"; VZN.aba = "resumo"; telaVagaZeroPlano(); window.scrollTo(0, 0); };
}
function vznAtualizarChecagens() { const el = document.getElementById("vzn-checagens"); if (el) el.innerHTML = vznChecagens().map(([c, t]) => `<p class="vzn-check vzn-${c}">${esc(t)}</p>`).join(""); }
function vznExtras() { const x = { ...VZN.extra }; for (const k of ["horasDesdeTrauma", "tempoTransporteMin", "alturaCm", "glicemia"]) x[k] = x[k] === "" || x[k] == null ? null : Number(String(x[k]).replace(",", ".")); return x; }

/* ---------------- 3. PLANO ---------------- */
const VZN_ABAS = [["resumo", "Resumo"], ["naosair", "Não sair sem"], ["monitor", "Monitorização"], ["compl", "Complicações"], ["passagem", "Passagem de caso"]];
function vznPlanoHTML() {
  const p = VZN.plano; if (!p) return "";
  const corG = { critico: "alarm", grave: "alarm", "potencialmente grave": "warn", estavel: "ok" }[p.grav.nivel];
  return `<section class="card vzn-topo vzn-${corG}">
      <div class="vzn-grav">${esc(p.grav.rotulo)}</div>
      ${p.resumo.map(l => `<p>${esc(l)}</p>`).join("")}
    </section>
    <nav class="vzn-abas" role="tablist">${VZN_ABAS.map(([k, t]) => `<button role="tab" class="${VZN.aba === k ? "on" : ""}" data-aba="${k}">${t}${k === "naosair" ? ` <span class="vzn-n">${p.meds.naoSair.length}</span>` : ""}</button>`).join("")}</nav>
    <div id="vzn-aba">${vznAbaHTML(VZN.aba)}</div>
    <div class="vzn-barra"><button class="seg" id="vzn-editar">← Conferir dados</button><button class="seg" id="vzn-imprimir">Imprimir</button><button class="vz-btn-grande" id="vzn-pdf">Exportar PDF</button></div>`;
}
function vznDoseHTML(d, marcar = true) {
  if (!d.med) return `<div class="vzn-med vzn-bloq"><b>${esc(d.nome)}</b> — ${esc((d.bloqueios || []).join(" "))}${d.fonte ? `<small class="vzn-fonte">Fonte: ${esc(d.fonte)}</small>` : ""}</div>`;
  const u = d.uso, id = d.id;
  return `<div class="vzn-med${d.bloqueios.length ? " vzn-bloq" : ""}">
    <div class="vzn-med-h">${marcar ? `<label class="vzn-pronto"><input type="checkbox" data-pronto="${esc(id)}" ${VZN.prontos[id] ? "checked" : ""}> <span>separado</span></label>` : ""}
      <div><b>${esc(d.nome)}</b>${d.grupo ? ` <span class="vzn-grupo-tag">${esc(d.grupo)}</span>` : ""}<br><small>${esc(d.porque || d.indicacao)}</small></div></div>
    ${d.bloqueios.length ? `<p class="vzn-alerta-bloq">⛔ ${esc(d.bloqueios.join(" "))}</p>` : `<p class="vzn-dose">${esc(d.resumo || "")}${d.teto ? ` <span class="vzn-teto">teto de adulto</span>` : ""}</p>`}
    <p class="vzn-conta">${(d.conta || []).map(esc).join("<br>")}</p>
    ${d.faixaTexto ? `<p class="vzn-faixa">${esc(d.faixaTexto)}</p>` : ""}
    <p class="vzn-uso"><b>Peso:</b> ${esc(d.pesoTexto || "")} · <b>Via:</b> ${esc(u.via || "")}${u.velocidade ? ` · <b>Velocidade:</b> ${esc(u.velocidade)}` : ""}${u.repetir ? ` · <b>Repetir:</b> ${esc(u.repetir)}` : ""}</p>
    <p class="vzn-uso"><b>Apresentação:</b> ${esc(d.med.apresentacao.rotulo)}${u.solucao ? ` · <b>Solução:</b> ${esc(u.solucao.texto)}` : ""}${u.observacoes ? `<br>${esc(u.observacoes)}` : ""}</p>
    ${d.alertas.map(a => `<p class="vzn-alerta">⚠ ${esc(a)}</p>`).join("")}
    ${d.med.contraindicacoes && d.med.contraindicacoes.length ? `<details class="vzn-ci"><summary>Contraindicações (conferir)</summary><ul>${d.med.contraindicacoes.map(c => `<li>${esc(c)}</li>`).join("")}</ul></details>` : ""}
    <small class="vzn-fonte">Fonte: ${esc(d.fonte)}</small>
  </div>`;
}
function vznAbaHTML(aba) {
  const p = VZN.plano;
  if (aba === "resumo") {
    const g = p.grav;
    return `<section class="card"><h3>Gravidade</h3>
        ${[g.choque, g.tce, g.resp].filter(Boolean).map(x => `<p class="vzn-check vzn-alarm"><b>${esc(x.grau)}</b> — ${esc(x.criterio)}${x.causa ? `<br>${esc(x.causa)}` : ""}</p>`).join("") || `<p>${esc(g.rotulo)}</p>`}
        ${g.itens.map(i => `<p class="vzn-check vzn-warn">${esc(i)}</p>`).join("")}</section>
      ${p.inconsistencias.length ? `<section class="card"><h3>Inconsistências na ficha</h3>${p.inconsistencias.map(i => `<p class="vzn-check vzn-${i.nivel === "alto" ? "alarm" : i.nivel === "medio" ? "warn" : "info"}">${esc(i.texto)}</p>`).join("")}</section>` : ""}
      <section class="card"><h3>Via aérea: ${esc(p.viaAerea.decisao)}</h3><p>${esc(p.viaAerea.texto)}</p>
        ${p.viaAerea.razoes.length ? `<ul class="vzn-lista vzn-forte">${p.viaAerea.razoes.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
        ${p.viaAerea.considerar.length ? `<p><b>Pesar antes de sair:</b></p><ul class="vzn-lista">${p.viaAerea.considerar.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
        <p class="muted">${esc(p.viaAerea.regra || "")}</p><small class="vzn-fonte">Fonte: ${esc(p.viaAerea.fonte || "")}</small></section>
      ${p.alertas.map(a => `<section class="card vzn-alertas"><h3>${esc(a.titulo)}</h3><ul class="vzn-lista">${a.itens.map(i => `<li>${esc(i)}</li>`).join("")}</ul><small class="vzn-fonte">Fonte: ${esc(a.fonte)}</small></section>`).join("")}`;
  }
  if (aba === "naosair") {
    return `<section class="card"><h3>Não sair sem</h3><p class="muted">Doses da tabela fixa (fonte em cada item), já com a conta. Marque “separado” ao preparar.</p>${p.meds.naoSair.map(d => vznDoseHTML(d)).join("")}</section>
      <section class="card"><h3>Kit de via aérea</h3><table class="vzn-tab">${p.kit.kit.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table><small class="vzn-fonte">Fonte: ${esc(p.kit.fonte)}</small></section>
      <section class="card"><h3>Ter à mão</h3>${p.meds.terMao.map(d => vznDoseHTML(d)).join("")}</section>
      ${p.meds.naoUsar.length ? `<section class="card"><h3>Não usar neste caso</h3>${p.meds.naoUsar.map(d => vznDoseHTML(d, false)).join("")}</section>` : ""}`;
  }
  if (aba === "monitor") {
    const r = VZN.registro;
    return `<section class="card"><h3>Metas para a idade</h3><table class="vzn-tab">${p.monitor.metas.map(([a, b, c]) => `<tr><th>${esc(a)}</th><td>${esc(b)}<br><small>${esc(c)}</small></td></tr>`).join("")}</table></section>
      <section class="card"><h3>Gatilhos — se… então…</h3>${p.monitor.gatilhos.map(([se, entao]) => `<div class="vzn-gatilho"><b>SE</b> ${esc(se)}<br><b>→</b> ${esc(entao)}</div>`).join("")}<small class="vzn-fonte">Fonte: ${esc(p.monitor.fonte)}</small></section>
      <section class="card"><h3>Registro do transporte</h3>
        <div class="vzn-reg-form">${[["hora", "Hora", "time"], ["pa", "PA", "text"], ["fc", "FC", "number"], ["spo2", "SpO₂", "number"], ["glasgow", "Glasgow", "number"], ["pupilas", "Pupilas", "text"], ["glicemia", "Glicemia", "number"], ["obs", "Remédio/ocorrência", "text"]].map(([k, t, ty]) => `<label>${t}<input id="vzn-r-${k}" type="${ty}" inputmode="${ty === "number" ? "numeric" : "text"}"></label>`).join("")}
          <button class="vz-btn-grande" id="vzn-r-add">Registrar</button></div>
        ${r.length ? `<table class="vzn-tab vzn-reg"><tr><th>Hora</th><th>PA</th><th>FC</th><th>SpO₂</th><th>GCS</th><th>Pupilas</th><th>Glic.</th><th>Obs.</th><th></th></tr>${r.map((x, i) => `<tr><td>${esc(x.hora)}</td><td>${esc(x.pa)}</td><td>${esc(x.fc)}</td><td>${esc(x.spo2)}</td><td>${esc(x.glasgow)}</td><td>${esc(x.pupilas)}</td><td>${esc(x.glicemia)}</td><td>${esc(x.obs)}</td><td><button class="seg" data-rdel="${i}" aria-label="apagar">×</button></td></tr>`).join("")}</table>` : `<p class="muted">Nenhum registro ainda. Os registros entram na passagem de caso (não são salvos no aparelho).</p>`}</section>`;
  }
  if (aba === "compl") {
    return p.complicacoes.map(c => `<section class="card vzn-compl"><h3><span class="vzn-prob vzn-p${c.prob}">${["", "possível", "provável", "MUITO provável"][c.prob]}</span> ${esc(c.titulo)}</h3>
      <p><b>Sinais de alerta:</b> ${esc(c.sinais)}</p><ol>${c.conduta.map(x => `<li>${esc(x)}</li>`).join("")}</ol></section>`).join("");
  }
  const s = vzpSBAR(p.caso, p.grav, p.meds, vznExtras(), VZN.registro, !VZN.incluirNome);
  return `<section class="card"><label class="vzn-flags"><input type="checkbox" id="vzn-nome" ${VZN.incluirNome ? "checked" : ""}> Incluir o nome do paciente (por padrão sai anonimizado)</label></section>
    ${blocoCopiavel(s.curta, "SBAR curto — telefone (≤ 30 s)")}
    <a class="vz-btn-grande vzn-wpp" href="https://wa.me/?text=${encodeURIComponent(s.curta)}" target="_blank" rel="noopener">Enviar SBAR curto por WhatsApp</a>
    ${blocoCopiavel(s.completa, "Passagem de caso completa — escrita")}
    <a class="vz-btn-grande vzn-wpp" href="https://wa.me/?text=${encodeURIComponent(s.completa)}" target="_blank" rel="noopener">Enviar passagem completa por WhatsApp</a>
    <p class="muted">O WhatsApp é um serviço externo: confira o texto antes de enviar.</p>`;
}
function vznLigarPlano() {
  document.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => { VZN.aba = b.dataset.aba; telaVagaZeroPlano(); });
  document.getElementById("vzn-editar").onclick = () => { VZN.etapa = "conferir"; telaVagaZeroPlano(); };
  document.getElementById("vzn-imprimir").onclick = () => vzImprimir(vznHtmlImpressao(), "Plano de transporte — Vaga Zero", "Apoio à decisão — conferir doses e condutas antes de administrar.");
  document.getElementById("vzn-pdf").onclick = () => vznExportarPdf().catch(e => alert("Não foi possível gerar o PDF: " + (e.message || e)));
  document.querySelectorAll("[data-pronto]").forEach(c => c.onchange = () => { VZN.prontos[c.dataset.pronto] = c.checked; });
  const nome = document.getElementById("vzn-nome"); if (nome) nome.onchange = () => { VZN.incluirNome = nome.checked; telaVagaZeroPlano(); };
  const add = document.getElementById("vzn-r-add");
  if (add) {
    const h = document.getElementById("vzn-r-hora"); if (h && !h.value) h.value = new Date().toTimeString().slice(0, 5);
    add.onclick = () => {
      const x = {}; for (const k of ["hora", "pa", "fc", "spo2", "glasgow", "pupilas", "glicemia", "obs"]) x[k] = document.getElementById(`vzn-r-${k}`).value.trim();
      if (Object.entries(x).every(([k, v]) => k === "hora" || !v)) return;
      VZN.registro.push(x); telaVagaZeroPlano();
    };
    document.querySelectorAll("[data-rdel]").forEach(b => b.onclick = () => { VZN.registro.splice(+b.dataset.rdel, 1); telaVagaZeroPlano(); });
  }
  ligarCopias();
}

/* ---------------- impressão e PDF ---------------- */
function vznLinhasPlano() {
  const p = VZN.plano, L = [];
  const dose = d => d.med ? `${d.nome} — ${d.bloqueios.length ? "NÃO USAR: " + d.bloqueios.join(" ") : d.resumo}${d.teto ? " (teto de adulto)" : ""}\n   ${d.porque || d.indicacao}\n   Conta: ${(d.conta || []).join(" | ")}\n   Via: ${d.uso.via || ""}${d.uso.velocidade ? " · " + d.uso.velocidade : ""}${d.alertas.length ? "\n   ! " + d.alertas.join("\n   ! ") : ""}\n   Fonte: ${d.fonte}` : `${d.nome} — NÃO USAR: ${d.bloqueios.join(" ")}`;
  L.push(["h", "Resumo"], ...p.resumo.map(x => ["p", x]), ["p", `Gravidade: ${p.grav.rotulo}`]);
  [p.grav.choque, p.grav.tce, p.grav.resp].filter(Boolean).forEach(x => L.push(["p", `• ${x.grau}: ${x.criterio}`]));
  if (p.inconsistencias.length) { L.push(["h", "Inconsistências na ficha"]); p.inconsistencias.forEach(i => L.push(["p", "• " + i.texto])); }
  L.push(["h", `Via aérea: ${p.viaAerea.decisao}`], ["p", p.viaAerea.texto], ...p.viaAerea.considerar.map(x => ["p", "• " + x]));
  p.alertas.forEach(a => { L.push(["h", a.titulo]); a.itens.forEach(i => L.push(["p", "• " + i])); });
  L.push(["h", "Não sair sem"], ...p.meds.naoSair.map(d => ["p", "[ ] " + dose(d)]));
  L.push(["h", "Kit de via aérea"], ...p.kit.kit.map(([a, b]) => ["p", `${a}: ${b}`]));
  L.push(["h", "Ter à mão"], ...p.meds.terMao.map(d => ["p", "[ ] " + dose(d)]));
  if (p.meds.naoUsar.length) L.push(["h", "Não usar neste caso"], ...p.meds.naoUsar.map(d => ["p", dose(d)]));
  L.push(["h", "Monitorização — metas"], ...p.monitor.metas.map(([a, b, c]) => ["p", `${a}: ${b} (${c})`]));
  L.push(["h", "Gatilhos"], ...p.monitor.gatilhos.map(([a, b]) => ["p", `SE ${a} -> ${b}`]));
  L.push(["h", "Complicações"]); p.complicacoes.forEach(c => { L.push(["p", `${c.titulo} — sinais: ${c.sinais}`]); c.conduta.forEach(x => L.push(["p", "   - " + x])); });
  const s = vzpSBAR(p.caso, p.grav, p.meds, vznExtras(), VZN.registro, !VZN.incluirNome);
  L.push(["h", "SBAR curto"], ["p", s.curta], ["h", "Passagem de caso"], ["p", s.completa]);
  return L;
}
function vznHtmlImpressao() {
  return vznLinhasPlano().map(([t, x]) => t === "h" ? `<h3>${esc(x)}</h3>` : `<p style="white-space:pre-wrap;margin:.2em 0">${esc(x)}</p>`).join("");
}
const vznPdfTexto = s => String(s).replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/→/g, "->").replace(/←/g, "<-").replace(/₂/g, "2").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/⚠/g, "!").replace(/⛔/g, "X").replace(/[✓✗✎]/g, "").replace(/≈/g, "~").replace(/−/g, "-").replace(/[^\x00-\xFF–—•·…]/g, "");
async function vznExportarPdf() {
  const JsPDF = await rxCarregar();
  const doc = new JsPDF({ unit: "mm", format: "a4" });
  const M = 14, W = 210 - 2 * M; let y = 16;
  const rodape = () => { doc.setFont("helvetica", "italic"); doc.setFontSize(8); doc.text(vznPdfTexto("Apoio à decisão — conferir doses e condutas antes de administrar."), 105, 290, { align: "center" }); };
  const nova = () => { rodape(); doc.addPage(); y = 16; };
  doc.setFont("helvetica", "bold"); doc.setFontSize(14); doc.text(vznPdfTexto("Plano de transporte — Vaga Zero"), M, y); y += 6;
  doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.text(vznPdfTexto(`Gerado em ${new Date().toLocaleString("pt-BR")}${typeof Perfil !== "undefined" ? " · " + Perfil.nomeCompleto() : ""}`), M, y); y += 6;
  for (const [t, x] of vznLinhasPlano()) {
    if (t === "h") { if (y > 270) nova(); y += 2; doc.setFont("helvetica", "bold"); doc.setFontSize(11); doc.text(vznPdfTexto(x), M, y); y += 5.5; continue; }
    doc.setFont("helvetica", "normal"); doc.setFontSize(9);
    for (const linha of doc.splitTextToSize(vznPdfTexto(x), W)) { if (y > 282) nova(); doc.text(linha, M, y); y += 4.2; }
  }
  rodape();
  doc.save(`plano-vaga-zero-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}.pdf`);
}
