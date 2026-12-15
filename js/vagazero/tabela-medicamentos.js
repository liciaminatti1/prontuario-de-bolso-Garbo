/* Vaga Zero — TABELA FIXA DE MEDICAMENTOS PARA TRANSPORTE.
   REGRA ABSOLUTA: toda dose exibida no plano sai DESTA tabela. Nenhuma dose é gerada livremente.
   O motor do plano (plano.js) só ESCOLHE quais linhas se aplicam ao caso e faz a conta.
   Cada uso tem fonte. Revisão linha a linha: docs/VAGA-ZERO-TABELA-MEDICAMENTOS.md (gerado por
   ferramentas/gerar-tabela-vagazero.js a partir deste arquivo).

   Campos de cada uso:
   - tipo: "bolus" (dose única/repetível) | "infusao" (contínua) | "volume" (mL/kg)
   - peso: "real" | "ideal" | "ajustado" — qual peso usar (importa no obeso)
   - ped: { porKg, faixa:[min,max], unidade } — dose pediátrica (< 18 anos)
   - adulto: { fixa } ou { porKg, faixa } — dose de adulto (≥ 18 anos)
   - max: dose máxima por administração (mesma unidade da dose calculada). Em < 18 anos, a dose por kg
          NUNCA passa deste teto (= dose de adulto).
   - apresentacao: { rotulo, conc, unidadeConc } — conc em unidade/mL (mg/mL, mcg/mL, mEq/mL, g/mL)
   - preparo (bolus): { texto, concFinal } — diluição padrão antes de aspirar a dose
   - solucao (infusão): { texto, conc (mcg/mL ou mg/mL), unidade } — solução-padrão
   - via, velocidade, repetir, contraindicacoes, interacoes, alergias (palavras-chave), fonte */

