// Uveíte anterior (irite)
registrarFicha({
  id: "uveite-anterior",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "ambos",
  formato: "curto",
  titulo: "Uveíte anterior (irite)",
  resumo: "Inflamação da íris e corpo ciliar: olho vermelho com hiperemia em anel ao redor da córnea, dor profunda, fotofobia intensa (inclusive com luz no outro olho), visão turva e pupila menor (miótica) e preguiçosa, sem secreção. Associa-se a espondiloartrites (HLA-B27), doença inflamatória intestinal, sarcoidose, herpes, sífilis, tuberculose e AIJ na criança (frequentemente sem sintomas).",
  palavrasChave: "uveite anterior irite iridociclite olho vermelho doloroso fotofobia pupila miotica hiperemia pericerática ciliar hipopio espondilite anquilosante hla b27 artrite idiopatica juvenil aij sifilis tuberculose sarcoidose herpes prednisolona colirio ciclopentolato",
  critico: {
    tempo: "Oftalmologia em 24 h",
    texto: "Olho vermelho doloroso com fotofobia e pupila miótica, sem secreção: suspeitar de uveíte e encaminhar ao oftalmologista em até 24 h (no mesmo dia se baixa visual importante ou hipópio). Não iniciar colírio de corticoide sem exame na lâmpada de fenda (afastar ceratite herpética e úlcera)."
  },
  alarmes: [
    "Baixa visual importante",
    "Hipópio (nível de pus na câmara anterior) — pensar também em endoftalmite (pós-cirurgia ocular recente) e infecção",
    "Pressão intraocular elevada (olho duro, halos)",
    "Cirurgia ou injeção ocular nos últimos dias/semanas (endoftalmite — emergência)",
    "Imunossupressão, HIV, lesões de pele/mucosa sugestivas de sífilis",
    "Criança com AIJ (rastrear periodicamente — uveíte silenciosa causa cegueira)"
  ],
  conduta: [
    "Acuidade visual, pupilas (miose no olho afetado), fluoresceína (afastar úlcera/dendrito), palpação ou tonometria (PIO)",
    "Perguntar por lombalgia inflamatória, artrite, diarreia crônica/sangue nas fezes, aftas, lesões de pele, IST, tuberculose, cirurgia ocular recente",
    "Encaminhar ao oftalmologista em até 24 h; o tratamento (corticoide tópico + cicloplégico) é iniciado após exame na lâmpada de fenda",
    "Analgesia oral e óculos escuros enquanto aguarda",
    "Primeiro episódio unilateral típico com história sugestiva de espondiloartrite: HLA-B27 e radiografia de sacroilíacas; bilateral, granulomatosa ou recorrente: VDRL/FTA-ABS, IGRA/PPD, radiografia de tórax, ECA (sarcoidose)",
    "Encaminhar à reumatologia se espondiloartrite ou outra doença sistêmica associada"
  ],
  exames: [
    "Fluoresceína (afastar ceratite)",
    "Conforme suspeita: HLA-B27, VDRL e treponêmico, HIV, IGRA ou PPD, radiografia de tórax, radiografia de sacroilíacas, PCR/VHS"
  ],
  diferenciais: [
    "Glaucoma agudo (pupila em MÉDIA midríase, olho duro, halos)",
    "Ceratite / úlcera de córnea (infiltrado que cora)",
    "Conjuntivite (secreção, sem fotofobia intensa, pupila normal)",
    "Esclerite (dor intensa que acorda à noite, hiperemia violácea, doença autoimune)",
    "Endoftalmite (pós-operatório, hipópio, baixa visual grave)"
  ],
  tratamento: [
    {
      droga: "Prednisolona acetato 1% colírio",
      linha: "l1",
      dose: "1 gota",
      via: "Ocular",
      intervalo: "Conforme oftalmologista (em geral de 1/1 h a 6/6 h)",
      duracao: "Redução gradual em semanas",
      monitorizacao: "Pressão intraocular",
      contraindicacoes: "Ceratite herpética ou fúngica, úlcera de córnea",
      ajustes: "Prescrito pelo oftalmologista após lâmpada de fenda"
    },
    {
      droga: "Ciclopentolato 1% colírio",
      linha: "adj",
      dose: "1 gota",
      via: "Ocular",
      intervalo: "8/8 a 12/12 h",
      duracao: "Conforme oftalmologista",
      monitorizacao: "Visão para perto embaçada (esperado)",
      contraindicacoes: "Ângulo estreito/risco de glaucoma agudo",
      ajustes: "Alivia a dor (espasmo ciliar) e evita sinéquias"
    },
    {
      droga: "Colírio de corticoide antes do exame oftalmológico",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Pode agravar ceratite herpética ou fúngica não diagnosticada"
    }
  ],
  prescricao: {
    ambulatorial: "SUSPEITA DE UVEÍTE ANTERIOR — ENQUANTO AGUARDA OFTALMOLOGISTA (até 24 h)\nUSO ORAL\n1. Dipirona 500 mg ------------------------------------ 1 caixa\n   Tomar 1 a 2 comprimidos de 6 em 6 horas se dor.\n   (Ou ibuprofeno 400 mg de 8 em 8 horas por até 3 dias, se não houver contraindicação.)\n\nUsar óculos escuros. Procurar o oftalmologista em até 24 horas com este encaminhamento."
  },
  orientacoesRetorno: [
    "Ir ao oftalmologista em até 24 h — a uveíte pode deixar sequelas se não tratada",
    "Não pingar colírio de corticoide sem o oftalmologista examinar",
    "Voltar imediatamente se a visão piorar muito, aparecer pus no olho ou dor intensa com enjoo",
    "Uveíte pode voltar: se o olho ficar vermelho e doer com a luz de novo, procurar o oftalmologista logo"
  ],
  encaminhar: [
    "Oftalmologia no mesmo dia: baixa visual importante, hipópio, PIO elevada, cirurgia ocular recente (endoftalmite)",
    "Oftalmologia em até 24 h: toda suspeita de uveíte",
    "Reumatologia: espondiloartrite, AIJ, sarcoidose ou outra doença sistêmica"
  ],
  relacionadas: ["glaucoma-agudo", "ceratite", "conjuntivite"],
  fontes: [
    "American Academy of Ophthalmology — EyeWiki: Anterior Uveitis / Acute Anterior Uveitis (revisão 2024)",
    "Standardization of Uveitis Nomenclature (SUN) Working Group — Am J Ophthalmol 2005 e critérios de classificação 2021",
    "Angeles-Han ST et al — 2019 ACR/Arthritis Foundation Guideline for the screening, monitoring, and treatment of JIA-associated uveitis. Arthritis Care Res 2019"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
