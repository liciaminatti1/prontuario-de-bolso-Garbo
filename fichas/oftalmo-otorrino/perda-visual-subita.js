// Perda visual súbita (olho branco/não doloroso)
registrarFicha({
  id: "perda-visual-subita",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "adulto",
  formato: "curto",
  titulo: "Perda visual súbita (oclusão arterial da retina, descolamento de retina, arterite)",
  resumo: "Baixa visual súbita em um olho, geralmente sem dor e sem olho vermelho. Causas que mudam a conduta na emergência: oclusão da artéria central da retina (equivalente a AVC), arterite de células gigantes (risco de cegar o outro olho), descolamento de retina (flashes, moscas volantes, cortina) e neurite óptica. Amaurose transitória = AIT.",
  palavrasChave: "perda visual subita baixa visual subita cegueira subita amaurose fugaz transitoria oclusao arteria central da retina oacr oclusao veia central descolamento de retina flashes fotopsia moscas volantes cortina arterite temporal celulas gigantes claudicacao mandibula vhs neurite optica hemorragia vitrea ait avc",
  critico: {
    tempo: "OACR = AVC: até 4,5 h",
    texto: "Perda visual súbita indolor em um olho, com defeito pupilar aferente, em paciente vascular = suspeita de oclusão arterial da retina: acionar o fluxo de AVC (centro de AVC + oftalmologia), como na isquemia cerebral. > 50 anos com cefaleia, dor no couro cabeludo ou claudicação de mandíbula = arterite: corticoide na hora, sem esperar biópsia."
  },
  alarmes: [
    "Perda visual em < 4,5 h com defeito pupilar aferente (oclusão arterial)",
    "Idade > 50 anos com cefaleia nova, couro cabeludo dolorido, claudicação de mandíbula, febre, perda de peso, polimialgia (arterite de células gigantes)",
    "Amaurose fugaz (visão 'escurece como cortina' e volta em minutos) — AIT: risco de AVC",
    "Flashes, aumento súbito de moscas volantes ou sombra/cortina no campo visual (descolamento de retina)",
    "Déficit neurológico associado (AVC), hemianopsia",
    "Dor ocular, olho vermelho, halos (glaucoma agudo — outra ficha)",
    "Perda bilateral súbita (AVC occipital, hipertensão intracraniana, intoxicação por metanol)"
  ],
  conduta: [
    "Acuidade visual de cada olho, pupilas (defeito aferente = lesão de retina extensa ou nervo óptico), campo visual por confrontação, exame neurológico, PA, glicemia, pulso (FA), sopro carotídeo",
    "Oclusão da artéria central da retina (perda súbita intensa, indolor, defeito aferente, fundo com mácula 'vermelho-cereja' se visível): tratar como AVC isquêmico — horário de início, contato com centro de AVC/neurologia e oftalmologia no mesmo momento; investigação de fonte embólica (carótidas, ECG, ecocardiograma)",
    "Suspeita de arterite de células gigantes: colher VHS e PCR e iniciar corticoide na hora. Sem perda visual: prednisona 1 mg/kg (máx. 60 mg) VO. Com perda ou ameaça visual: metilprednisolona 500–1.000 mg IV/dia por 3 dias. Biópsia/US de artéria temporal em até 1–2 semanas",
    "Descolamento de retina (flashes, moscas, cortina): oftalmologia em 24 h (no mesmo dia se a mácula ainda estiver preservada — visão central boa); evitar esforço",
    "Amaurose fugaz: investigar como AIT (ABCD², Doppler de carótidas, ECG, imagem do crânio) com urgência",
    "Neurite óptica (jovem, dor à movimentação ocular, piora da visão de cores): oftalmologia/neurologia; RM de crânio e órbitas",
    "Oclusão da veia central da retina, hemorragia vítrea (diabético): oftalmologia em 24 h; controlar PA e glicemia"
  ],
  exames: [
    "Glicemia capilar, PA, ECG (fibrilação atrial)",
    "VHS e PCR em todo paciente > 50 anos (arterite); hemograma (plaquetose)",
    "TC ou RM de crânio se déficit neurológico ou perda bilateral; angio-TC ou Doppler de carótidas na suspeita embólica",
    "Gasometria e osmolaridade se perda bilateral com acidose (metanol)"
  ],
  diferenciais: [
    "Glaucoma agudo (dor, olho vermelho, halos)",
    "Enxaqueca com aura visual (bilateral, cintilante, dura < 60 min, cefaleia depois)",
    "AVC occipital (hemianopsia homônima, nos dois olhos)",
    "Hipoglicemia, crise hipertensiva com retinopatia, pré-eclâmpsia grave",
    "Hemorragia vítrea, degeneração macular exsudativa",
    "Intoxicação por metanol, perda visual funcional (diagnóstico de exclusão)"
  ],
  tratamento: [
    {
      droga: "Prednisona (arterite sem perda visual)",
      linha: "l1",
      dose: "1 mg/kg/dia (máx. 60 mg)",
      via: "VO",
      intervalo: "1 vez ao dia, pela manhã",
      duracao: "Manter até reumatologia; redução lenta em meses",
      monitorizacao: "Glicemia, PA; proteção gástrica e óssea",
      contraindicacoes: "Não esperar biópsia para iniciar",
      ajustes: "A biópsia continua positiva por 1–2 semanas após o início do corticoide"
    },
    {
      droga: "Metilprednisolona (arterite com perda ou ameaça visual)",
      linha: "l1",
      dose: "500 a 1.000 mg",
      via: "IV em 1 h",
      intervalo: "1 vez ao dia",
      duracao: "3 dias, depois prednisona 1 mg/kg/dia",
      monitorizacao: "Glicemia, PA, potássio",
      contraindicacoes: "Infecção grave não tratada (avaliar risco-benefício)",
      ajustes: "Internação"
    },
    {
      droga: "Trombólise na oclusão da artéria central da retina",
      linha: "alt",
      dose: "Conforme protocolo do centro de AVC",
      via: "IV",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "Como no AVC",
      contraindicacoes: "As do AVC isquêmico",
      ajustes: "Evidência ainda em estudo; decisão do centro de AVC até 4,5 h. O encaminhamento rápido também serve para investigar a fonte embólica"
    }
  ],
  prescricao: {
    ambulatorial: "SUSPEITA DE ARTERITE DE CÉLULAS GIGANTES SEM PERDA VISUAL — ADULTO\nUSO ORAL\n1. Prednisona 20 mg -------------------------------- 30 comprimidos\n   Tomar 3 comprimidos (60 mg) pela manhã, todos os dias, até avaliação do reumatologista. Não parar de repente.\n2. Omeprazol 20 mg --------------------------------- 30 cápsulas\n   Tomar 1 cápsula em jejum enquanto usar a prednisona.\nExames: VHS, PCR, hemograma — colher antes da primeira dose. Encaminhar à reumatologia e oftalmologia com urgência (biópsia ou US de artéria temporal).",
    hospitalar: "ARTERITE DE CÉLULAS GIGANTES COM PERDA/AMEAÇA VISUAL — ADULTO\n1. Metilprednisolona 1 g IV em 1 hora, 1 vez ao dia por 3 dias.\n2. Omeprazol 40 mg IV 1 vez ao dia.\n3. Glicemia capilar de 6/6 h.\n4. Oftalmologia e reumatologia; biópsia/US de artéria temporal."
  },
  orientacoesRetorno: [
    "Perda súbita da visão é emergência: procurar atendimento imediatamente, mesmo que melhore",
    "Flashes de luz, chuva de pontos pretos ou uma cortina na visão: oftalmologista no mesmo dia",
    "Quem teve escurecimento passageiro da visão precisa investigar risco de derrame",
    "Se iniciou corticoide para arterite: não parar por conta própria; voltar se dor de cabeça, mandíbula ou visão piorarem"
  ],
  encaminhar: [
    "Centro de AVC + oftalmologia imediatamente: suspeita de oclusão da artéria central da retina (< 4,5 h) ou amaurose com déficit neurológico",
    "Oftalmologia e reumatologia com urgência: arterite de células gigantes (após iniciar corticoide)",
    "Oftalmologia em 24 h (mesmo dia se visão central preservada): descolamento de retina; oclusão venosa; hemorragia vítrea"
  ],
  relacionadas: ["avc", "vasculites", "glaucoma-agudo", "trauma-ocular"],
  fontes: [
    "Mac Grory B, Schrag M, Biousse V et al — Management of central retinal artery occlusion: a scientific statement from the American Heart Association. Stroke 2021",
    "Maz M, Chung SA, Abril A et al — 2021 ACR/Vasculitis Foundation Guideline for the management of giant cell arteritis. Arthritis Rheumatol 2021",
    "Hellmich B et al — 2018 Update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis 2020",
    "American Academy of Ophthalmology — Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration Preferred Practice Pattern (2019)"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
