/* Medicamentos: Doenças crônicas: RENAME e uso comercial (cardio, endócrino, respiratório, gastro, vitaminas, reumato, neuro, psiquiatria).
   Formato em docs/ESQUEMA-MEDICAMENTOS.md. CONFERIR SEMPRE com a bula e o protocolo local. */

adicionarMedicamentos([
  /* ---------- anti-hipertensivos: IECA / BRA ---------- */
  { id: "enalapril", nomes: ["Enalapril", "maleato de enalapril", "Renitec"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS, insuficiência cardíaca com FE reduzida, pós-IAM, nefropatia diabética/proteinúria (RENAME).",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }, { rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 20 mg", mgPorComp: 20 }],
    adulto: "HAS: 5–40 mg/dia VO em 1–2 tomadas · IC: 2,5 mg 12/12h, dobrar a cada 2 semanas até 10–20 mg 12/12h",
    renal: [{ abaixo: 30, texto: "Iniciar com 2,5 mg/dia; creatinina e K em 1–2 semanas (aceitável elevação de até 30%)." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade no 2º e 3º trimestres); trocar ao planejar gestação." },
    alergia: [], contra: ["Angioedema prévio com IECA", "Estenose bilateral de artéria renal", "K > 5,5", "Não associar a BRA nem a sacubitril-valsartana (intervalo de 36 h)", "Tosse seca: trocar por BRA"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Enalapril 10 mg ----------------------- 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas. Uso contínuo.\n   (Dosar creatinina e potássio em 1–2 semanas.)" },
      { contexto: "Adulto — insuficiência cardíaca (início)", texto: "USO ORAL\n1. Enalapril 5 mg ------------------------ 30 comprimidos\n   Tomar meio comprimido (2,5 mg) de 12 em 12 horas. Uso contínuo.\n   (Dobrar a cada 2 semanas conforme PA, K e creatinina; alvo 10–20 mg de 12/12h.)" }
    ] },
  { id: "ramipril", nomes: ["Ramipril", "Triatec", "Naprix"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS, IC com FE reduzida, prevenção cardiovascular em alto risco, pós-IAM.",
    apres: [{ rotulo: "cápsula/comprimido 2,5 mg", mgPorComp: 2.5 }, { rotulo: "cápsula/comprimido 5 mg", mgPorComp: 5 }, { rotulo: "cápsula/comprimido 10 mg", mgPorComp: 10 }],
    adulto: "2,5–10 mg VO 1×/dia (pode dividir em 2 tomadas); iniciar 2,5 mg",
    renal: [{ abaixo: 30, texto: "Iniciar 1,25 mg/dia; máximo 5 mg/dia." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade)." },
    alergia: [], contra: ["Angioedema prévio com IECA", "Estenose bilateral de artéria renal", "K > 5,5", "Não associar a BRA"],
    prescrever: [
      { contexto: "Adulto — HAS / prevenção CV", texto: "USO ORAL\n1. Ramipril 5 mg ------------------------- 30 cápsulas\n   Tomar 1 cápsula 1 vez ao dia. Uso contínuo.\n   (Iniciar com 2,5 mg; alvo 10 mg/dia. Creatinina e potássio em 1–2 semanas.)" }
    ] },
  { id: "perindopril", nomes: ["Perindopril", "perindopril arginina", "Coversyl"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS, doença coronariana estável (prevenção de eventos); associações fixas com indapamida e anlodipino.",
    apres: [{ rotulo: "comprimido 5 mg (arginina)", mgPorComp: 5 }, { rotulo: "comprimido 10 mg (arginina)", mgPorComp: 10 }],
    adulto: "Perindopril arginina 5–10 mg VO 1×/dia, pela manhã, antes da refeição",
    renal: [{ abaixo: 30, texto: "Reduzir (dias alternados); conferir bula." }, { abaixo: 60, texto: "Máximo 5 mg/dia (arginina)." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade)." },
    alergia: [], contra: ["Angioedema prévio com IECA", "Estenose bilateral de artéria renal", "K > 5,5", "Não associar a BRA"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Perindopril arginina 5 mg ------------- 30 comprimidos\n   Tomar 1 comprimido pela manhã, antes do café. Uso contínuo.\n   (Pode aumentar para 10 mg/dia após 4 semanas.)" }
    ] },
  { id: "valsartana", nomes: ["Valsartana", "valsartan", "Diovan"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS, IC com FE reduzida (intolerância a IECA), pós-IAM.",
    apres: [{ rotulo: "comprimido 80 mg", mgPorComp: 80 }, { rotulo: "comprimido 160 mg", mgPorComp: 160 }, { rotulo: "comprimido 320 mg", mgPorComp: 320 }],
    adulto: "HAS: 80–320 mg VO 1×/dia · IC: 40 mg 12/12h até 160 mg 12/12h",
    renal: [{ abaixo: 30, texto: "Cautela; dados limitados. Creatinina e K após início." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade)." },
    alergia: [], contra: ["Estenose bilateral de artéria renal", "K > 5,5", "Não associar a IECA nem a alisquireno"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Valsartana 160 mg --------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo." }
    ] },
  { id: "olmesartana", nomes: ["Olmesartana", "olmesartana medoxomila", "Benicar", "Olmetec"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS (também em associações fixas com HCTZ e anlodipino).",
    apres: [{ rotulo: "comprimido 20 mg", mgPorComp: 20 }, { rotulo: "comprimido 40 mg", mgPorComp: 40 }],
    adulto: "20–40 mg VO 1×/dia",
    renal: [{ abaixo: 20, texto: "Evitar (pouca experiência)." }, { abaixo: 40, texto: "Máximo 20 mg/dia." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade)." },
    alergia: [], contra: ["Estenose bilateral de artéria renal", "K > 5,5", "Diarreia crônica grave (enteropatia tipo espru): suspender", "Não associar a IECA"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Olmesartana 20 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo." }
    ] },
  { id: "candesartana", nomes: ["Candesartana", "candesartana cilexetila", "Atacand"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS, IC com FE reduzida; profilaxia de enxaqueca (uso fora de bula).",
    apres: [{ rotulo: "comprimido 8 mg", mgPorComp: 8 }, { rotulo: "comprimido 16 mg", mgPorComp: 16 }, { rotulo: "comprimido 32 mg", mgPorComp: 32 }],
    adulto: "HAS: 8–32 mg VO 1×/dia · IC: iniciar 4–8 mg/dia, dobrar a cada 2 semanas até 32 mg/dia",
    renal: [{ abaixo: 30, texto: "Iniciar 4 mg/dia; monitorar K e creatinina." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade)." },
    alergia: [], contra: ["Estenose bilateral de artéria renal", "K > 5,5", "Não associar a IECA"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Candesartana 16 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo." }
    ] },
  { id: "telmisartana", nomes: ["Telmisartana", "telmisartan", "Micardis"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS; prevenção cardiovascular em alto risco intolerante a IECA.",
    apres: [{ rotulo: "comprimido 40 mg", mgPorComp: 40 }, { rotulo: "comprimido 80 mg", mgPorComp: 80 }],
    adulto: "40–80 mg VO 1×/dia",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade)." },
    alergia: [], contra: ["Estenose bilateral de artéria renal", "K > 5,5", "Obstrução biliar / hepatopatia grave", "Não associar a IECA"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Telmisartana 40 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo.\n   (Pode aumentar para 80 mg/dia.)" }
    ] },
  { id: "irbesartana", nomes: ["Irbesartana", "irbesartan", "Aprovel"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "hipercalemia"],
    usos: "HAS; nefropatia diabética no DM2 com proteinúria.",
    apres: [{ rotulo: "comprimido 150 mg", mgPorComp: 150 }, { rotulo: "comprimido 300 mg", mgPorComp: 300 }],
    adulto: "150–300 mg VO 1×/dia",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (fetotoxicidade)." },
    alergia: [], contra: ["Estenose bilateral de artéria renal", "K > 5,5", "Não associar a IECA"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Irbesartana 150 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo.\n   (Pode aumentar para 300 mg/dia.)" }
    ] },
  { id: "losartana-hidroclorotiazida", nomes: ["Losartana + hidroclorotiazida", "losartana/hidroclorotiazida", "Hyzaar"], classe: "anti-hipertensivos", receita: "simples", tags: ["iecabra", "diuretico"],
    usos: "HAS não controlada com monoterapia (associação fixa melhora a adesão).",
    apres: [{ rotulo: "comprimido 50 mg + 12,5 mg" }, { rotulo: "comprimido 100 mg + 25 mg" }],
    adulto: "1 comprimido 50/12,5 mg VO 1×/dia; pode passar a 100/25 mg 1×/dia",
    renal: [{ abaixo: 30, texto: "Não recomendado (tiazídico pouco eficaz; preferir componentes separados com diurético de alça)." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (BRA: fetotoxicidade)." },
    alergia: [], contra: ["Estenose bilateral de artéria renal", "Gota, hiponatremia, hipocalemia", "Alergia a sulfa antimicrobiana: reatividade cruzada baixa (aviso, não contraindicação)"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Losartana 50 mg + hidroclorotiazida 12,5 mg ---- 30 comprimidos\n   Tomar 1 comprimido pela manhã. Uso contínuo.\n   (Sódio, potássio e creatinina em 2–4 semanas.)" }
    ] },

  /* ---------- anti-hipertensivos: bloqueadores de canal de cálcio / vasodilatadores ---------- */
  { id: "verapamil", nomes: ["Verapamil", "cloridrato de verapamil", "Dilacoron"], classe: "cardio", receita: "simples", tags: ["cyp3a4-inib"],
    usos: "Controle da FC na FA/flutter sem IC, TSV (prevenção), angina, HAS; profilaxia de cefaleia em salvas.",
    apres: [{ rotulo: "comprimido 80 mg", mgPorComp: 80 }, { rotulo: "comprimido 120 mg", mgPorComp: 120 }, { rotulo: "comprimido retard 240 mg", mgPorComp: 240 }],
    adulto: "80–120 mg VO 8/8h (máx 480 mg/dia) · retard 240 mg 1×/dia",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar se necessário (arritmia materna); evitar no 1º trimestre se houver alternativa." },
    alergia: [], contra: ["IC com FE reduzida", "BAV 2º/3º grau, doença do nó sinusal, WPW com FA", "Hipotensão", "Associar a betabloqueador: risco de bradicardia/BAV", "Aumenta nível de digoxina e de sinvastatina (limitar a 10 mg)"],
    prescrever: [
      { contexto: "Adulto — controle de FC / angina", texto: "USO ORAL\n1. Verapamil 80 mg ----------------------- 90 comprimidos\n   Tomar 1 comprimido de 8 em 8 horas. Uso contínuo.\n   (Ajustar pela FC e PA; ECG se associar a outros cronotrópicos.)" }
    ] },
  { id: "diltiazem", nomes: ["Diltiazem", "cloridrato de diltiazem", "Cardizem", "Balcor"], classe: "cardio", receita: "simples", tags: ["cyp3a4-inib"],
    usos: "Angina (inclusive vasoespástica), controle da FC na FA sem IC, HAS.",
    apres: [{ rotulo: "comprimido 30 mg", mgPorComp: 30 }, { rotulo: "comprimido 60 mg", mgPorComp: 60 }, { rotulo: "cápsula liberação prolongada 90/120/180/240 mg" }],
    adulto: "30–60 mg VO 6/6h a 8/8h · liberação prolongada 120–360 mg/dia",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (dados animais desfavoráveis); usar só sem alternativa." },
    alergia: [], contra: ["IC com FE reduzida", "BAV 2º/3º grau, doença do nó sinusal, WPW com FA", "Hipotensão", "Aumenta nível de sinvastatina, digoxina e DOAC"],
    prescrever: [
      { contexto: "Adulto — angina / FC", texto: "USO ORAL\n1. Diltiazem 60 mg ----------------------- 90 comprimidos\n   Tomar 1 comprimido de 8 em 8 horas. Uso contínuo." }
    ] },
  { id: "lercanidipino", nomes: ["Lercanidipino", "cloridrato de lercanidipino", "Zanidip"], classe: "anti-hipertensivos", receita: "simples", tags: [],
    usos: "HAS (di-hidropiridínico com menos edema de membros inferiores).",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 20 mg", mgPorComp: 20 }],
    adulto: "10–20 mg VO 1×/dia, 15 min antes de uma refeição",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "evitar", texto: "Sem dados; preferir metildopa, nifedipino ou anlodipino." },
    alergia: [], contra: ["Estenose aórtica grave", "Angina instável / IAM recente", "Inibidores fortes de CYP3A4 e suco de toranja"],
    prescrever: [
      { contexto: "Adulto — HAS", texto: "USO ORAL\n1. Lercanidipino 10 mg ------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia, 15 minutos antes do café. Uso contínuo." }
    ] },
  { id: "minoxidil-oral", nomes: ["Minoxidil oral", "minoxidil comprimido", "Loniten"], classe: "anti-hipertensivos", receita: "simples", tags: [],
    usos: "HAS resistente/grave (associado a betabloqueador e diurético); em dose baixa, alopecia (uso fora de bula).",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }],
    adulto: "HAS: iniciar 2,5–5 mg/dia, aumentar até 10–40 mg/dia em 1–2 tomadas (máx 100 mg/dia) · alopecia: doses baixas conforme dermatologia",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (hipertricose fetal relatada)." },
    alergia: [], contra: ["Feocromocitoma", "Sempre com betabloqueador (taquicardia reflexa) e diurético (retenção de sódio/edema)", "Derrame pericárdico", "Hipertricose"],
    prescrever: [
      { contexto: "Adulto — HAS resistente", texto: "USO ORAL\n1. Minoxidil 10 mg ----------------------- 30 comprimidos\n   Tomar meio comprimido (5 mg) 1 vez ao dia. Uso contínuo.\n   (Manter betabloqueador e diurético de alça; aumentar gradualmente.)" }
    ] },

  /* ---------- cardio: antianginosos, antiarrítmicos, IC ---------- */
  { id: "ivabradina", nomes: ["Ivabradina", "Procoralan"], classe: "cardio", receita: "simples", tags: [],
    usos: "IC com FE ≤ 35% em ritmo sinusal com FC ≥ 70 apesar de betabloqueador em dose máxima tolerada; angina estável.",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }, { rotulo: "comprimido 7,5 mg", mgPorComp: 7.5 }],
    adulto: "5 mg VO 12/12h com refeições; após 2 semanas, 7,5 mg 12/12h se FC > 60 (idoso: iniciar 2,5 mg 12/12h)",
    renal: [{ abaixo: 15, texto: "Cautela (sem dados)." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicada (teratogênica em animais); contracepção eficaz." },
    alergia: [], contra: ["FA ou ritmo não sinusal, marca-passo dependente", "FC < 70 antes de iniciar; reduzir se FC < 50", "Inibidores fortes de CYP3A4, verapamil e diltiazem", "Fosfenos (alterações visuais luminosas)"],
    prescrever: [
      { contexto: "Adulto — IC FE reduzida", texto: "USO ORAL\n1. Ivabradina 5 mg ----------------------- 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas, com o café e o jantar. Uso contínuo.\n   (Reavaliar FC em 2 semanas: > 60 bpm → 7,5 mg 12/12h; < 50 bpm → 2,5 mg 12/12h.)" }
    ] },
  { id: "trimetazidina", nomes: ["Trimetazidina", "dicloridrato de trimetazidina", "Vastarel"], classe: "cardio", receita: "simples", tags: [],
    usos: "Angina estável (adjuvante quando não controlada com antianginosos de 1ª linha).",
    apres: [{ rotulo: "comprimido MR 35 mg", mgPorComp: 35 }],
    adulto: "MR 35 mg VO 12/12h, nas refeições",
    renal: [{ abaixo: 30, texto: "Contraindicada." }, { abaixo: 60, texto: "35 mg 1×/dia." }],
    gestacao: { nivel: "evitar", texto: "Evitar (sem dados)." },
    alergia: [], contra: ["Doença de Parkinson, tremor, síndrome das pernas inquietas (pode causar ou piorar)", "Idosos: ajustar pela função renal"],
    prescrever: [
      { contexto: "Adulto — angina", texto: "USO ORAL\n1. Trimetazidina MR 35 mg ---------------- 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas, no café e no jantar. Uso contínuo." }
    ] },
  { id: "propafenona", nomes: ["Propafenona", "cloridrato de propafenona", "Ritmonorm"], classe: "cardio", receita: "simples", tags: [],
    usos: "FA paroxística sem cardiopatia estrutural (manutenção do ritmo ou 'pílula de bolso'), TSV.",
    apres: [{ rotulo: "comprimido 300 mg", mgPorComp: 300 }],
    adulto: "150–300 mg VO 8/8h (máx 900 mg/dia) · 'pílula de bolso': 450 mg (< 70 kg) ou 600 mg (≥ 70 kg) dose única",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar só se necessária (arritmia materna), com cardiologista." },
    alergia: [], contra: ["Cardiopatia estrutural, doença coronariana, IC (pró-arrítmica)", "Bradicardia, BAV, doença do nó sinusal", "Asma/broncoespasmo (efeito betabloqueador)", "Associar betabloqueador ou BCC não di-hidropiridínico na FA (evita flutter 1:1)", "Aumenta digoxina e varfarina"],
    prescrever: [
      { contexto: "Adulto — manutenção do ritmo (FA sem cardiopatia)", texto: "USO ORAL\n1. Propafenona 300 mg -------------------- 60 comprimidos\n   Tomar meio comprimido (150 mg) de 8 em 8 horas. Uso contínuo.\n   (Ajustar com cardiologia; ECG após início — alargamento do QRS > 25% indica reduzir.)" }
    ] },
  { id: "sotalol", nomes: ["Sotalol", "cloridrato de sotalol", "Sotacor"], classe: "cardio", receita: "simples", tags: ["qt"],
    usos: "Manutenção do ritmo sinusal na FA/flutter, arritmias ventriculares (com cardiologia).",
    apres: [{ rotulo: "comprimido 120 mg", mgPorComp: 120 }, { rotulo: "comprimido 160 mg", mgPorComp: 160 }],
    adulto: "80 mg VO 12/12h; aumentar até 160 mg 12/12h conforme QTc",
    renal: [{ abaixo: 40, texto: "Intervalo de 24–48 h ou contraindicado (risco de torsades); conferir bula." }, { abaixo: 60, texto: "Intervalo de 24 h." }],
    gestacao: { nivel: "cautela", texto: "Usar só se necessário; risco de bradicardia/hipoglicemia fetal." },
    alergia: [], contra: ["QTc > 450 ms antes de iniciar; suspender se > 500 ms", "Hipocalemia/hipomagnesemia", "Asma, bradicardia, BAV, IC descompensada", "Outros fármacos que prolongam QT", "Iniciar com ECG e monitorização"],
    prescrever: [
      { contexto: "Adulto — FA (início com cardiologia)", texto: "USO ORAL\n1. Sotalol 160 mg ------------------------ 30 comprimidos\n   Tomar meio comprimido (80 mg) de 12 em 12 horas. Uso contínuo.\n   (ECG com QTc em 2–3 dias; manter K e Mg normais.)" }
    ] },
  { id: "eplerenona", nomes: ["Eplerenona", "Inspra"], classe: "diureticos", receita: "simples", tags: ["poupador-k", "hipercalemia"],
    usos: "IC com FE reduzida e pós-IAM com disfunção de VE (alternativa à espironolactona sem ginecomastia).",
    apres: [{ rotulo: "comprimido 25 mg", mgPorComp: 25 }, { rotulo: "comprimido 50 mg", mgPorComp: 50 }],
    adulto: "25 mg VO 1×/dia; após 4 semanas, 50 mg 1×/dia se K normal",
    renal: [{ abaixo: 30, texto: "Contraindicada." }, { abaixo: 50, texto: "25 mg em dias alternados a 25 mg/dia; K frequente." }],
    gestacao: { nivel: "cautela", texto: "Dados limitados; usar só se necessária." },
    alergia: [], contra: ["K > 5,0 ao iniciar", "Inibidores fortes de CYP3A4 (claritromicina, cetoconazol, itraconazol)", "Associação com IECA/BRA: K e creatinina em 1 semana e 1 mês"],
    prescrever: [
      { contexto: "Adulto — IC FE reduzida", texto: "USO ORAL\n1. Eplerenona 25 mg ---------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo.\n   (Potássio e creatinina em 1 semana, 1 mês e depois periodicamente.)" }
    ] },

  /* ---------- antiagregantes, anticoagulantes, vasculares ---------- */
  { id: "prasugrel", nomes: ["Prasugrel", "Effient"], classe: "anticoagulantes", receita: "simples", tags: ["antiagregante"],
    usos: "Síndrome coronariana aguda submetida a angioplastia (dupla antiagregação com AAS).",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }, { rotulo: "comprimido 10 mg", mgPorComp: 10 }],
    adulto: "Ataque 60 mg; manutenção 10 mg VO 1×/dia (5 mg se < 60 kg) com AAS, em geral por 12 meses",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Dados limitados; usar só se indispensável." },
    alergia: [], contra: ["AVC ou AIT prévio (contraindicado)", "≥ 75 anos: em geral não recomendado", "Sangramento ativo", "Suspender 7 dias antes de cirurgia"],
    prescrever: [
      { contexto: "Adulto — pós-angioplastia (SCA)", texto: "USO ORAL\n1. Prasugrel 10 mg ----------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia, junto com o AAS. Não interromper sem falar com o cardiologista." }
    ] },
  { id: "cilostazol", nomes: ["Cilostazol", "Vasogard", "Cebralat"], classe: "anticoagulantes", receita: "simples", tags: ["antiagregante"],
    usos: "Claudicação intermitente da doença arterial periférica.",
    apres: [{ rotulo: "comprimido 50 mg", mgPorComp: 50 }, { rotulo: "comprimido 100 mg", mgPorComp: 100 }],
    adulto: "100 mg VO 12/12h, 30 min antes ou 2 h após o café e o jantar (50 mg 12/12h com inibidores de CYP3A4/2C19)",
    renal: [{ abaixo: 25, texto: "Contraindicado." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado." },
    alergia: [], contra: ["Insuficiência cardíaca de qualquer grau (contraindicado)", "Sangramento ativo", "Taquiarritmia", "Efeito em 2–12 semanas; reavaliar em 3 meses"],
    prescrever: [
      { contexto: "Adulto — claudicação", texto: "USO ORAL\n1. Cilostazol 100 mg --------------------- 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas, 30 minutos antes do café e do jantar. Uso contínuo.\n   (Associar caminhada supervisionada; reavaliar em 3 meses.)" }
    ] },
  { id: "pentoxifilina", nomes: ["Pentoxifilina", "Trental"], classe: "cardio", receita: "simples", tags: [],
    usos: "Claudicação intermitente (alternativa ao cilostazol), úlcera venosa (adjuvante).",
    apres: [{ rotulo: "comprimido liberação prolongada 400 mg", mgPorComp: 400 }],
    adulto: "400 mg VO 8/8h com as refeições (400 mg 12/12h se intolerância)",
    renal: [{ abaixo: 30, texto: "400 mg 1–2×/dia." }],
    gestacao: { nivel: "evitar", texto: "Evitar (dados limitados)." },
    alergia: [], contra: ["Hemorragia recente (cerebral, retiniana)", "IAM recente", "Potencializa anticoagulantes e anti-hipertensivos", "Intolerância a metilxantinas"],
    prescrever: [
      { contexto: "Adulto — claudicação / úlcera venosa", texto: "USO ORAL\n1. Pentoxifilina 400 mg ------------------ 90 comprimidos\n   Tomar 1 comprimido de 8 em 8 horas, junto às refeições, sem partir. Uso contínuo." }
    ] },
  { id: "edoxabana", nomes: ["Edoxabana", "edoxaban", "Lixiana"], classe: "anticoagulantes", receita: "simples", tags: ["anticoagulante", "doac"],
    usos: "FA não valvar (prevenção de AVC), tratamento e prevenção de TVP/TEP (após 5 dias de heparina).",
    apres: [{ rotulo: "comprimido 30 mg", mgPorComp: 30 }, { rotulo: "comprimido 60 mg", mgPorComp: 60 }],
    adulto: "60 mg VO 1×/dia · 30 mg 1×/dia se ClCr 15–50, peso ≤ 60 kg ou uso de inibidores de P-gp (ciclosporina, dronedarona, eritromicina, cetoconazol)",
    renal: [{ abaixo: 15, texto: "Não recomendada." }, { abaixo: 50, texto: "30 mg 1×/dia." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicada na gestação e lactação (preferir heparina de baixo peso)." },
    alergia: [], contra: ["Prótese valvar mecânica, estenose mitral moderada/grave", "Sangramento ativo", "FA com ClCr > 95: eficácia menor (preferir outro DOAC)", "Hepatopatia com coagulopatia"],
    prescrever: [
      { contexto: "Adulto — FA não valvar", texto: "USO ORAL\n1. Edoxabana 60 mg ----------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia, sempre no mesmo horário. Uso contínuo.\n   (30 mg/dia se ClCr 15–50, peso ≤ 60 kg ou inibidor de P-gp.)" }
    ] },

  /* ---------- hipolipemiantes ---------- */
  { id: "ciprofibrato", nomes: ["Ciprofibrato", "Oroxadin", "Lipless"], classe: "hipolipemiantes", receita: "simples", tags: [],
    usos: "Hipertrigliceridemia (sobretudo TG > 500 mg/dL, risco de pancreatite); dislipidemia mista.",
    apres: [{ rotulo: "comprimido 100 mg", mgPorComp: 100 }],
    adulto: "100 mg VO 1×/dia",
    renal: [{ abaixo: 30, texto: "Contraindicado." }, { abaixo: 60, texto: "100 mg em dias alternados." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado na gestação e lactação." },
    alergia: [], contra: ["Hepatopatia, colelitíase", "Com estatina: risco de miopatia (CK se dor muscular); não associar a outro fibrato", "Potencializa varfarina"],
    prescrever: [
      { contexto: "Adulto — hipertrigliceridemia", texto: "USO ORAL\n1. Ciprofibrato 100 mg ------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo.\n   (Lipidograma, TGO/TGP e creatinina em 2–3 meses.)" }
    ] },
  { id: "fenofibrato", nomes: ["Fenofibrato", "Lipidil", "Lipanon"], classe: "hipolipemiantes", receita: "simples", tags: [],
    usos: "Hipertrigliceridemia; dislipidemia mista (fibrato preferido para associar a estatina).",
    apres: [{ rotulo: "cápsula micronizada 200 mg", mgPorComp: 200 }, { rotulo: "cápsula retard 250 mg", mgPorComp: 250 }],
    adulto: "Micronizado 200 mg VO 1×/dia com refeição (ou retard 250 mg 1×/dia)",
    renal: [{ abaixo: 30, texto: "Contraindicado." }, { abaixo: 60, texto: "Reduzir a dose (conferir apresentação)." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado na gestação e lactação." },
    alergia: [], contra: ["Hepatopatia, colelitíase", "Eleva creatinina reversivelmente", "Com estatina: CK se dor muscular", "Potencializa varfarina"],
    prescrever: [
      { contexto: "Adulto — hipertrigliceridemia", texto: "USO ORAL\n1. Fenofibrato 200 mg -------------------- 30 cápsulas\n   Tomar 1 cápsula 1 vez ao dia, junto ao almoço. Uso contínuo." }
    ] },
  { id: "genfibrozila", nomes: ["Genfibrozila", "genfibrozil", "Lopid"], classe: "hipolipemiantes", receita: "simples", tags: [],
    usos: "Hipertrigliceridemia (RENAME); evitar quando há estatina associada.",
    apres: [{ rotulo: "comprimido 600 mg", mgPorComp: 600 }, { rotulo: "comprimido 900 mg", mgPorComp: 900 }],
    adulto: "600 mg VO 12/12h, 30 min antes do café e do jantar",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar na gestação e lactação." },
    alergia: [], contra: ["NÃO associar a estatina (rabdomiólise; preferir fenofibrato)", "Contraindicado com repaglinida", "Hepatopatia, colelitíase", "Potencializa varfarina"],
    prescrever: [
      { contexto: "Adulto — hipertrigliceridemia", texto: "USO ORAL\n1. Genfibrozila 600 mg ------------------- 60 comprimidos\n   Tomar 1 comprimido 30 minutos antes do café e do jantar. Uso contínuo." }
    ] },
  { id: "pravastatina", nomes: ["Pravastatina", "pravastatina sódica", "Pravacol"], classe: "hipolipemiantes", receita: "simples", tags: ["estatina"],
    usos: "Dislipidemia e prevenção cardiovascular quando há muitas interações (não metabolizada pelo CYP3A4).",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 20 mg", mgPorComp: 20 }, { rotulo: "comprimido 40 mg", mgPorComp: 40 }],
    adulto: "20–40 mg VO 1×/dia, à noite (máx 80 mg)",
    renal: [{ abaixo: 30, texto: "Iniciar com 10 mg/dia." }],
    gestacao: { nivel: "contraindicado", texto: "Suspender na gestação e lactação." },
    alergia: [], contra: ["Hepatopatia ativa", "Mialgia: dosar CK"],
    prescrever: [
      { contexto: "Adulto — dislipidemia", texto: "USO ORAL\n1. Pravastatina 40 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido à noite. Uso contínuo." }
    ] },
  { id: "omega-3", nomes: ["Ômega-3", "omega 3", "ácidos graxos ômega-3", "EPA DHA", "óleo de peixe"], classe: "hipolipemiantes", receita: "simples", tags: [],
    usos: "Hipertrigliceridemia (adjuvante a dieta, fibrato ou estatina).",
    adulto: "2–4 g/dia de EPA + DHA VO com refeições (conferir o teor de EPA + DHA por cápsula)",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível em doses habituais." },
    alergia: [], contra: ["Alergia a peixe", "Doses altas: pequeno aumento de FA e de sangramento com anticoagulantes"],
    prescrever: [
      { contexto: "Adulto — hipertrigliceridemia", texto: "USO ORAL\n1. Ômega-3 (EPA + DHA) cápsula 1 g -------- 120 cápsulas\n   Tomar 2 cápsulas no almoço e 2 cápsulas no jantar. Uso contínuo.\n   (Ajustar ao teor de EPA + DHA do produto: alvo 2–4 g/dia.)" }
    ] },

  /* ---------- antidiabéticos orais ---------- */
  { id: "glibenclamida", nomes: ["Glibenclamida", "Daonil"], classe: "antidiabeticos", receita: "simples", tags: ["sulfonilureia"],
    usos: "DM2 (RENAME); maior risco de hipoglicemia que a gliclazida — evitar em idosos e DRC.",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }],
    adulto: "2,5–5 mg VO no café da manhã; aumentar até 20 mg/dia (doses > 10 mg em 2 tomadas, antes das refeições)",
    renal: [{ abaixo: 60, texto: "Evitar (hipoglicemia prolongada); trocar por gliclazida ou outra classe." }],
    gestacao: { nivel: "evitar", texto: "Preferir insulina na gestação." },
    alergia: [], contra: ["DM1, cetoacidose", "Idosos (hipoglicemia grave e prolongada)", "Hepatopatia grave", "Alergia a sulfa antimicrobiana: reatividade cruzada baixa (aviso, não contraindicação)"],
    prescrever: [
      { contexto: "Adulto — DM2", texto: "USO ORAL\n1. Glibenclamida 5 mg ------------------- 60 comprimidos\n   Tomar 1 comprimido antes do café e 1 comprimido antes do jantar. Uso contínuo.\n   (Iniciar com 2,5–5 mg/dia; orientar sinais de hipoglicemia e não pular refeições.)" }
    ] },
  { id: "glimepirida", nomes: ["Glimepirida", "Amaryl"], classe: "antidiabeticos", receita: "simples", tags: ["sulfonilureia"],
    usos: "DM2 (sulfonilureia em dose única diária).",
    apres: [{ rotulo: "comprimido 1 mg", mgPorComp: 1 }, { rotulo: "comprimido 2 mg", mgPorComp: 2 }, { rotulo: "comprimido 4 mg", mgPorComp: 4 }],
    adulto: "1–2 mg VO no café da manhã; aumentar 1–2 mg a cada 1–2 semanas (habitual até 4 mg; máx 8 mg/dia)",
    renal: [{ abaixo: 30, texto: "Evitar." }, { abaixo: 60, texto: "Iniciar com 1 mg; cautela (hipoglicemia)." }],
    gestacao: { nivel: "evitar", texto: "Preferir insulina na gestação." },
    alergia: [], contra: ["DM1, cetoacidose", "Idosos frágeis (hipoglicemia)", "Hepatopatia grave", "Alergia a sulfa antimicrobiana: reatividade cruzada baixa (aviso, não contraindicação)"],
    prescrever: [
      { contexto: "Adulto — DM2", texto: "USO ORAL\n1. Glimepirida 2 mg --------------------- 30 comprimidos\n   Tomar 1 comprimido antes do café da manhã. Uso contínuo." }
    ] },
  { id: "pioglitazona", nomes: ["Pioglitazona", "Actos"], classe: "antidiabeticos", receita: "simples", tags: [],
    usos: "DM2 com resistência insulínica; esteato-hepatite (MASH) em diabéticos.",
    apres: [{ rotulo: "comprimido 15 mg", mgPorComp: 15 }, { rotulo: "comprimido 30 mg", mgPorComp: 30 }, { rotulo: "comprimido 45 mg", mgPorComp: 45 }],
    adulto: "15–45 mg VO 1×/dia",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Preferir insulina." },
    alergia: [], contra: ["Insuficiência cardíaca (retenção hídrica)", "Câncer de bexiga atual/prévio ou hematúria não investigada", "Osteoporose/fraturas", "Hepatopatia ativa (TGP > 2,5× LSN)", "Edema e ganho de peso"],
    prescrever: [
      { contexto: "Adulto — DM2", texto: "USO ORAL\n1. Pioglitazona 15 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo.\n   (Pode aumentar para 30–45 mg/dia; orientar edema e ganho de peso.)" }
    ] },
  { id: "vildagliptina", nomes: ["Vildagliptina", "Galvus", "vildagliptina + metformina", "Galvus Met"], classe: "antidiabeticos", receita: "simples", tags: [],
    usos: "DM2 (inibidor de DPP-4; isolada ou associada à metformina).",
    apres: [{ rotulo: "comprimido 50 mg", mgPorComp: 50 }, { rotulo: "comprimido 50 mg + metformina 850 ou 1.000 mg" }],
    adulto: "50 mg VO 12/12h (com sulfonilureia: 50 mg 1×/dia)",
    renal: [{ abaixo: 50, texto: "50 mg 1×/dia (associação com metformina: rever pela metformina)." }],
    gestacao: { nivel: "evitar", texto: "Dados insuficientes; preferir insulina." },
    alergia: [], contra: ["DM1", "Hepatopatia (TGP > 3× LSN): TGO/TGP antes e periodicamente", "Pancreatite prévia", "Não associar a agonista de GLP-1"],
    prescrever: [
      { contexto: "Adulto — DM2 (com metformina)", texto: "USO ORAL\n1. Vildagliptina 50 mg + metformina 1.000 mg ---- 60 comprimidos\n   Tomar 1 comprimido no café e 1 comprimido no jantar, junto à refeição. Uso contínuo." }
    ] },
  { id: "linagliptina", nomes: ["Linagliptina", "Trayenta", "linagliptina + metformina", "Trayenta Duo"], classe: "antidiabeticos", receita: "simples", tags: [],
    usos: "DM2; útil na DRC (sem ajuste renal).",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }],
    adulto: "5 mg VO 1×/dia",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Dados insuficientes; preferir insulina." },
    alergia: [], contra: ["DM1", "Pancreatite prévia", "Penfigoide bolhoso", "Não associar a agonista de GLP-1"],
    prescrever: [
      { contexto: "Adulto — DM2", texto: "USO ORAL\n1. Linagliptina 5 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo." }
    ] },
  { id: "canagliflozina", nomes: ["Canagliflozina", "Invokana"], classe: "antidiabeticos", receita: "simples", tags: [],
    usos: "DM2, com benefício renal e cardiovascular (inibidor de SGLT2).",
    apres: [{ rotulo: "comprimido 100 mg", mgPorComp: 100 }, { rotulo: "comprimido 300 mg", mgPorComp: 300 }],
    adulto: "100 mg VO 1×/dia antes da 1ª refeição; pode aumentar para 300 mg",
    renal: [{ abaixo: 30, texto: "Não iniciar; se já em uso por nefroproteção, manter 100 mg até diálise." }, { abaixo: 60, texto: "100 mg/dia." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar no 2º e 3º trimestres e na lactação." },
    alergia: [], contra: ["DM1 / cetoacidose (inclusive euglicêmica): suspender 3 dias antes de cirurgia e no jejum/doença aguda", "Infecção genital fúngica, ITU", "Hipovolemia (associação com diurético)", "Úlcera/doença arterial de pés: cautela (amputação)"],
    prescrever: [
      { contexto: "Adulto — DM2", texto: "USO ORAL\n1. Canagliflozina 100 mg ----------------- 30 comprimidos\n   Tomar 1 comprimido antes do café da manhã. Uso contínuo.\n   (Higiene genital e hidratação; suspender se vômitos, jejum ou doença aguda.)" }
    ] },

  /* ---------- agonistas de GLP-1 / GIP ---------- */
  { id: "semaglutida", nomes: ["Semaglutida", "semaglutida injetável", "Ozempic", "Wegovy", "semaglutida 2,4 mg"], classe: "antidiabeticos", receita: "retencao", tags: [],
    usos: "DM2 (Ozempic, com benefício cardiovascular); obesidade/sobrepeso com comorbidade (Wegovy).",
    adulto: "DM2: 0,25 mg SC 1×/semana por 4 semanas → 0,5 mg; se necessário 1 mg e depois 2 mg (a cada ≥ 4 semanas) · obesidade (Wegovy): escalonar a cada 4 semanas 0,25 → 0,5 → 1 → 1,7 → 2,4 mg/semana",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Suspender ao planejar gestação (pelo menos 2 meses antes) e não usar na gestação/lactação." },
    alergia: [], contra: ["História pessoal/familiar de carcinoma medular de tireoide ou NEM 2", "Pancreatite prévia", "Retinopatia diabética avançada (piora com queda rápida da HbA1c)", "Colelitíase, náusea/vômitos (desidratação → LRA)", "Venda com retenção da receita na farmácia (norma ANVISA 2025 para agonistas de GLP-1: conferir exigências vigentes)"],
    prescrever: [
      { contexto: "Ozempic (DM2) — mês 1 e 2: 0,25 → 0,5 mg (início)", texto: "USO SUBCUTÂNEO\n1. Semaglutida caneta 0,25 mg/0,5 mg (Ozempic) ---------------- 1 caneta\n   Aplicar 0,25 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas.\n   Depois aplicar 0,5 mg 1 vez por semana.\n   (0,25 mg é dose de adaptação: reduz náusea, não é dose terapêutica.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Ozempic (DM2) — manutenção 0,5 mg/semana", texto: "USO SUBCUTÂNEO\n1. Semaglutida caneta 0,25 mg/0,5 mg (Ozempic) ---------------- 1 caneta\n   Aplicar 0,5 mg por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo.\n   (1 caneta por mês nesta dose — conferir número de doses na bula.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Ozempic (DM2) — 1 mg/semana", texto: "USO SUBCUTÂNEO\n1. Semaglutida caneta 1 mg (Ozempic) ---------------- 1 caneta\n   Aplicar 1 mg por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo.\n   (Subir para 1 mg após ≥ 4 semanas com 0,5 mg se a meta glicêmica não foi atingida.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Ozempic (DM2) — 2 mg/semana (dose máxima)", texto: "USO SUBCUTÂNEO\n1. Semaglutida caneta 2 mg (Ozempic) ---------------- 1 caneta\n   Aplicar 2 mg por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo.\n   (Subir para 2 mg após ≥ 4 semanas com 1 mg se necessário.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Wegovy (obesidade) — esquema completo de escalonamento", texto: "USO SUBCUTÂNEO\n1. Semaglutida (Wegovy) canetas de 0,25 / 0,5 / 1 / 1,7 / 2,4 mg ---- 1 caneta de cada dose, no mês correspondente\n   Aplicar por via subcutânea 1 vez por semana, sempre no mesmo dia:\n   Semanas 1–4: 0,25 mg · semanas 5–8: 0,5 mg · semanas 9–12: 1 mg · semanas 13–16: 1,7 mg · a partir da semana 17: 2,4 mg (manutenção).\n   (Se não tolerar um degrau, manter a dose anterior por mais 4 semanas.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Wegovy (obesidade) — 0,25 mg/semana (semanas 1 a 4)", texto: "USO SUBCUTÂNEO\n1. Semaglutida 0,25 mg caneta (Wegovy) ---------------- 1 caneta (4 doses)\n   Aplicar 0,25 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas.\n   Depois passar para a dose seguinte, se bem tolerado.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Wegovy (obesidade) — 0,5 mg/semana (semanas 5 a 8)", texto: "USO SUBCUTÂNEO\n1. Semaglutida 0,5 mg caneta (Wegovy) ---------------- 1 caneta (4 doses)\n   Aplicar 0,5 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas.\n   Depois passar para a dose seguinte, se bem tolerado.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Wegovy (obesidade) — 1 mg/semana (semanas 9 a 12)", texto: "USO SUBCUTÂNEO\n1. Semaglutida 1 mg caneta (Wegovy) ---------------- 1 caneta (4 doses)\n   Aplicar 1 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas.\n   Depois passar para a dose seguinte, se bem tolerado.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Wegovy (obesidade) — 1,7 mg/semana (semanas 13 a 16)", texto: "USO SUBCUTÂNEO\n1. Semaglutida 1,7 mg caneta (Wegovy) ---------------- 1 caneta (4 doses)\n   Aplicar 1,7 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas.\n   Depois passar para a dose seguinte, se bem tolerado.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Wegovy (obesidade) — 2,4 mg/semana (manutenção, a partir da semana 17)", texto: "USO SUBCUTÂNEO\n1. Semaglutida 2,4 mg caneta (Wegovy) ---------------- 1 caneta (4 doses)\n   Aplicar 2,4 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas e manter (uso contínuo).\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Wegovy — adolescente ≥ 12 anos (obesidade)", texto: "USO SUBCUTÂNEO\n1. Semaglutida (Wegovy) — mesmo escalonamento do adulto ---- 1 caneta por mês na dose correspondente\n   Aplicar 1 vez por semana: 0,25 → 0,5 → 1 → 1,7 → 2,4 mg, aumentando a cada 4 semanas conforme tolerância.\n   (Indicação: IMC ≥ percentil 95 para idade e sexo; associar mudança de estilo de vida.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." }
    ] },
  { id: "semaglutida-oral", nomes: ["Semaglutida oral", "semaglutida comprimido", "Rybelsus"], classe: "antidiabeticos", receita: "retencao", tags: [],
    usos: "DM2 (agonista de GLP-1 por via oral).",
    apres: [{ rotulo: "comprimido 3 mg", mgPorComp: 3 }, { rotulo: "comprimido 7 mg", mgPorComp: 7 }, { rotulo: "comprimido 14 mg", mgPorComp: 14 }],
    adulto: "3 mg VO 1×/dia por 30 dias → 7 mg/dia; após ≥ 30 dias pode passar a 14 mg/dia",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Suspender pelo menos 2 meses antes de engravidar." },
    alergia: [], contra: ["Carcinoma medular de tireoide / NEM 2 (pessoal ou familiar)", "Pancreatite prévia", "Tomar em jejum com até 120 mL de água e esperar 30 min para comer ou tomar outros remédios (inclusive levotiroxina)", "Retenção da receita na farmácia (norma ANVISA 2025: conferir)"],
    prescrever: [
      { contexto: "Rybelsus — 3 mg/dia (mês 1, início)", texto: "USO ORAL\n1. Semaglutida 3 mg (Rybelsus) ----------- 30 comprimidos\n   Tomar 1 comprimido em jejum, com no máximo meio copo de água (120 mL), e esperar 30 minutos para comer, beber ou tomar outros remédios, por 30 dias.\n   (Dose de adaptação; depois passar para 7 mg.)" },
      { contexto: "Rybelsus — 7 mg/dia (manutenção)", texto: "USO ORAL\n1. Semaglutida 7 mg (Rybelsus) ----------- 30 comprimidos\n   Tomar 1 comprimido por dia em jejum, com no máximo meio copo de água, 30 minutos antes do café e de outros remédios. Uso contínuo." },
      { contexto: "Rybelsus — 14 mg/dia (dose máxima)", texto: "USO ORAL\n1. Semaglutida 14 mg (Rybelsus) ---------- 30 comprimidos\n   Tomar 1 comprimido por dia em jejum, com no máximo meio copo de água, 30 minutos antes do café e de outros remédios. Uso contínuo.\n   (Subir para 14 mg após ≥ 30 dias com 7 mg se necessário.)" }
    ] },
  { id: "liraglutida", nomes: ["Liraglutida", "Victoza", "Saxenda"], classe: "antidiabeticos", receita: "retencao", tags: [],
    usos: "DM2 (Victoza, com benefício cardiovascular); obesidade (Saxenda), inclusive adolescentes ≥ 12 anos.",
    adulto: "DM2: 0,6 mg SC 1×/dia por 1 semana → 1,2 mg (máx 1,8 mg/dia) · obesidade: 0,6 mg/dia, aumentar 0,6 mg por semana até 3 mg/dia",
    renal: [{ abaixo: 15, texto: "Não recomendada." }],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação/lactação." },
    alergia: [], contra: ["Carcinoma medular de tireoide / NEM 2", "Pancreatite prévia", "Náusea/vômitos (desidratação → LRA), colelitíase", "Retenção da receita na farmácia (norma ANVISA 2025: conferir)"],
    prescrever: [
      { contexto: "Victoza (DM2) — 0,6 mg/dia (semana 1, início)", texto: "USO SUBCUTÂNEO\n1. Liraglutida 6 mg/mL caneta 3 mL (Victoza) ------- 1 caneta\n   Aplicar 0,6 mg por via subcutânea 1 vez ao dia por 7 dias.\n   Depois aplicar 1,2 mg 1 vez ao dia.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Victoza (DM2) — 1,2 mg/dia (manutenção)", texto: "USO SUBCUTÂNEO\n1. Liraglutida 6 mg/mL caneta 3 mL (Victoza) ------- 2 canetas\n   Aplicar 1,2 mg por via subcutânea 1 vez ao dia, no mesmo horário. Uso contínuo.\n   (Cada caneta rende 15 doses de 1,2 mg.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Victoza (DM2) — 1,8 mg/dia (dose máxima)", texto: "USO SUBCUTÂNEO\n1. Liraglutida 6 mg/mL caneta 3 mL (Victoza) ------- 3 canetas\n   Aplicar 1,8 mg por via subcutânea 1 vez ao dia, no mesmo horário. Uso contínuo.\n   (Cada caneta rende 10 doses de 1,8 mg.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Saxenda (obesidade) — escalonamento completo até 3 mg/dia", texto: "USO SUBCUTÂNEO\n1. Liraglutida 6 mg/mL caneta 3 mL (Saxenda) ------- 5 canetas (1º mês)\n   Aplicar por via subcutânea 1 vez ao dia, aumentando 0,6 mg por semana:\n   Semana 1: 0,6 mg · semana 2: 1,2 mg · semana 3: 1,8 mg · semana 4: 2,4 mg · a partir da semana 5: 3 mg (manutenção).\n   (Reavaliar em 12 semanas com 3 mg: suspender se perda < 5% do peso.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Saxenda (obesidade) — manutenção 3 mg/dia", texto: "USO SUBCUTÂNEO\n1. Liraglutida 6 mg/mL caneta 3 mL (Saxenda) ------- 5 canetas\n   Aplicar 3 mg por via subcutânea 1 vez ao dia, no mesmo horário. Uso contínuo.\n   (Cada caneta rende 6 doses de 3 mg.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Saxenda — adolescente ≥ 12 anos (obesidade)", texto: "USO SUBCUTÂNEO\n1. Liraglutida 6 mg/mL caneta 3 mL (Saxenda) ------- conforme a dose\n   Aplicar 0,6 mg 1 vez ao dia e aumentar 0,6 mg por semana até 3 mg/dia (ou a maior dose tolerada).\n   (Peso ≥ 60 kg e IMC equivalente a ≥ 30 no adulto; associar mudança de estilo de vida.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." }
    ] },
  { id: "dulaglutida", nomes: ["Dulaglutida", "Trulicity"], classe: "antidiabeticos", receita: "retencao", tags: [],
    usos: "DM2 (agonista de GLP-1 semanal, benefício cardiovascular).",
    adulto: "0,75 mg SC 1×/semana; aumentar para 1,5 mg (e, se necessário, 3 mg e 4,5 mg a cada ≥ 4 semanas)",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação/lactação." },
    alergia: [], contra: ["Carcinoma medular de tireoide / NEM 2", "Pancreatite prévia", "Gastroparesia grave", "Retenção da receita na farmácia (norma ANVISA 2025: conferir)"],
    prescrever: [
      { contexto: "Trulicity (DM2) — 0,75 mg/semana", texto: "USO SUBCUTÂNEO\n1. Dulaglutida 0,75 mg caneta de dose única (Trulicity) ---- 4 canetas\n   Aplicar 0,75 mg (1 caneta) por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas.\n   (Dose inicial; depois passar para 1,5 mg.)" },
      { contexto: "Trulicity (DM2) — 1,5 mg/semana", texto: "USO SUBCUTÂNEO\n1. Dulaglutida 1,5 mg caneta de dose única (Trulicity) ---- 4 canetas\n   Aplicar 1,5 mg (1 caneta) por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo." },
      { contexto: "Trulicity (DM2) — 3 mg/semana", texto: "USO SUBCUTÂNEO\n1. Dulaglutida 3 mg caneta de dose única (Trulicity) ---- 4 canetas\n   Aplicar 3 mg (1 caneta) por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo.\n   (Após ≥ 4 semanas com 1,5 mg; conferir disponibilidade da apresentação.)" },
      { contexto: "Trulicity (DM2) — 4,5 mg/semana", texto: "USO SUBCUTÂNEO\n1. Dulaglutida 4,5 mg caneta de dose única (Trulicity) ---- 4 canetas\n   Aplicar 4,5 mg (1 caneta) por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo (dose máxima).\n   (Após ≥ 4 semanas com 3 mg; conferir disponibilidade da apresentação.)" }
    ] },
  { id: "tirzepatida", nomes: ["Tirzepatida", "Mounjaro"], classe: "antidiabeticos", receita: "retencao", tags: [],
    usos: "DM2 e obesidade/sobrepeso com comorbidade, apneia do sono associada à obesidade (agonista duplo GIP/GLP-1).",
    adulto: "2,5 mg SC 1×/semana por 4 semanas; aumentar 2,5 mg a cada ≥ 4 semanas conforme resposta (manutenção 5–15 mg/semana)",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação/lactação; reduz eficácia de anticoncepcional oral no início/escalonamento (usar método adicional por 4 semanas)." },
    alergia: [], contra: ["Carcinoma medular de tireoide / NEM 2", "Pancreatite prévia", "Náusea/vômitos (desidratação → LRA), colelitíase", "Retenção da receita na farmácia (norma ANVISA 2025: conferir)"],
    prescrever: [
      { contexto: "Mounjaro — esquema completo de escalonamento", texto: "USO SUBCUTÂNEO\n1. Tirzepatida (Mounjaro) canetas de 2,5 / 5 / 7,5 / 10 / 12,5 / 15 mg ---- 1 caneta por mês na dose correspondente\n   Aplicar por via subcutânea 1 vez por semana, sempre no mesmo dia:\n   Semanas 1–4: 2,5 mg · depois 5 mg; aumentar 2,5 mg a cada ≥ 4 semanas se necessário (7,5 → 10 → 12,5 → 15 mg).\n   Manutenção: 5, 10 ou 15 mg por semana conforme resposta e tolerância (máx. 15 mg).\n   (Anticoncepcional oral: usar método adicional por 4 semanas após o início e após cada aumento.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Mounjaro — 2,5 mg/semana", texto: "USO SUBCUTÂNEO\n1. Tirzepatida 2,5 mg caneta (Mounjaro) ---------------- 1 caneta (4 doses)\n   Aplicar 2,5 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por 4 semanas.\n   (Dose de início, não é dose de manutenção; depois passar para 5 mg.)\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Mounjaro — 5 mg/semana", texto: "USO SUBCUTÂNEO\n1. Tirzepatida 5 mg caneta (Mounjaro) ---------------- 1 caneta (4 doses)\n   Aplicar 5 mg por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo ou por 4 semanas antes do próximo aumento.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Mounjaro — 7,5 mg/semana", texto: "USO SUBCUTÂNEO\n1. Tirzepatida 7,5 mg caneta (Mounjaro) ---------------- 1 caneta (4 doses)\n   Aplicar 7,5 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por pelo menos 4 semanas.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Mounjaro — 10 mg/semana", texto: "USO SUBCUTÂNEO\n1. Tirzepatida 10 mg caneta (Mounjaro) ---------------- 1 caneta (4 doses)\n   Aplicar 10 mg por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo (dose de manutenção) ou por 4 semanas antes do próximo aumento.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Mounjaro — 12,5 mg/semana", texto: "USO SUBCUTÂNEO\n1. Tirzepatida 12,5 mg caneta (Mounjaro) ---------------- 1 caneta (4 doses)\n   Aplicar 12,5 mg por via subcutânea 1 vez por semana, sempre no mesmo dia, por pelo menos 4 semanas.\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." },
      { contexto: "Mounjaro — 15 mg/semana", texto: "USO SUBCUTÂNEO\n1. Tirzepatida 15 mg caneta (Mounjaro) ---------------- 1 caneta (4 doses)\n   Aplicar 15 mg por via subcutânea 1 vez por semana, sempre no mesmo dia. Uso contínuo (dose máxima).\n   Agulhas para caneta 4 mm: 1 caixa (usar agulha nova a cada aplicação)." }
    ] },
  { id: "insulina-degludeca", nomes: ["Insulina degludeca", "degludeca", "Tresiba"], classe: "antidiabeticos", receita: "simples", tags: [],
    usos: "DM1 e DM2: insulina basal de ação ultralonga (menos hipoglicemia noturna; horário flexível).",
    adulto: "DM2: iniciar 10 U SC 1×/dia (ou 0,1–0,2 U/kg) e ajustar 2 U a cada 3–4 dias pela glicemia de jejum · DM1: dose basal individual",
    renal: [{ abaixo: 30, texto: "Pode exigir redução da dose (hipoglicemia)." }],
    gestacao: { nivel: "cautela", texto: "Pode ser usada; insulina NPH/detemir têm mais dados na gestação." },
    alergia: [], contra: ["Hipoglicemia", "Não misturar com outras insulinas na seringa"],
    prescrever: [
      { contexto: "Adulto — DM2 (início de insulina basal)", texto: "USO SUBCUTÂNEO\n1. Insulina degludeca 100 U/mL caneta ---- 1 caixa (5 canetas)\n2. Agulhas para caneta ------------------ 1 caixa\n   Aplicar 10 unidades por via subcutânea 1 vez ao dia, sempre no mesmo horário.\n   Aumentar 2 unidades a cada 3 dias se glicemia de jejum > 130 mg/dL; reduzir 4 unidades se < 70 mg/dL." }
    ] },

  /* ---------- outros hormônios ---------- */
  { id: "fludrocortisona", nomes: ["Fludrocortisona", "acetato de fludrocortisona", "Florinefe"], classe: "hormonios", receita: "simples", tags: ["corticoide"],
    usos: "Insuficiência adrenal primária (com hidrocortisona/prednisona), hiperplasia adrenal congênita, hipotensão ortostática neurogênica.",
    apres: [{ rotulo: "comprimido 0,1 mg", mgPorComp: 0.1 }],
    adulto: "Addison: 0,05–0,2 mg VO 1×/dia · hipotensão ortostática: 0,1–0,2 mg/dia",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Manter na insuficiência adrenal." },
    alergia: [], contra: ["Hipertensão, edema, IC", "Hipocalemia: dosar K", "Ajustar pela PA, K e renina"],
    prescrever: [
      { contexto: "Adulto — insuficiência adrenal primária", texto: "USO ORAL\n1. Fludrocortisona 0,1 mg ---------------- 30 comprimidos\n   Tomar 1 comprimido pela manhã. Uso contínuo; não suspender." }
    ] },
  { id: "desmopressina", nomes: ["Desmopressina", "acetato de desmopressina", "DDAVP"], classe: "hormonios", receita: "simples", tags: [],
    usos: "Diabetes insípido central, enurese noturna primária (comprimido, > 5 anos), noctúria; hemofilia A leve/von Willebrand (injetável/nasal, hospitalar).",
    apres: [{ rotulo: "comprimido 0,1 mg", mgPorComp: 0.1 }, { rotulo: "comprimido 0,2 mg", mgPorComp: 0.2 }, { rotulo: "spray nasal 10 mcg/jato" }],
    adulto: "DI: 0,1–0,2 mg VO 2–3×/dia ou 10–20 mcg nasal 1–2×/dia · enurese: 0,2–0,4 mg VO ao deitar",
    renal: [{ abaixo: 50, texto: "Contraindicada (hiponatremia)." }],
    gestacao: { nivel: "cautela", texto: "Pode ser mantida no DI na gestação." },
    alergia: [], contra: ["Hiponatremia: restringir líquidos 1 h antes até 8 h após a dose (enurese); sódio em 3–7 dias", "Polidipsia primária, IC, uso de diurético", "Spray nasal NÃO para enurese (hiponatremia)", "Suspender se vômitos/diarreia ou febre"],
    prescrever: [
      { contexto: "Criança > 5 anos — enurese noturna", texto: "USO ORAL\n1. Desmopressina 0,2 mg ----------------- 30 comprimidos\n   Dar 1 comprimido 1 hora antes de deitar. Não beber líquidos 1 hora antes até 8 horas após a dose.\n   (Pode aumentar para 0,4 mg; reavaliar em 3 meses com pausa de 1 semana.)" },
      { contexto: "Adulto — diabetes insípido central", texto: "USO ORAL\n1. Desmopressina 0,1 mg ----------------- 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas. Uso contínuo.\n   (Ajustar pela diurese e sódio sérico.)" }
    ] },
  { id: "cabergolina", nomes: ["Cabergolina", "Dostinex"], classe: "hormonios", receita: "simples", tags: [],
    usos: "Hiperprolactinemia e prolactinoma (RENAME); inibição da lactação; acromegalia (adjuvante).",
    apres: [{ rotulo: "comprimido 0,5 mg", mgPorComp: 0.5 }],
    adulto: "Hiperprolactinemia: 0,25–0,5 mg VO 1×/semana (ou 2×/semana), aumentar 0,25–0,5 mg/semana a cada mês conforme prolactina (habitual até 2 mg/semana) · inibição da lactação: 1 mg dose única no 1º dia pós-parto",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Em geral suspender ao confirmar gestação (macroprolactinoma: conduta com endocrinologista)." },
    alergia: [], contra: ["Hipertensão não controlada, pré-eclâmpsia e psicose puerperal", "Fibrose valvar/pleural prévia (ecocardiograma em doses altas ou uso prolongado)", "Jogo/compulsão (agonista dopaminérgico)", "Não associar a antipsicóticos e metoclopramida (antagonismo)"],
    prescrever: [
      { contexto: "Adulto — hiperprolactinemia", texto: "USO ORAL\n1. Cabergolina 0,5 mg ------------------- 8 comprimidos\n   Tomar meio comprimido (0,25 mg) 2 vezes por semana (ex.: segunda e quinta), junto a uma refeição.\n   (Prolactina em 1 mês para ajuste.)" },
      { contexto: "Inibição da lactação (puerpério)", texto: "USO ORAL\n1. Cabergolina 0,5 mg ------------------- 2 comprimidos\n   Tomar 2 comprimidos (1 mg) de uma só vez, no 1º dia após o parto." }
    ] },

  /* ---------- osteoporose e metabolismo ósseo ---------- */
  { id: "alendronato", nomes: ["Alendronato", "alendronato de sódio", "Fosamax"], classe: "reumato", receita: "simples", tags: [],
    usos: "Osteoporose pós-menopausa, masculina e induzida por corticoide (RENAME).",
    apres: [{ rotulo: "comprimido 70 mg", mgPorComp: 70 }],
    adulto: "70 mg VO 1×/semana em jejum, com 1 copo cheio de água, permanecendo em pé/sentado por 30 min",
    renal: [{ abaixo: 35, texto: "Não recomendado." }],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação/lactação." },
    alergia: [], contra: ["Esofagite, estenose/acalasia, incapacidade de ficar em pé ou sentado 30 min", "Hipocalcemia (corrigir antes; repor cálcio e vitamina D)", "Osteonecrose de mandíbula: avaliação odontológica antes", "Reavaliar pausa após 5 anos"],
    prescrever: [
      { contexto: "Adulto — osteoporose", texto: "USO ORAL\n1. Alendronato de sódio 70 mg ------------ 4 comprimidos\n   Tomar 1 comprimido 1 vez por semana, em jejum, com 1 copo cheio de água.\n   Ficar em pé ou sentado e não comer nem tomar outros remédios por 30 minutos. Uso contínuo." }
    ] },
  { id: "risedronato", nomes: ["Risedronato", "risedronato sódico", "Actonel"], classe: "reumato", receita: "simples", tags: [],
    usos: "Osteoporose (alternativa ao alendronato).",
    apres: [{ rotulo: "comprimido 35 mg", mgPorComp: 35 }, { rotulo: "comprimido 150 mg", mgPorComp: 150 }],
    adulto: "35 mg VO 1×/semana ou 150 mg 1×/mês, em jejum, com água, em pé por 30 min",
    renal: [{ abaixo: 30, texto: "Não recomendado." }],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação/lactação." },
    alergia: [], contra: ["Doença esofágica", "Hipocalcemia", "Osteonecrose de mandíbula (avaliação odontológica)"],
    prescrever: [
      { contexto: "Adulto — osteoporose", texto: "USO ORAL\n1. Risedronato sódico 35 mg ------------- 4 comprimidos\n   Tomar 1 comprimido 1 vez por semana, em jejum, com 1 copo cheio de água; ficar em pé ou sentado por 30 minutos. Uso contínuo." }
    ] },
  { id: "acido-zoledronico", nomes: ["Ácido zoledrônico", "acido zoledronico", "zoledronato", "Aclasta"], classe: "reumato", receita: "simples", tags: [],
    usos: "Osteoporose com intolerância ou contraindicação a bifosfonato oral; doença de Paget (Aclasta 5 mg). Doses oncológicas (4 mg) seguem protocolo próprio.",
    adulto: "Osteoporose: 5 mg IV em ≥ 15 min, 1×/ano (em serviço de infusão)",
    renal: [{ abaixo: 35, texto: "Contraindicado." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado." },
    alergia: [], contra: ["Hipocalcemia (corrigir; vitamina D adequada antes)", "Hidratar antes; reação de fase aguda (febre, mialgia) nos 3 primeiros dias: paracetamol", "Osteonecrose de mandíbula (avaliação odontológica)", "Creatinina antes de cada dose"],
    prescrever: [
      { contexto: "Adulto — osteoporose (serviço de infusão)", texto: "Ácido zoledrônico 5 mg/100 mL — 1 frasco IV em no mínimo 15 minutos, dose única anual.\nHidratar com 500 mL de água VO ou SF 0,9% antes. Paracetamol se febre/mialgia nos 3 dias seguintes." }
    ] },
  { id: "denosumabe", nomes: ["Denosumabe", "denosumab", "Prolia"], classe: "reumato", receita: "simples", tags: [],
    usos: "Osteoporose de alto risco (inclusive com DRC); perda óssea por bloqueio hormonal.",
    adulto: "60 mg SC a cada 6 meses",
    renal: [{ abaixo: 30, texto: "Sem ajuste, mas risco alto de hipocalcemia grave: cálcio sérico em 2 semanas." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (contracepção até 5 meses após)." },
    alergia: [], contra: ["Hipocalcemia (corrigir antes; repor cálcio e vitamina D)", "NÃO atrasar nem suspender sem plano: perda óssea rebote e fraturas vertebrais múltiplas (fazer bifosfonato após)", "Osteonecrose de mandíbula, infecções de pele"],
    prescrever: [
      { contexto: "Adulto — osteoporose", texto: "USO SUBCUTÂNEO\n1. Denosumabe 60 mg/mL seringa preenchida --- 1 seringa\n   Aplicar 60 mg por via subcutânea a cada 6 meses (próxima dose em ___/___/___).\n   Manter cálcio e vitamina D." }
    ] },
  { id: "raloxifeno", nomes: ["Raloxifeno", "cloridrato de raloxifeno", "Evista"], classe: "hormonios", receita: "simples", tags: [],
    usos: "Osteoporose pós-menopausa (vertebral), com redução de câncer de mama invasivo.",
    apres: [{ rotulo: "comprimido 60 mg", mgPorComp: 60 }],
    adulto: "60 mg VO 1×/dia",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (somente pós-menopausa)." },
    alergia: [], contra: ["TEV atual/prévio (TVP, TEP, trombose de retina)", "Imobilização prolongada: suspender 72 h antes", "AVC prévio ou alto risco", "Fogachos e cãibras"],
    prescrever: [
      { contexto: "Mulher pós-menopausa — osteoporose", texto: "USO ORAL\n1. Raloxifeno 60 mg ---------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo." }
    ] },
  { id: "calcitriol", nomes: ["Calcitriol", "1,25-di-hidroxivitamina D", "Rocaltrol"], classe: "vitaminas", receita: "simples", tags: [],
    usos: "Hipoparatireoidismo, hiperparatireoidismo secundário da DRC, raquitismo dependente de vitamina D (RENAME).",
    apres: [{ rotulo: "cápsula 0,25 mcg" }],
    adulto: "0,25 mcg VO 1×/dia; ajustar 0,25 mcg a cada 2–4 semanas pelo cálcio sérico (habitual 0,5–1 mcg/dia)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar se indicado (hipoparatireoidismo), com cálcio monitorado." },
    alergia: [], contra: ["Hipercalcemia (dosar cálcio e fósforo semanalmente no ajuste)", "Não associar a outra vitamina D ativa", "Digoxina: risco de arritmia se hipercalcemia"],
    prescrever: [
      { contexto: "Adulto — hipoparatireoidismo / DRC", texto: "USO ORAL\n1. Calcitriol 0,25 mcg ------------------- 30 cápsulas\n   Tomar 1 cápsula 1 vez ao dia. Uso contínuo.\n   (Cálcio sérico em 1–2 semanas para ajuste.)" }
    ] },
  { id: "calcio-vitamina-d", nomes: ["Carbonato de cálcio + colecalciferol", "carbonato de calcio + vitamina D", "cálcio + vitamina D", "Os-Cal D", "Caltrate D"], classe: "vitaminas", receita: "simples", tags: ["calcio", "quelante"],
    usos: "Prevenção/tratamento de osteoporose com ingestão insuficiente de cálcio; associado a bifosfonato/denosumabe (RENAME: 500 mg + 400 UI).",
    apres: [{ rotulo: "comprimido 1.250 mg (500 mg de cálcio) + 400 UI" }],
    adulto: "500 mg de cálcio elementar + 400 UI VO 1–2×/dia, junto às refeições (completar até 1.000–1.200 mg/dia com a dieta)",
    renal: [{ abaixo: 30, texto: "Cautela (hipercalcemia); seguir nefrologia." }],
    gestacao: { nivel: "compativel", texto: "Compatível (prevenção de pré-eclâmpsia com baixa ingestão de cálcio)." },
    alergia: [], contra: ["Hipercalcemia, litíase renal cálcica recorrente", "Separar 2 h de levotiroxina, ferro e quinolonas/tetraciclinas", "Constipação"],
    prescrever: [
      { contexto: "Adulto — osteoporose", texto: "USO ORAL\n1. Carbonato de cálcio 1.250 mg + colecalciferol 400 UI ---- 60 comprimidos\n   Tomar 1 comprimido no almoço e 1 comprimido no jantar. Uso contínuo." }
    ] },

  /* ---------- andrógenos e obesidade ---------- */
  { id: "testosterona", nomes: ["Testosterona", "cipionato de testosterona", "undecilato de testosterona", "Deposteron", "Nebido", "Androgel"], classe: "hormonios", receita: "C1", tags: [],
    usos: "Hipogonadismo masculino confirmado (sintomas + testosterona baixa em 2 dosagens matinais). Anabolizante: lista C5.",
    adulto: "Cipionato 200 mg IM a cada 2–3 semanas · undecilato 1.000 mg IM (2ª dose em 6 semanas, depois a cada 10–14 semanas) · gel 1%: 50 mg/dia na pele",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Contraindicada (virilização fetal); evitar contato do gel com gestantes e crianças." },
    alergia: [], contra: ["Câncer de próstata ou mama masculino", "Hematócrito > 54% (monitorar Ht e PSA)", "Desejo de fertilidade (suprime espermatogênese)", "Apneia do sono grave não tratada, IC descompensada", "Receita de controle especial (lista C5) em 2 vias"],
    prescrever: [
      { contexto: "Adulto — hipogonadismo (cipionato)", texto: "USO INTRAMUSCULAR\n1. Cipionato de testosterona 200 mg/2 mL ---- 2 (duas) ampolas\n   Aplicar 1 ampola (200 mg) por via intramuscular profunda a cada 21 dias.\n   (Hematócrito e PSA em 3–6 meses e depois anualmente.)" }
    ] },
  { id: "orlistate", nomes: ["Orlistate", "orlistat", "Xenical"], classe: "diversos", receita: "simples", tags: [],
    usos: "Obesidade (IMC ≥ 30 ou ≥ 27 com comorbidade), associado a dieta.",
    apres: [{ rotulo: "cápsula 120 mg", mgPorComp: 120 }],
    adulto: "120 mg VO junto a cada refeição principal com gordura (até 3×/dia)",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação." },
    alergia: [], contra: ["Síndrome de má absorção, colestase", "Esteatorreia e urgência fecal (piora com dieta gordurosa)", "Reduz absorção de vitaminas lipossolúveis (polivitamínico ao deitar), levotiroxina, anticonvulsivantes e ciclosporina"],
    prescrever: [
      { contexto: "Adulto — obesidade", texto: "USO ORAL\n1. Orlistate 120 mg ---------------------- 90 cápsulas\n   Tomar 1 cápsula junto ao café, ao almoço e ao jantar (pular a dose se a refeição não tiver gordura).\n   (Dieta com até 30% de gordura.)" }
    ] },
  { id: "sibutramina", nomes: ["Sibutramina", "cloridrato de sibutramina", "Reductil"], classe: "diversos", receita: "B1", tags: ["serotoninergico"],
    usos: "Obesidade (IMC ≥ 30) sem doença cardiovascular, quando outras medidas falharam. Lista B2 (notificação B + termo de responsabilidade).",
    apres: [{ rotulo: "cápsula 10 mg", mgPorComp: 10 }, { rotulo: "cápsula 15 mg", mgPorComp: 15 }],
    adulto: "10 mg VO 1×/dia pela manhã; 15 mg/dia se perda < 2 kg em 4 semanas",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicada." },
    alergia: [], contra: ["Doença coronariana, IC, arritmia, AVC, doença arterial periférica, HAS não controlada (> 145/90)", "> 65 anos", "Uso de ISRS, IMAO, triptanos (síndrome serotoninérgica)", "Transtorno alimentar, psiquiátrico grave", "Suspender se perda < 2 kg em 4 semanas na dose máxima", "Notificação B2 + termo de responsabilidade do prescritor (RDC 50/2014)"],
    prescrever: [
      { contexto: "Adulto — obesidade", texto: "USO ORAL\n1. Sibutramina 10 mg ------------------- 30 (trinta) cápsulas\n   Tomar 1 cápsula pela manhã.\n   (Notificação B2 + termo de responsabilidade. Medir PA e FC a cada consulta.)" }
    ] },

  /* ---------- respiratório: broncodilatadores e associações inalatórias ---------- */
  { id: "fenoterol", nomes: ["Fenoterol", "bromidrato de fenoterol", "Berotec"], classe: "respiratorio", receita: "simples", tags: ["beta2"],
    usos: "Broncoespasmo (asma, DPOC) em nebulização; alternativa ao salbutamol (mais taquicardia).",
    adulto: "Nebulização: número de gotas conforme bula e peso, diluído em 3–5 mL de SF 0,9%, até 4/4h (crise: a cada 20 min na 1ª hora)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Pode ser usado na crise; salbutamol tem mais dados. Inibe contrações uterinas." },
    alergia: [], contra: ["Taquiarritmia, cardiopatia isquêmica, hipertireoidismo", "Hipocalemia em doses repetidas", "Preferir salbutamol (mais seletivo)"],
    prescrever: [
      { contexto: "PS / domicílio — nebulização", texto: "USO INALATÓRIO\n1. Fenoterol 5 mg/mL solução para nebulização ---- 1 frasco\n   Nebulizar ___ gotas diluídas em 3 a 5 mL de soro fisiológico até de 4 em 4 horas, se falta de ar ou chiado.\n   (Número de gotas conforme bula/peso; procurar atendimento se não melhorar.)" }
    ] },
  { id: "formoterol", nomes: ["Formoterol", "fumarato de formoterol", "Foradil", "Fluir"], classe: "respiratorio", receita: "simples", tags: ["beta2"],
    usos: "DPOC (LABA isolado); asma SOMENTE associado a corticoide inalatório (RENAME: cápsula inalatória 12 mcg).",
    adulto: "12 mcg inalatório 12/12h (máx 24 mcg 12/12h)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Pode ser mantido se necessário (asma controlada é prioridade)." },
    alergia: [], contra: ["Asma: nunca em monoterapia (risco de morte) — sempre com corticoide inalatório", "Taquiarritmia, QT longo, hipocalemia", "A cápsula é para inalar no dispositivo, não engolir"],
    prescrever: [
      { contexto: "Adulto — DPOC", texto: "USO INALATÓRIO\n1. Formoterol 12 mcg cápsula inalatória + inalador ---- 60 cápsulas\n   Inalar o conteúdo de 1 cápsula de 12 em 12 horas, com o inalador. Não engolir a cápsula. Uso contínuo." }
    ] },
  { id: "salmeterol-fluticasona", nomes: ["Salmeterol + fluticasona", "fluticasona + salmeterol", "Seretide"], classe: "respiratorio", receita: "simples", tags: ["beta2"],
    usos: "Asma persistente moderada a grave; DPOC com exacerbações e eosinofilia.",
    adulto: "Diskus 50/100, 50/250 ou 50/500 mcg: 1 inalação 12/12h · spray 25/50, 25/125 ou 25/250 mcg: 2 jatos 12/12h",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Manter: asma controlada é prioridade; budesonida tem mais dados se iniciar." },
    alergia: [], contra: ["Não é medicação de resgate", "Enxaguar a boca após o uso (candidíase)", "DPOC: risco de pneumonia com corticoide inalatório", "Inibidores fortes de CYP3A4 (ritonavir): Cushing"],
    prescrever: [
      { contexto: "Adulto — asma persistente", texto: "USO INALATÓRIO\n1. Salmeterol 50 mcg + fluticasona 250 mcg pó inalatório ---- 1 dispositivo (60 doses)\n   Inalar 1 dose de 12 em 12 horas. Enxaguar a boca após o uso. Uso contínuo." }
    ] },
  { id: "formoterol-beclometasona", nomes: ["Formoterol + beclometasona", "beclometasona + formoterol", "Fostair", "Clenil Duo"], classe: "respiratorio", receita: "simples", tags: ["beta2"],
    usos: "Asma (manutenção e alívio — MART com 100/6) e DPOC.",
    adulto: "100/6 mcg: 1–2 jatos 12/12h (MART: +1 jato se sintomas, máx 8 jatos/dia) · DPOC: 2 jatos 12/12h",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Manter: asma controlada é prioridade." },
    alergia: [], contra: ["Enxaguar a boca após o uso", "Taquiarritmia, hipocalemia em doses altas"],
    prescrever: [
      { contexto: "Adulto — asma (manutenção e alívio)", texto: "USO INALATÓRIO\n1. Beclometasona 100 mcg + formoterol 6 mcg aerossol ---- 1 frasco (120 doses)\n2. Espaçador ----------------------------------------- 1 unidade\n   Inalar 1 jato de 12 em 12 horas e 1 jato extra se falta de ar (máximo 8 jatos por dia).\n   Enxaguar a boca após o uso. Uso contínuo." }
    ] },
  { id: "vilanterol-fluticasona", nomes: ["Furoato de fluticasona + vilanterol", "fluticasona + vilanterol", "vilanterol", "Relvar"], classe: "respiratorio", receita: "simples", tags: ["beta2"],
    usos: "Asma persistente e DPOC (dose única diária).",
    adulto: "100/25 ou 200/25 mcg: 1 inalação 1×/dia (DPOC: 100/25)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Manter se necessário; menos dados que budesonida." },
    alergia: [], contra: ["Não é medicação de resgate", "Enxaguar a boca após o uso", "DPOC: risco de pneumonia"],
    prescrever: [
      { contexto: "Adulto — asma / DPOC", texto: "USO INALATÓRIO\n1. Fluticasona 100 mcg + vilanterol 25 mcg pó inalatório ---- 1 dispositivo (30 doses)\n   Inalar 1 dose 1 vez ao dia, sempre no mesmo horário. Enxaguar a boca após o uso. Uso contínuo." }
    ] },
  { id: "tiotropio", nomes: ["Tiotrópio", "brometo de tiotrópio", "tiotropio", "Spiriva"], classe: "respiratorio", receita: "simples", tags: ["anticolinergico"],
    usos: "DPOC (LAMA de manutenção; PCDT/componente especializado); asma grave como adicional.",
    adulto: "Respimat 2,5 mcg/jato: 2 jatos 1×/dia (5 mcg)",
    renal: [{ abaixo: 50, texto: "Monitorar efeitos anticolinérgicos." }],
    gestacao: { nivel: "cautela", texto: "Dados limitados; usar se o benefício compensar." },
    alergia: [], contra: ["Glaucoma de ângulo fechado (evitar contato com olhos)", "Retenção urinária / HPB", "Não associar a ipratrópio de manutenção"],
    prescrever: [
      { contexto: "Adulto — DPOC", texto: "USO INALATÓRIO\n1. Tiotrópio 2,5 mcg/jato solução para inalação (Respimat) ---- 1 frasco (60 jatos)\n   Inalar 2 jatos 1 vez ao dia, sempre no mesmo horário. Uso contínuo." }
    ] },
  { id: "umeclidinio-vilanterol", nomes: ["Umeclidínio + vilanterol", "umeclidinio + vilanterol", "Anoro"], classe: "respiratorio", receita: "simples", tags: ["beta2", "anticolinergico"],
    usos: "DPOC sintomática (LAMA + LABA em dose única diária).",
    adulto: "62,5/25 mcg: 1 inalação 1×/dia",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Dados limitados." },
    alergia: [], contra: ["Não indicado para asma sem corticoide inalatório", "Glaucoma de ângulo fechado, retenção urinária", "Taquiarritmia"],
    prescrever: [
      { contexto: "Adulto — DPOC", texto: "USO INALATÓRIO\n1. Umeclidínio 62,5 mcg + vilanterol 25 mcg pó inalatório ---- 1 dispositivo (30 doses)\n   Inalar 1 dose 1 vez ao dia. Uso contínuo." }
    ] },
  { id: "indacaterol-glicopirronio", nomes: ["Indacaterol + glicopirrônio", "glicopirrônio + indacaterol", "glicopirronio", "Ultibro"], classe: "respiratorio", receita: "simples", tags: ["beta2", "anticolinergico"],
    usos: "DPOC sintomática (LABA + LAMA 1×/dia).",
    adulto: "110/50 mcg: inalar 1 cápsula 1×/dia",
    renal: [{ abaixo: 30, texto: "Cautela (glicopirrônio acumula)." }],
    gestacao: { nivel: "cautela", texto: "Dados limitados." },
    alergia: [], contra: ["Não indicado para asma", "Glaucoma de ângulo fechado, retenção urinária", "Cápsula é para inalar, não engolir"],
    prescrever: [
      { contexto: "Adulto — DPOC", texto: "USO INALATÓRIO\n1. Indacaterol 110 mcg + glicopirrônio 50 mcg cápsula inalatória + inalador ---- 30 cápsulas\n   Inalar o conteúdo de 1 cápsula 1 vez ao dia, com o inalador. Não engolir. Uso contínuo." }
    ] },
  { id: "indacaterol", nomes: ["Indacaterol", "maleato de indacaterol", "Onbrize"], classe: "respiratorio", receita: "simples", tags: ["beta2"],
    usos: "DPOC (LABA 1×/dia).",
    adulto: "150 mcg inalar 1 cápsula 1×/dia (máx 300 mcg/dia)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Dados limitados." },
    alergia: [], contra: ["Asma: não usar sem corticoide inalatório", "Taquiarritmia, hipocalemia", "Tosse logo após a inalação é comum"],
    prescrever: [
      { contexto: "Adulto — DPOC", texto: "USO INALATÓRIO\n1. Indacaterol 150 mcg cápsula inalatória + inalador ---- 30 cápsulas\n   Inalar o conteúdo de 1 cápsula 1 vez ao dia. Não engolir. Uso contínuo." }
    ] },
  { id: "teofilina", nomes: ["Teofilina", "Teolong", "Talofilina"], classe: "respiratorio", receita: "simples", tags: [],
    usos: "DPOC e asma (adicional, quando outras opções não estão disponíveis); janela terapêutica estreita.",
    apres: [{ rotulo: "cápsula liberação prolongada 100 mg", mgPorComp: 100 }, { rotulo: "cápsula liberação prolongada 200 mg", mgPorComp: 200 }, { rotulo: "cápsula liberação prolongada 300 mg", mgPorComp: 300 }],
    adulto: "Liberação prolongada 200–300 mg VO 12/12h; ajustar por nível sérico (alvo 5–15 mcg/mL)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Pode ser usada com nível sérico (depuração muda no 3º trimestre)." },
    alergia: [], contra: ["Arritmias, convulsões, úlcera péptica", "Nível aumenta com ciprofloxacino, claritromicina/eritromicina, fluvoxamina, cimetidina, IC e hepatopatia; cai com tabagismo, carbamazepina, fenitoína, rifampicina", "Toxicidade: náusea, taquicardia, convulsão"],
    prescrever: [
      { contexto: "Adulto — DPOC", texto: "USO ORAL\n1. Teofilina 200 mg cápsula de liberação prolongada ---- 60 cápsulas\n   Tomar 1 cápsula de 12 em 12 horas, sem abrir ou mastigar. Uso contínuo.\n   (Nível sérico se sintomas de toxicidade ou interação.)" }
    ] },
  { id: "aminofilina", nomes: ["Aminofilina"], classe: "respiratorio", receita: "hospitalar", tags: [],
    usos: "Broncoespasmo grave refratário a beta-2, ipratrópio, corticoide e magnésio (terceira linha); apneia da prematuridade (protocolo neonatal).",
    apres: [{ rotulo: "ampola 24 mg/mL (240 mg/10 mL)", mgPorMl: 24 }, { rotulo: "comprimido 100 mg", mgPorComp: 100 }],
    adulto: "Ataque 5 mg/kg IV em 20–30 min (sem uso prévio de teofilina) · manutenção 0,5 mg/kg/h (idoso, IC, hepatopatia: 0,25 mg/kg/h)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar se necessário, com monitorização." },
    alergia: [], contra: ["Uso prévio de teofilina: não fazer ataque sem nível sérico", "Arritmias, convulsões", "Interações: ciprofloxacino, macrolídeos (aumentam o nível)", "Infusão rápida: arritmia e parada"],
    prescrever: [
      { contexto: "PS — broncoespasmo grave (adulto)", texto: "Aminofilina 24 mg/mL — ___ mL (5 mg/kg) + SG 5% ou SF 0,9% 100 mL IV em 20–30 min (ataque).\nManutenção: 0,5 mg/kg/h em bomba de infusão. Monitorização cardíaca; nível sérico em 12–24 h." }
    ] },
  { id: "roflumilaste", nomes: ["Roflumilaste", "roflumilast", "Daxas"], classe: "respiratorio", receita: "simples", tags: [],
    usos: "DPOC grave com bronquite crônica e exacerbações frequentes apesar de terapia inalatória tripla.",
    apres: [{ rotulo: "comprimido 500 mcg" }],
    adulto: "500 mcg VO 1×/dia (pode iniciar 250 mcg/dia por 4 semanas para tolerância)",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação/lactação." },
    alergia: [], contra: ["Hepatopatia moderada/grave", "Depressão/ideação suicida", "Perda de peso, diarreia, náusea (pesar o paciente)", "Indutores (rifampicina, carbamazepina) reduzem efeito"],
    prescrever: [
      { contexto: "Adulto — DPOC grave", texto: "USO ORAL\n1. Roflumilaste 500 mcg ------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo." }
    ] },

  /* ---------- respiratório: mucolíticos e antitussígenos ---------- */
  { id: "acebrofilina", nomes: ["Acebrofilina", "Brondilat", "Filinar"], classe: "respiratorio", receita: "simples", tags: [],
    usos: "Expectorante/broncodilatador leve em bronquite com secreção (benefício modesto).",
    adulto: "100 mg VO 12/12h (xarope adulto 50 mg/5 mL: 10 mL 12/12h)",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (dados insuficientes)." },
    alergia: [], contra: ["< 2 anos", "Úlcera péptica ativa, arritmias, epilepsia (derivado de teofilina)", "Criança: dose por peso conforme bula do xarope pediátrico"],
    prescrever: [
      { contexto: "Adulto", texto: "USO ORAL\n1. Acebrofilina xarope adulto 50 mg/5 mL ---- 1 frasco\n   Tomar 10 mL de 12 em 12 horas por até 7 dias." }
    ] },
  { id: "ambroxol", nomes: ["Ambroxol", "cloridrato de ambroxol", "Mucosolvan"], classe: "respiratorio", receita: "simples", tags: [],
    usos: "Mucolítico em secreção espessa (bronquite); pastilha para dor de garganta. Benefício clínico modesto.",
    ped: { dose: 1.5, faixa: "1,2–1,6 mg/kg/dia ÷ 3", porDia: true, divisoes: 3, intervalo: "8/8h", maxDose: 30, maxDia: 90, idadeMin: "≥ 2 anos" },
    apres: [{ rotulo: "xarope pediátrico 15 mg/5 mL (3 mg/mL)", mgPorMl: 3 }, { rotulo: "xarope adulto 30 mg/5 mL (6 mg/mL)", mgPorMl: 6 }],
    adulto: "30 mg VO 8/8h (xarope adulto 30 mg/5 mL: 5 mL 8/8h)",
    renal: [{ abaixo: 30, texto: "Cautela (acúmulo de metabólitos)." }],
    gestacao: { nivel: "evitar", texto: "Evitar no 1º trimestre." },
    alergia: [], contra: ["< 2 anos", "Reações cutâneas graves (raras): suspender se exantema", "Não associar a antitussígeno (retém secreção)"],
    prescrever: [
      { contexto: "Adulto", texto: "USO ORAL\n1. Ambroxol xarope adulto 30 mg/5 mL ------- 1 frasco\n   Tomar 5 mL de 8 em 8 horas por até 7 dias.\n   Beber bastante água." },
      { contexto: "Criança ≥ 2 anos", texto: "USO ORAL\n1. Ambroxol xarope pediátrico 15 mg/5 mL ---- 1 frasco\n   Dar ___ mL de 8 em 8 horas por até 5 dias.\n   (1,2–1,6 mg/kg/dia ÷ 3; 2–5 anos ≈ 2,5 mL/dose; 6–12 anos ≈ 5 mL/dose.)" }
    ] },
  { id: "dextrometorfano", nomes: ["Dextrometorfano", "bromidrato de dextrometorfano", "Silencium"], classe: "respiratorio", receita: "simples", tags: ["serotoninergico"],
    usos: "Tosse seca irritativa incômoda (sintomático, curto prazo).",
    adulto: "10–20 mg VO 4/4h ou 30 mg 6/6–8/8h (máx 120 mg/dia)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Uso pontual aceitável; evitar formulações com álcool." },
    alergia: [], contra: ["< 6 anos (sem benefício, risco)", "Uso de IMAO (contraindicado) e ISRS/IRSN (síndrome serotoninérgica)", "Tosse produtiva, asma", "Potencial de abuso em doses altas"],
    prescrever: [
      { contexto: "Adulto — tosse seca", texto: "USO ORAL\n1. Dextrometorfano xarope ------------------ 1 frasco\n   Tomar a dose de adulto da bula (15–30 mg) de 6 em 6 horas ou de 8 em 8 horas, se tosse seca, por até 5 dias." }
    ] },
  { id: "levodropropizina", nomes: ["Levodropropizina", "Antux", "Zyplo"], classe: "respiratorio", receita: "simples", tags: [],
    usos: "Tosse seca irritativa (antitussígeno periférico, menos sedativo).",
    adulto: "60 mg VO até 8/8h (xarope 6 mg/mL: 10 mL), intervalo mínimo de 6 h, por até 7 dias",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicada na gestação e lactação (bula)." },
    alergia: [], contra: ["< 2 anos", "Tosse produtiva, broncorreia", "Hepatopatia grave", "Criança: dose por peso conforme bula"],
    prescrever: [
      { contexto: "Adulto — tosse seca", texto: "USO ORAL\n1. Levodropropizina xarope 6 mg/mL -------- 1 frasco\n   Tomar 10 mL de 8 em 8 horas, se tosse seca, por até 7 dias." }
    ] },

  /* ---------- gastro: IBP e antiespasmódicos ---------- */
  { id: "esomeprazol", nomes: ["Esomeprazol", "esomeprazol magnésico", "Nexium"], classe: "antiacidos", receita: "simples", tags: ["ibp", "ibp-cyp2c19"],
    usos: "DRGE/esofagite, úlcera péptica, erradicação de H. pylori, proteção gástrica com AINE.",
    apres: [{ rotulo: "comprimido 20 mg", mgPorComp: 20 }, { rotulo: "comprimido 40 mg", mgPorComp: 40 }],
    adulto: "20–40 mg VO 1×/dia, 30 min antes do café · H. pylori: 20 mg 12/12h (ou 40 mg 12/12h) com os antibióticos",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível (omeprazol tem mais dados)." },
    alergia: [], contra: ["Reduz o efeito do clopidogrel (preferir pantoprazol)", "Uso prolongado: B12, magnésio, fraturas, C. difficile — reavaliar necessidade (desprescrever)"],
    prescrever: [
      { contexto: "Adulto — DRGE / esofagite", texto: "USO ORAL\n1. Esomeprazol 40 mg -------------------- 28 comprimidos\n   Tomar 1 comprimido em jejum, 30 minutos antes do café, por 4 a 8 semanas." }
    ] },
  { id: "lansoprazol", nomes: ["Lansoprazol", "Prazol", "Ogastro"], classe: "antiacidos", receita: "simples", tags: ["ibp"],
    usos: "DRGE, úlcera péptica, H. pylori, proteção gástrica.",
    apres: [{ rotulo: "cápsula 15 mg", mgPorComp: 15 }, { rotulo: "cápsula 30 mg", mgPorComp: 30 }],
    adulto: "15–30 mg VO 1×/dia em jejum · H. pylori: 30 mg 12/12h",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível (omeprazol tem mais dados)." },
    alergia: [], contra: ["Uso prolongado: B12, magnésio, fraturas — reavaliar necessidade"],
    prescrever: [
      { contexto: "Adulto — DRGE", texto: "USO ORAL\n1. Lansoprazol 30 mg --------------------- 28 cápsulas\n   Tomar 1 cápsula em jejum, 30 minutos antes do café, por 4 a 8 semanas." }
    ] },
  { id: "rabeprazol", nomes: ["Rabeprazol", "rabeprazol sódico", "Pariet"], classe: "antiacidos", receita: "simples", tags: ["ibp"],
    usos: "DRGE, úlcera péptica, H. pylori.",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 20 mg", mgPorComp: 20 }],
    adulto: "10–20 mg VO 1×/dia · H. pylori: 20 mg 12/12h",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Dados limitados; preferir omeprazol." },
    alergia: [], contra: ["Uso prolongado: B12, magnésio, fraturas — reavaliar necessidade"],
    prescrever: [
      { contexto: "Adulto — DRGE", texto: "USO ORAL\n1. Rabeprazol 20 mg ---------------------- 28 comprimidos\n   Tomar 1 comprimido antes do café, por 4 a 8 semanas." }
    ] },
  { id: "trimebutina", nomes: ["Trimebutina", "maleato de trimebutina", "Debridat"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Síndrome do intestino irritável, dor e distensão abdominal funcional (regulador da motilidade).",
    apres: [{ rotulo: "cápsula 200 mg", mgPorComp: 200 }],
    adulto: "100–200 mg VO 8/8h, antes das refeições",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar no 1º trimestre (dados limitados)." },
    alergia: [], contra: ["Sinais de alarme (perda de peso, sangue nas fezes, anemia, > 50 anos com início recente): investigar antes"],
    prescrever: [
      { contexto: "Adulto — SII", texto: "USO ORAL\n1. Trimebutina 200 mg ------------------- 90 cápsulas\n   Tomar 1 cápsula de 8 em 8 horas, antes das refeições, por 30 dias." }
    ] },
  { id: "mebeverina", nomes: ["Mebeverina", "cloridrato de mebeverina", "Duspatalin"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Síndrome do intestino irritável (antiespasmódico musculotrópico, sem efeito anticolinérgico).",
    apres: [{ rotulo: "cápsula liberação prolongada 200 mg", mgPorComp: 200 }],
    adulto: "200 mg VO 12/12h, 20 min antes das refeições",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (dados insuficientes)." },
    alergia: [], contra: ["Íleo paralítico", "Investigar sinais de alarme antes"],
    prescrever: [
      { contexto: "Adulto — SII", texto: "USO ORAL\n1. Mebeverina 200 mg -------------------- 60 cápsulas\n   Tomar 1 cápsula de 12 em 12 horas, 20 minutos antes do café e do jantar, por 30 dias." }
    ] },
  { id: "pinaverio", nomes: ["Brometo de pinavério", "pinaverio", "pinavério", "Dicetel"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Síndrome do intestino irritável (dor e cólica); preparo para exames baritados.",
    apres: [{ rotulo: "comprimido 50 mg", mgPorComp: 50 }, { rotulo: "comprimido 100 mg", mgPorComp: 100 }],
    adulto: "50 mg 8/8h ou 100 mg 12/12h VO, durante a refeição, com 1 copo de água",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (dados insuficientes)." },
    alergia: [], contra: ["Engolir inteiro, com água, sentado, durante a refeição (risco de lesão esofágica)", "Não tomar deitado ou ao deitar"],
    prescrever: [
      { contexto: "Adulto — SII", texto: "USO ORAL\n1. Brometo de pinavério 100 mg ---------- 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas, durante o almoço e o jantar, com 1 copo de água, sem mastigar. Não deitar logo após. Por 30 dias." }
    ] },

  /* ---------- gastro: doença inflamatória, fígado, laxantes e outros ---------- */
  { id: "mesalazina", nomes: ["Mesalazina", "mesalamina", "5-ASA", "Asalit", "Mesacol", "Pentasa"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Retocolite ulcerativa leve a moderada: indução e manutenção (PCDT/componente especializado); proctite (supositório).",
    apres: [{ rotulo: "comprimido 400/500/800 mg" }, { rotulo: "supositório 500 mg e 1 g" }, { rotulo: "enema" }],
    adulto: "Indução: 2,4–4,8 g/dia VO (em 1–3 tomadas) · manutenção: 1,2–2,4 g/dia · proctite: supositório 1 g à noite",
    renal: [{ abaixo: 30, texto: "Evitar (nefrite intersticial); creatinina antes e periodicamente." }],
    gestacao: { nivel: "compativel", texto: "Compatível; manter a remissão é prioridade." },
    alergia: [], contra: ["Alergia a salicilatos", "Função renal (nefrite intersticial) e hemograma periódicos", "Piora paradoxal da colite (rara)"],
    prescrever: [
      { contexto: "Adulto — RCU (indução)", texto: "USO ORAL\n1. Mesalazina 800 mg -------------------- 90 comprimidos\n   Tomar 1 comprimido de 8 em 8 horas (2,4 g/dia), sem mastigar, por 6 a 8 semanas.\n   (Atividade moderada: até 4,8 g/dia; reavaliar resposta em 4–8 semanas.)" },
      { contexto: "Adulto — proctite", texto: "USO RETAL\n1. Mesalazina supositório 1 g ----------- 30 supositórios\n   Aplicar 1 supositório no reto à noite, ao deitar, por 4 a 6 semanas." }
    ] },
  { id: "sulfassalazina", nomes: ["Sulfassalazina", "sulfasalazina", "Azulfin"], classe: "reumato", receita: "simples", tags: ["sulfonamida"],
    usos: "Artrite reumatoide e espondiloartrite periférica (DMARD); retocolite ulcerativa (RENAME/componente especializado).",
    apres: [{ rotulo: "comprimido 500 mg", mgPorComp: 500 }],
    adulto: "AR: 500 mg/dia, aumentar 500 mg por semana até 1 g 12/12h (máx 3 g/dia) · RCU: 3–4 g/dia em 3–4 tomadas; manutenção 2 g/dia",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "compativel", texto: "Compatível com ácido fólico 2–5 mg/dia (é antifolato)." },
    alergia: ["sulfonamidas"], contra: ["Alergia a sulfa ou salicilatos", "Deficiência de G6PD, porfiria", "Hemograma e TGO/TGP a cada 2–4 semanas nos 3 primeiros meses", "Oligospermia reversível; urina/suor alaranjados"],
    prescrever: [
      { contexto: "Adulto — AR (escalonamento)", texto: "USO ORAL\n1. Sulfassalazina 500 mg ---------------- 120 comprimidos\n   1ª semana: 1 comprimido no jantar. 2ª semana: 1 no café e 1 no jantar.\n   3ª semana: 1 no café e 2 no jantar. A partir da 4ª semana: 2 no café e 2 no jantar. Uso contínuo, após as refeições." }
    ] },
  { id: "budesonida-oral", nomes: ["Budesonida oral", "budesonida cápsula", "Entocort"], classe: "corticoides", receita: "simples", tags: ["corticoide"],
    usos: "Doença de Crohn ileal/cólon direito leve a moderada; colite microscópica (corticoide com alta metabolização hepática).",
    apres: [{ rotulo: "cápsula 3 mg", mgPorComp: 3 }],
    adulto: "9 mg VO 1×/dia pela manhã por 8 semanas; depois reduzir (6 mg, 3 mg) em 2–4 semanas",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar se necessário (dados razoáveis com budesonida)." },
    alergia: [], contra: ["Cirrose (mais efeito sistêmico)", "Inibidores fortes de CYP3A4 (cetoconazol, ritonavir) e suco de toranja", "Infecções ativas"],
    prescrever: [
      { contexto: "Adulto — Crohn / colite microscópica", texto: "USO ORAL\n1. Budesonida 3 mg ---------------------- 90 cápsulas\n   Tomar 3 cápsulas (9 mg) juntas pela manhã, sem mastigar, por 8 semanas.\n   (Depois reduzir conforme orientação.)" }
    ] },
  { id: "ursodesoxicolico", nomes: ["Ácido ursodesoxicólico", "acido ursodesoxicolico", "ursodiol", "Ursacol"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Colangite biliar primária, colestase intra-hepática da gestação, dissolução de cálculos biliares de colesterol pequenos, prevenção de litíase na perda rápida de peso.",
    apres: [{ rotulo: "comprimido 50 mg", mgPorComp: 50 }, { rotulo: "comprimido 150 mg", mgPorComp: 150 }, { rotulo: "comprimido 300 mg", mgPorComp: 300 }],
    adulto: "CBP: 13–15 mg/kg/dia VO em 2–3 tomadas · litíase: 8–10 mg/kg/dia · colestase gestacional: 10–15 mg/kg/dia",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Usado na colestase intra-hepática da gestação (2º/3º trimestres)." },
    alergia: [], contra: ["Cálculos calcificados/radiopacos, vesícula excluída, colecistite aguda", "Separar 2 h de antiácidos com alumínio e colestiramina", "Diarreia"],
    prescrever: [
      { contexto: "Adulto — colangite biliar primária (≈ 70 kg)", texto: "USO ORAL\n1. Ácido ursodesoxicólico 300 mg -------- 105 comprimidos\n   Tomar 1 comprimido no café, 1 no almoço e 1 e meio no jantar. Uso contínuo.\n   (13–15 mg/kg/dia; ajustar ao peso.)" }
    ] },
  { id: "picossulfato", nomes: ["Picossulfato de sódio", "picossulfato", "Guttalax"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Constipação (laxante estimulante, curto prazo ou resgate).",
    apres: [{ rotulo: "gotas 7,5 mg/mL" }],
    adulto: "10–20 gotas (5–10 mg) VO à noite",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Preferir fibras, lactulose ou macrogol; uso pontual aceitável." },
    alergia: [], contra: ["Abdome agudo, obstrução intestinal, desidratação grave", "Uso crônico: hipocalemia, dependência", "Criança: dose conforme bula/idade"],
    prescrever: [
      { contexto: "Adulto — constipação", texto: "USO ORAL\n1. Picossulfato de sódio 7,5 mg/mL gotas --- 1 frasco\n   Tomar 10 a 20 gotas em água à noite, se intestino preso, por até 7 dias seguidos." }
    ] },
  { id: "psyllium", nomes: ["Psyllium", "Plantago ovata", "ispágula", "Metamucil", "fibra de psyllium"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Constipação crônica, SII com constipação, hemorroidas/fissura (fibra formadora de massa); diarreia leve (regula consistência).",
    adulto: "1 dose (sachê ou colher medida, cerca de 3,5–6 g) 1–3×/dia em 240 mL de líquido",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível (1ª escolha na constipação da gestação, com água)." },
    alergia: [], contra: ["Obstrução intestinal, impactação fecal, disfagia/estenose esofágica", "Sempre com bastante líquido", "Separar 2 h de outros medicamentos"],
    prescrever: [
      { contexto: "Adulto — constipação", texto: "USO ORAL\n1. Psyllium pó (sachê) ------------------ 30 sachês\n   Dissolver 1 sachê em 1 copo cheio de água (240 mL) e tomar logo, 1 a 2 vezes ao dia. Beber bastante água ao longo do dia." }
    ] },
  { id: "saccharomyces-boulardii", nomes: ["Saccharomyces boulardii", "Floratil", "Repoflor"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Prevenção de diarreia associada a antibiótico; adjuvante na diarreia aguda infecciosa (benefício modesto).",
    adulto: "200 mg VO 12/12h (adulto e criança)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Provavelmente seguro; dados limitados." },
    alergia: [], contra: ["Cateter venoso central, imunossupressão grave, críticos (fungemia)", "Não abrir a cápsula perto de pacientes com cateter", "Antifúngicos sistêmicos inativam"],
    prescrever: [
      { contexto: "Adulto / criança — diarreia ou durante antibiótico", texto: "USO ORAL\n1. Saccharomyces boulardii 200 mg ------- 10 cápsulas (ou envelopes)\n   Tomar 1 cápsula (ou 1 envelope dissolvido em água/suco) de 12 em 12 horas por 5 dias.\n   Não misturar com líquidos quentes ou alcoólicos." }
    ] },
  { id: "pancreatina", nomes: ["Pancreatina", "pancrelipase", "enzimas pancreáticas", "Creon"], classe: "intestinais", receita: "simples", tags: [],
    usos: "Insuficiência pancreática exócrina (fibrose cística, pancreatite crônica, pós-pancreatectomia) — PCDT/componente especializado.",
    adulto: "Iniciar 25.000–40.000 U de lipase em cada refeição principal e metade nos lanches; ajustar pela esteatorreia (máx 10.000 U/kg/dia)",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível (não absorvida)." },
    alergia: [], contra: ["Colonopatia fibrosante com doses muito altas (> 10.000 U lipase/kg/dia)", "Tomar no início da refeição; não mastigar os microgrânulos", "Alergia a proteína suína"],
    prescrever: [
      { contexto: "Adulto — insuficiência pancreática", texto: "USO ORAL\n1. Pancreatina 25.000 U cápsula --------- 150 cápsulas\n   Tomar 1 a 2 cápsulas no início de cada refeição principal e 1 cápsula nos lanches. Uso contínuo." }
    ] },

  /* ---------- reumatologia: DMARD e osteoartrite ---------- */
  { id: "hidroxicloroquina", nomes: ["Hidroxicloroquina", "sulfato de hidroxicloroquina", "Plaquinol", "Reuquinol"], classe: "reumato", receita: "simples", tags: ["qt"],
    usos: "Lúpus (todos os pacientes, salvo contraindicação), artrite reumatoide, síndrome de Sjögren, SAAF (adjuvante).",
    apres: [{ rotulo: "comprimido 400 mg", mgPorComp: 400 }],
    adulto: "200–400 mg VO 1×/dia, sem passar de 5 mg/kg/dia do peso real",
    renal: [{ abaixo: 30, texto: "Reduzir a dose (risco de retinopatia)." }],
    gestacao: { nivel: "compativel", texto: "Compatível; manter no lúpus (reduz atividade e bloqueio cardíaco congênito)." },
    alergia: [], contra: ["Retinopatia: exame oftalmológico no início e anual após 5 anos (antes se fatores de risco)", "QT longo, outros fármacos que prolongam QT", "Deficiência de G6PD, psoríase (pode piorar)", "Hipoglicemia"],
    prescrever: [
      { contexto: "Adulto — lúpus / AR", texto: "USO ORAL\n1. Hidroxicloroquina 400 mg ------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia, após uma refeição. Uso contínuo.\n   (Máximo 5 mg/kg/dia: pacientes < 80 kg podem precisar de 200–300 mg/dia. Avaliação oftalmológica.)" }
    ] },
  { id: "metotrexato", nomes: ["Metotrexato", "methotrexate", "MTX"], classe: "reumato", receita: "simples", tags: [],
    usos: "Artrite reumatoide (DMARD âncora), artrite psoriásica, psoríase, lúpus e vasculites (PCDT). Doses oncológicas e abortamento/ectópica seguem protocolo próprio.",
    apres: [{ rotulo: "comprimido 2,5 mg", mgPorComp: 2.5 }, { rotulo: "injetável 25 mg/mL" }],
    adulto: "AR: 7,5–15 mg 1×/SEMANA VO, aumentar 2,5–5 mg a cada 2–4 semanas até 20–25 mg/semana (doses > 15 mg: considerar SC); ácido fólico 5 mg 1×/semana 24–48 h após",
    renal: [{ abaixo: 30, texto: "Contraindicado." }, { abaixo: 60, texto: "Reduzir a dose em ~50%." }],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado (abortivo/teratogênico): contracepção; suspender 3 meses antes de engravidar (também homens)." },
    alergia: [], contra: ["DOSE SEMANAL: erro de tomada diária é fatal — escrever o dia da semana", "SMX-TMP e AINE em dose alta: toxicidade grave", "Hepatopatia, etilismo, doença pulmonar intersticial", "Hemograma, TGO/TGP e creatinina a cada 4–8 semanas no início, depois a cada 3 meses", "Vacinas de vírus vivo"],
    prescrever: [
      { contexto: "Adulto — artrite reumatoide", texto: "USO ORAL\n1. Metotrexato 2,5 mg ------------------- 24 comprimidos\n   Tomar 6 comprimidos (15 mg) juntos, 1 VEZ POR SEMANA, toda segunda-feira. NÃO tomar todos os dias.\n2. Ácido fólico 5 mg -------------------- 4 comprimidos\n   Tomar 1 comprimido 1 vez por semana, toda quarta-feira." }
    ] },
  { id: "leflunomida", nomes: ["Leflunomida", "Arava"], classe: "reumato", receita: "simples", tags: [],
    usos: "Artrite reumatoide e artrite psoriásica (alternativa ou associação ao metotrexato) — PCDT.",
    apres: [{ rotulo: "comprimido 20 mg", mgPorComp: 20 }],
    adulto: "20 mg VO 1×/dia (10 mg se intolerância)",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Contraindicada; antes de engravidar, eliminação com colestiramina 8 g 8/8h por 11 dias e nível sérico." },
    alergia: [], contra: ["Hepatopatia; TGO/TGP, hemograma e PA mensais nos 6 primeiros meses", "HAS (pode elevar), diarreia, perda de peso", "Imunodeficiência, infecção grave", "Vacinas de vírus vivo"],
    prescrever: [
      { contexto: "Adulto — AR", texto: "USO ORAL\n1. Leflunomida 20 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia. Uso contínuo." }
    ] },
  { id: "diacereina", nomes: ["Diacereína", "diacereina", "Artrodar"], classe: "reumato", receita: "simples", tags: [],
    usos: "Osteoartrite de joelho/quadril (sintomático de ação lenta; benefício modesto).",
    apres: [{ rotulo: "cápsula 50 mg", mgPorComp: 50 }],
    adulto: "50 mg VO 1×/dia no jantar por 2–4 semanas; depois 50 mg 12/12h com refeições",
    renal: [{ abaixo: 30, texto: "Reduzir à metade." }],
    gestacao: { nivel: "contraindicado", texto: "Não usar na gestação/lactação." },
    alergia: [], contra: ["Diarreia frequente (suspender se ocorrer)", "Hepatopatia", "> 65 anos: evitar (diarreia/desidratação)", "Urina amarelo-escura (inofensivo)"],
    prescrever: [
      { contexto: "Adulto — osteoartrite", texto: "USO ORAL\n1. Diacereína 50 mg ---------------------- 60 cápsulas\n   Tomar 1 cápsula no jantar nas primeiras 2 semanas; depois 1 cápsula no café e 1 no jantar.\n   Suspender se diarreia. Reavaliar em 3 meses." }
    ] },
  { id: "glucosamina-condroitina", nomes: ["Glucosamina + condroitina", "sulfato de glicosamina", "glucosamina", "condroitina", "Condroflex"], classe: "reumato", receita: "simples", tags: [],
    usos: "Osteoartrite (sintomático de ação lenta; evidência inconsistente).",
    adulto: "Glucosamina 1,5 g + condroitina 1,2 g VO 1×/dia (sachê ou cápsulas)",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (sem dados)." },
    alergia: [], contra: ["Alergia a crustáceos (origem da glucosamina)", "Pode elevar o INR com varfarina", "Reavaliar em 3–6 meses e suspender se sem benefício"],
    prescrever: [
      { contexto: "Adulto — osteoartrite", texto: "USO ORAL\n1. Sulfato de glicosamina 1,5 g + sulfato de condroitina 1,2 g pó (sachê) ---- 30 sachês\n   Dissolver 1 sachê em água e tomar 1 vez ao dia. Reavaliar em 3 meses." }
    ] },

  /* ---------- relaxantes musculares de uso crônico ---------- */
  { id: "baclofeno", nomes: ["Baclofeno", "baclofen", "Lioresal"], classe: "neurologia", receita: "simples", tags: ["sedativo"],
    usos: "Espasticidade (AVC, lesão medular, esclerose múltipla, paralisia cerebral) — RENAME; soluço persistente (fora de bula).",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }],
    adulto: "5 mg VO 8/8h; aumentar 5 mg por dose a cada 3 dias até 20 mg 8/8h (máx 80 mg/dia)",
    renal: [{ abaixo: 30, texto: "Evitar ou dose muito reduzida (encefalopatia)." }, { abaixo: 60, texto: "Reduzir a dose (5 mg 2–3×/dia)." }],
    gestacao: { nivel: "cautela", texto: "Usar se necessário; abstinência neonatal descrita." },
    alergia: [], contra: ["NÃO suspender abruptamente (alucinação, convulsão, hipertermia): reduzir em 1–2 semanas", "Sonolência, quedas em idosos", "Epilepsia (reduz limiar)"],
    prescrever: [
      { contexto: "Adulto — espasticidade", texto: "USO ORAL\n1. Baclofeno 10 mg ---------------------- 45 comprimidos\n   Tomar meio comprimido (5 mg) de 8 em 8 horas; a cada 3 dias aumentar meio comprimido por dose, até 1 comprimido de 8 em 8 horas.\n   Não parar de repente." }
    ] },
  { id: "tizanidina", nomes: ["Tizanidina", "cloridrato de tizanidina", "Sirdalud"], classe: "neurologia", receita: "simples", tags: ["sedativo"],
    usos: "Espasticidade; contratura muscular dolorosa (curto prazo).",
    apres: [{ rotulo: "comprimido 2 mg", mgPorComp: 2 }],
    adulto: "2 mg VO à noite; aumentar 2 mg a cada 3–4 dias até 2–4 mg 8/8h (máx 36 mg/dia)",
    renal: [{ abaixo: 25, texto: "Iniciar 2 mg/dia; aumentar devagar." }],
    gestacao: { nivel: "evitar", texto: "Evitar (dados insuficientes)." },
    alergia: [], contra: ["Ciprofloxacino e fluvoxamina: CONTRAINDICADO (hipotensão grave)", "Hepatopatia (TGO/TGP no 1º, 3º e 6º mês)", "Hipotensão, bradicardia, sonolência", "Retirada gradual (rebote hipertensivo)"],
    prescrever: [
      { contexto: "Adulto — espasticidade / contratura", texto: "USO ORAL\n1. Tizanidina 2 mg ---------------------- 30 comprimidos\n   Tomar 1 comprimido à noite; se necessário, 1 comprimido de 8 em 8 horas a partir do 4º dia." }
    ] },
  { id: "carisoprodol-associacao", nomes: ["Carisoprodol + diclofenaco + paracetamol + cafeína", "carisoprodol", "Torsilax", "Trilax"], classe: "analgesicos", receita: "simples", tags: ["aine", "sedativo"],
    usos: "Lombalgia/cervicalgia aguda com contratura muscular (curto prazo). Contém AINE (diclofenaco).",
    adulto: "1 comprimido (carisoprodol 125 mg + paracetamol 300 mg + diclofenaco 50 mg + cafeína 30 mg) VO de 12/12h, por no máximo 5–7 dias (conferir bula)",
    renal: [{ abaixo: 30, texto: "Evitar (diclofenaco)." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar (AINE: contraindicado no 3º trimestre; carisoprodol sem dados)." },
    alergia: ["aine"], contra: ["Todas as contraindicações de AINE (úlcera, DRC, IC, anticoagulante)", "Sonolência: não dirigir; não associar a álcool, benzodiazepínico ou opioide", "Porfiria; dependência do carisoprodol com uso prolongado", "Não somar com outro paracetamol/AINE"],
    prescrever: [
      { contexto: "Adulto — lombalgia aguda", texto: "USO ORAL\n1. Carisoprodol 125 mg + diclofenaco 50 mg + paracetamol 300 mg + cafeína 30 mg ---- 10 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas, após as refeições, por até 5 dias.\n   Causa sonolência: não dirigir." }
    ] },

  /* ---------- analgésicos combinados e AINE ---------- */
  { id: "paracetamol-codeina", nomes: ["Paracetamol + codeína", "paracetamol + codeina", "codeína + paracetamol", "Tylex"], classe: "opioides", receita: "C1", tags: ["opioide"],
    usos: "Dor moderada sem resposta a analgésico comum/AINE (curto prazo).",
    apres: [{ rotulo: "comprimido 500 mg + 30 mg" }, { rotulo: "comprimido 500 mg + 7,5 mg" }],
    adulto: "1 comprimido 500/30 mg VO 4/4h a 6/6h se dor (máx 8 comprimidos/dia: 4 g de paracetamol e 240 mg de codeína)",
    renal: [{ abaixo: 30, texto: "Evitar (metabólitos acumulam); se usar, intervalo ≥ 8 h." }],
    gestacao: { nivel: "evitar", texto: "Evitar no fim da gestação e na lactação (depressão respiratória do RN)." },
    alergia: ["opioides"], contra: ["< 12 anos e pós-amigdalectomia < 18 anos (contraindicado)", "Metabolizadores ultrarrápidos (CYP2D6)", "Associação com benzodiazepínico/álcool", "Não somar com outro paracetamol; hepatopatia", "Constipação: associar laxante se > 3 dias"],
    prescrever: [
      { contexto: "Adulto — dor moderada", texto: "USO ORAL\n1. Paracetamol 500 mg + codeína 30 mg --- 20 (vinte) comprimidos\n   Tomar 1 comprimido de 6 em 6 horas, se dor, por até 5 dias.\n   (Receita de controle especial em 2 vias. Não tomar com outro paracetamol nem álcool.)" }
    ] },
  { id: "tramadol-paracetamol", nomes: ["Tramadol + paracetamol", "paracetamol + tramadol", "Ultracet"], classe: "opioides", receita: "C1", tags: ["opioide", "serotoninergico", "convulsivante"],
    usos: "Dor aguda moderada a forte (curto prazo); dor crônica selecionada.",
    apres: [{ rotulo: "comprimido 37,5 mg + 325 mg" }],
    adulto: "1–2 comprimidos VO 6/6h se dor (máx 8 comprimidos/dia)",
    renal: [{ abaixo: 30, texto: "Intervalo de 12 h; máximo 2 comprimidos por dose." }],
    gestacao: { nivel: "evitar", texto: "Evitar (abstinência neonatal; paracetamol isolado é preferível)." },
    alergia: ["opioides"], contra: ["< 12 anos", "Epilepsia não controlada", "IMAO, ISRS/IRSN, tricíclicos (síndrome serotoninérgica, convulsão)", "Não somar com outro paracetamol; hepatopatia grave", "Náusea e tontura comuns no início"],
    prescrever: [
      { contexto: "Adulto — dor aguda", texto: "USO ORAL\n1. Tramadol 37,5 mg + paracetamol 325 mg ---- 20 (vinte) comprimidos\n   Tomar 1 comprimido de 6 em 6 horas, se dor, por até 5 dias (máximo 8 comprimidos por dia).\n   (Receita de controle especial em 2 vias.)" }
    ] },
  { id: "etoricoxibe", nomes: ["Etoricoxibe", "etoricoxib", "Arcoxia"], classe: "aine", receita: "simples", tags: ["aine"],
    usos: "Osteoartrite, artrite reumatoide, espondilite, crise de gota, dor aguda/dismenorreia (COX-2 seletivo: menos gastrite).",
    apres: [{ rotulo: "comprimido 60 mg", mgPorComp: 60 }, { rotulo: "comprimido 90 mg", mgPorComp: 90 }, { rotulo: "comprimido 120 mg", mgPorComp: 120 }],
    adulto: "Osteoartrite 30–60 mg/dia · AR/espondilite 60–90 mg/dia · gota aguda 120 mg/dia por até 8 dias · dor aguda 90 mg/dia",
    renal: [{ abaixo: 30, texto: "Contraindicado." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar; contraindicado no 3º trimestre." },
    alergia: ["aine"], contra: ["HAS não controlada (> 140/90): contraindicado", "Doença coronariana, AVC, IC, doença arterial periférica", "DRC, hepatopatia grave", "Asma por AINE: cautela (em geral tolerado, testar com supervisão)"],
    prescrever: [
      { contexto: "Adulto — crise de gota", texto: "USO ORAL\n1. Etoricoxibe 120 mg -------------------- 7 comprimidos\n   Tomar 1 comprimido 1 vez ao dia por até 7 dias." },
      { contexto: "Adulto — osteoartrite (curto prazo)", texto: "USO ORAL\n1. Etoricoxibe 60 mg --------------------- 14 comprimidos\n   Tomar 1 comprimido 1 vez ao dia por 14 dias." }
    ] },
  { id: "celecoxibe", nomes: ["Celecoxibe", "celecoxib", "Celebra"], classe: "aine", receita: "simples", tags: ["aine"],
    usos: "Osteoartrite, artrite reumatoide, espondilite, dor aguda, dismenorreia (COX-2 seletivo).",
    apres: [{ rotulo: "cápsula 100 mg", mgPorComp: 100 }, { rotulo: "cápsula 200 mg", mgPorComp: 200 }],
    adulto: "100 mg 12/12h ou 200 mg 1×/dia · dor aguda: 400 mg no 1º dia, depois 200 mg 12/12h",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar; contraindicado no 3º trimestre." },
    alergia: ["aine", "sulfonamidas"], contra: ["Alergia a sulfonamida (contraindicado em bula)", "Doença cardiovascular estabelecida, IC", "DRC, hepatopatia grave", "Com AAS perde a vantagem gástrica"],
    prescrever: [
      { contexto: "Adulto — osteoartrite / dor", texto: "USO ORAL\n1. Celecoxibe 200 mg -------------------- 10 cápsulas\n   Tomar 1 cápsula 1 vez ao dia, após refeição, por 10 dias." }
    ] },
  { id: "piroxicam", nomes: ["Piroxicam", "Feldene"], classe: "aine", receita: "simples", tags: ["aine"],
    usos: "Osteoartrite, artrite, dor musculoesquelética (meia-vida longa; alto risco gastrointestinal).",
    apres: [{ rotulo: "cápsula 20 mg", mgPorComp: 20 }, { rotulo: "comprimido sublingual 20 mg", mgPorComp: 20 }, { rotulo: "injetável 40 mg/2 mL IM" }],
    adulto: "20 mg VO/SL 1×/dia (máx 20 mg/dia), curto prazo",
    renal: [{ abaixo: 30, texto: "Evitar." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar; contraindicado no 3º trimestre." },
    alergia: ["aine"], contra: ["Úlcera/sangramento, idosos (risco gastrointestinal alto: preferir outro AINE)", "DRC, IC, anticoagulante", "Reações cutâneas graves (SSJ/NET)"],
    prescrever: [
      { contexto: "Adulto — dor musculoesquelética", texto: "USO SUBLINGUAL\n1. Piroxicam 20 mg comprimido sublingual ---- 5 comprimidos\n   Dissolver 1 comprimido embaixo da língua 1 vez ao dia por até 5 dias." }
    ] },
  { id: "tenoxicam", nomes: ["Tenoxicam", "Tilatil"], classe: "aine", receita: "simples", tags: ["aine"],
    usos: "Dor musculoesquelética, crise de gota, osteoartrite; forma injetável no PS (IM/IV).",
    apres: [{ rotulo: "comprimido 20 mg", mgPorComp: 20 }, { rotulo: "frasco-ampola 20 mg e 40 mg (IM/IV)" }],
    adulto: "20 mg VO 1×/dia · injetável 20–40 mg IM/IV 1×/dia",
    renal: [{ abaixo: 25, texto: "Evitar." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar; contraindicado no 3º trimestre." },
    alergia: ["aine"], contra: ["Úlcera/sangramento, DRC, IC, anticoagulante", "Meia-vida longa (cerca de 3 dias): cautela em idosos"],
    prescrever: [
      { contexto: "PS — dor aguda", texto: "Tenoxicam 40 mg — 1 frasco-ampola reconstituído, IV lento ou IM, dose única." },
      { contexto: "Adulto — ambulatorial", texto: "USO ORAL\n1. Tenoxicam 20 mg ---------------------- 5 comprimidos\n   Tomar 1 comprimido 1 vez ao dia, após refeição, por 5 dias." }
    ] },
  { id: "acido-mefenamico", nomes: ["Ácido mefenâmico", "acido mefenamico", "Ponstan"], classe: "aine", receita: "simples", tags: ["aine"],
    usos: "Dismenorreia primária e sangramento menstrual aumentado; dor leve a moderada.",
    apres: [{ rotulo: "comprimido 500 mg", mgPorComp: 500 }],
    adulto: "500 mg VO 8/8h, após refeição, por até 7 dias (dismenorreia: iniciar no 1º dia de sintomas, 2–3 dias)",
    renal: [{ abaixo: 30, texto: "Contraindicado." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar; contraindicado no 3º trimestre." },
    alergia: ["aine"], contra: ["Úlcera/doença inflamatória intestinal", "Diarreia (suspender)", "DRC, IC, anticoagulante"],
    prescrever: [
      { contexto: "Adulto — dismenorreia", texto: "USO ORAL\n1. Ácido mefenâmico 500 mg ------------- 12 comprimidos\n   Tomar 1 comprimido de 8 em 8 horas, após as refeições, nos dias de cólica (máximo 3 a 4 dias por ciclo)." }
    ] },

  /* ---------- vitaminas e minerais ---------- */
  { id: "piridoxina", nomes: ["Piridoxina", "cloridrato de piridoxina", "vitamina B6"], classe: "vitaminas", receita: "simples", tags: [],
    usos: "Prevenção de neuropatia com isoniazida (TB e tratamento da infecção latente), náusea e vômitos da gestação, deficiência de B6.",
    adulto: "Com isoniazida: 25–50 mg VO 1×/dia · náusea da gestação: 10–25 mg VO 8/8h",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível (1ª linha na náusea da gestação, isolada ou com doxilamina)." },
    alergia: [], contra: ["Uso prolongado > 200 mg/dia: neuropatia sensitiva", "Reduz efeito da levodopa isolada (sem carbidopa/benserazida)"],
    prescrever: [
      { contexto: "Adulto — em uso de isoniazida", texto: "USO ORAL\n1. Piridoxina 40 mg ---------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia enquanto usar a isoniazida.\n   (Conferir a apresentação disponível na unidade: 25–50 mg/dia.)" }
    ] },
  { id: "vitamina-a", nomes: ["Vitamina A", "palmitato de retinol", "retinol", "megadose de vitamina A"], classe: "vitaminas", receita: "simples", tags: [],
    usos: "Suplementação profilática em megadose (Programa Nacional de Suplementação de Vitamina A, 6–59 meses); sarampo (OMS); xeroftalmia.",
    adulto: "Criança: 6–11 meses 100.000 UI VO dose única · 12–59 meses 200.000 UI VO a cada 6 meses · sarampo: mesma dose por idade (< 6 meses 50.000 UI) em 2 dias seguidos",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Megadoses contraindicadas na gestação (teratogênica); usar apenas a dose dietética." },
    alergia: [], contra: ["Não repetir antes de 4–6 meses (hipervitaminose A: fontanela abaulada, vômitos)", "Registrar na caderneta da criança"],
    prescrever: [
      { contexto: "Criança 6–11 meses (programa)", texto: "USO ORAL\n1. Vitamina A 100.000 UI cápsula -------- 1 cápsula\n   Cortar a ponta da cápsula e espremer o conteúdo na boca da criança, dose única.\n   (Registrar na caderneta.)" },
      { contexto: "Criança 12–59 meses (programa)", texto: "USO ORAL\n1. Vitamina A 200.000 UI cápsula -------- 1 cápsula\n   Cortar a ponta da cápsula e espremer o conteúdo na boca da criança, dose única; repetir a cada 6 meses até 59 meses." }
    ] },
  { id: "zinco", nomes: ["Sulfato de zinco", "zinco", "suplemento de zinco"], classe: "vitaminas", receita: "simples", tags: ["quelante"],
    usos: "Diarreia aguda na criança (OMS/MS: reduz duração e recorrência), deficiência de zinco, acrodermatite enteropática.",
    adulto: "Diarreia na criança: < 6 meses 10 mg/dia; ≥ 6 meses 20 mg/dia de zinco elementar, por 10–14 dias",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível em doses de suplementação." },
    alergia: [], contra: ["Náusea/vômito (dar após alimento)", "Uso prolongado em doses altas: deficiência de cobre", "Separar 2 h de quinolonas e tetraciclinas"],
    prescrever: [
      { contexto: "Criança — diarreia aguda", texto: "USO ORAL\n1. Sulfato de zinco solução oral ---------- 1 frasco\n   Dar ___ mL 1 vez ao dia por 10 a 14 dias, mesmo após melhorar a diarreia.\n   (Zinco elementar: < 6 meses 10 mg/dia; ≥ 6 meses 20 mg/dia. Conferir a concentração do produto.)" }
    ] },
  { id: "ferro-sacarato", nomes: ["Sacarato de hidróxido férrico", "sacarato de hidroxido ferrico", "ferro sacarato", "ferro endovenoso", "Noripurum EV"], classe: "vitaminas", receita: "hospitalar", tags: [],
    usos: "Anemia ferropriva com intolerância/falha do ferro oral, má absorção (bariátrica, DII), DRC, gestação 2º/3º trimestres com anemia importante.",
    apres: [{ rotulo: "ampola 100 mg/5 mL (20 mg/mL)", mgPorMl: 20 }],
    adulto: "Dose total (Ganzoni): peso (kg) × (Hb alvo − Hb atual) × 2,4 + 500 mg; dar 100–200 mg por aplicação, até 3×/semana (máx 200 mg por dose)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Evitar no 1º trimestre; pode ser usado no 2º e 3º trimestres." },
    alergia: [], contra: ["Anemia não ferropriva, sobrecarga de ferro", "Reação de hipersensibilidade: aplicar com observação por 30 min e material de emergência", "Extravasamento mancha a pele", "Infecção ativa (bacteremia)"],
    prescrever: [
      { contexto: "Ambulatório de infusão / hospital", texto: "Sacarato de hidróxido férrico 100 mg (5 mL) + SF 0,9% 100 mL IV em 15–30 min.\n(200 mg: diluir em até 200 mL e infundir em ≥ 30 min.) Repetir até 3×/semana até completar a dose total.\nObservar por 30 min após a infusão." }
    ] },
  { id: "ferripolimaltose", nomes: ["Ferripolimaltose", "hidróxido férrico polimaltosado", "ferro polimaltosado", "Noripurum", "Ultrafer"], classe: "vitaminas", receita: "simples", tags: ["ferro"],
    usos: "Anemia ferropriva e profilaxia de deficiência de ferro (melhor tolerância gastrointestinal; absorção menor que sulfato ferroso).",
    ped: { dose: 3, faixa: "Tratamento 3–5 mg/kg/dia de ferro elementar", porDia: true, divisoes: 1, intervalo: "1×/dia", maxDia: 200, unidade: "mg de ferro elementar" },
    apres: [{ rotulo: "gotas 50 mg/mL (2,5 mg/gota)", mgPorMl: 50, mgPorGota: 2.5 }, { rotulo: "xarope 10 mg/mL", mgPorMl: 10 }, { rotulo: "comprimido mastigável 100 mg", mgPorComp: 100 }],
    adulto: "100–200 mg de ferro elementar VO/dia, durante ou após refeição, por 3–6 meses",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Compatível." },
    alergia: [], contra: ["Sobrecarga de ferro, anemia não ferropriva", "Fezes escuras (esperado)"],
    prescrever: [
      { contexto: "Adulto — anemia ferropriva", texto: "USO ORAL\n1. Ferripolimaltose 100 mg comprimido mastigável ---- 60 comprimidos\n   Mastigar 1 comprimido no almoço e 1 no jantar por 30 dias; depois reavaliar (tratamento total de 3 a 6 meses)." },
      { contexto: "Criança — anemia ferropriva (3–5 mg/kg/dia)", texto: "USO ORAL\n1. Ferripolimaltose gotas 50 mg/mL ------- 1 frasco\n   Dar ___ gotas 1 vez ao dia, durante ou após a refeição, por 3 meses.\n   (3–5 mg/kg/dia de ferro; 1 gota = 2,5 mg.)" }
    ] },
  { id: "polivitaminico-gestante", nomes: ["Polivitamínico para gestante", "polivitaminico pre-natal", "polivitamínico pré-natal", "Materna", "Natele", "Ogestan"], classe: "vitaminas", receita: "simples", tags: ["ferro", "calcio", "quelante"],
    usos: "Suplementação na gestação/lactação com dieta insuficiente (no SUS, ácido fólico + sulfato ferroso já cobrem o essencial).",
    adulto: "1 comprimido/cápsula VO 1×/dia",
    renal: [],
    gestacao: { nivel: "compativel", texto: "Indicado para gestação; conferir o teor de ácido fólico (≥ 400 mcg) e de vitamina A (evitar > 10.000 UI/dia)." },
    alergia: [], contra: ["Não somar com outros produtos com vitamina A", "Ferro do polivitamínico pode ser insuficiente para tratar anemia"],
    prescrever: [
      { contexto: "Gestante", texto: "USO ORAL\n1. Polivitamínico para gestante --------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia, após uma refeição, durante a gestação e a amamentação." }
    ] },

  /* ---------- neurologia: Parkinson e distúrbios do movimento ---------- */
  { id: "levodopa-carbidopa", nomes: ["Levodopa + carbidopa", "carbidopa + levodopa", "Sinemet", "Carbidol", "Cronomet"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Parkinson (sintomático mais eficaz) — RENAME 250/25 mg e 200/50 mg LP.",
    apres: [{ rotulo: "comprimido 250 mg + 25 mg" }, { rotulo: "comprimido liberação prolongada 200 mg + 50 mg" }],
    adulto: "Iniciar 1/2 comprimido 250/25 mg 2–3×/dia; aumentar a cada 1–2 semanas conforme resposta (habitual 300–800 mg/dia de levodopa)",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Dados limitados; usar só se necessário." },
    alergia: [], contra: ["Glaucoma de ângulo fechado, melanoma", "Uso de IMAO não seletivo (crise hipertensiva)", "Tomar 30–60 min antes das refeições (proteína reduz absorção)", "Não suspender abruptamente (síndrome tipo neuroléptica maligna)", "Alucinação, hipotensão ortostática, discinesias"],
    prescrever: [
      { contexto: "Adulto — Parkinson (início)", texto: "USO ORAL\n1. Levodopa 250 mg + carbidopa 25 mg ---- 45 comprimidos\n   Tomar meio comprimido 3 vezes ao dia, 30 minutos antes do café, do almoço e do jantar. Uso contínuo.\n   (Aumentar conforme resposta a cada 1–2 semanas.)" }
    ] },
  { id: "levodopa-benserazida", nomes: ["Levodopa + benserazida", "benserazida + levodopa", "Prolopa"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Parkinson (RENAME 100/25 mg e 200/50 mg; BD/HBS de liberação lenta; dispersível para ação rápida).",
    apres: [{ rotulo: "comprimido/cápsula 100 mg + 25 mg (Prolopa 125)" }, { rotulo: "comprimido 200 mg + 50 mg (Prolopa 250)" }, { rotulo: "comprimido dispersível 100 mg + 25 mg" }, { rotulo: "cápsula HBS 100 mg + 25 mg" }],
    adulto: "Iniciar 50–100 mg de levodopa 2–3×/dia (1/2 a 1 comprimido de 100/25); aumentar a cada 1–2 semanas (habitual 300–800 mg/dia)",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Benserazida: contraindicada na gestação (bula)." },
    alergia: [], contra: ["Glaucoma de ângulo fechado", "IMAO não seletivo", "< 25 anos", "Tomar 30 min antes ou 1 h após as refeições", "Não suspender abruptamente"],
    prescrever: [
      { contexto: "Adulto — Parkinson (início)", texto: "USO ORAL\n1. Levodopa 100 mg + benserazida 25 mg comprimido dispersível ---- 45 comprimidos\n   Tomar meio comprimido 3 vezes ao dia, 30 minutos antes das refeições. Uso contínuo.\n   (Aumentar conforme resposta.)" }
    ] },
  { id: "pramipexol", nomes: ["Pramipexol", "dicloridrato de pramipexol", "Sifrol"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Parkinson (monoterapia inicial ou adjuvante) — RENAME; síndrome das pernas inquietas.",
    apres: [{ rotulo: "comprimido 0,125 mg (sal)", mgPorComp: 0.125 }, { rotulo: "comprimido 0,25 mg (sal)", mgPorComp: 0.25 }, { rotulo: "comprimido 1 mg (sal)", mgPorComp: 1 }],
    adulto: "Parkinson: 0,125 mg 8/8h, dobrar semanalmente até 0,5–1,5 mg 8/8h (máx 4,5 mg/dia) · pernas inquietas: 0,125 mg 2–3 h antes de deitar (máx 0,75 mg)",
    renal: [{ abaixo: 20, texto: "Dose 1×/dia." }, { abaixo: 50, texto: "Dose dividida 2×/dia." }],
    gestacao: { nivel: "evitar", texto: "Evitar (inibe a lactação)." },
    alergia: [], contra: ["Sonolência súbita (não dirigir no ajuste)", "Jogo/compras/sexualidade compulsivos: perguntar ativamente", "Alucinação, hipotensão ortostática", "Pernas inquietas: aumento (augmentation) com o tempo; dosar ferritina"],
    prescrever: [
      { contexto: "Adulto — síndrome das pernas inquietas", texto: "USO ORAL\n1. Pramipexol 0,125 mg ------------------- 30 comprimidos\n   Tomar 1 comprimido 2 a 3 horas antes de deitar. Uso contínuo." },
      { contexto: "Adulto — Parkinson (início)", texto: "USO ORAL\n1. Pramipexol 0,125 mg ------------------- 90 comprimidos\n   Tomar 1 comprimido de 8 em 8 horas na 1ª semana; depois aumentar conforme orientação." }
    ] },
  { id: "rasagilina", nomes: ["Rasagilina", "mesilato de rasagilina", "Azilect"], classe: "neurologia", receita: "simples", tags: ["serotoninergico"],
    usos: "Doença de Parkinson (monoterapia inicial leve ou adjuvante à levodopa) — inibidor da MAO-B.",
    apres: [{ rotulo: "comprimido 1 mg", mgPorComp: 1 }],
    adulto: "1 mg VO 1×/dia (0,5 mg com ciprofloxacino ou hepatopatia leve)",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (sem dados)." },
    alergia: [], contra: ["Meperidina, tramadol, metadona, dextrometorfano, outros IMAO (contraindicados)", "ISRS/IRSN/tricíclicos: síndrome serotoninérgica (cautela, doses baixas)", "Hepatopatia moderada/grave", "Hipotensão ortostática, alucinação"],
    prescrever: [
      { contexto: "Adulto — Parkinson", texto: "USO ORAL\n1. Rasagilina 1 mg ---------------------- 30 comprimidos\n   Tomar 1 comprimido 1 vez ao dia, pela manhã. Uso contínuo." }
    ] },
  { id: "amantadina", nomes: ["Amantadina", "cloridrato de amantadina", "Mantidan"], classe: "neurologia", receita: "simples", tags: ["anticolinergico"],
    usos: "Doença de Parkinson (discinesia induzida por levodopa, sintomas leves) — RENAME; fadiga na esclerose múltipla (fora de bula).",
    apres: [{ rotulo: "comprimido 100 mg", mgPorComp: 100 }],
    adulto: "100 mg VO 1×/dia; após 1 semana, 100 mg 12/12h (máx 300–400 mg/dia); última dose antes das 16 h",
    renal: [{ abaixo: 15, texto: "Evitar." }, { abaixo: 50, texto: "Reduzir: 100 mg/dia a 100 mg em dias alternados (conferir bula)." }],
    gestacao: { nivel: "contraindicado", texto: "Evitar (teratogênica em animais)." },
    alergia: [], contra: ["Confusão/alucinação em idosos", "Livedo reticular e edema de tornozelos", "Epilepsia, glaucoma de ângulo fechado", "Não suspender abruptamente"],
    prescrever: [
      { contexto: "Adulto — Parkinson", texto: "USO ORAL\n1. Amantadina 100 mg -------------------- 60 comprimidos\n   Tomar 1 comprimido no café e 1 comprimido no almoço (não tomar à noite). Uso contínuo." }
    ] },
  { id: "biperideno", nomes: ["Biperideno", "cloridrato de biperideno", "lactato de biperideno", "Akineton"], classe: "neurologia", receita: "C1", tags: ["anticolinergico"],
    usos: "Parkinsonismo e distonia aguda induzidos por antipsicótico; Parkinson com tremor em jovens (RENAME).",
    apres: [{ rotulo: "comprimido 2 mg", mgPorComp: 2 }, { rotulo: "comprimido liberação prolongada 4 mg", mgPorComp: 4 }, { rotulo: "ampola 5 mg/mL", mgPorMl: 5 }],
    adulto: "1–2 mg VO 2–3×/dia (máx 16 mg/dia) · distonia aguda: 2,5–5 mg IM/IV lento, repetir em 30 min se necessário",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar só se necessário (distonia aguda: dose única aceitável)." },
    alergia: [], contra: ["Glaucoma de ângulo fechado, retenção urinária/HPB, íleo", "Idosos e demência (confusão, piora cognitiva): evitar uso crônico", "Taquiarritmia", "Potencial de abuso"],
    prescrever: [
      { contexto: "PS — distonia aguda por antipsicótico/metoclopramida", texto: "Biperideno 5 mg/mL — 1 mL (5 mg) IM ou IV lento, dose única; repetir em 30 min se necessário." },
      { contexto: "Adulto — parkinsonismo por antipsicótico", texto: "USO ORAL\n1. Biperideno 2 mg --------------------- 60 (sessenta) comprimidos\n   Tomar 1 comprimido de 12 em 12 horas.\n   (Receita de controle especial em 2 vias. Reavaliar necessidade em 3 meses.)" }
    ] },
  { id: "triexifenidil", nomes: ["Triexifenidil", "cloridrato de triexifenidil", "Artane"], classe: "neurologia", receita: "C1", tags: ["anticolinergico"],
    usos: "Parkinson com tremor predominante em jovens, parkinsonismo/distonia induzidos por fármacos, distonia (RENAME).",
    apres: [{ rotulo: "comprimido 2 mg", mgPorComp: 2 }, { rotulo: "comprimido 5 mg", mgPorComp: 5 }],
    adulto: "1 mg/dia VO, aumentar 2 mg a cada 3–5 dias até 2 mg 8/8h (máx 15 mg/dia; distonia pode exigir mais)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar só se necessário." },
    alergia: [], contra: ["Glaucoma de ângulo fechado, retenção urinária/HPB", "Idosos e demência: evitar (confusão)", "Potencial de abuso", "Não suspender abruptamente"],
    prescrever: [
      { contexto: "Adulto — Parkinson / parkinsonismo", texto: "USO ORAL\n1. Triexifenidil 2 mg ------------------ 90 (noventa) comprimidos\n   Tomar 1 comprimido de 8 em 8 horas, após as refeições.\n   (Iniciar 1 mg/dia e aumentar a cada 3–5 dias. Receita de controle especial em 2 vias.)" }
    ] },
  { id: "entacapona", nomes: ["Entacapona", "Comtan", "levodopa + carbidopa + entacapona", "Stalevo"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Parkinson com flutuação motora de fim de dose (sempre junto com cada dose de levodopa) — RENAME.",
    apres: [{ rotulo: "comprimido 200 mg", mgPorComp: 200 }],
    adulto: "200 mg VO junto com cada dose de levodopa (máx 1.600 mg/dia = 8 tomadas)",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (sem dados)." },
    alergia: [], contra: ["Hepatopatia, feocromocitoma", "Pode exigir redução de 10–30% da levodopa (discinesia)", "Urina alaranjada (inofensivo), diarreia"],
    prescrever: [
      { contexto: "Adulto — Parkinson com flutuação", texto: "USO ORAL\n1. Entacapona 200 mg -------------------- 120 comprimidos\n   Tomar 1 comprimido junto com cada dose de levodopa (4 vezes ao dia). Uso contínuo." }
    ] },

  /* ---------- neurologia: demências e outros ---------- */
  { id: "donepezila", nomes: ["Donepezila", "cloridrato de donepezila", "Eranz", "Aricept"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Alzheimer leve a grave (PCDT/componente especializado); demência vascular/mista e por corpos de Lewy (fora de bula).",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }, { rotulo: "comprimido 10 mg", mgPorComp: 10 }],
    adulto: "5 mg VO à noite por 4–6 semanas; depois 10 mg à noite",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Não se aplica habitualmente; evitar." },
    alergia: [], contra: ["Bradicardia, BAV, síncope (ECG antes se cardiopata ou em uso de betabloqueador)", "Úlcera péptica, asma/DPOC grave", "Náusea, diarreia, pesadelos (tomar pela manhã se insônia)", "Anticolinérgicos anulam o efeito"],
    prescrever: [
      { contexto: "Adulto — Alzheimer", texto: "USO ORAL\n1. Donepezila 5 mg ---------------------- 30 comprimidos\n   Tomar 1 comprimido à noite, antes de deitar, por 4 a 6 semanas.\n   (Depois 10 mg à noite se bem tolerado.)" }
    ] },
  { id: "rivastigmina", nomes: ["Rivastigmina", "tartarato de rivastigmina", "Exelon", "Exelon Patch"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Alzheimer leve a moderada e demência da doença de Parkinson (PCDT); adesivo melhora a tolerância.",
    apres: [{ rotulo: "cápsula 1,5/3/4,5/6 mg" }, { rotulo: "solução oral 2 mg/mL", mgPorMl: 2 }, { rotulo: "adesivo 4,6 mg/24h (5 cm²), 9,5 mg/24h (10 cm²), 13,3 mg/24h (15 cm²)" }],
    adulto: "Oral: 1,5 mg 12/12h com refeições; aumentar 1,5 mg por dose a cada ≥ 2 semanas até 3–6 mg 12/12h · adesivo: 4,6 mg/24h por 4 semanas → 9,5 mg/24h (máx 13,3 mg/24h)",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Não se aplica habitualmente; evitar." },
    alergia: [], contra: ["Bradicardia, BAV, síncope", "Náusea, vômitos, perda de peso (oral > adesivo)", "Se interromper > 3 dias, reiniciar na menor dose", "Adesivo: trocar o local diariamente; tirar o anterior"],
    prescrever: [
      { contexto: "Adulto — adesivo (início)", texto: "USO TRANSDÉRMICO\n1. Rivastigmina adesivo 4,6 mg/24h (5 cm²) ---- 30 adesivos\n   Aplicar 1 adesivo por dia na pele limpa das costas, braço ou peito, trocando o local; retirar o adesivo do dia anterior.\n   (Após 4 semanas, passar para 9,5 mg/24h se bem tolerado.)" }
    ] },
  { id: "galantamina", nomes: ["Galantamina", "bromidrato de galantamina", "Reminyl"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Alzheimer leve a moderada (PCDT).",
    apres: [{ rotulo: "cápsula liberação prolongada 8 mg", mgPorComp: 8 }, { rotulo: "cápsula liberação prolongada 16 mg", mgPorComp: 16 }, { rotulo: "cápsula liberação prolongada 24 mg", mgPorComp: 24 }],
    adulto: "ER 8 mg VO 1×/dia pela manhã por 4 semanas → 16 mg → (após 4 semanas) 24 mg",
    renal: [{ abaixo: 9, texto: "Contraindicada." }, { abaixo: 60, texto: "Máximo 16 mg/dia." }],
    gestacao: { nivel: "evitar", texto: "Não se aplica habitualmente; evitar." },
    alergia: [], contra: ["Bradicardia, BAV, síncope", "Hepatopatia moderada: máximo 16 mg; grave: contraindicada", "Náusea e perda de peso; tomar com alimento e líquidos"],
    prescrever: [
      { contexto: "Adulto — Alzheimer (início)", texto: "USO ORAL\n1. Galantamina 8 mg cápsula de liberação prolongada ---- 30 cápsulas\n   Tomar 1 cápsula pela manhã, com o café, por 4 semanas.\n   (Depois 16 mg/dia.)" }
    ] },
  { id: "memantina", nomes: ["Memantina", "cloridrato de memantina", "Ebix", "Alois"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Alzheimer moderada a grave (isolada ou com anticolinesterásico) — PCDT.",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 20 mg", mgPorComp: 20 }],
    adulto: "5 mg/dia VO; aumentar 5 mg por semana até 20 mg/dia (10 mg 12/12h ou 20 mg 1×/dia)",
    renal: [{ abaixo: 30, texto: "Máximo 10 mg/dia." }],
    gestacao: { nivel: "evitar", texto: "Não se aplica habitualmente; evitar." },
    alergia: [], contra: ["Epilepsia (cautela)", "Tontura, cefaleia, constipação, agitação", "Amantadina e dextrometorfano (mesmo mecanismo)"],
    prescrever: [
      { contexto: "Adulto — Alzheimer (titulação)", texto: "USO ORAL\n1. Memantina 10 mg ---------------------- 60 comprimidos\n   1ª semana: meio comprimido pela manhã. 2ª semana: meio comprimido 2 vezes ao dia.\n   3ª semana: 1 comprimido pela manhã e meio à noite. A partir da 4ª semana: 1 comprimido 2 vezes ao dia. Uso contínuo." }
    ] },
  { id: "piridostigmina", nomes: ["Piridostigmina", "brometo de piridostigmina", "Mestinon"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Miastenia gravis (sintomático) — RENAME; hipotensão ortostática neurogênica (fora de bula).",
    apres: [{ rotulo: "comprimido 60 mg", mgPorComp: 60 }],
    adulto: "Iniciar 30 mg VO 3–4×/dia (vigília) e ajustar pela força e efeitos colinérgicos, conforme neurologia (habitual 60 mg a cada 4–6 h)",
    renal: [{ abaixo: 50, texto: "Reduzir a dose (eliminação renal)." }],
    gestacao: { nivel: "compativel", texto: "Compatível (miastenia: manter)." },
    alergia: [], contra: ["Obstrução intestinal ou urinária mecânica", "Asma, bradicardia", "Crise colinérgica (excesso): fraqueza, sudorese, salivação, diarreia, bradicardia", "Fármacos que pioram miastenia: aminoglicosídeos, quinolonas, macrolídeos, betabloqueadores, magnésio IV"],
    prescrever: [
      { contexto: "Adulto — miastenia gravis", texto: "USO ORAL\n1. Piridostigmina 60 mg ----------------- 120 comprimidos\n   Tomar meio comprimido (30 mg) de 6 em 6 horas durante o dia, cerca de 30 a 60 minutos antes das refeições. Uso contínuo.\n   (Ajustar conforme neurologia.)" }
    ] },
  { id: "betaistina", nomes: ["Betaistina", "dicloridrato de betaistina", "Betaserc", "Labirin"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Doença de Ménière (vertigem, zumbido); vertigem de origem vestibular periférica (benefício incerto fora de Ménière).",
    apres: [{ rotulo: "comprimido 16 mg", mgPorComp: 16 }, { rotulo: "comprimido 24 mg", mgPorComp: 24 }],
    adulto: "16 mg VO 8/8h ou 24 mg 12/12h (24–48 mg/dia), com alimento",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (dados insuficientes)." },
    alergia: [], contra: ["Feocromocitoma", "Úlcera péptica ativa", "Asma (cautela)", "Anti-histamínicos reduzem o efeito"],
    prescrever: [
      { contexto: "Adulto — Ménière / vertigem", texto: "USO ORAL\n1. Betaistina 24 mg --------------------- 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas, após as refeições, por 30 dias. Reavaliar." }
    ] },
  { id: "flunarizina", nomes: ["Flunarizina", "dicloridrato de flunarizina", "Vertix"], classe: "neurologia", receita: "simples", tags: ["antidopaminergico", "sedativo"],
    usos: "Profilaxia de enxaqueca (inclusive em crianças); vertigem vestibular (sintomático).",
    apres: [{ rotulo: "comprimido/cápsula 10 mg", mgPorComp: 10 }, { rotulo: "gotas 5 mg/mL", mgPorMl: 5 }],
    adulto: "10 mg VO à noite (idosos ou < 40 kg: 5 mg); reavaliar em 2–3 meses e fazer pausas a cada 6 meses",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar." },
    alergia: [], contra: ["Depressão atual ou prévia", "Parkinsonismo/extrapiramidais (especialmente idosos)", "Ganho de peso, sonolência", "Não associar a outros antidopaminérgicos"],
    prescrever: [
      { contexto: "Adulto — profilaxia de enxaqueca", texto: "USO ORAL\n1. Flunarizina 10 mg -------------------- 30 comprimidos\n   Tomar 1 comprimido à noite por 3 meses. Reavaliar." }
    ] },
  { id: "riluzol", nomes: ["Riluzol", "Rilutek"], classe: "neurologia", receita: "simples", tags: [],
    usos: "Esclerose lateral amiotrófica (prolonga sobrevida) — PCDT/componente especializado.",
    apres: [{ rotulo: "comprimido 50 mg", mgPorComp: 50 }],
    adulto: "50 mg VO 12/12h, 1 h antes ou 2 h após as refeições",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (sem dados)." },
    alergia: [], contra: ["Hepatopatia: TGO/TGP mensal nos 3 primeiros meses e depois a cada 3 meses (suspender se > 5× LSN)", "Neutropenia: orientar febre", "Doença pulmonar intersticial (tosse/dispneia)"],
    prescrever: [
      { contexto: "Adulto — ELA", texto: "USO ORAL\n1. Riluzol 50 mg ------------------------ 60 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas, 1 hora antes do café e do jantar. Uso contínuo." }
    ] },

  /* ---------- psiquiatria: antidepressivos ---------- */
  { id: "sertralina", nomes: ["Sertralina", "cloridrato de sertralina", "Zoloft", "Assert"], classe: "antidepressivos", receita: "C1", tags: ["isrs", "serotoninergico"],
    usos: "Depressão, ansiedade generalizada, pânico, TOC, TEPT, fobia social, TDPM; ISRS preferido na gestação, lactação e cardiopatia.",
    apres: [{ rotulo: "comprimido 25 mg", mgPorComp: 25 }, { rotulo: "comprimido 50 mg", mgPorComp: 50 }, { rotulo: "comprimido 100 mg", mgPorComp: 100 }],
    adulto: "50 mg VO 1×/dia (pânico/TEPT/ansiedade: 25 mg na 1ª semana); aumentar 50 mg a cada 2–4 semanas (máx 200 mg/dia)",
    renal: [],
    gestacao: { nivel: "compativel", texto: "ISRS de escolha na gestação e lactação; manter se necessário (avaliar risco de recaída)." },
    alergia: [], contra: ["Uso de IMAO (14 dias de intervalo), linezolida", "Tramadol, triptanos, outros serotoninérgicos (síndrome serotoninérgica)", "Risco de sangramento com AINE/anticoagulante", "Hiponatremia em idosos", "Ideação suicida em < 25 anos no início; virada maníaca no bipolar"],
    prescrever: [
      { contexto: "Adulto — depressão / ansiedade", texto: "USO ORAL\n1. Sertralina 50 mg --------------------- 30 (trinta) comprimidos\n   Tomar 1 comprimido pela manhã, todos os dias.\n   (Reavaliar em 4 semanas. Pânico: iniciar com meio comprimido por 1 semana.)" }
    ] },
  { id: "clomipramina", nomes: ["Clomipramina", "cloridrato de clomipramina", "Anafranil"], classe: "antidepressivos", receita: "C1", tags: ["qt", "anticolinergico", "serotoninergico", "convulsivante"],
    usos: "TOC (inclusive refratário), depressão, pânico; cataplexia; ejaculação precoce (fora de bula, dose baixa).",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 25 mg", mgPorComp: 25 }, { rotulo: "comprimido liberação prolongada 75 mg", mgPorComp: 75 }],
    adulto: "25 mg VO à noite; aumentar gradualmente até 100–150 mg/dia (máx 250 mg/dia)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar se necessário; sintomas de abstinência/adaptação neonatal." },
    alergia: [], contra: ["IAM recente, BAV, QT longo (ECG antes se > 40–50 anos ou cardiopata)", "Glaucoma de ângulo fechado, retenção urinária/HPB", "IMAO; ISRS (síndrome serotoninérgica)", "Epilepsia (reduz limiar)", "Letal em superdosagem: dispensar quantidades pequenas se risco de suicídio"],
    prescrever: [
      { contexto: "Adulto — TOC / depressão", texto: "USO ORAL\n1. Clomipramina 25 mg ------------------ 30 (trinta) comprimidos\n   Tomar 1 comprimido à noite.\n   (Aumentar 25 mg a cada 4–7 dias conforme tolerância, até 100–150 mg/dia.)" }
    ] },
  { id: "imipramina", nomes: ["Imipramina", "cloridrato de imipramina", "Tofranil"], classe: "antidepressivos", receita: "C1", tags: ["qt", "anticolinergico", "serotoninergico", "convulsivante"],
    usos: "Depressão, pânico, enurese noturna em crianças ≥ 6 anos (2ª linha), dor neuropática.",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 25 mg", mgPorComp: 25 }],
    adulto: "25–75 mg/dia VO, aumentar até 150–200 mg/dia (máx 300 mg/dia) · enurese (≥ 6 anos): 25 mg 1 h antes de deitar (máx 50 mg até 12 anos)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar se necessário; sintomas neonatais." },
    alergia: [], contra: ["IAM recente, BAV, QT longo", "Glaucoma de ângulo fechado, retenção urinária", "IMAO", "Letal em superdosagem (inclusive crianças que ingerem por acidente)"],
    prescrever: [
      { contexto: "Criança ≥ 6 anos — enurese noturna", texto: "USO ORAL\n1. Imipramina 25 mg -------------------- 30 (trinta) comprimidos\n   Dar 1 comprimido 1 hora antes de deitar, por 3 meses; depois reduzir gradualmente.\n   (Guardar fora do alcance de crianças: tóxico em superdosagem.)" },
      { contexto: "Adulto — depressão", texto: "USO ORAL\n1. Imipramina 25 mg -------------------- 90 (noventa) comprimidos\n   Tomar 1 comprimido à noite na 1ª semana; depois aumentar conforme orientação até 3 comprimidos à noite." }
    ] },
  { id: "vortioxetina", nomes: ["Vortioxetina", "bromidrato de vortioxetina", "Brintellix"], classe: "antidepressivos", receita: "C1", tags: ["serotoninergico"],
    usos: "Depressão maior (inclusive com queixa cognitiva; menos disfunção sexual e ganho de peso).",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }, { rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 15 mg", mgPorComp: 15 }, { rotulo: "comprimido 20 mg", mgPorComp: 20 }],
    adulto: "10 mg VO 1×/dia (5–20 mg; idoso: iniciar 5 mg)",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Dados limitados; preferir sertralina." },
    alergia: [], contra: ["IMAO", "Náusea no início (tomar com alimento)", "Bupropiona e fluoxetina/paroxetina aumentam o nível (máx 10 mg)", "Risco de sangramento e hiponatremia como ISRS"],
    prescrever: [
      { contexto: "Adulto — depressão", texto: "USO ORAL\n1. Vortioxetina 10 mg ------------------ 30 (trinta) comprimidos\n   Tomar 1 comprimido 1 vez ao dia, com alimento." }
    ] },
  { id: "agomelatina", nomes: ["Agomelatina", "Valdoxan"], classe: "antidepressivos", receita: "C1", tags: [],
    usos: "Depressão maior (agonista melatoninérgico; pouca disfunção sexual, melhora o sono).",
    apres: [{ rotulo: "comprimido 25 mg", mgPorComp: 25 }],
    adulto: "25 mg VO ao deitar; após 2 semanas, 50 mg ao deitar se necessário",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (dados limitados)." },
    alergia: [], contra: ["Hepatopatia ou TGP > 3× LSN: contraindicada; TGO/TGP no início, 3, 6, 12 e 24 semanas e ao aumentar a dose", "Fluvoxamina e ciprofloxacino (inibidores de CYP1A2): contraindicados", "≥ 75 anos: não recomendada", "Etilismo"],
    prescrever: [
      { contexto: "Adulto — depressão", texto: "USO ORAL\n1. Agomelatina 25 mg ------------------- 30 (trinta) comprimidos\n   Tomar 1 comprimido ao deitar.\n   (TGO/TGP antes de iniciar e em 3, 6, 12 e 24 semanas.)" }
    ] },

  /* ---------- psiquiatria: antipsicóticos ---------- */
  { id: "levomepromazina", nomes: ["Levomepromazina", "Neozine"], classe: "antipsicoticos", receita: "C1", tags: ["qt", "sedativo", "anticolinergico", "antidopaminergico"],
    usos: "Psicose com agitação, insônia/agitação em pacientes psiquiátricos; cuidados paliativos (náusea refratária, delirium agitado, sedação).",
    apres: [{ rotulo: "comprimido 25 mg", mgPorComp: 25 }, { rotulo: "comprimido 100 mg", mgPorComp: 100 }, { rotulo: "gotas 4% (40 mg/mL; 1 gota = 1 mg)", mgPorMl: 40, mgPorGota: 1 }, { rotulo: "ampola 25 mg/mL", mgPorMl: 25 }],
    adulto: "Sedação/insônia em psicose: 25–50 mg VO à noite · psicose: doses maiores divididas, conforme bula/psiquiatria · paliativos: 6,25–25 mg à noite",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar só se necessário; sedação e extrapiramidais no RN." },
    alergia: [], contra: ["Hipotensão ortostática intensa (quedas em idosos)", "QT longo", "Glaucoma, retenção urinária", "Parkinson, demência com corpos de Lewy", "Idoso com demência: aumento de mortalidade"],
    prescrever: [
      { contexto: "Adulto — insônia/agitação em quadro psicótico", texto: "USO ORAL\n1. Levomepromazina 4% gotas -------------- 1 (um) frasco\n   Tomar 25 gotas (25 mg) à noite.\n   (1 gota = 1 mg. Levantar devagar: risco de queda da pressão.)" }
    ] },
  { id: "clozapina", nomes: ["Clozapina", "Leponex"], classe: "antipsicoticos", receita: "C1", tags: ["sedativo", "anticolinergico", "convulsivante"],
    usos: "Esquizofrenia refratária (≥ 2 antipsicóticos sem resposta) ou com risco de suicídio; psicose da doença de Parkinson (dose baixa) — PCDT.",
    apres: [{ rotulo: "comprimido 25 mg", mgPorComp: 25 }, { rotulo: "comprimido 100 mg", mgPorComp: 100 }],
    adulto: "12,5 mg 1–2×/dia no 1º dia; aumentar 25–50 mg/dia até 300–450 mg/dia em 2–3 semanas (máx 900 mg/dia)",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Usar se necessário (não teratogênica conhecida); monitorar RN. Evitar na lactação (agranulocitose no lactente)." },
    alergia: [], contra: ["Agranulocitose: hemograma antes, semanal nas 18 primeiras semanas e depois mensal (suspender se neutrófilos < 1.500)", "Miocardite nas primeiras 8 semanas (febre, taquicardia, dor torácica: troponina/PCR)", "Constipação grave/íleo: laxante profilático", "Convulsão (dose > 600 mg), sialorreia, ganho de peso/DM", "Tabagismo reduz o nível; parar de fumar aumenta (toxicidade)", "Se interromper > 48 h, reiniciar a titulação"],
    prescrever: [
      { contexto: "Adulto — esquizofrenia refratária (início)", texto: "USO ORAL\n1. Clozapina 25 mg --------------------- 30 (trinta) comprimidos\n   Dia 1: meio comprimido à noite. Dia 2: 1 comprimido à noite. Depois aumentar conforme orientação.\n   (Hemograma semanal. Procurar atendimento se febre, dor de garganta, dor no peito.)" }
    ] },
  { id: "ziprasidona", nomes: ["Ziprasidona", "cloridrato de ziprasidona", "Geodon"], classe: "antipsicoticos", receita: "C1", tags: ["qt", "antidopaminergico"],
    usos: "Esquizofrenia, mania bipolar (pouco ganho de peso; maior efeito no QT) — PCDT.",
    apres: [{ rotulo: "cápsula 40 mg", mgPorComp: 40 }, { rotulo: "cápsula 80 mg", mgPorComp: 80 }],
    adulto: "40 mg VO 12/12h com refeição (≥ 500 kcal); aumentar até 80 mg 12/12h",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Dados limitados; usar se necessário." },
    alergia: [], contra: ["QT longo, IAM recente, IC descompensada, arritmias: contraindicada; ECG antes", "Outros fármacos que prolongam QT; hipocalemia/hipomagnesemia", "Tomar SEMPRE com refeição (absorção cai à metade em jejum)", "Idoso com demência: aumento de mortalidade"],
    prescrever: [
      { contexto: "Adulto — esquizofrenia / mania", texto: "USO ORAL\n1. Ziprasidona 40 mg ------------------- 60 (sessenta) cápsulas\n   Tomar 1 cápsula de 12 em 12 horas, junto com o almoço e o jantar." }
    ] },
  { id: "lurasidona", nomes: ["Lurasidona", "cloridrato de lurasidona", "Latuda"], classe: "antipsicoticos", receita: "C1", tags: ["antidopaminergico"],
    usos: "Esquizofrenia; depressão bipolar (monoterapia ou com lítio/valproato). Perfil metabólico favorável.",
    apres: [{ rotulo: "comprimido 20 mg", mgPorComp: 20 }, { rotulo: "comprimido 40 mg", mgPorComp: 40 }, { rotulo: "comprimido 80 mg", mgPorComp: 80 }],
    adulto: "Esquizofrenia: 40–160 mg VO 1×/dia · depressão bipolar: 20–120 mg 1×/dia; sempre com refeição (≥ 350 kcal), à noite",
    renal: [{ abaixo: 50, texto: "Iniciar 20 mg; máximo 80 mg/dia." }],
    gestacao: { nivel: "cautela", texto: "Dados limitados; usar se necessário." },
    alergia: [], contra: ["Inibidores fortes de CYP3A4 (claritromicina, cetoconazol, ritonavir) e indutores fortes (rifampicina, carbamazepina): contraindicados", "Acatisia, sonolência", "Idoso com demência: aumento de mortalidade"],
    prescrever: [
      { contexto: "Adulto — depressão bipolar", texto: "USO ORAL\n1. Lurasidona 20 mg -------------------- 30 (trinta) comprimidos\n   Tomar 1 comprimido à noite, junto com o jantar." }
    ] },
  { id: "paliperidona", nomes: ["Paliperidona", "palmitato de paliperidona", "Invega", "Xeplion"], classe: "antipsicoticos", receita: "C1", tags: ["qt", "antidopaminergico"],
    usos: "Esquizofrenia e transtorno esquizoafetivo; injetável mensal de depósito para má adesão.",
    apres: [{ rotulo: "comprimido liberação prolongada 3 mg", mgPorComp: 3 }, { rotulo: "comprimido liberação prolongada 6 mg", mgPorComp: 6 }, { rotulo: "comprimido liberação prolongada 9 mg", mgPorComp: 9 }, { rotulo: "injetável de depósito mensal (palmitato)" }],
    adulto: "Oral: 6 mg VO 1×/dia pela manhã (3–12 mg) · palmitato IM: 150 mg no dia 1 e 100 mg no dia 8 (deltoide), depois manutenção mensal (habitual 75 mg; 25–150 mg)",
    renal: [{ abaixo: 10, texto: "Não recomendada." }, { abaixo: 50, texto: "Oral: máximo 3 mg/dia." }, { abaixo: 80, texto: "Oral: máximo 6 mg/dia; injetável com doses reduzidas (conferir bula)." }],
    gestacao: { nivel: "cautela", texto: "Usar se necessário; extrapiramidais/abstinência no RN." },
    alergia: [], contra: ["Hiperprolactinemia (galactorreia, amenorreia)", "QT longo", "Extrapiramidais", "Alergia a risperidona (é seu metabólito)", "Idoso com demência: aumento de mortalidade"],
    prescrever: [
      { contexto: "Adulto — esquizofrenia (oral)", texto: "USO ORAL\n1. Paliperidona 6 mg comprimido de liberação prolongada ---- 30 (trinta) comprimidos\n   Tomar 1 comprimido pela manhã, inteiro, sem mastigar." }
    ] },

  /* ---------- psiquiatria: ansiolíticos e hipnóticos ---------- */
  { id: "diazepam", nomes: ["Diazepam", "Valium", "diazepam oral"], classe: "ansioliticos", receita: "B1", tags: ["benzo", "sedativo"],
    usos: "Ansiedade (curto prazo), abstinência alcoólica, espasmo muscular, crise convulsiva (IV/retal — ver item de emergência) — RENAME.",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }, { rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "ampola 5 mg/mL", mgPorMl: 5 }],
    adulto: "Ansiedade: 5–10 mg VO 1–3×/dia (curto prazo, até 2–4 semanas) · abstinência alcoólica: 10–20 mg VO a cada 6 h guiado por sintomas (CIWA-Ar), reduzir em 3–5 dias",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Evitar uso crônico, sobretudo no 3º trimestre (hipotonia e abstinência neonatal)." },
    alergia: [], contra: ["Insuficiência respiratória grave, apneia do sono, miastenia", "Hepatopatia grave (preferir lorazepam)", "Idosos: meia-vida muito longa (quedas, delirium) — evitar", "Opioides e álcool (depressão respiratória)", "Retirada gradual após uso prolongado"],
    prescrever: [
      { contexto: "Adulto — ansiedade (curto prazo)", texto: "USO ORAL\n1. Diazepam 5 mg ----------------------- 30 (trinta) comprimidos\n   Tomar 1 comprimido até 2 vezes ao dia, se ansiedade intensa, por até 2 semanas.\n   (Notificação B azul. Causa sonolência: não dirigir nem ingerir álcool.)" },
      { contexto: "Adulto — abstinência alcoólica leve (ambulatorial)", texto: "USO ORAL\n1. Diazepam 10 mg ---------------------- 20 (vinte) comprimidos\n   Dias 1 e 2: 1 comprimido de 6 em 6 horas. Dia 3: 1 comprimido de 8 em 8 horas.\n   Dia 4: 1 comprimido de 12 em 12 horas. Dia 5: 1 comprimido à noite. Suspender.\n   (Associar tiamina. Não usar com bebida alcoólica.)" }
    ] },
  { id: "clobazam", nomes: ["Clobazam", "Frisium", "Urbanil"], classe: "ansioliticos", receita: "B1", tags: ["benzo", "sedativo"],
    usos: "Epilepsia (adjuvante; síndrome de Lennox-Gastaut; profilaxia de crises catameniais) — PCDT; ansiedade.",
    apres: [{ rotulo: "comprimido 10 mg", mgPorComp: 10 }, { rotulo: "comprimido 20 mg", mgPorComp: 20 }],
    adulto: "Ansiedade: 10 mg 2–3×/dia (até 30 mg/dia) · epilepsia: iniciar 5–10 mg à noite e ajustar conforme neurologia",
    renal: [],
    gestacao: { nivel: "cautela", texto: "Evitar no 1º trimestre e no fim da gestação (hipotonia/abstinência neonatal)." },
    alergia: [], contra: ["Insuficiência respiratória grave, apneia do sono, miastenia", "Tolerância ao efeito anticonvulsivante com o tempo", "Retirada gradual (risco de crise)", "Opioides e álcool"],
    prescrever: [
      { contexto: "Adulto — epilepsia (adjuvante)", texto: "USO ORAL\n1. Clobazam 10 mg ---------------------- 30 (trinta) comprimidos\n   Tomar 1 comprimido à noite.\n   (Notificação B azul. Ajustar conforme neurologia; não suspender de repente.)" }
    ] },
  { id: "buspirona", nomes: ["Buspirona", "cloridrato de buspirona", "Buspar", "Ansitec"], classe: "ansioliticos", receita: "C1", tags: ["serotoninergico"],
    usos: "Transtorno de ansiedade generalizada (não benzodiazepínico, sem dependência; efeito em 2–4 semanas); potencialização de ISRS.",
    apres: [{ rotulo: "comprimido 5 mg", mgPorComp: 5 }, { rotulo: "comprimido 10 mg", mgPorComp: 10 }],
    adulto: "5 mg VO 8/8h (ou 7,5 mg 12/12h); aumentar 5 mg/dia a cada 2–3 dias até 20–30 mg/dia (máx 60 mg/dia)",
    renal: [{ abaixo: 30, texto: "Evitar / reduzir." }],
    gestacao: { nivel: "evitar", texto: "Evitar (dados limitados)." },
    alergia: [], contra: ["IMAO (crise hipertensiva)", "Inibidores fortes de CYP3A4 e suco de toranja", "Não serve para crise aguda de ansiedade nem para abstinência de benzodiazepínico", "Tontura, náusea, cefaleia"],
    prescrever: [
      { contexto: "Adulto — ansiedade generalizada", texto: "USO ORAL\n1. Buspirona 5 mg ---------------------- 90 (noventa) comprimidos\n   Tomar 1 comprimido de 8 em 8 horas; após 1 semana, aumentar conforme orientação.\n   (Efeito em 2 a 4 semanas.)" }
    ] },

  /* ---------- psiquiatria: TDAH ---------- */
  { id: "metilfenidato", nomes: ["Metilfenidato", "cloridrato de metilfenidato", "Ritalina", "Ritalina LA", "Concerta"], classe: "neurologia", receita: "A", tags: [],
    usos: "TDAH (≥ 6 anos e adultos); narcolepsia. Lista A3 (notificação A amarela).",
    apres: [{ rotulo: "comprimido 10 mg (ação curta)", mgPorComp: 10 }, { rotulo: "cápsula LA 10/20/30/40 mg" }, { rotulo: "comprimido liberação prolongada 18/36/54 mg (Concerta)" }],
    adulto: "Ação curta: 5 mg 1–2×/dia (café e almoço), aumentar 5–10 mg por semana (máx 60 mg/dia; última dose até 16 h) · LA/Concerta: dose única pela manhã",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar; avaliar risco-benefício." },
    alergia: [], contra: ["Cardiopatia estrutural, arritmia, HAS não controlada (PA/FC a cada consulta; investigar história de morte súbita)", "Glaucoma, hipertireoidismo, feocromocitoma", "IMAO (14 dias)", "Psicose, anorexia, abuso de substâncias, tiques (cautela)", "Insônia, perda de apetite: peso e altura em crianças"],
    prescrever: [
      { contexto: "Criança ≥ 6 anos / adulto — TDAH (início)", texto: "USO ORAL\n1. Metilfenidato 10 mg ----------------- 30 (trinta) comprimidos\n   Tomar meio comprimido (5 mg) no café da manhã e meio comprimido no almoço.\n   (Notificação de receita A. Aumentar 5–10 mg por semana conforme resposta.)" }
    ] },
  { id: "lisdexanfetamina", nomes: ["Lisdexanfetamina", "dimesilato de lisdexanfetamina", "Venvanse"], classe: "neurologia", receita: "A", tags: [],
    usos: "TDAH (≥ 6 anos e adultos); transtorno de compulsão alimentar moderado a grave em adultos. Lista A3.",
    apres: [{ rotulo: "cápsula 30 mg", mgPorComp: 30 }, { rotulo: "cápsula 50 mg", mgPorComp: 50 }, { rotulo: "cápsula 70 mg", mgPorComp: 70 }],
    adulto: "30 mg VO pela manhã; aumentar 20 mg por semana conforme resposta (máx 70 mg/dia)",
    renal: [{ abaixo: 30, texto: "Máximo 50 mg/dia." }],
    gestacao: { nivel: "evitar", texto: "Evitar." },
    alergia: [], contra: ["Cardiopatia estrutural, arritmia, HAS não controlada", "Glaucoma, hipertireoidismo", "IMAO (14 dias)", "História de abuso de substâncias", "Insônia, perda de apetite: peso e altura em crianças"],
    prescrever: [
      { contexto: "Criança ≥ 6 anos / adulto — TDAH", texto: "USO ORAL\n1. Lisdexanfetamina 30 mg --------------- 30 (trinta) cápsulas\n   Tomar 1 cápsula pela manhã (pode abrir e dissolver em água ou iogurte).\n   (Notificação de receita A.)" }
    ] },

  /* ---------- dependência química ---------- */
  { id: "naltrexona", nomes: ["Naltrexona", "cloridrato de naltrexona", "Revia"], classe: "diversos", receita: "C1", tags: [],
    usos: "Dependência de álcool (reduz fissura e recaída em consumo pesado); dependência de opioide após desintoxicação.",
    apres: [{ rotulo: "comprimido 50 mg", mgPorComp: 50 }],
    adulto: "50 mg VO 1×/dia (iniciar 25 mg nos primeiros dias se náusea), por 3–12 meses",
    renal: [],
    gestacao: { nivel: "evitar", texto: "Evitar (dados limitados)." },
    alergia: [], contra: ["Uso atual de opioide ou < 7–10 dias sem opioide (abstinência precipitada)", "Bloqueia analgesia opioide: avisar em caso de dor/cirurgia", "Hepatite aguda ou insuficiência hepática (TGO/TGP antes e periodicamente)"],
    prescrever: [
      { contexto: "Adulto — dependência de álcool", texto: "USO ORAL\n1. Naltrexona 50 mg -------------------- 30 (trinta) comprimidos\n   Tomar meio comprimido por dia nos primeiros 3 dias; depois 1 comprimido por dia.\n   (Não usar se estiver tomando medicamento à base de opioide.)" }
    ] },
  { id: "dissulfiram", nomes: ["Dissulfiram", "Antietanol"], classe: "diversos", receita: "C1", tags: [],
    usos: "Dependência de álcool em paciente motivado, com abstinência e consentimento informado (efeito aversivo).",
    apres: [{ rotulo: "comprimido 250 mg", mgPorComp: 250 }],
    adulto: "Após ≥ 24 h sem álcool: 250–500 mg VO 1×/dia por 1–2 semanas; manutenção 250 mg/dia",
    renal: [],
    gestacao: { nivel: "contraindicado", texto: "Contraindicado." },
    alergia: [], contra: ["Nunca dar sem o conhecimento e consentimento do paciente", "Reação com álcool (inclusive em xaropes, enxaguantes, perfumes) até 14 dias após a última dose", "Cardiopatia, psicose, hepatopatia (TGO/TGP), gestação", "Metronidazol, varfarina (aumenta INR), fenitoína (aumenta nível)"],
    prescrever: [
      { contexto: "Adulto — dependência de álcool", texto: "USO ORAL\n1. Dissulfiram 250 mg ------------------ 30 (trinta) comprimidos\n   Tomar 1 comprimido pela manhã. Não ingerir nenhuma bebida ou produto com álcool durante o tratamento e até 2 semanas após parar.\n   (Termo de consentimento assinado.)" }
    ] },

]);
