// Dacriocistite aguda e crônica; obstrução congênita do ducto lacrimonasal
registrarFicha({
  id: "dacriocistite",
  especialidade: "oftalmo-otorrino",
  caminho: "ubs",
  publico: "ambos",
  formato: "curto",
  titulo: "Dacriocistite e obstrução do ducto lacrimal (inclui lactente)",
  resumo: "Infecção do saco lacrimal por obstrução do ducto lacrimonasal: dor, calor, eritema e edema no canto interno do olho (abaixo do tendão cantal medial), lacrimejamento e secreção purulenta que sai pelo ponto lacrimal ao comprimir. Crônica: lacrimejamento e secreção de repetição sem inflamação aguda. No lactente, a obstrução congênita causa lacrimejamento e secreção desde as primeiras semanas.",
  palavrasChave: "dacriocistite saco lacrimal canto medial canto interno lacrimejamento epifora obstrucao ducto lacrimonasal lacrimal congenita lactente massagem de crigler sondagem dacriocistorrinostomia dcr dacriocele mucocele amoxicilina clavulanato cefalexina celulite periorbitaria",
  critico: {
    tempo: "Febre, edema palpebral difuso ou dor ao mexer o olho = PS",
    texto: "Dacriocistite com sinais de celulite orbitária (proptose, dor à movimentação ocular, baixa visual, diplopia) ou em recém-nascido exige antibiótico IV e oftalmologia no mesmo dia. Não sondar nem irrigar a via lacrimal na fase aguda."
  },
  alarmes: [
    "Proptose, dor à movimentação ocular, oftalmoplegia, diplopia ou baixa visual (celulite orbitária)",
    "Edema e eritema que se espalham para as pálpebras e face, febre alta ou toxemia",
    "Recém-nascido ou lactente < 3 meses com massa azulada/avermelhada no canto interno (dacriocele infectada — risco de celulite e obstrução nasal)",
    "Abscesso flutuante no canto interno (drenagem pelo oftalmologista)",
    "Lágrima com sangue, massa endurecida ACIMA do tendão cantal medial ou sem secreção à compressão (suspeita de tumor do saco lacrimal)",
    "Imunossuprimido, diabético descompensado ou falha após 48–72 h de antibiótico oral"
  ],
  conduta: [
    "Confirmar a localização: tumefação dolorosa ABAIXO do tendão cantal medial; comprimir suavemente o saco lacrimal e observar refluxo de secreção pelo ponto lacrimal (colher cultura se possível)",
    "Examinar acuidade visual, movimento ocular e proptose para afastar celulite orbitária",
    "Aguda leve a moderada (adulto e criança > 3 meses, sem toxemia): antibiótico oral com cobertura para estafilococo e estreptococo por 7–10 dias + compressas mornas 4×/dia + analgesia; reavaliar em 48–72 h",
    "Risco de MRSA (infecção de pele recorrente, institucionalizado, falha terapêutica): associar ou trocar para clindamicina ou sulfametoxazol-trimetoprima",
    "Grave, com celulite orbitária, toxemia, lactente < 3 meses ou falha do oral: internar para antibiótico IV e oftalmologia",
    "Não sondar nem irrigar a via lacrimal durante a infecção aguda; a massagem do saco lacrimal fica para depois da fase aguda",
    "Após a resolução: encaminhar à oftalmologia eletiva — a obstrução persiste e a dacriocistite tende a voltar (tratamento definitivo: dacriocistorrinostomia)",
    "Obstrução congênita no lactente sem infecção: massagem de Crigler (pressionar com o dedo o canto interno e deslizar para baixo) 10 vezes, 2–4 vezes ao dia, e limpeza com soro fisiológico; cerca de 90% resolvem até 1 ano de idade. Antibiótico tópico só se conjuntivite bacteriana associada"
  ],
  exames: [
    "Diagnóstico clínico",
    "Cultura e Gram da secreção expressa pelo ponto lacrimal (se disponível), principalmente na falha do tratamento",
    "Hemograma e PCR se febre ou suspeita de celulite",
    "TC de órbitas e seios da face com contraste: suspeita de celulite orbitária, abscesso, falha do tratamento ou massa atípica"
  ],
  diferenciais: [
    "Celulite pré-septal ou orbitária",
    "Sinusite etmoidal (pode causar edema do canto interno)",
    "Hordéolo ou calázio da pálpebra (nódulo na margem palpebral, não no canto)",
    "Canaliculite (ponto lacrimal saliente e avermelhado, secreção 'granulosa')",
    "Tumor do saco lacrimal (massa acima do tendão, sangue na lágrima)",
    "Conjuntivite (sem tumefação no canto interno)"
  ],
  tratamento: [
    {
      droga: "Amoxicilina + clavulanato",
      linha: "l1",
      dose: "Adulto: 875/125 mg. Criança: 45 mg/kg/dia de amoxicilina (máx. 875 mg/dose)",
      via: "VO",
      intervalo: "12/12 h",
      duracao: "7 a 10 dias",
      monitorizacao: "Reavaliar em 48–72 h: menos dor, eritema e edema",
      contraindicacoes: "Alergia a penicilina; icterícia prévia com amoxicilina-clavulanato",
      ajustes: "Tomar com alimento (menos diarreia). Insuficiência renal: ajustar se ClCr < 30 mL/min"
    },
    {
      droga: "Cefalexina",
      linha: "alt",
      dose: "Adulto: 500 mg. Criança: 50 mg/kg/dia (máx. 500 mg/dose)",
      via: "VO",
      intervalo: "6/6 h",
      duracao: "7 a 10 dias",
      monitorizacao: "Reavaliar em 48–72 h",
      contraindicacoes: "Anafilaxia a betalactâmico",
      ajustes: "Alergia não grave à penicilina. Não cobre MRSA"
    },
    {
      droga: "Clindamicina",
      linha: "alt",
      dose: "Adulto: 300 mg. Criança: 30 mg/kg/dia (máx. 450 mg/dose)",
      via: "VO",
      intervalo: "8/8 h",
      duracao: "7 a 10 dias",
      monitorizacao: "Diarreia (risco de colite por C. difficile)",
      contraindicacoes: "Colite prévia por clindamicina",
      ajustes: "Alergia grave a betalactâmico ou risco de MRSA"
    },
    {
      droga: "Sondagem ou irrigação da via lacrimal na fase aguda",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Espalha a infecção; fazer só depois da resolução, com o oftalmologista"
    }
  ],
  prescricao: {
    ambulatorial: "DACRIOCISTITE AGUDA — ADULTO\nUSO ORAL\n1. Amoxicilina + clavulanato de potássio 875/125 mg ---- 20 comprimidos\n   Tomar 1 comprimido de 12 em 12 horas por 10 dias, com alimento.\n   (Alergia à penicilina não grave: cefalexina 500 mg, 1 cápsula de 6 em 6 horas por 10 dias.\n   Alergia grave ou risco de MRSA: clindamicina 300 mg, 1 cápsula de 8 em 8 horas por 10 dias.)\n2. Dipirona 500 mg ------------------------------------ 1 caixa\n   Tomar 1 a 2 comprimidos de 6 em 6 horas se dor ou febre.\nUSO EXTERNO\n3. Compressa morna (pano limpo em água morna) sobre o canto interno do olho por 10 minutos, 4 vezes ao dia.\n\nDACRIOCISTITE AGUDA — CRIANÇA > 3 MESES (sem toxemia)\nUSO ORAL\n1. Amoxicilina + clavulanato suspensão 400/57 mg/5 mL -- 1 frasco\n   Dose: 45 mg/kg/dia de amoxicilina dividida de 12 em 12 horas por 10 dias\n   (= 0,28 mL/kg por dose; ex.: 10 kg → 2,8 mL de 12 em 12 horas).\n2. Paracetamol 200 mg/mL gotas ------------------------ 1 frasco\n   1 gota/kg (máx. 35 gotas) de 6 em 6 horas se dor ou febre.\n3. Compressa morna no canto interno do olho por 10 minutos, 4 vezes ao dia.\n\nOBSTRUÇÃO CONGÊNITA DO DUCTO LACRIMAL (LACTENTE, SEM INFECÇÃO)\n1. Massagem do saco lacrimal: com a ponta do dedo limpo, pressionar o canto interno do olho e deslizar para baixo, 10 vezes seguidas, 2 a 4 vezes ao dia.\n2. Limpar a secreção com gaze e soro fisiológico, de dentro para fora."
  },
  orientacoesRetorno: [
    "Tomar o antibiótico até o fim, mesmo melhorando antes",
    "Não espremer nem furar o inchaço",
    "Voltar no mesmo dia se: o inchaço se espalhar pelas pálpebras, aparecer febre alta, dor ao mexer o olho, olho saltado, visão dupla ou embaçada",
    "Retornar em 2–3 dias para reavaliação",
    "Depois de curar, ir ao oftalmologista: o canal continua entupido e a infecção pode voltar",
    "Lactente com obstrução congênita: a maioria melhora sozinha até 1 ano; voltar se o canto do olho inchar, ficar vermelho ou se houver febre"
  ],
  encaminhar: [
    "PS / oftalmologia no mesmo dia: sinais de celulite orbitária, abscesso flutuante, recém-nascido ou lactente < 3 meses, toxemia, falha após 48–72 h",
    "Oftalmologia eletiva: toda dacriocistite após a resolução (dacriocistorrinostomia), dacriocistite crônica, lacrimejamento persistente no adulto",
    "Oftalmologia pediátrica: obstrução congênita que persiste após 9–12 meses de idade (sondagem) ou com infecções de repetição"
  ],
  relacionadas: ["celulite-periorbitaria", "conjuntivite", "hordeolo"],
  fontes: [
    "American Academy of Ophthalmology — EyeWiki: Dacryocystitis (revisão 2024)",
    "Taylor RS, Ashurst JV — Dacryocystitis. StatPearls, 2023",
    "Pediatric Eye Disease Investigator Group (PEDIG) — Resolution of congenital nasolacrimal duct obstruction with nonsurgical management. Arch Ophthalmol 2012",
    "American Academy of Ophthalmology — Pediatric Eye Evaluations Preferred Practice Pattern (2022): obstrução do ducto lacrimonasal"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