const VZT_MEDICAMENTOS = [
  /* ---------------- VOLUME / SANGUE ---------------- */
  { id: "sf09", nome: "Soro fisiológico 0,9%", classe: "Cristaloide", alergias: [],
    apresentacao: { rotulo: "Frasco 250, 500 ou 1.000 mL", conc: null },
    usos: [{ id: "bolus", indicacao: "Choque / hipoperfusão — bolus", tipo: "volume", peso: "ideal",
      ped: { porKg: 20, unidade: "mL" }, adulto: { fixa: 1000, unidade: "mL" }, max: 1000,
      via: "IV ou IO", velocidade: "Em 5–20 min (seringa/pressurizador); reavaliar após cada bolus",
      repetir: "Até 2 bolus (40 mL/kg) e reavaliar; no trauma, após 1–2 bolus sem resposta = sangue (concentrado de hemácias) e controle do sangramento",
      observacoes: "No TCE prefira SF 0,9% (o Ringer lactato é levemente hipotônico). Peso ideal no obeso: o volume circulante acompanha a massa magra.",
      fonte: "ATLS 10ª ed. (ACS, 2018) — cap. 3 e 10; PALS (AHA, 2020) — choque" }],
    contraindicacoes: ["Sinais de sobrecarga (crepitações, hepatomegalia, piora da SpO₂) — parar o bolus"], interacoes: [] },

  { id: "rl", nome: "Ringer lactato", classe: "Cristaloide", alergias: [],
    apresentacao: { rotulo: "Frasco 500 ou 1.000 mL", conc: null },
    usos: [{ id: "bolus", indicacao: "Choque sem TCE — bolus", tipo: "volume", peso: "ideal",
      ped: { porKg: 20, unidade: "mL" }, adulto: { fixa: 1000, unidade: "mL" }, max: 1000,
      via: "IV ou IO", velocidade: "Em 5–20 min; reavaliar após cada bolus", repetir: "Como o SF 0,9%",
      observacoes: "Evitar como primeira escolha no TCE (levemente hipotônico).",
      fonte: "ATLS 10ª ed. (ACS, 2018); PALS (AHA, 2020)" }],
    contraindicacoes: ["TCE grave (preferir SF 0,9%)"], interacoes: [] },

  { id: "hemacias", nome: "Concentrado de hemácias", classe: "Hemocomponente", alergias: [],
    apresentacao: { rotulo: "Bolsa ≈ 250–300 mL", conc: null },
    usos: [{ id: "trauma", indicacao: "Choque hemorrágico sem resposta a 1–2 bolus de cristaloide", tipo: "volume", peso: "ideal",
      ped: { porKg: 10, unidade: "mL" }, adulto: { fixa: 300, unidade: "mL" }, max: 300,
      via: "IV (equipo com filtro)", velocidade: "Rápido no choque; reavaliar",
      repetir: "Conforme resposta; transfusão maciça = protocolo do serviço (plasma/plaquetas)",
      observacoes: "Só se houver na unidade. Coletar tipagem antes, se possível.",
      fonte: "ATLS 10ª ed. (ACS, 2018) — cap. 10 (trauma pediátrico: 10 mL/kg)" }],
    contraindicacoes: [], interacoes: [] },

  /* ---------------- VASOATIVOS / PCR ---------------- */
  { id: "noradrenalina", nome: "Noradrenalina (norepinefrina)", classe: "Vasopressor", alergias: ["noradrenalina", "norepinefrina"],
    apresentacao: { rotulo: "Ampola 4 mL com 4 mg de noradrenalina base (1 mg/mL; rótulo: hemitartarato 8 mg/4 mL)", conc: 1, unidadeConc: "mg/mL" },
    usos: [{ id: "infusao", indicacao: "Choque com hipotensão persistente após volume (ou TCE com hipotensão)", tipo: "infusao", peso: "real",
      ped: { porKg: 0.1, faixa: [0.05, 2], unidade: "mcg/kg/min" }, adulto: { porKg: 0.1, faixa: [0.05, 1], unidade: "mcg/kg/min" },
      solucao: { texto: "4 mg (4 mL) + 246 mL de SG 5% = 250 mL", conc: 16, unidade: "mcg/mL" },
      via: "IV — de preferência acesso central ou IO; periférico calibroso por pouco tempo, vigiando extravasamento",
      velocidade: "Bomba de infusão; iniciar na dose indicada e subir 0,05–0,1 mcg/kg/min a cada 5 min até a PA-alvo",
      observacoes: "Dose titulável: o peso real dá a dose inicial e a titulação é pelo efeito.",
      fonte: "PALS (AHA, 2020) — choque; Surviving Sepsis Campaign Pediatric (2020); bula Hypernor/Noradrenalina (Anvisa)" }],
    contraindicacoes: ["Hipovolemia não corrigida (fazer volume junto)"], interacoes: [{ chaves: ["linezolida", "imao"], alerta: "IMAO/linezolida: crise hipertensiva — reduzir dose." }] },

  { id: "adrenalina", nome: "Adrenalina (epinefrina)", classe: "Vasopressor / PCR", alergias: ["adrenalina", "epinefrina"],
    apresentacao: { rotulo: "Ampola 1 mL com 1 mg (1 mg/mL)", conc: 1, unidadeConc: "mg/mL" },
    usos: [
      { id: "pcr", indicacao: "Parada cardiorrespiratória", tipo: "bolus", peso: "real",
        ped: { porKg: 0.01, unidade: "mg" }, adulto: { fixa: 1, unidade: "mg" }, max: 1,
        preparo: { texto: "1 ampola (1 mg/1 mL) + 9 mL SF 0,9% = 10 mL com 0,1 mg/mL", concFinal: 0.1 },
        via: "IV ou IO", velocidade: "Bolus rápido + flush de 5–10 mL de SF", repetir: "A cada 3–5 min",
        fonte: "PALS (AHA, 2020); ACLS (AHA, 2020)" },
      { id: "infusao", indicacao: "Choque refratário / bradicardia com hipoperfusão", tipo: "infusao", peso: "real",
        ped: { porKg: 0.1, faixa: [0.05, 1], unidade: "mcg/kg/min" }, adulto: { porKg: 0.05, faixa: [0.02, 0.5], unidade: "mcg/kg/min" },
        solucao: { texto: "4 mg (4 mL) + 246 mL de SG 5% ou SF 0,9% = 250 mL", conc: 16, unidade: "mcg/mL" },
        via: "IV central ou IO (periférico calibroso por pouco tempo)", velocidade: "Bomba de infusão; titular pela PA/perfusão",
        fonte: "PALS (AHA, 2020); Surviving Sepsis Campaign Pediatric (2020)" }],
    contraindicacoes: [], interacoes: [] },

  { id: "amiodarona", nome: "Amiodarona", classe: "Antiarrítmico", alergias: ["amiodarona", "iodo"],
    apresentacao: { rotulo: "Ampola 3 mL com 150 mg (50 mg/mL)", conc: 50, unidadeConc: "mg/mL" },
    usos: [{ id: "pcr", indicacao: "PCR em FV/TV sem pulso refratária ao choque", tipo: "bolus", peso: "real",
      ped: { porKg: 5, unidade: "mg" }, adulto: { fixa: 300, unidade: "mg" }, max: 300,
      via: "IV ou IO", velocidade: "Bolus na PCR", repetir: "Pediatria: até 3 doses (15 mg/kg); adulto: 2ª dose 150 mg",
      fonte: "PALS (AHA, 2020); ACLS (AHA, 2020)" }],
    contraindicacoes: [], interacoes: [{ chaves: ["risperidona", "fluoxetina", "ondansetrona", "haloperidol", "quetiapina", "citalopram", "azitromicina"], alerta: "Prolonga o QT junto com o outro remédio — na PCR, usar mesmo assim; fora dela, monitorar o QT." }] },

  { id: "atropina", nome: "Atropina", classe: "Anticolinérgico", alergias: ["atropina"],
    apresentacao: { rotulo: "Ampola 1 mL com 0,25 mg (0,25 mg/mL) — conferir: há também 0,5 mg/mL", conc: 0.25, unidadeConc: "mg/mL" },
    usos: [{ id: "bradicardia", indicacao: "Bradicardia vagal / na IOT com bradicardia", tipo: "bolus", peso: "real",
      ped: { porKg: 0.02, unidade: "mg", min: 0.1 }, adulto: { fixa: 1, unidade: "mg" }, max: 0.5,
      via: "IV ou IO", velocidade: "Bolus", repetir: "Pode repetir 1 vez em 5 min",
      observacoes: "Em < 18 anos a dose única máxima é 0,5 mg (PALS); adulto 1 mg.",
      fonte: "PALS (AHA, 2020); ACLS (AHA, 2020)" }],
    contraindicacoes: [], interacoes: [] },

  /* ---------------- SEQUÊNCIA RÁPIDA DE INTUBAÇÃO ---------------- */
  { id: "cetamina", nome: "Cetamina (racêmica)", classe: "Indutor / analgesia dissociativa", alergias: ["cetamina", "ketamina", "escetamina"],
    apresentacao: { rotulo: "Frasco 10 mL com 50 mg/mL (racêmica). ATENÇÃO: escetamina (S+) 50 mg/mL = usar METADE da dose", conc: 50, unidadeConc: "mg/mL" },
    usos: [
      { id: "sri", indicacao: "Indução na SRI — paciente em choque ou TCE com hipotensão", tipo: "bolus", peso: "ideal",
        ped: { porKg: 1, faixa: [1, 2], unidade: "mg" }, adulto: { porKg: 1, faixa: [1, 2], unidade: "mg" }, max: 200,
        preparo: { texto: "1 mL (50 mg) + 4 mL SF 0,9% = 5 mL com 10 mg/mL", concFinal: 10 },
        via: "IV ou IO", velocidade: "Bolus em 30–60 s", observacoes: "No choque, usar 1 mg/kg (não 2). Não piora a PIC no TCE em ventilação controlada.",
        fonte: "PALS (AHA, 2020); Walls Manual of Emergency Airway Management, 6ª ed. (2022); bula Ketamin (Cristália)" },
      { id: "agitacao", indicacao: "Agitação grave com risco (após falha de abordagem verbal/ambiental)", tipo: "bolus", peso: "ideal",
        ped: { porKg: 1, faixa: [0.5, 1], unidade: "mg" }, adulto: { porKg: 1, faixa: [0.5, 1], unidade: "mg" }, max: 100,
        preparo: { texto: "1 mL (50 mg) + 4 mL SF 0,9% = 5 mL com 10 mg/mL", concFinal: 10 },
        via: "IV lento", velocidade: "Em 1 min", repetir: "0,5 mg/kg em 10 min se necessário",
        observacoes: "Ter via aérea preparada; pode causar laringoespasmo e hipersalivação.",
        fonte: "ACEP Clinical Policy — Severe Agitation (2023); Harriet Lane Handbook, 23ª ed. (2023)" },
      { id: "analgesia", indicacao: "Analgesia em dose baixa (instável, sem opioide)", tipo: "bolus", peso: "ideal",
        ped: { porKg: 0.2, faixa: [0.1, 0.3], unidade: "mg" }, adulto: { porKg: 0.2, faixa: [0.1, 0.3], unidade: "mg" }, max: 25,
        preparo: { texto: "1 mL (50 mg) + 9 mL SF 0,9% = 10 mL com 5 mg/mL", concFinal: 5 },
        via: "IV em 10–15 min (diluído)", velocidade: "Lento", repetir: "A cada 20–30 min",
        fonte: "ACEP / SAEM — Ketamine for acute pain (2018); Harriet Lane (2023)" }],
    contraindicacoes: ["Psicose ativa (relativa)"], interacoes: [] },

  { id: "etomidato", nome: "Etomidato", classe: "Indutor", alergias: ["etomidato"],
    apresentacao: { rotulo: "Ampola 10 mL com 2 mg/mL (20 mg)", conc: 2, unidadeConc: "mg/mL" },
    usos: [{ id: "sri", indicacao: "Indução na SRI (alternativa hemodinamicamente neutra)", tipo: "bolus", peso: "ideal",
      ped: { porKg: 0.3, unidade: "mg" }, adulto: { porKg: 0.3, unidade: "mg" }, max: 40,
      via: "IV", velocidade: "Bolus em 30–60 s", observacoes: "Dose única. Evitar em choque séptico (supressão adrenal). Mioclonias.",
      fonte: "Walls Manual of Emergency Airway Management (2022); bula Hypnomidate/Etomidato (Anvisa)" }],
    contraindicacoes: ["Choque séptico (relativa)"], interacoes: [] },

  { id: "rocuronio", nome: "Rocurônio", classe: "Bloqueador neuromuscular", alergias: ["rocuronio"],
    apresentacao: { rotulo: "Frasco-ampola 5 mL com 10 mg/mL (50 mg)", conc: 10, unidadeConc: "mg/mL" },
    usos: [{ id: "sri", indicacao: "Bloqueio na SRI", tipo: "bolus", peso: "ideal",
      ped: { porKg: 1.2, unidade: "mg" }, adulto: { porKg: 1.2, unidade: "mg" }, max: 150,
      via: "IV ou IO", velocidade: "Bolus", repetir: "Manutenção 0,1–0,2 mg/kg se precisar",
      observacoes: "Peso ideal no obeso. Uso crônico de carbamazepina/fenitoína encurta o efeito (resistência) — ter dose de manutenção pronta.",
      fonte: "Walls Manual of Emergency Airway Management (2022); SOBA — Society for Obesity and Bariatric Anaesthesia, dosagem por peso (2021); bula Esmeron" }],
    contraindicacoes: ["Via aérea que não se sabe ventilar com máscara/dispositivo supraglótico — planejar antes"],
    interacoes: [{ chaves: ["carbamazepina", "fenitoina"], alerta: "Carbamazepina/fenitoína crônicas: o bloqueio dura menos (resistência) — vigiar retorno de movimento e ter manutenção." }] },

  { id: "succinilcolina", nome: "Succinilcolina (suxametônio)", classe: "Bloqueador neuromuscular despolarizante", alergias: ["succinilcolina", "suxametonio"],
    apresentacao: { rotulo: "Frasco-ampola 100 mg (pó) — reconstituir em 10 mL = 10 mg/mL", conc: 10, unidadeConc: "mg/mL" },
    usos: [{ id: "sri", indicacao: "Bloqueio na SRI (alternativa ao rocurônio)", tipo: "bolus", peso: "real",
      ped: { porKg: 1.5, faixa: [1, 2], unidade: "mg" }, adulto: { porKg: 1.5, unidade: "mg" }, max: 150,
      via: "IV", velocidade: "Bolus", observacoes: "Peso REAL no obeso. Bradicardia em crianças: ter atropina.",
      fonte: "Walls Manual of Emergency Airway Management (2022); PALS (AHA, 2020); SOBA (2021)" }],
    contraindicacoes: ["Hiperpotassemia ou suspeita (insuficiência renal, rabdomiólise)", "Queimadura ou esmagamento com > 24–72 h", "Doença neuromuscular / miopatia", "História pessoal ou familiar de hipertermia maligna"], interacoes: [] },

  { id: "fentanil", nome: "Fentanil", classe: "Opioide", alergias: ["fentanil", "fentanila"],
    apresentacao: { rotulo: "Ampola 2 mL ou 10 mL com 50 mcg/mL", conc: 50, unidadeConc: "mcg/mL" },
    usos: [
      { id: "analgesia", indicacao: "Analgesia (dor de trauma/fratura)", tipo: "bolus", peso: "ideal",
        ped: { porKg: 1, faixa: [0.5, 1], unidade: "mcg" }, adulto: { porKg: 1, faixa: [0.5, 1], unidade: "mcg" }, max: 100,
        preparo: { texto: "2 mL (100 mcg) + 8 mL SF 0,9% = 10 mL com 10 mcg/mL", concFinal: 10 },
        via: "IV lento", velocidade: "Em 1–2 min", repetir: "Metade da dose a cada 10–15 min, até analgesia",
        observacoes: "Na hipotensão usar 0,5 mcg/kg. Rigidez torácica se injetado rápido.",
        fonte: "Harriet Lane Handbook, 23ª ed. (2023); PALS (AHA, 2020)" },
      { id: "sedacao", indicacao: "Analgossedação contínua após IOT", tipo: "infusao", peso: "ideal",
        ped: { porKg: 1, faixa: [1, 3], unidade: "mcg/kg/h" }, adulto: { porKg: 1, faixa: [0.5, 2], unidade: "mcg/kg/h" },
        solucao: { texto: "10 mL (500 mcg) + 40 mL SF 0,9% = 50 mL com 10 mcg/mL", conc: 10, unidadeConc: "mcg/mL", unidade: "mcg/mL" },
        via: "IV em bomba", velocidade: "Titular por escala de sedação/dor",
        fonte: "Harriet Lane (2023); SCCM PADIS (2018)" }],
    contraindicacoes: [], interacoes: [{ chaves: ["midazolam", "diazepam", "fenobarbital"], alerta: "Somado a benzodiazepínico/barbitúrico: depressão respiratória e hipotensão — reduzir doses." }] },

  { id: "morfina", nome: "Morfina", classe: "Opioide", alergias: ["morfina"],
    apresentacao: { rotulo: "Ampola 1 mL com 10 mg/mL", conc: 10, unidadeConc: "mg/mL" },
    usos: [{ id: "analgesia", indicacao: "Analgesia (paciente estável)", tipo: "bolus", peso: "ideal",
      ped: { porKg: 0.05, faixa: [0.05, 0.1], unidade: "mg" }, adulto: { fixa: 2, unidade: "mg" }, max: 4,
      preparo: { texto: "1 mL (10 mg) + 9 mL SF 0,9% = 10 mL com 1 mg/mL", concFinal: 1 },
      via: "IV lento", velocidade: "Em 2–5 min", repetir: "A cada 10–15 min até analgesia",
      observacoes: "Libera histamina: preferir fentanil no choque.",
      fonte: "Harriet Lane Handbook, 23ª ed. (2023); MS — Protocolos SAMU 192 (2016)" }],
    contraindicacoes: ["Hipotensão (preferir fentanil)"], interacoes: [] },

  { id: "midazolam", nome: "Midazolam", classe: "Benzodiazepínico", alergias: ["midazolam", "benzodiazepinico"],
    apresentacao: { rotulo: "Ampola 3 mL com 5 mg/mL (15 mg) — há também 1 mg/mL", conc: 5, unidadeConc: "mg/mL" },
    usos: [
      { id: "convulsao", indicacao: "Crise convulsiva ≥ 5 min (1ª linha)", tipo: "bolus", peso: "real",
        ped: { porKg: 0.15, unidade: "mg" }, adulto: { fixa: 10, unidade: "mg" }, max: 10,
        preparo: { texto: "1 ampola (15 mg/3 mL) + 12 mL SF 0,9% = 15 mL com 1 mg/mL", concFinal: 1 },
        via: "IV/IO; sem acesso: IM 0,2 mg/kg (máx. 10 mg) ou intranasal", velocidade: "Em 1–2 min", repetir: "1 vez após 5 min se persistir",
        observacoes: "Peso real (fármaco lipofílico), com teto de 10 mg.",
        fonte: "American Epilepsy Society — Convulsive Status Epilepticus Guideline (2016); Neurocritical Care Society (2012); SBP" },
      { id: "agitacao", indicacao: "Agitação (autismo, TCE) — após medidas não farmacológicas", tipo: "bolus", peso: "ideal",
        ped: { porKg: 0.05, faixa: [0.025, 0.05], unidade: "mg" }, adulto: { fixa: 2, unidade: "mg" }, max: 2,
        preparo: { texto: "1 ampola (15 mg/3 mL) + 12 mL SF 0,9% = 15 mL com 1 mg/mL", concFinal: 1 },
        via: "IV lento", velocidade: "Em 2 min", repetir: "A cada 5–10 min, titulando (máx. total 10 mg)",
        observacoes: "Altera o exame neurológico: anotar Glasgow e pupilas ANTES.",
        fonte: "Harriet Lane Handbook, 23ª ed. (2023)" },
      { id: "sedacao", indicacao: "Sedação contínua após IOT", tipo: "infusao", peso: "ideal",
        ped: { porKg: 0.1, faixa: [0.05, 0.2], unidade: "mg/kg/h" }, adulto: { porKg: 0.05, faixa: [0.02, 0.1], unidade: "mg/kg/h" },
        solucao: { texto: "10 mL (50 mg) + 40 mL SF 0,9% = 50 mL com 1 mg/mL", conc: 1, unidade: "mg/mL" },
        via: "IV em bomba", velocidade: "Titular por escala de sedação", observacoes: "No choque, começar pela menor dose.",
        fonte: "Harriet Lane (2023); SCCM PADIS (2018)" }],
    contraindicacoes: [], interacoes: [{ chaves: ["fentanil", "morfina"], alerta: "Com opioide: depressão respiratória e hipotensão." }] },

  { id: "diazepam", nome: "Diazepam", classe: "Benzodiazepínico", alergias: ["diazepam", "benzodiazepinico"],
    apresentacao: { rotulo: "Ampola 2 mL com 5 mg/mL (10 mg)", conc: 5, unidadeConc: "mg/mL" },
    usos: [{ id: "convulsao", indicacao: "Crise convulsiva ≥ 5 min (alternativa ao midazolam)", tipo: "bolus", peso: "real",
      ped: { porKg: 0.2, faixa: [0.15, 0.2], unidade: "mg" }, adulto: { fixa: 10, unidade: "mg" }, max: 10,
      via: "IV sem diluir (precipita); retal 0,5 mg/kg se sem acesso", velocidade: "Até 2 mg/min (5 mg/min adulto)", repetir: "1 vez após 5 min",
      fonte: "American Epilepsy Society (2016); bula Diazepam injetável (Anvisa)" }],
    contraindicacoes: [], interacoes: [] },

  /* ---------------- ANTICONVULSIVANTES 2ª LINHA ---------------- */
  { id: "levetiracetam", nome: "Levetiracetam", classe: "Anticonvulsivante", alergias: ["levetiracetam"],
    apresentacao: { rotulo: "Frasco 5 mL com 100 mg/mL (500 mg) — conferir disponibilidade na unidade", conc: 100, unidadeConc: "mg/mL" },
    usos: [{ id: "convulsao", indicacao: "Estado de mal — 2ª linha (preferido se em uso de carbamazepina, ou cardiopatia)", tipo: "bolus", peso: "real",
      ped: { porKg: 60, unidade: "mg" }, adulto: { porKg: 60, unidade: "mg" }, max: 4500,
      preparo: { texto: "Dose em 100 mL de SF 0,9%", concFinal: null },
      via: "IV", velocidade: "Em 10–15 min",
      observacoes: "Sem interação com indutores enzimáticos, não altera PA nem QT.",
      fonte: "ESETT — Kapur et al., N Engl J Med 2019; American Epilepsy Society (2016)" }],
    contraindicacoes: [], interacoes: [] },

  { id: "fenitoina", nome: "Fenitoína", classe: "Anticonvulsivante", alergias: ["fenitoina", "hidantal"],
    apresentacao: { rotulo: "Ampola 5 mL com 50 mg/mL (250 mg)", conc: 50, unidadeConc: "mg/mL" },
    usos: [{ id: "convulsao", indicacao: "Estado de mal — 2ª linha", tipo: "bolus", peso: "real",
      ped: { porKg: 20, unidade: "mg" }, adulto: { porKg: 20, unidade: "mg" }, max: 1500,
      preparo: { texto: "Diluir SOMENTE em SF 0,9% (precipita em glicose), concentração final ≤ 10 mg/mL", concFinal: null },
      via: "IV, com filtro, em veia calibrosa", velocidade: "≤ 1 mg/kg/min em < 18 anos (máx. 50 mg/min); adulto ≤ 50 mg/min",
      observacoes: "Monitor cardíaco: bradicardia, hipotensão e arritmia na infusão.",
      fonte: "American Epilepsy Society (2016); bula Hidantal (Anvisa); SBP" }],
    contraindicacoes: ["Bloqueio AV / bradicardia sinusal"],
    interacoes: [{ chaves: ["carbamazepina"], alerta: "Carbamazepina + fenitoína: os dois são indutores enzimáticos e alteram o nível um do outro (imprevisível). Preferir levetiracetam." }] },

  { id: "fenobarbital", nome: "Fenobarbital", classe: "Anticonvulsivante", alergias: ["fenobarbital", "barbiturico"],
    apresentacao: { rotulo: "Ampola 2 mL com 100 mg/mL (200 mg)", conc: 100, unidadeConc: "mg/mL" },
    usos: [{ id: "convulsao", indicacao: "Estado de mal — 2ª/3ª linha", tipo: "bolus", peso: "real",
      ped: { porKg: 20, faixa: [15, 20], unidade: "mg" }, adulto: { porKg: 15, unidade: "mg" }, max: 1000,
      preparo: { texto: "Diluir em SF 0,9% para ≤ 10 mg/mL", concFinal: null },
      via: "IV", velocidade: "≤ 1 mg/kg/min em < 18 anos (máx. 30 mg/min); adulto ≤ 50–100 mg/min",
      observacoes: "Depressão respiratória e hipotensão, sobretudo após benzodiazepínico: estar pronto para ventilar.",
      fonte: "American Epilepsy Society (2016); Harriet Lane (2023); bula Gardenal injetável" }],
    contraindicacoes: ["Hipotensão não corrigida (relativa)"],
    interacoes: [{ chaves: ["carbamazepina"], alerta: "Indutor enzimático junto com carbamazepina: reduz o nível dela." }, { chaves: ["midazolam", "diazepam"], alerta: "Após benzodiazepínico: risco alto de apneia." }] },

  /* ---------------- NEUROPROTEÇÃO ---------------- */
  { id: "salina3", nome: "Salina hipertônica 3%", classe: "Hiperosmolar", alergias: [],
    apresentacao: { rotulo: "Preparar: 89 mL SF 0,9% + 11 mL NaCl 20% = 100 mL de NaCl ≈ 3%", conc: null },
    usos: [{ id: "hic", indicacao: "Sinais de herniação / HIC no TCE (anisocoria, queda do Glasgow ≥ 2, tríade de Cushing)", tipo: "volume", peso: "ideal",
      ped: { porKg: 5, faixa: [3, 5], unidade: "mL" }, adulto: { fixa: 250, unidade: "mL" }, max: 250,
      via: "IV (periférico calibroso aceitável por curto tempo)", velocidade: "Em 10–20 min",
      observacoes: "Preferida ao manitol se hipotensão. Para 250 mL: 223 mL SF 0,9% + 27 mL NaCl 20%.",
      fonte: "Brain Trauma Foundation — Pediatric Severe TBI Guidelines, 3ª ed. (2019); ATLS 10ª ed. (2018)" }],
    contraindicacoes: ["Sódio > 160 mEq/L"], interacoes: [] },

  { id: "manitol", nome: "Manitol 20%", classe: "Hiperosmolar", alergias: ["manitol"],
    apresentacao: { rotulo: "Frasco 250 mL com 0,2 g/mL", conc: 0.2, unidadeConc: "g/mL" },
    usos: [{ id: "hic", indicacao: "Herniação no TCE — SÓ com PA normal", tipo: "bolus", peso: "ideal",
      ped: { porKg: 0.5, faixa: [0.5, 1], unidade: "g" }, adulto: { porKg: 1, faixa: [0.5, 1], unidade: "g" }, max: 100,
      via: "IV com filtro", velocidade: "Em 15–20 min", observacoes: "Diurético osmótico: sonda vesical. Piora a hipovolemia.",
      fonte: "ATLS 10ª ed. (2018); Brain Trauma Foundation (2016/2019)" }],
    contraindicacoes: ["Hipotensão / choque / hipovolemia", "Anúria"], interacoes: [] },

  { id: "acido_tranexamico", nome: "Ácido tranexâmico", classe: "Antifibrinolítico", alergias: ["tranexamico", "transamin"],
    apresentacao: { rotulo: "Ampola 5 mL com 50 mg/mL (250 mg)", conc: 50, unidadeConc: "mg/mL" },
    usos: [{ id: "trauma", indicacao: "Trauma com sangramento significativo ou TCE (Glasgow ≤ 12) — SÓ até 3 h do trauma", tipo: "bolus", peso: "real",
      ped: { porKg: 15, unidade: "mg" }, adulto: { fixa: 1000, unidade: "mg" }, max: 1000,
      preparo: { texto: "Dose em 100 mL de SF 0,9%", concFinal: null },
      via: "IV", velocidade: "Em 10 min; depois manutenção (adulto 1 g em 8 h; pediatria 2 mg/kg/h)",
      observacoes: "Depois de 3 h do trauma, não iniciar (aumenta mortalidade por sangramento).",
      fonte: "CRASH-2 (Lancet 2010); CRASH-3 (Lancet 2019); RCPCH — TXA in children with major trauma (2012); ATLS 10ª ed." }],
    contraindicacoes: ["Mais de 3 h desde o trauma", "Trombose ativa"], interacoes: [] },

  /* ---------------- SINTOMÁTICOS ---------------- */
  { id: "ondansetrona", nome: "Ondansetrona", classe: "Antiemético", alergias: ["ondansetrona"],
    apresentacao: { rotulo: "Ampola 2 mL com 2 mg/mL (4 mg)", conc: 2, unidadeConc: "mg/mL" },
    usos: [{ id: "vomito", indicacao: "Náusea/vômito (no TCE o vômito aumenta a PIC e o risco de aspiração)", tipo: "bolus", peso: "ideal",
      ped: { porKg: 0.1, faixa: [0.1, 0.15], unidade: "mg" }, adulto: { fixa: 4, unidade: "mg" }, max: 4,
      via: "IV lento", velocidade: "Em 2–5 min (diluída em 10–20 mL de SF)", repetir: "Pode repetir 1 vez após 8 h",
      fonte: "Harriet Lane (2023); bula Zofran/Ondansetrona (Anvisa); FDA Drug Safety Communication — QT (2012)" }],
    contraindicacoes: ["QT longo conhecido"],
    interacoes: [{ chaves: ["risperidona", "fluoxetina", "haloperidol", "amiodarona", "quetiapina", "citalopram", "escitalopram", "metadona", "azitromicina"], alerta: "Prolonga o QT, somado ao outro remédio: usar a menor dose (4 mg ou menos), infundir lento e monitorar o ritmo." },
      { chaves: ["fluoxetina", "sertralina", "paroxetina", "venlafaxina", "tramadol"], alerta: "Com antidepressivo serotoninérgico: risco (raro) de síndrome serotoninérgica — vigiar tremor, clônus, hipertermia." }] },

  { id: "dipirona", nome: "Dipirona (metamizol)", classe: "Analgésico/antitérmico", alergias: ["dipirona", "metamizol", "pirazolona", "aine"],
    apresentacao: { rotulo: "Ampola 2 mL com 500 mg/mL (1 g)", conc: 500, unidadeConc: "mg/mL" },
    usos: [{ id: "analgesia", indicacao: "Dor leve a moderada / febre", tipo: "bolus", peso: "ideal",
      ped: { porKg: 20, faixa: [15, 25], unidade: "mg" }, adulto: { fixa: 1000, unidade: "mg" }, max: 1000,
      preparo: { texto: "Diluir em 10–20 mL de SF 0,9%", concFinal: null },
      via: "IV lento", velocidade: "Em 5 min ou mais (hipotensão se rápido)", repetir: "A cada 6 h",
      fonte: "Bula Novalgina injetável (Anvisa); Harriet Lane (2023)" }],
    contraindicacoes: ["Hipotensão / choque (pode baixar ainda mais a PA)", "Discrasia sanguínea"], interacoes: [] },

  { id: "cefazolina", nome: "Cefazolina", classe: "Antibiótico", alergias: ["cefazolina", "cefalosporina", "penicilina"],
    apresentacao: { rotulo: "Frasco-ampola 1 g (pó)", conc: null },
    usos: [{ id: "fratura_exposta", indicacao: "Fratura exposta / ferimento extenso — até 1 h da chegada", tipo: "bolus", peso: "real",
      ped: { porKg: 30, unidade: "mg" }, adulto: { fixa: 2000, unidade: "mg" }, max: 2000,
      preparo: { texto: "Reconstituir 1 g em 10 mL de AD (100 mg/mL)", concFinal: 100 },
      via: "IV", velocidade: "Em 3–5 min ou em 30 min diluída", repetir: "Nova dose a cada 8 h (ou 4 h se cirurgia longa)",
      observacoes: "Conferir qual antibiótico e a hora da dose de ataque na origem antes de repetir.",
      fonte: "ACS TQIP — Best Practices in Orthopaedic Trauma (2015); IDSA/ASHP/SIS profilaxia (2013)" }],
    contraindicacoes: ["Anafilaxia a betalactâmico"], interacoes: [] },

  { id: "glicose10", nome: "Glicose 10%", classe: "Correção de hipoglicemia", alergias: [],
    apresentacao: { rotulo: "Preparar: 20 mL glicose 50% + 80 mL AD = 100 mL de glicose 10%", conc: 0.1, unidadeConc: "g/mL" },
    usos: [{ id: "hipoglicemia", indicacao: "Glicemia < 60 mg/dL (TCE: manter 80–180)", tipo: "volume", peso: "ideal",
      ped: { porKg: 2.5, faixa: [2, 5], unidade: "mL" }, adulto: { fixa: 250, unidade: "mL" }, max: 250,
      via: "IV ou IO", velocidade: "Em 5–10 min", repetir: "Controle em 15 min",
      fonte: "PALS (AHA, 2020); ISPAD (2022)" }],
    contraindicacoes: [], interacoes: [] },

  { id: "gluconato_calcio", nome: "Gluconato de cálcio 10%", classe: "Eletrólito", alergias: [],
    apresentacao: { rotulo: "Ampola 10 mL com 100 mg/mL", conc: 100, unidadeConc: "mg/mL" },
    usos: [{ id: "hipocalcemia", indicacao: "Hipocalcemia sintomática, hiperpotassemia com alteração no ECG, transfusão maciça", tipo: "bolus", peso: "ideal",
      ped: { porKg: 60, unidade: "mg" }, adulto: { fixa: 3000, unidade: "mg" }, max: 3000,
      via: "IV lento (extravasamento necrosa)", velocidade: "Em 10 min, com monitor",
      fonte: "PALS (AHA, 2020); Harriet Lane (2023)" }],
    contraindicacoes: ["Uso de digital (relativa)"], interacoes: [] },

  { id: "bicarbonato", nome: "Bicarbonato de sódio 8,4%", classe: "Alcalinizante", alergias: [],
    apresentacao: { rotulo: "Ampola 10 mL com 1 mEq/mL", conc: 1, unidadeConc: "mEq/mL" },
    usos: [{ id: "hiperk", indicacao: "Hiperpotassemia grave / PCR prolongada com acidose / intoxicação por tricíclico", tipo: "bolus", peso: "ideal",
      ped: { porKg: 1, unidade: "mEq" }, adulto: { fixa: 50, unidade: "mEq" }, max: 50,
      via: "IV (em < 2 anos diluir 1:1 com AD)", velocidade: "Lento", observacoes: "Não misturar com cálcio nem catecolaminas na mesma via.",
      fonte: "PALS (AHA, 2020)" }],
    contraindicacoes: [], interacoes: [] }
];

