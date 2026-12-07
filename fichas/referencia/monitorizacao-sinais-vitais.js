// Monitorização, sinais vitais do adulto e balanço hídrico
registrarFicha({
  id: "monitorizacao-sinais-vitais",
  especialidade: "referencia",
  caminho: "ps",
  publico: "adulto",
  formato: "curto",
  titulo: "Monitorização cardíaca, sinais vitais do adulto e balanço hídrico",
  resumo: "Valores de referência dos sinais vitais do adulto, frequência de verificação, montagem do monitor cardíaco (eletrodos e alarmes), diurese e cálculo do balanço hídrico. Para criança, ver Sinais vitais pediátricos.",
  palavrasChave: "sinais vitais adulto valores normais frequencia cardiaca frequencia respiratoria pressao arterial saturacao temperatura monitorizacao cardiaca monitor multiparametrico eletrodos cardioscopia alarmes balanco hidrico ganhos perdas perdas insensiveis diurese oliguria anuria controle de diurese pam pressao arterial media news2",
  critico: {
    tempo: "Sinal alterado = reavaliar",
    texto: "Sinal vital alterado exige reavaliação médica, não só repetir a medida. Use o NEWS2 para decidir a frequência de controle e quando chamar ajuda (ver Deterioração clínica)."
  },
  alarmes: [
    "PAS < 90 mmHg ou PAM < 65 mmHg; queda > 40 mmHg da PAS habitual",
    "FC < 40 ou > 130 bpm; FR < 8 ou > 25 irpm",
    "SpO₂ < 92% (< 88% no DPOC retentor) apesar de O₂",
    "Temperatura ≥ 39 °C ou < 35 °C",
    "Diurese < 0,5 mL/kg/h por 6 h ou anúria",
    "Rebaixamento novo do nível de consciência"
  ],
  conduta: [
    "Verificar: PA, FC, FR, SpO₂, temperatura, nível de consciência (AVDN ou Glasgow), dor e glicemia capilar quando indicado",
    "Frequência mínima pelo NEWS2: 0 → 12/12 h; 1–4 → 4–6/6 h; 5–6 (ou 3 em um parâmetro) → 1/1 h e avaliação médica urgente; ≥ 7 → contínua e equipe de emergência",
    "Monitor cardíaco: pele limpa e seca; 3 eletrodos (padrão AHA): branco no braço direito (infraclavicular direita), preto no braço esquerdo, vermelho no flanco/perna esquerda; 5 eletrodos: + verde na perna direita e marrom no precórdio (V1)",
    "Padrão europeu (IEC): vermelho braço direito, amarelo braço esquerdo, verde perna esquerda, preto perna direita — conferir a legenda do cabo",
    "Escolher derivação com onda P visível (DII) para ritmo; ECG de 12 derivações para isquemia (o monitor não substitui)",
    "Alarmes sempre ligados, ajustados ao paciente (ex.: FC 50–120, SpO₂ < 90%, PAS < 90) e audíveis; checar a cada passagem de plantão",
    "Oxímetro: dedo aquecido e bem perfundido; curva pletismográfica boa; esmalte escuro e hipoperfusão falseiam; não detecta CO (intoxicação por monóxido de carbono)",
    "PA não invasiva: manguito com largura ~40% da circunferência do braço; manguito pequeno superestima a PA; não usar no braço com fístula ou do lado de esvaziamento axilar",
    "Diurese: sonda vesical com coletor e medição horária no paciente grave; anotar volume, aspecto e cor",
    "Balanço hídrico (mL): GANHOS (VO, dieta enteral, soros, medicamentos diluídos, hemoderivados) − PERDAS (diurese, vômitos, sonda aberta, drenos, evacuações líquidas, perdas insensíveis); fechar a cada 6 h e em 24 h",
    "Perdas insensíveis (pele e respiração): cerca de 10 mL/kg/dia no adulto afebril; acrescentar ~10–15% por grau acima de 37 °C; mais na taquipneia e em queimados",
    "Peso diário no mesmo horário e balança é o melhor marcador de balanço acumulado"
  ],
  tabelas: [
    { titulo: "Sinais vitais de referência do adulto em repouso", colunas: ["Parâmetro", "Referência", "Atenção"],
      linhas: [["Frequência cardíaca", "60–100 bpm", "< 50 ou > 110 bpm"], ["Frequência respiratória", "12–20 irpm", "< 10 ou > 22 irpm"], ["Pressão arterial", "< 120/80 mmHg (ótima)", "PAS < 90, PAM < 65, ≥ 180/110"], ["PAM", "70–105 mmHg", "< 65 mmHg (alvo no choque ≥ 65)"], ["SpO₂", "≥ 95% em ar ambiente", "< 92% (alvo 88–92% se DPOC retentor)"], ["Temperatura axilar", "35,8–37,2 °C", "Febre ≥ 37,8 °C; hipotermia < 35 °C"], ["Diurese", "≥ 0,5 mL/kg/h (~1 mL/kg/h)", "Oligúria < 0,5 mL/kg/h por 6 h; anúria < 100 mL/24 h"], ["Glicemia capilar", "70–180 mg/dL no internado", "< 70 hipoglicemia; > 250 investigar"]],
      nota: "PAM = (PAS + 2 × PAD) ÷ 3. Valores habituais do paciente importam mais que o valor isolado." },
    { titulo: "Exemplo de balanço hídrico em 24 h (adulto de 70 kg, afebril)", colunas: ["Ganhos", "mL", "Perdas", "mL"],
      linhas: [["Soro IV", "1.500", "Diurese", "1.400"], ["Via oral / dieta", "800", "Vômitos / SNG", "200"], ["Medicações diluídas", "200", "Perdas insensíveis (10 mL/kg)", "700"], ["Total", "2.500", "Total", "2.300"]],
      nota: "Balanço = 2.500 − 2.300 = +200 mL (positivo)." }
  ],
  prescricao: {
    hospitalar: "Controles (adaptar à gravidade):\n1. Sinais vitais (PA, FC, FR, SpO₂, temperatura e nível de consciência) de 4/4 h e escore NEWS2; avisar plantonista se NEWS2 ≥ 5 ou PAS < 90, FC > 130, FR > 25, SpO₂ < 92%, T ≥ 39 °C, rebaixamento\n2. Monitorização cardíaca contínua e oximetria de pulso (alarmes ativos)\n3. Glicemia capilar de 6/6 h (ou antes das refeições e às 22 h se em insulina)\n4. Diurese de 6/6 h (1/1 h se instável, com sonda vesical); avisar se < 0,5 mL/kg/h\n5. Balanço hídrico parcial de 6/6 h e total em 24 h\n6. Peso diário em jejum\n7. Escala de dor a cada verificação de sinais vitais"
  },
  orientacoesRetorno: [
    "Medir a PA em casa sentado, após 5 min de repouso, braço apoiado na altura do coração, sem ter fumado ou tomado café 30 min antes",
    "Procurar atendimento se PA ≥ 180/110 com dor de cabeça forte, dor no peito, falta de ar ou alteração visual"
  ],
  fontes: ["Royal College of Physicians — NEWS2 (2017)", "AHA — Practice standards for ECG monitoring in hospital settings (2017)", "Diretrizes Brasileiras de Hipertensão Arterial — SBC/SBH/SBN (2020) e atualização 2025", "KDIGO — Acute Kidney Injury (2012)"],
  revisao: "2026-12-07",
  versao: "1.0"
});
