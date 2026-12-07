// Via aérea básica: abertura, aspiração, cânulas e ventilação com bolsa-válvula-máscara
registrarFicha({
  id: "via-aerea-basica",
  especialidade: "procedimentos",
  caminho: "ps",
  publico: "ambos",
  formato: "procedimento",
  titulo: "Via aérea básica: manobras, aspiração, cânulas e bolsa-válvula-máscara",
  resumo: "Abertura e manutenção da via aérea sem intubação: inclinação da cabeça com elevação do queixo, elevação da mandíbula no trauma, aspiração de secreções, cânulas oro e nasofaríngea e ventilação com bolsa-válvula-máscara (BVM), em adultos e crianças.",
  palavrasChave: "via aerea basica abertura de vias aereas manobra chin lift head tilt jaw thrust elevacao da mandibula inclinacao da cabeca guedel canula orofaringea canula nasofaringea aspiracao de secrecoes yankauer sonda de aspiracao ambu bolsa valvula mascara bvm ventilacao com mascara tecnica c e mascara laringea dispositivo supraglotico obstrucao rebaixamento",
  critico: {
    tempo: "Abrir, aspirar, ventilar",
    texto: "Rebaixado com respiração ruidosa ou ausente: abrir a via aérea (elevação da mandíbula se houver suspeita de trauma), aspirar, colocar cânula e ventilar com BVM e O₂ 15 L/min. Sem ventilação eficaz após otimizar a técnica: dispositivo supraglótico ou via aérea definitiva."
  },
  alarmes: [
    "Tórax não expande com a BVM apesar de reposicionar e usar técnica a 2 pessoas: obstrução (corpo estranho, laringoespasmo) — seguir OVACE/via aérea difícil",
    "SpO₂ caindo, cianose ou bradicardia durante aspiração: interromper e ventilar com O₂",
    "Vômito ou sangue abundante na via aérea: lateralizar (se sem trauma), aspirar com sonda rígida e preparar via aérea definitiva",
    "Distensão gástrica importante com a ventilação: reduzir volume e velocidade; considerar sonda gástrica",
    "Glasgow ≤ 8, incapacidade de proteger a via aérea ou falência respiratória: indicar intubação (sequência rápida)"
  ],
  indicacoes: [
    "Rebaixamento de consciência com obstrução da via aérea pela língua (roncos, respiração paradoxal)",
    "Secreção, vômito ou sangue na orofaringe",
    "Apneia ou respiração ineficaz (ventilar com BVM até o retorno da respiração ou via aérea avançada)",
    "Pré-oxigenação e ventilação de resgate antes e durante a intubação",
    "PCR: ventilação 30:2 (adulto, 1 socorrista) ou 15:2 (criança, 2 socorristas) até via aérea avançada"
  ],
  contraindicacoes: [
    "Inclinação da cabeça (head tilt): evitar se suspeita de lesão cervical — usar elevação da mandíbula",
    "Cânula orofaríngea: paciente consciente ou com reflexo de vômito (provoca vômito e laringoespasmo)",
    "Cânula nasofaríngea: suspeita de fratura de base de crânio ou de face, coagulopatia grave",
    "Aspiração profunda às cegas pelo nariz: suspeita de fratura de base de crânio"
  ],
  materiais: [
    "Luvas, óculos e máscara (aerossol e secreções)",
    "Aspirador (vácuo de parede ou portátil) testado, frasco coletor e extensão",
    "Sonda rígida de aspiração (Yankauer) e sondas flexíveis (adulto 12–14 Fr; criança 6–10 Fr)",
    "Cânulas orofaríngeas (Guedel) de vários tamanhos",
    "Cânulas nasofaríngeas e lubrificante hidrossolúvel",
    "Bolsa-válvula-máscara do tamanho certo (adulto ~1.500 mL, pediátrica ~500 mL, neonatal ~250 mL) com reservatório",
    "Máscaras faciais de vários tamanhos (cobrir nariz e boca sem pressionar os olhos)",
    "Fonte de O₂ com fluxômetro (15 L/min)",
    "Oxímetro de pulso e monitor; capnografia se disponível",
    "Dispositivo supraglótico (máscara laríngea) como resgate",
    "Coxim para alinhamento (adulto sob a cabeça; lactente sob os ombros)"
  ],
  checagemAntes: [
    "Segurança e EPI; chamar ajuda se paciente grave",
    "Suspeita de trauma cervical? Se sim: estabilização manual da cabeça e elevação da mandíbula, sem inclinar",
    "Aspirador ligado e testado (pressão adequada) antes de começar",
    "BVM montada, com reservatório e conectada ao O₂ a 15 L/min; válvula funcionando",
    "Escolher o tamanho da cânula e da máscara antes de usar"
  ],
  passos: [
    { etapa: "Abrir a via aérea", itens: [
      "Sem suspeita de trauma: inclinar a cabeça (mão na testa) e elevar o queixo com dois dedos na parte óssea da mandíbula",
      "Com suspeita de trauma: elevação (anteriorização) da mandíbula com os dedos atrás dos ângulos, mantendo a cabeça neutra e alinhada",
      "Lactente: posição neutra (\"cheirando\"), coxim sob os ombros; não hiperestender",
      "Olhar, ouvir e sentir a respiração por até 10 s; observar expansão torácica"
    ] },
    { etapa: "Aspirar", itens: [
      "Pré-oxigenar quando possível",
      "Ajustar o vácuo: adulto em geral −100 a −150 mmHg; criança −80 a −100 mmHg (conferir o protocolo local)",
      "Boca: sonda rígida (Yankauer) sob visão direta, sem ultrapassar o que se vê; sondas flexíveis para nariz e cânulas",
      "Aspirar ao retirar a sonda, por no máximo 10 s (5 s na criança) a cada vez; reoxigenar entre as aspirações",
      "Vômito sem suspeita de trauma: lateralizar o paciente enquanto aspira"
    ] },
    { etapa: "Cânula orofaríngea (Guedel)", itens: [
      "Medir: da comissura labial ao ângulo da mandíbula (ou ao lóbulo da orelha)",
      "Adulto: inserir com a concavidade para cima e girar 180° ao chegar ao palato mole; ou inserir já na posição com abaixador de língua",
      "Criança: inserir já na posição final, com abaixador de língua (não girar)",
      "Se o paciente engasgar ou tossir: retirar (não tolera — reflexo presente)"
    ] },
    { etapa: "Cânula nasofaríngea", itens: [
      "Medir: da narina ao trágus da orelha; diâmetro menor que a narina",
      "Lubrificar e inserir pela narina mais larga, bisel voltado para o septo, em direção à nuca (posterior, não para cima)",
      "Útil no paciente com reflexo de vômito presente ou trismo; não usar se suspeita de fratura de base de crânio"
    ] },
    { etapa: "Ventilar com bolsa-válvula-máscara", itens: [
      "Técnica C-E: polegar e indicador em \"C\" sobre a máscara; outros 3 dedos em \"E\" elevando a mandíbula contra a máscara",
      "Preferir a técnica a 2 pessoas (uma veda a máscara com as duas mãos, a outra comprime a bolsa) — mais eficaz",
      "Volume: apenas o suficiente para elevar o tórax, em ~1 s por ventilação (evitar hiperventilar)",
      "Frequência fora da PCR (com pulso): adulto 1 ventilação a cada 6 s (10/min); criança/lactente 1 a cada 2–3 s (20–30/min)",
      "Na PCR sem via aérea avançada: 30:2 no adulto; criança 30:2 (1 socorrista) ou 15:2 (2 socorristas)",
      "Se não expandir: reposicionar cabeça e máscara, aspirar, colocar cânula, usar 2 pessoas; persistindo → supraglótico ou intubação"
    ] }
  ],
  conferirDepois: [
    "Expansão torácica simétrica e SpO₂ subindo (alvo ≥ 94%, 88–92% se DPOC retentor)",
    "Capnografia com curva presente quando disponível",
    "Ausência de distensão gástrica importante; considerar sonda gástrica",
    "Reavaliar nível de consciência e necessidade de via aérea definitiva",
    "Manter aspirador pronto ao lado do paciente"
  ],
  complicacoes: [
    "Hipoxemia ou bradicardia durante aspiração: interromper, ventilar com O₂ a 100%",
    "Vômito e broncoaspiração (cânula em paciente com reflexo, ventilação excessiva): lateralizar se possível, aspirar, considerar intubação",
    "Distensão gástrica: menor volume e velocidade; sonda gástrica",
    "Laringoespasmo: ventilar com pressão positiva e O₂ 100%; se persistir, sedação/bloqueio e intubação",
    "Sangramento nasal com a cânula nasofaríngea: compressão; trocar para orofaríngea se possível",
    "Lesão cervical agravada: em trauma, usar sempre a elevação da mandíbula com estabilização manual"
  ],
  documentacao: "Via aérea básica — [data/hora]: paciente com [rebaixamento/obstrução/apneia]. Manobra de [inclinação da cabeça e elevação do queixo / elevação da mandíbula com proteção cervical]. Aspiração de [secreção/vômito/sangue] em quantidade [ ]. Cânula [orofaríngea nº __ / nasofaríngea nº __]. Ventilação com BVM e O₂ 15 L/min, técnica [1/2 pessoas], frequência [__]/min, expansão torácica [presente]. SpO₂ de [__]% para [__]%. Conduta seguinte: [ ].",
  tabelas: [
    { titulo: "Frequência de ventilação com bolsa-válvula-máscara (AHA 2020)", colunas: ["Situação", "Adulto", "Criança e lactente"],
      linhas: [["Parada respiratória com pulso", "1 a cada 6 s (10/min)", "1 a cada 2–3 s (20–30/min)"], ["PCR sem via aérea avançada", "30 compressões : 2 ventilações", "30:2 (1 socorrista) · 15:2 (2 socorristas)"], ["PCR com via aérea avançada", "1 a cada 6 s, compressões contínuas", "1 a cada 2–3 s, compressões contínuas"]],
      nota: "Volume só para elevar o tórax; insuflar em ~1 s." }
  ],
  orientacoesRetorno: [
    "Para acompanhantes de pacientes com risco de engasgo ou rebaixamento: posição lateral de segurança se respirando e inconsciente",
    "Sem respiração ou respiração anormal (gasping): chamar o SAMU 192 e iniciar compressões torácicas",
    "Engasgo em adulto ou criança: manobra de Heimlich; no lactente, 5 golpes nas costas e 5 compressões no tórax"
  ],
  relacionadas: ["ovace", "sequencia-rapida-intubacao", "oxigenoterapia", "pcr-adulto", "pcr-pediatrica", "rebaixamento-consciencia", "crianca-grave"],
  fontes: ["AHA — Guidelines for CPR and ECC (BLS/PALS), 2020 e atualização focada 2023/2025", "ATLS — Advanced Trauma Life Support, 10ª ed. (2018)", "PHTLS — Atendimento pré-hospitalar ao traumatizado, 9ª ed.", "Ministério da Saúde — Protocolos de Suporte Básico de Vida do SAMU 192 (2016)"],
  revisao: "2026-12-07",
  versao: "1.0"
});
