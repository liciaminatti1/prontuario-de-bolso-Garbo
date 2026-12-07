// Dor aguda no pronto-socorro: escalas, escada analgésica e opioides
registrarFicha({
  id: "dor-aguda-ps",
  especialidade: "emergencia",
  caminho: "ps",
  publico: "ambos",
  titulo: "Dor aguda no PS: escalas, escada analgésica e uso seguro de opioides",
  resumo: "Avaliação e tratamento da dor aguda em adultos e crianças: escalas por idade e condição, analgesia multimodal pela intensidade, titulação de morfina, cetamina em dose analgésica e reavaliação. Tratar a dor não atrasa nem mascara o diagnóstico.",
  palavrasChave: "dor aguda analgesia manejo da dor escala de dor eva escala visual analogica escala numerica faces wong baker flacc painad bps cpot escada analgesica oms analgesia multimodal opioide morfina tramadol codeina cetamina subdissociativa dipirona paracetamol cetoprofeno cetorolaco ibuprofeno naloxona depressao respiratoria dor intensa oligoanalgesia",
  critico: {
    tempo: "Analgesia em até 30 min",
    texto: "Medir a dor na triagem e tratar logo: dor intensa (≥ 7/10) merece analgesia IV em até 30 min, com reavaliação em 15–30 min. Analgesia precoce não prejudica o diagnóstico de abdome agudo."
  },
  alarmes: [
    "Dor desproporcional ao exame (isquemia mesentérica, síndrome compartimental, fasceíte necrosante)",
    "Dor torácica, dor abdominal com instabilidade, cefaleia súbita intensa: tratar a causa em paralelo",
    "Sonolência excessiva, FR < 10 (adulto) ou SpO₂ caindo após opioide: depressão respiratória — naloxona",
    "Idoso, DPOC, apneia do sono, insuficiência renal, uso de benzodiazepínico: opioide em dose menor e monitorizado",
    "Dor refratária a doses adequadas: reavaliar o diagnóstico"
  ],
  condutaInicial: [
    "Medir a dor com escala adequada à idade e à condição (tabela) e registrar como sinal vital",
    "Investigar a causa em paralelo; tratar a dor não atrasa exames nem interconsulta",
    "Dor leve (1–3): dipirona ou paracetamol VO ± AINE",
    "Dor moderada (4–6): dipirona ou paracetamol + AINE (se não contraindicado) ± opioide fraco (tramadol)",
    "Dor intensa (7–10): analgesia IV multimodal + morfina titulada (2–4 mg IV a cada 5–10 min); considerar cetamina 0,1–0,3 mg/kg",
    "Medidas não farmacológicas: imobilizar fraturas, gelo, posição de conforto, presença do acompanhante na criança",
    "Bloqueios regionais quando disponíveis (ex.: bloqueio do nervo femoral/fáscia ilíaca na fratura de fêmur do idoso)",
    "Reavaliar 15–30 min após IV (60 min após VO) e registrar"
  ],
  fataisExcluir: [
    "Síndrome coronariana aguda e dissecção de aorta",
    "Isquemia mesentérica e abdome agudo perfurativo",
    "Síndrome compartimental",
    "Hemorragia subaracnóidea",
    "Gravidez ectópica rota",
    "Torção testicular ou ovariana"
  ],
  proximaDecisao: "Dor controlada (≤ 3/10 ou redução ≥ 50%) e causa definida → seguir a ficha da causa e prescrever analgesia domiciliar com horário e limite de dias. Dor não controlada após opioide titulado → reavaliar diagnóstico, associar cetamina ou bloqueio, considerar internação.",
  clinica: {
    anamnese: [
      "Local, início, intensidade (0–10), caráter, irradiação, fatores de piora e alívio",
      "Analgésicos já usados (dose e horário) para não exceder doses máximas",
      "Alergias (AINE, dipirona, opioides), úlcera/sangramento, doença renal, asma com AINE, gestação",
      "Uso crônico de opioide, benzodiazepínico ou álcool; história de dependência"
    ],
    exameFisico: [
      "Sinais vitais completos; dor pode elevar FC e PA",
      "Exame direcionado à causa; sinais de irritação peritoneal, déficit neurológico, perfusão do membro",
      "Comportamento de dor em quem não fala (caretas, choro, rigidez, proteção do segmento)"
    ],
    diferenciais: [
      { dx: "Dor neuropática", pista: "Queimação, choque, alodinia; responde pouco a opioide — gabapentinoide/antidepressivo" },
      { dx: "Cólica (renal, biliar)", pista: "AINE é muito eficaz; opioide se necessário" },
      { dx: "Busca de opioide / dependência", pista: "Não presumir sem dados; tratar a dor e abordar o uso com cuidado" }
    ],
    gravidade: [
      "Dor ≥ 7/10 apesar de analgesia",
      "Sinais de choque ou de causa grave subjacente",
      "Depressão respiratória após opioide"
    ]
  },
  exames: [
    { nome: "Conforme a causa", pedido: "Exames direcionados pela hipótese diagnóstica da dor (ver ficha específica).", porQue: "A dor é sintoma: a causa define exames e destino.", esperar: "—", interpretacao: "—", limitacoes: "Não há exame para medir a dor: vale o relato do paciente." },
    { nome: "Creatinina", pedido: "Dosagem de creatinina sérica.", porQue: "Antes de AINE em idoso, desidratado, cardiopata ou nefropata; morfina acumula na insuficiência renal.", esperar: "Normal na maioria.", interpretacao: "TFG < 30: evitar AINE; preferir fentanil ou reduzir dose de morfina.", limitacoes: "Não precisa aguardar o resultado para a 1ª dose na maioria dos pacientes jovens." }
  ],
  tratamento: [
    { droga: "Dipirona", linha: "l1", dose: "Adulto 1 g; criança 15 mg/kg (máx. 1 g)", via: "IV lento (diluída) ou VO", intervalo: "6/6 h", duracao: "Conforme dor", monitorizacao: "PA (hipotensão com IV rápida)", contraindicacoes: "Alergia, discrasia sanguínea, < 3 meses ou < 5 kg", ajustes: "IV: diluir em 10–20 mL de SF e infundir lentamente; máx. 4 g/dia" },
    { droga: "Paracetamol", linha: "l1", dose: "Adulto 500–1.000 mg; criança 10–15 mg/kg (máx. 1 g)", via: "VO", intervalo: "6/6 h", duracao: "Conforme dor", monitorizacao: "Dose total diária", contraindicacoes: "Hepatopatia grave", ajustes: "Máx. 4 g/dia (3 g se etilismo, desnutrição ou hepatopatia); criança máx. 75 mg/kg/dia" },
    { droga: "Cetoprofeno", linha: "l1", dose: "Adulto 100 mg", via: "IV em 20 min (diluído em 100 mL de SF)", intervalo: "12/12 h", duracao: "Até 3–5 dias", monitorizacao: "Função renal, sangramento", contraindicacoes: "TFG < 30, sangramento ativo, úlcera, gestação no 3º trimestre, asma com AINE, IC descompensada", ajustes: "Criança: ibuprofeno 10 mg/kg VO de 8/8 h (máx. 400 mg por dose)" },
    { droga: "Cetorolaco", linha: "alt", dose: "Adulto 10–30 mg (idoso ou < 50 kg: 10–15 mg)", via: "IV ou IM", intervalo: "6/6 a 8/8 h", duracao: "Máx. 5 dias", monitorizacao: "Função renal, sangramento", contraindicacoes: "As mesmas dos AINE", ajustes: "Doses acima de 10–15 mg pouco aumentam a analgesia (efeito teto)" },
    { droga: "Tramadol", linha: "alt", dose: "Adulto 50–100 mg", via: "IV em 15–30 min (diluído em 100 mL de SF) ou VO", intervalo: "6/6 a 8/8 h", duracao: "Conforme dor", monitorizacao: "Náusea, sedação", contraindicacoes: "Epilepsia, uso de ISRS/IMAO (síndrome serotoninérgica), < 12 anos", ajustes: "Máx. 400 mg/dia (300 mg no idoso > 75 anos); associar antiemético" },
    { droga: "Morfina", linha: "l1", dose: "Adulto 2–4 mg (0,05–0,1 mg/kg); idoso 1–2 mg; criança 0,05–0,1 mg/kg (máx. 4 mg por dose inicial)", via: "IV lento", intervalo: "Repetir a cada 5–10 min até controle; depois 4/4 h ou SN", duracao: "Conforme dor", monitorizacao: "FR, SpO₂, escala de sedação; naloxona à mão", contraindicacoes: "Depressão respiratória sem suporte; cuidado na insuficiência renal (metabólito ativo)", ajustes: "Diluir 10 mg em 10 mL de SF (1 mg/mL); IM só se sem acesso" },
    { droga: "Cetamina (dose analgésica)", linha: "adj", dose: "0,1–0,3 mg/kg", via: "IV em 10–15 min (diluída em 100 mL de SF)", intervalo: "Pode repetir após 20–30 min ou infusão 0,1–0,2 mg/kg/h", duracao: "Conforme dor", monitorizacao: "PA, FC, disforia", contraindicacoes: "Psicose, hipertensão grave não controlada, SCA", ajustes: "Poupa opioide; infusão lenta reduz disforia" },
    { droga: "Naloxona", linha: "adj", dose: "0,04–0,1 mg IV, repetir a cada 2–3 min (0,4 mg na parada respiratória); criança 0,01 mg/kg (até 0,1 mg/kg na intoxicação)", via: "IV, IM ou intranasal", intervalo: "Titular até FR ≥ 10 e despertar", duracao: "Pode ser preciso repetir (ação mais curta que a morfina)", monitorizacao: "FR, SpO₂, consciência por 2 h", contraindicacoes: "—", ajustes: "Doses pequenas evitam abstinência e dor de rebote em usuários crônicos" }
  ],
  destino: {
    agora: ["Analgesia pela intensidade, reavaliação em 15–30 min e registro"],
    reavaliar: ["A cada dose; dor como 5º sinal vital"],
    alta: ["Dor controlada com analgesia oral e causa definida", "Prescrição com horário fixo, dose máxima e limite de dias; opioide pelo menor tempo"],
    observacao: ["Necessidade de opioide IV repetido", "Após naloxona: observar pelo menos 2 h"],
    internacao: ["Dor refratária ou causa que exige internação"],
    transferencia: ["Conforme a causa da dor"]
  },
  prescricao: {
    hospitalar: "1. Dipirona 1 g + AD 10 mL IV lento de 6/6 h\n2. Cetoprofeno 100 mg + SF 0,9% 100 mL IV em 20 min de 12/12 h (se TFG ≥ 30, sem sangramento ou úlcera)\n3. Morfina 10 mg + SF 0,9% 9 mL (1 mg/mL): fazer 2–4 mL IV lento SN dor ≥ 7, repetir a cada 10 min até controle (máx. conforme resposta e FR)\n4. Ondansetrona 4 mg IV SN náusea\n5. Naloxona 0,4 mg/mL: diluir 1 ampola em 9 mL de SF e fazer 1 mL (0,04 mg) IV a cada 2 min SN FR < 10 ou sedação profunda\n6. Escala de dor e de sedação, FR e SpO₂ antes e 15–30 min após cada dose\nCriança: dipirona 15 mg/kg IV (máx. 1 g); morfina 0,05–0,1 mg/kg IV (máx. 4 mg); ibuprofeno 10 mg/kg VO (máx. 400 mg).",
    ambulatorial: "USO ORAL\n1. Dipirona 500 mg ------------------------------ 1 caixa\n   Tomar 2 comprimidos (1 g) de 6 em 6 horas se dor, por até 5 dias.\n2. Ibuprofeno 400 mg ----------------------------- 10 comprimidos\n   Tomar 1 comprimido de 8 em 8 horas, após as refeições, por até 3 dias.\n(Criança: dipirona 15 mg/kg/dose de 6/6 h; ibuprofeno 10 mg/kg/dose de 8/8 h, máx. 400 mg.)"
  },
  orientacoesRetorno: [
    "Tomar os analgésicos nos horários prescritos nos primeiros dias, sem passar da dose máxima",
    "Não associar remédios com o mesmo princípio ativo (ex.: dois produtos com paracetamol)",
    "Opioide pode dar sono e prisão de ventre: não dirigir, não beber álcool",
    "Voltar se a dor piorar, mudar de lugar, ou surgir febre, vômitos, falta de ar ou desmaio"
  ],
  tabelas: [
    { titulo: "Escalas de dor por paciente", colunas: ["Paciente", "Escala", "Como usar"],
      linhas: [["Adulto e criança ≥ 8 anos", "Numérica (0–10) ou visual analógica", "0 = sem dor, 10 = pior dor imaginável"], ["Criança 3–7 anos", "Faces (Wong-Baker ou FPS-R)", "Criança aponta a face que mostra sua dor"], ["< 3 anos ou não verbal", "FLACC (face, pernas, atividade, choro, consolabilidade)", "0–10 pela observação"], ["Idoso com demência", "PAINAD", "Respiração, vocalização, expressão, corpo, consolabilidade"], ["Paciente intubado", "BPS ou CPOT", "Expressão, movimentos, adaptação ao ventilador"]] },
    { titulo: "Escada analgésica adaptada à dor aguda", colunas: ["Intensidade", "Conduta"],
      linhas: [["Leve (1–3)", "Dipirona ou paracetamol ± AINE"], ["Moderada (4–6)", "Dipirona/paracetamol + AINE ± tramadol"], ["Intensa (7–10)", "Analgesia IV multimodal + morfina titulada; considerar cetamina e bloqueio regional"]],
      nota: "Na dor aguda intensa, começar pelo degrau correspondente (não subir degrau por degrau)." }
  ],
  fontes: ["Sociedade Brasileira para o Estudo da Dor (SBED) — Dor como 5º sinal vital", "OMS — Escada analgésica (adaptação para dor aguda)", "ACEP — Optimizing the Treatment of Acute Pain in the Emergency Department (2017)", "AAP/APS — Assessment and management of children with pain in emergency settings (2023)"],
  revisao: "2026-12-07",
  versao: "1.0"
});
