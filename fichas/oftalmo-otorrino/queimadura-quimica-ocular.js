// Queimadura química ocular
registrarFicha({
  id: "queimadura-quimica-ocular",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "ambos",
  formato: "curto",
  titulo: "Queimadura química ocular (respingo de produto no olho)",
  resumo: "Respingo de álcali (soda cáustica, cal, cimento, amônia, alvejante, produtos de limpeza de forno e desentupidor) ou ácido (bateria, ácido muriático) no olho. Álcali é o mais grave: penetra e continua lesando. A irrigação imediata e abundante é o tratamento que salva a visão — começa antes de qualquer exame.",
  palavrasChave: "queimadura quimica ocular olho respingo soda caustica cal cimento amonia alvejante cloro acido bateria muriatico irrigacao lavagem soro fisiologico ringer ph fita isquemia limbica",
  critico: {
    tempo: "IRRIGAR JÁ — antes de examinar",
    texto: "Irrigar o olho com soro fisiológico 0,9% ou Ringer lactato (ou água da torneira, se for o que houver) por no mínimo 30 minutos / 1–2 litros, com a pálpebra aberta e evertida, até o pH ficar entre 7,0 e 7,5. Não tentar neutralizar com ácido ou base."
  },
  alarmes: [
    "Álcali (cal, cimento, soda cáustica, amônia) — lesão mais profunda",
    "Córnea opaca ('olho de peixe cozido'), esbranquiçamento da conjuntiva ao redor da córnea (isquemia límbica)",
    "Baixa visual importante",
    "pH que não normaliza após 2 litros ou volta a subir (partícula retida no fundo de saco)",
    "Queimadura de face, vias aéreas ou inalação associada",
    "Ácido fluorídrico (penetra e causa hipocalcemia sistêmica)"
  ],
  conduta: [
    "Começar a irrigação no local do atendimento, antes da história completa e antes da acuidade visual",
    "Pingar colírio anestésico (tetracaína ou proximetacaína) para permitir abrir o olho; repetir se necessário",
    "Irrigar com soro fisiológico 0,9% ou Ringer lactato pelo equipo aberto (ou lente de Morgan), afastando as pálpebras, pedindo para olhar em todas as direções; mínimo 1–2 litros ou 30 minutos por olho",
    "Everter a pálpebra superior e limpar os fundos de saco com cotonete úmido para remover partículas (cal, cimento)",
    "Esperar 5–10 minutos após parar e medir o pH no fundo de saco com fita (pH normal 7,0–7,5). Se fora do normal, irrigar mais 30 min e medir de novo",
    "Só depois: acuidade visual, fluoresceína, avaliação da isquemia límbica",
    "Analgesia oral ou IV; colírio antibiótico (pomada de tobramicina 4×/dia) após a irrigação",
    "Encaminhar ao oftalmologista no mesmo dia todas as queimaduras por álcali, as com defeito epitelial, opacidade ou isquemia; leves por ácido diluído com epitélio íntegro podem ter retorno em 24 h",
    "Trazer a embalagem do produto (ou foto) para identificar o agente; acionar o Centro de Informação Toxicológica (CIATox / Disque-Intoxicação 0800 722 6001) se dúvida"
  ],
  exames: [
    "pH do fundo de saco conjuntival com fita indicadora (antes e após irrigação)",
    "Teste com fluoresceína após a irrigação",
    "Cálcio sérico e ECG se ácido fluorídrico"
  ],
  diferenciais: [
    "Corpo estranho ou abrasão associados (partículas)",
    "Ceratite actínica (solda)",
    "Trauma ocular contuso/perfurante associado (explosão)"
  ],
  tratamento: [
    {
      droga: "Soro fisiológico 0,9% ou Ringer lactato — irrigação",
      linha: "l1",
      dose: "Mínimo 1–2 L por olho (ou 30 min), até pH 7,0–7,5",
      via: "Irrigação ocular",
      intervalo: "Contínua",
      duracao: "Até normalizar o pH",
      monitorizacao: "pH 5–10 min após parar",
      contraindicacoes: "Nenhuma — na falta, usar água potável",
      ajustes: "Ringer lactato ou BSS são mais confortáveis; não atrasar para buscar a 'solução ideal'"
    },
    {
      droga: "Tetracaína 1% ou proximetacaína 0,5% colírio",
      linha: "adj",
      dose: "1 a 2 gotas",
      via: "Ocular",
      intervalo: "Repetir se necessário durante a irrigação",
      duracao: "Só no serviço",
      monitorizacao: "—",
      contraindicacoes: "Alergia",
      ajustes: "Nunca prescrever para casa"
    },
    {
      droga: "Tobramicina 0,3% pomada oftálmica",
      linha: "adj",
      dose: "Cerca de 1 cm no fundo do olho",
      via: "Ocular",
      intervalo: "6/6 h",
      duracao: "Até reavaliação oftalmológica",
      monitorizacao: "—",
      contraindicacoes: "Alergia a aminoglicosídeo",
      ajustes: "Corticoide tópico, cicloplégico e vitamina C só com o oftalmologista"
    },
    {
      droga: "Neutralização com ácido ou base",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Reação exotérmica piora a lesão"
    }
  ],
  prescricao: {
    hospitalar: "QUEIMADURA QUÍMICA OCULAR — ADULTO E CRIANÇA\n1. Tetracaína 1% colírio — 2 gotas no olho afetado agora (repetir se necessário).\n2. Irrigação do olho ______ com soro fisiológico 0,9% (ou Ringer lactato) 1.000 mL pelo equipo aberto, com pálpebras afastadas; repetir até pH 7,0–7,5 (mínimo 2 L ou 30 minutos).\n3. Everter pálpebras e retirar partículas com cotonete úmido.\n4. Medir pH com fita 10 minutos após cada litro.\n5. Dipirona 1 g IV (criança 15–25 mg/kg) se dor.\n6. Após pH normal: tobramicina 0,3% pomada oftálmica no olho afetado de 6/6 h.\n7. Oftalmologia de urgência."
  },
  orientacoesRetorno: [
    "Em casa ou no trabalho, ao respingar produto no olho: lavar imediatamente com água corrente por 15–20 minutos antes de sair para o atendimento",
    "Não pingar nada além de água ou soro (nada de leite, limão ou colírio caseiro)",
    "Voltar imediatamente se a dor ou a visão piorarem",
    "Usar óculos de proteção ao manusear cal, cimento e produtos de limpeza"
  ],
  encaminhar: [
    "Oftalmologia de urgência (no mesmo dia): álcali, opacidade de córnea, isquemia límbica, defeito epitelial, baixa visual",
    "Oftalmologia em 24 h: queimadura leve por ácido diluído com epitélio íntegro e pH normal"
  ],
  relacionadas: ["corpo-estranho-ocular", "trauma-ocular", "queimaduras"],
  fontes: [
    "American Academy of Ophthalmology — EyeWiki: Chemical (Alkali and Acid) Injury of the Conjunctiva and Cornea (revisão 2024)",
    "Royal College of Ophthalmologists / Royal College of Emergency Medicine — Ocular chemical injury: management in the emergency department (2020)",
    "Singh P, Tyagi M, Kumar Y et al — Ocular chemical injuries and their management. Oman J Ophthalmol 2013"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
