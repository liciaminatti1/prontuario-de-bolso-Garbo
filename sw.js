/* Service worker: guarda o app no aparelho para funcionar sem internet.
   Estratégia "rede primeiro": com internet, sempre busca a versão mais nova;
   sem internet, usa a última cópia salva. Ao mudar o conteúdo não é preciso mexer aqui:
   o index.html carrega cada arquivo com ?v=<impressão digital> (ferramentas/gerar-indice.js). */
const CACHE = "prontuario-de-bolso-v31";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "index.html", "css/estilo.css", "js/registro.js", "js/perfil.js", "js/medicamentos.js", "js/medicamentos/anti-infecciosos.js", "js/medicamentos/dor-gastro.js", "js/medicamentos/psiquiatria-neuro.js", "js/medicamentos/cardio-endocrino.js", "js/medicamentos/outros.js", "js/medicamentos/sus-diversos.js", "js/medicamentos/sus-cronicos.js", "js/medicamentos/anti-infecciosos-2.js", "js/medicamentos/dermato-gineco.js", "js/medicamentos/oftalmo-otorrino.js", "js/scores.js", "js/calculadoras.js", "js/documentos.js", "js/pacientes.js", "js/exames/base.js", "js/exames/lab-hemato.js", "js/exames/lab-bioquimica.js", "js/exames/lab-vitaminas.js", "js/exames/imagem.js", "js/exames/motor.js", "js/exames/ui.js", "js/receituario/dados.js", "js/receituario/pdf.js", "js/receituario/ui.js", "js/prenatal/material.js", "js/prenatal/motor.js", "js/prenatal/ui.js", "js/injetaveis/dados.js", "js/injetaveis/ui.js", "js/hipoteses.js", "js/vagazero/base.js", "js/vagazero/conteudo-farmacos-neuro-via-aerea.js", "js/vagazero/conteudo-farmacos-cardio-metabolico.js", "js/vagazero/conteudo-complicacoes-resp-cardio.js", "js/vagazero/conteudo-complicacoes-neuro-metab.js", "js/vagazero/conteudo-complicacoes-obst-neonatal.js", "js/vagazero/conteudo-guias.js", "js/vagazero/calc.js", "js/vagazero/motor.js", "js/vagazero/extracao.js", "js/vagazero/ui.js", "js/vagazero/ficha-core.js", "js/vagazero/tabela-medicamentos.js", "js/vagazero/plano.js", "js/vagazero/plano-ui.js", "js/app.js", "manifest.webmanifest"])));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    // cache: "no-cache" obriga o navegador a confirmar com o servidor, em vez de usar a cópia HTTP guardada.
    fetch(e.request, { cache: "no-cache" })
      .then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
