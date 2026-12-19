// Celulite pré-septal (periorbitária) e celulite orbitária
registrarFicha({
  id: "celulite-periorbitaria",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "ambos",
  formato: "curto",
  titulo: "Celulite pré-septal e celulite orbitária",
  resumo: "Edema e eritema palpebral infeccioso. Pré-septal: só pálpebra, sem dor à movimentação ocular, visão normal — tratamento oral. Orbitária (pós-septal): proptose, dor ou limitação ao mover o olho, diplopia ou baixa visual — emergência, TC e antibiótico IV. Causa mais comum: sinusite etmoidal (criança), trauma/picada, hordéolo ou dacriocistite.",
  palavrasChave: "celulite periorbitaria pre septal orbitaria pos septal palpebra inchada edema palpebral eritema proptose oftalmoplegia diplopia sinusite etmoidal abscesso subperiosteal trombose seio cavernoso ceftriaxona clindamicina vancomicina amoxicilina clavulanato tomografia orbita",
  critico: {
    tempo: "Orbitária: TC + antibiótico IV + oftalmo/ORL hoje",
    texto: "Proptose, dor ou limitação da movimentação ocular, diplopia, baixa visual, defeito pupilar aferente ou edema que impede abrir a pálpebra para examinar = tratar como celulite orbitária: internar, TC de órbitas e seios com contraste, ceftriaxona IV + cobertura para estafilococo."
  },
  alarmes: [
    "Proptose, oftalmoplegia, dor à movimentação ocular ou diplopia",
    "Baixa da acuidade visual, alteração da visão de cores ou defeito pupilar aferente (compressão do nervo óptico)",
    "Edema palpebral tão intenso que não permite examinar o olho",
    "Cefaleia intensa, vômitos, rebaixamento, rigidez de nuca, sinais bilaterais ou paralisia de pares cranianos (trombose do seio cavernoso, meningite, abscesso cerebral)",
    "Toxemia, sepse",
    "Idade < 1 ano, imunossupressão ou falha após 24–48 h de antibiótico oral"
  ],
  conduta: [
    "Examinar SEMPRE: acuidade visual, pupilas (defeito aferente), movimentos oculares e dor ao movê-los, proptose, visão de cores; procurar porta de entrada (picada, ferida, hordéolo, dacriocistite, sinusite, dente)",
    "Pré-septal leve (≥ 1 ano, bom estado geral, exame ocular normal, família confiável): antibiótico oral 7–10 dias, analgesia, compressas; reavaliar em 24–48 h",
    "Internar a pré-septal se: < 1 ano, toxemia, sem melhora em 24–48 h, não aceita VO ou sem condição de retorno",
    "Orbitária ou dúvida: internar, jejum se possível cirurgia, cabeceira elevada, TC de órbitas e seios da face com contraste, antibiótico IV na hora (ceftriaxona + clindamicina ou vancomicina; acrescentar metronidazol se suspeita intracraniana ou origem dentária)",
    "Acionar oftalmologia e otorrinolaringologia no mesmo dia; drenagem cirúrgica se abscesso subperiosteal grande, piora visual ou falha em 24–48 h",
    "Descongestionante nasal e lavagem com soro fisiológico se sinusite associada; não há evidência para corticoide de rotina na emergência",
    "Atualizar a vacina antitetânica se trauma; colher hemocultura nos casos graves"
  ],
  exames: [
    "Pré-septal leve: diagnóstico clínico, sem exames obrigatórios",
    "Orbitária ou internação: hemograma, PCR, hemocultura, função renal",
    "TC de órbitas e seios da face com contraste: suspeita de celulite orbitária, impossibilidade de examinar o olho, falha do tratamento, sinais neurológicos",
    "RM de crânio ou angio-TC venosa se suspeita de trombose do seio cavernoso ou complicação intracraniana"
  ],
  diferenciais: [
    "Dacriocistite (canto interno), hordéolo e calázio",
    "Conjuntivite com edema palpebral, reação alérgica/angioedema (prurido, sem dor, sem febre), picada de inseto",
    "Trauma (hematoma), herpes zóster oftálmico, impetigo",
    "Tumor orbitário (rabdomiossarcoma na criança), pseudotumor inflamatório, oftalmopatia de Graves",
    "Fístula carotídeo-cavernosa (olho vermelho, sopro, proptose pulsátil)"
  ],
  tratamento: [
    {
      droga: "Amoxicilina + clavulanato (pré-septal)",
      linha: "l1",
      dose: "Adulto: 875/125 mg. Criança: 45 mg/kg/dia de amoxicilina (até 90 mg/kg/dia se sinusite ou risco de pneumococo resistente; máx. 875 mg/dose)",
      via: "VO",
      intervalo: "12/12 h",
      duracao: "7 a 10 dias",
      monitorizacao: "Reavaliar em 24–48 h; piora ou novos sinais oculares = IV",
      contraindicacoes: "Alergia a penicilina",
      ajustes: "Alergia: cefalexina 50 mg/kg/dia de 6/6 h (adulto 500 mg 6/6 h) ou clindamicina 30 mg/kg/dia de 8/8 h (adulto 300 mg 8/8 h). MRSA: clindamicina ou sulfametoxazol-trimetoprima"
    },
    {
      droga: "Ceftriaxona (orbitária)",
      linha: "l1",
      dose: "Adulto: 2 g. Criança: 50 mg/kg/dose (máx. 2 g)",
      via: "IV",
      intervalo: "Adulto: 24/24 h (12/12 h se suspeita intracraniana). Criança: 12/12 a 24/24 h",
      duracao: "IV até melhora clínica clara; total 14–21 dias (completar VO)",
      monitorizacao: "Acuidade visual e movimentos oculares a cada 4–6 h nas primeiras 24–48 h",
      contraindicacoes: "Anafilaxia a cefalosporina",
      ajustes: "Sempre associar cobertura para estafilococo (clindamicina ou vancomicina)"
    },
    {
      droga: "Clindamicina (orbitária)",
      linha: "adj",
      dose: "Adulto: 600 mg. Criança: 10–13 mg/kg/dose (máx. 900 mg)",
      via: "IV",
      intervalo: "8/8 h",
      duracao: "Junto com a ceftriaxona",
      monitorizacao: "Diarreia",
      contraindicacoes: "Colite prévia por clindamicina",
      ajustes: "Cobre estafilococo (inclusive muitos MRSA comunitários) e anaeróbios. Grave ou MRSA resistente: vancomicina 15 mg/kg/dose IV de 6/6 a 8/8 h, ajustada por nível sérico"
    },
    {
      droga: "Metronidazol",
      linha: "adj",
      dose: "Adulto: 500 mg. Criança: 7,5 mg/kg/dose (máx. 500 mg)",
      via: "IV",
      intervalo: "8/8 h",
      duracao: "Junto com a ceftriaxona",
      monitorizacao: "—",
      contraindicacoes: "1º trimestre da gestação (avaliar risco-benefício)",
      ajustes: "Se suspeita de complicação intracraniana ou origem dentária"
    }
  ],
  prescricao: {
    ambulatorial: "CELULITE PRÉ-SEPTAL LEVE — ADULTO\nUSO ORAL\n1. Amoxicilina + clavulanato de potássio 875/125 mg ---- 20 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas por 10 dias, com alimento.\n2. Dipirona 500 mg ------------------------------------ 1 caixa\n   Tomar 1 a 2 comprimidos de 6 em 6 horas se dor ou febre.\nUSO EXTERNO\n3. Compressa morna sobre a pálpebra por 10 minutos, 4 vezes ao dia.\n\nCELULITE PRÉ-SEPTAL LEVE — CRIANÇA ≥ 1 ANO\nUSO ORAL\n1. Amoxicilina + clavulanato suspensão 400/57 mg/5 mL -- 1 frasco\n   45 mg/kg/dia de amoxicilina dividida de 12 em 12 horas por 10 dias (= 0,28 mL/kg por dose).\n2. Paracetamol 200 mg/mL gotas ------------------------ 1 frasco\n   1 gota/kg (máx. 35 gotas) de 6 em 6 horas se dor ou febre.\n\nRETORNO OBRIGATÓRIO EM 24 A 48 HORAS.",
    hospitalar: "CELULITE ORBITÁRIA — ADULTO\n1. Dieta zero até avaliação cirúrgica; cabeceira a 30°.\n2. Ceftriaxona 2 g IV de 24/24 h (12/12 h se suspeita intracraniana).\n3. Clindamicina 600 mg IV de 8/8 h (ou vancomicina 15 mg/kg IV de 8/8 h se MRSA/grave).\n4. Metronidazol 500 mg IV de 8/8 h se suspeita intracraniana ou origem dentária.\n5. Dipirona 1 g IV de 6/6 h se dor ou febre.\n6. Soro fisiológico 0,9% nasal, 2 jatos em cada narina de 6/6 h.\n7. Acuidade visual, pupilas e motilidade ocular de 4/4 h — avisar se piorar.\n8. TC de órbitas e seios da face com contraste; oftalmologia e ORL."
  },
  orientacoesRetorno: [
    "Voltar em 24–48 h para reavaliação, mesmo melhorando",
    "Voltar imediatamente se: o olho ficar saltado, doer ao mexer, a visão embaçar ou ficar dupla, febre alta, dor de cabeça forte, vômitos ou sonolência",
    "Tomar o antibiótico até o fim",
    "Tratar a sinusite associada (lavagem nasal com soro)"
  ],
  encaminhar: [
    "Internação + oftalmologia e ORL no mesmo dia: toda celulite orbitária ou dúvida, < 1 ano, toxemia, falha do oral",
    "Neurocirurgia: complicação intracraniana"
  ],
  relacionadas: ["dacriocistite", "hordeolo", "celulite-erisipela", "conjuntivite"],
  fontes: [
    "American Academy of Ophthalmology — EyeWiki: Preseptal Cellulitis e Orbital Cellulitis (revisão 2024)",
    "Danishyar A, Sergent SR — Orbital Cellulitis. StatPearls, 2023",
    "American Academy of Pediatrics — Red Book 2024: infecções de pele e partes moles; doses pediátricas",
    "Infectious Diseases Society of America — Practice guidelines for skin and soft tissue infections (2014)"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
