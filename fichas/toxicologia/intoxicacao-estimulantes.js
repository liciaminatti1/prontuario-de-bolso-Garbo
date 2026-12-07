// Intoxicação por cocaína, crack, anfetaminas, ecstasy (MDMA) e outros estimulantes
registrarFicha({
  id: "intoxicacao-estimulantes",
  especialidade: "toxicologia",
  caminho: "ps",
  publico: "ambos",
  titulo: "Intoxicação por cocaína, crack, anfetaminas e ecstasy (estimulantes)",
  resumo: "Síndrome simpatomimética por cocaína/crack, anfetaminas, metanfetamina, MDMA (ecstasy) e catinonas sintéticas: agitação, taquicardia, hipertensão, hipertermia, convulsão e dor torácica. Base do tratamento: benzodiazepínico, resfriamento e tratar as complicações.",
  palavrasChave: "intoxicacao cocaina crack po anfetamina metanfetamina ecstasy mdma bala doce catinona sais de banho estimulante simpatomimetico agitacao delirium excitado hipertermia dor toracica cocaina iam vasoespasmo convulsao rabdomiolise hiponatremia mdma serotoninergica overdose droga de abuso",
  critico: {
    tempo: "Benzodiazepínico + resfriar",
    texto: "Agitação, taquicardia e hipertensão respondem a benzodiazepínico IV em doses repetidas. Temperatura ≥ 40 °C é emergência: resfriamento ativo imediato. Dor torácica: ECG em 10 min."
  },
  alarmes: [
    "Temperatura ≥ 40 °C, rigidez ou agitação extrema (delirium excitado): risco de morte — sedação e resfriamento imediatos",
    "Dor torácica, supra de ST, dissecção de aorta (dor lancinante, assimetria de pulsos)",
    "Convulsão, déficit focal ou cefaleia súbita (AVC hemorrágico, HSA)",
    "QRS > 120 ms ou arritmia ventricular (bloqueio de canais de sódio pela cocaína)",
    "Urina escura, CK alta, potássio alto: rabdomiólise e LRA",
    "MDMA: confusão, vômitos ou convulsão por hiponatremia; síndrome serotoninérgica",
    "Body packer (cápsulas engolidas): sinais de intoxicação = ruptura — cirurgia"
  ],
  condutaInicial: [
    "ABCDE, monitor, acesso venoso, glicemia capilar e temperatura central",
    "Ambiente calmo; contenção física só pelo tempo necessário para sedar (contenção prolongada piora hipertermia e acidose)",
    "Benzodiazepínico IV titulado: diazepam 5–10 mg a cada 5–10 min ou midazolam 2–5 mg IV (5–10 mg IM se sem acesso) até o controle",
    "Temperatura ≥ 39 °C: resfriamento ativo (retirar roupas, borrifar água e ventilar, gelo em axilas/virilhas; ≥ 40 °C imersão se possível); antitérmico não funciona",
    "ECG de 12 derivações em todos; troponina se dor torácica ou alteração",
    "SF 0,9% para hidratação e prevenção de rabdomiólise (cuidado com MDMA e hiponatremia)",
    "Exames: eletrólitos (Na), CK, creatinina, gasometria com lactato, troponina, β-hCG na mulher; TC de crânio se cefaleia, déficit ou rebaixamento",
    "Ligar para o CIATox (Disque-Intoxicação 0800 722 6001) e notificar intoxicação exógena (SINAN)"
  ],
  fataisExcluir: [
    "Infarto agudo do miocárdio (vasoespasmo/trombose coronariana)",
    "Dissecção de aorta",
    "AVC hemorrágico e hemorragia subaracnóidea",
    "Hipertermia grave com CIVD e falência de múltiplos órgãos",
    "Arritmia ventricular por bloqueio de canal de sódio (QRS largo)",
    "Hiponatremia grave (MDMA) e síndrome serotoninérgica",
    "Hipoglicemia, TCE, meningite/encefalite e abstinência alcoólica como causas da agitação"
  ],
  proximaDecisao: "Sintomas controlados com benzodiazepínico, ECG normal, temperatura e exames normais após 6 h de observação → alta com abordagem do uso de substância. Dor torácica com ECG/troponina alterados, hipertermia, convulsão, QRS largo, rabdomiólise ou necessidade de sedação contínua → internação (UTI se grave).",
  clinica: {
    anamnese: [
      "Substância, via (inalada, aspirada, injetada, oral), quantidade e horário; mistura com álcool (cocaetileno) ou outras drogas",
      "Dor torácica, palpitação, dispneia, cefaleia, déficit, convulsão",
      "Cápsulas engolidas (body packer) ou escondidas às pressas (body stuffer)",
      "Uso de antidepressivos/ISRS (risco serotoninérgico com MDMA), cardiopatia prévia, gestação"
    ],
    exameFisico: [
      "Taquicardia, hipertensão, midríase, sudorese (diferencia da síndrome anticolinérgica, que tem pele seca)",
      "Temperatura central, rigidez muscular, clônus e hiper-reflexia (síndrome serotoninérgica)",
      "Pulsos e PA nos dois braços (dissecção); ausculta cardíaca e pulmonar (edema pulmonar, pneumotórax pela inalação)",
      "Exame neurológico completo e pupilas; sinais de trauma",
      "Lesões de septo nasal, queimaduras labiais/digitais (crack), marcas de injeção"
    ],
    diferenciais: [
      { dx: "Síndrome anticolinérgica", pista: "Pele e mucosas secas, retenção urinária, ruídos hidroaéreos diminuídos, delirium" },
      { dx: "Síndrome serotoninérgica", pista: "Clônus induzível/ocular, hiper-reflexia, tremor, diarreia; ISRS, tramadol, MDMA" },
      { dx: "Abstinência alcoólica / delirium tremens", pista: "Último uso de álcool há 6–72 h, tremor, alucinações" },
      { dx: "Tireotoxicose (crise tireotóxica)", pista: "Bócio, história tireoidiana, febre e taquiarritmia sem uso de droga" },
      { dx: "Hipoglicemia, sepse, encefalite, TCE", pista: "Glicemia capilar, febre com foco, rigidez de nuca, trauma" },
      { dx: "Síndrome neuroléptica maligna", pista: "Uso de antipsicótico, rigidez em cano de chumbo, evolução em dias" }
    ],
    gravidade: [
      "Temperatura ≥ 40 °C, acidose metabólica, lactato alto, CIVD",
      "Agitação refratária a doses repetidas de benzodiazepínico",
      "Dor torácica com alteração de ECG ou troponina",
      "QRS > 120 ms, arritmia ventricular, convulsão, rebaixamento",
      "Sódio < 125 mEq/L (MDMA), CK > 5.000 U/L ou LRA"
    ]
  },
  exames: [
    { nome: "Eletrocardiograma", pedido: "Eletrocardiograma de 12 derivações. HD: intoxicação por estimulante (cocaína/anfetamina) com taquicardia.", porQue: "Isquemia por vasoespasmo, arritmias e alargamento do QRS (bloqueio de canais de sódio pela cocaína).", esperar: "Taquicardia sinusal; pode haver supra/infra de ST, QRS > 120 ms, QTc longo.", interpretacao: "Supra de ST persistente após benzodiazepínico e nitrato → hemodinâmica. QRS > 120 ms → bicarbonato de sódio.", limitacoes: "Repolarização precoce é comum em jovens; comparar com ECG prévio e seriar." },
    { nome: "Troponina", pedido: "Dosagem de troponina (0 h e repetir conforme protocolo do kit).", porQue: "Infarto por cocaína ocorre mesmo em jovens sem fatores de risco.", esperar: "Normal na maioria; elevada no IAM ou miocardite tóxica.", interpretacao: "Elevação com delta → manejo como SCA (sem betabloqueador na fase aguda).", limitacoes: "Pode subir por rabdomiólise intensa/LRA (menor especificidade)." },
    { nome: "Sódio, potássio, creatinina e CK", pedido: "Dosagem de sódio, potássio, creatinina, ureia e CK.", porQue: "Hiponatremia (MDMA), rabdomiólise, hipercalemia e LRA.", esperar: "CK alta na agitação prolongada; Na baixo no MDMA.", interpretacao: "CK > 5× LSN → hidratação vigorosa; Na < 125 com sintomas → salina hipertônica.", limitacoes: "CK pode subir até 24–72 h: repetir." },
    { nome: "Gasometria com lactato e glicemia", pedido: "Gasometria venosa com lactato e glicemia.", porQue: "Acidose metabólica por agitação/hipertermia; descartar hipoglicemia.", esperar: "Acidose lática na agitação grave.", interpretacao: "pH < 7,2 ou lactato persistentemente alto: gravidade, UTI.", limitacoes: "—" },
    { nome: "TC de crânio sem contraste", pedido: "Tomografia computadorizada de crânio sem contraste. HD: cefaleia/déficit após uso de cocaína — excluir AVC hemorrágico/HSA.", porQue: "Cocaína e anfetaminas causam AVC hemorrágico, HSA e isquemia.", esperar: "Normal na intoxicação não complicada.", interpretacao: "Hemorragia → neurocirurgia/UTI; controle pressórico.", limitacoes: "TC normal não exclui HSA inicial pequena: punção lombar se forte suspeita." }
  ],
  tratamento: [
    { droga: "Diazepam", linha: "l1", dose: "Adulto 5–10 mg; criança 0,1–0,2 mg/kg (máx. 10 mg por dose)", via: "IV lento", intervalo: "Repetir a cada 5–10 min até o controle da agitação, taquicardia e hipertensão", duracao: "Conforme resposta", monitorizacao: "Nível de consciência, FR, SpO₂ (depressão respiratória com doses altas e álcool)", contraindicacoes: "Insuficiência respiratória sem suporte ventilatório disponível", ajustes: "Não diluir em soro (precipita); IM tem absorção errática — preferir midazolam IM" },
    { droga: "Midazolam", linha: "alt", dose: "Adulto 2–5 mg IV ou 5–10 mg IM; criança 0,05–0,1 mg/kg IV (máx. 5 mg) ou 0,1–0,2 mg/kg IM (máx. 10 mg)", via: "IV ou IM", intervalo: "Repetir a cada 5–10 min (IV) ou 15–20 min (IM)", duracao: "Agitação refratária: infusão contínua em UTI com via aérea protegida", monitorizacao: "FR, SpO₂, PA", contraindicacoes: "—", ajustes: "Preferir quando não há acesso venoso (IM)" },
    { droga: "Ácido acetilsalicílico", linha: "adj", dose: "300 mg (adulto)", via: "VO, mastigado", intervalo: "Dose única", duracao: "—", monitorizacao: "Sangramento", contraindicacoes: "Suspeita de dissecção de aorta ou AVC hemorrágico; alergia", ajustes: "Na dor torácica com suspeita de SCA" },
    { droga: "Nitroglicerina / dinitrato de isossorbida", linha: "adj", dose: "Isossorbida 5 mg SL (repetir até 3×) ou nitroglicerina IV 5–10 mcg/min titulada", via: "SL ou IV", intervalo: "Conforme dor e PA", duracao: "—", monitorizacao: "PA (evitar hipotensão)", contraindicacoes: "PAS < 90 mmHg, uso de sildenafil/tadalafila", ajustes: "Dor torácica ou hipertensão que persistem após benzodiazepínico" },
    { droga: "Bicarbonato de sódio 8,4%", linha: "adj", dose: "1–2 mEq/kg (1–2 mL/kg) em bolus", via: "IV", intervalo: "Repetir até QRS < 120 ms; alvo pH 7,45–7,55", duracao: "—", monitorizacao: "QRS, gasometria, sódio e potássio", contraindicacoes: "Alcalose grave", ajustes: "Indicação: QRS > 120 ms ou arritmia ventricular por cocaína" },
    { droga: "Betabloqueador isolado (propranolol, metoprolol, esmolol)", linha: "ci", dose: "—", via: "—", intervalo: "—", duracao: "—", monitorizacao: "—", contraindicacoes: "Evitar na fase aguda: pode piorar o vasoespasmo coronariano (estímulo alfa sem oposição)", ajustes: "Hipertensão refratária: benzodiazepínico + nitrato; considerar nitroprussiato" },
    { droga: "Haloperidol", linha: "ci", dose: "—", via: "—", intervalo: "—", duracao: "—", monitorizacao: "—", contraindicacoes: "Evitar como 1ª escolha: reduz limiar convulsivo, prejudica a perda de calor e prolonga QT", ajustes: "Se psicose persistente após o controle autonômico, discutir com psiquiatria" }
  ],
  destino: {
    agora: ["Benzodiazepínico titulado, resfriamento se T ≥ 39 °C, ECG e exames", "Contatar CIATox; notificar intoxicação exógena"],
    reavaliar: ["A cada 15–30 min até controle da agitação e dos sinais vitais", "ECG e troponina seriados se dor torácica"],
    alta: ["Assintomático após observação mínima de 6 h, ECG e exames normais", "Abordagem breve do uso de substância e encaminhamento ao CAPS AD; orientar não usar com álcool"],
    observacao: ["Dor torácica em investigação (troponina seriada)", "Agitação que respondeu ao tratamento"],
    internacao: ["Troponina/ECG alterados, convulsão, rabdomiólise, LRA, hiponatremia", "UTI: hipertermia ≥ 40 °C, sedação contínua, QRS largo, arritmia, rebaixamento"],
    transferencia: ["SCA com supra de ST → hemodinâmica", "AVC hemorrágico/HSA → neurocirurgia", "Body packer sintomático → cirurgia"]
  },
  prescricao: {
    hospitalar: "1. Dieta zero até controle da agitação\n2. SF 0,9% 1.000 mL IV em 1 h; depois 125–250 mL/h (ajustar pela diurese, CK e sódio)\n3. Diazepam 10 mg IV lento, repetir a cada 5–10 min SN agitação/taquicardia/hipertensão (máx. conforme resposta e FR)\n   (Sem acesso: midazolam 5–10 mg IM)\n4. Resfriamento ativo se T ≥ 39 °C (retirar roupas, borrifar água e ventilar, bolsas de gelo em axilas e virilhas)\n5. Isossorbida 5 mg SL SN dor torácica (se PAS ≥ 90 e sem inibidor da PDE5)\n6. Monitorização cardíaca contínua, SpO₂, PA de 15/15 min, temperatura de 30/30 min\n7. ECG na admissão e se dor; glicemia capilar\n8. Diurese de 1/1 h; balanço hídrico\n9. Exames: Na, K, creatinina, ureia, CK, troponina, gasometria com lactato, β-hCG (mulher)\n10. Não usar betabloqueador isolado na fase aguda\nCriança: diazepam 0,1–0,2 mg/kg IV (máx. 10 mg) ou midazolam 0,1–0,2 mg/kg IM (máx. 10 mg); SF 0,9% 10–20 mL/kg."
  },
  orientacoesRetorno: [
    "Voltar imediatamente se dor no peito, falta de ar, palpitação, desmaio, convulsão, fraqueza de um lado do corpo ou febre alta",
    "Urina escura ou muito pouca urina nos próximos dias: procurar atendimento",
    "Não associar com álcool ou outras drogas; não usar sozinho",
    "Acompanhamento no CAPS AD ou na UBS para tratamento do uso de substâncias"
  ],
  tabelas: [
    { titulo: "Síndromes tóxicas que mais confundem", colunas: ["Síndrome", "Pele", "Pupilas", "Outros achados"],
      linhas: [["Simpatomimética (cocaína, anfetamina)", "Sudorese", "Midríase", "Taquicardia, hipertensão, hipertermia, agitação"], ["Anticolinérgica (atropina, anti-histamínicos, tricíclicos)", "Seca, quente, vermelha", "Midríase", "Retenção urinária, íleo, delirium"], ["Serotoninérgica (ISRS, MDMA, tramadol)", "Sudorese", "Midríase", "Clônus, hiper-reflexia, tremor, diarreia"], ["Colinérgica (organofosforado, chumbinho)", "Sudorese", "Miose", "Bradicardia, broncorreia, salivação, fasciculações"], ["Opioide", "Normal", "Miose", "Depressão respiratória e de consciência"]] }
  ],
  fontes: ["Ministério da Saúde/ANVISA — Rede Nacional de Centros de Informação e Assistência Toxicológica (RENACIAT), Disque-Intoxicação 0800 722 6001", "AHA — Scientific Statement: Management of cocaine-associated chest pain and myocardial infarction (2008) e Guidelines ACC/AHA 2025 para SCA", "Goldfrank's Toxicologic Emergencies, 11ª ed. (2019)", "Ministério da Saúde — Notificação de intoxicação exógena (SINAN)"],
  revisao: "2026-12-07",
  versao: "1.0"
});