/* Remédios de uso contínuo que mudam a conduta no transporte (alerta por comorbidade/medicação da ficha). */
const VZT_MEDS_CRONICOS = [
  { chaves: ["carbamazepina"], nome: "Carbamazepina", alertas: [
    "Indutora enzimática: reduz o efeito de vários remédios — o bloqueio do rocurônio dura menos (resistência).",
    "Fenitoína junto: interação imprevisível nos níveis dos dois → preferir LEVETIRACETAM como 2ª linha de convulsão.",
    "Baixa o limiar de crise se a dose for suspensa: perguntar se tomou a dose do dia.",
    "Pode causar hiponatremia (convulsão/rebaixamento) — pedir sódio no destino."],
    fonte: "Bula Tegretol (Anvisa); Lexicomp — interações" },
  { chaves: ["fluoxetina", "sertralina", "paroxetina", "citalopram", "escitalopram"], nome: "ISRS (fluoxetina e similares)", alertas: [
    "Prolonga o QT (pouco) — somar com risperidona/ondansetrona/amiodarona aumenta o risco de arritmia.",
    "Serotoninérgico: evitar tramadol, meperidina, linezolida e azul de metileno (síndrome serotoninérgica: agitação, tremor, clônus, hipertermia).",
    "Fluoxetina inibe o CYP2D6: aumenta o nível da risperidona.",
    "Aumenta o risco de sangramento (efeito antiplaquetário) — relevante com ferimentos/trauma."],
    fonte: "Bula Prozac/Fluoxetina (Anvisa); CredibleMeds — QTdrugs list" },
  { chaves: ["risperidona", "haloperidol", "quetiapina", "olanzapina"], nome: "Antipsicótico (risperidona)", alertas: [
    "Prolonga o QT — evitar somar haloperidol; ondansetrona só na menor dose e com monitor.",
    "Hipotensão ortostática (bloqueio alfa) — soma com o choque e com sedativos.",
    "Baixa o limiar convulsivo.",
    "Sintomas extrapiramidais/distonia; síndrome neuroléptica maligna se febre + rigidez."],
    fonte: "Bula Risperdal (Anvisa); CredibleMeds — QTdrugs list" },
  { chaves: ["varfarina", "marevan", "rivaroxabana", "apixabana", "dabigatrana", "enoxaparina"], nome: "Anticoagulante", alertas: [
    "Trauma/TCE em anticoagulado: alto risco de sangramento intracraniano — informar o destino; reversão conforme protocolo."],
    fonte: "ATLS 10ª ed. (2018)" },
  { chaves: ["aas", "clopidogrel", "ticagrelor"], nome: "Antiagregante", alertas: ["Aumenta sangramento no trauma — informar o destino."], fonte: "ATLS 10ª ed. (2018)" },
  { chaves: ["insulina", "glibenclamida", "gliclazida"], nome: "Hipoglicemiante", alertas: ["Risco de hipoglicemia no jejum do transporte — glicemia a cada 30–60 min."], fonte: "ISPAD (2022)" },
  { chaves: ["valproato", "acido valproico", "depakene", "depakote"], nome: "Valproato", alertas: ["Hiperamonemia e plaquetopenia; interage com fenitoína/fenobarbital."], fonte: "Bula Depakene (Anvisa)" },
  { chaves: ["betabloqueador", "propranolol", "atenolol", "metoprolol", "carvedilol"], nome: "Betabloqueador", alertas: ["Mascara a taquicardia do choque — FC normal não exclui choque."], fonte: "ATLS 10ª ed. (2018)" }
];

if (typeof module !== "undefined") module.exports = { VZT_MEDICAMENTOS, VZT_MEDS_CRONICOS };
