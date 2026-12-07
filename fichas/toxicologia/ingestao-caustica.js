// Ingestão de cáusticos (corrosivos): ácidos e álcalis
registrarFicha({
  id: "ingestao-caustica",
  especialidade: "toxicologia",
  caminho: "ps",
  publico: "ambos",
  formato: "curto",
  titulo: "Ingestão de cáusticos (corrosivos): soda cáustica, ácidos e água sanitária",
  resumo: "Ingestão acidental ou intencional de álcalis (soda cáustica, desentupidor, alisante) ou ácidos (limpa-pedra, ácido muriático, removedor): lesão de boca, esôfago e estômago. Não induzir vômito, não neutralizar, não usar carvão; endoscopia nas primeiras 12–48 h se sintomas.",
  palavrasChave: "caustico corrosivo ingestao soda caustica hidroxido de sodio desentupidor alisante acido muriatico acido cloridrico limpa pedra agua sanitaria hipoclorito alvejante produto de limpeza queimadura de esofago estenose esofagica perfuracao endoscopia zargar crianca ingestao acidental tentativa de suicidio",
  critico: {
    tempo: "Não provocar vômito",
    texto: "Não induzir vômito, não fazer lavagem gástrica, não dar carvão ativado nem tentar neutralizar (ácido × base). Avaliar via aérea (edema, estridor) primeiro; jejum e endoscopia precoce se houver sintomas ou ingestão intencional."
  },
  alarmes: [
    "Estridor, rouquidão, dispneia ou sialorreia intensa: edema de via aérea — preparar via aérea difícil",
    "Dor torácica ou abdominal intensa, enfisema subcutâneo, febre, choque: perfuração (mediastinite/peritonite)",
    "Hematêmese",
    "Ingestão intencional (geralmente grande volume e substância concentrada) — avaliar risco suicida",
    "Criança com qualquer sintoma (vômito, recusa alimentar, salivação, lesão oral)"
  ],
  conduta: [
    "ABCDE; avaliar via aérea com cuidado (lesões orais, estridor); intubação precoce, idealmente guiada por fibroscopia, se edema progressivo — evitar intubação às cegas",
    "Retirar roupas contaminadas e lavar a pele e os olhos com água corrente abundante (olhos: irrigar 15–30 min)",
    "NÃO induzir vômito, NÃO lavagem gástrica, NÃO carvão ativado, NÃO neutralizar, NÃO passar sonda às cegas",
    "Jejum; acesso venoso e hidratação; analgesia (opioide se dor intensa); IBP IV",
    "Identificar o produto (rótulo, embalagem, pH se disponível), concentração e volume; contatar o CIATox (Disque-Intoxicação 0800 722 6001)",
    "Exames: hemograma, eletrólitos, gasometria (acidose sugere lesão extensa), função renal, coagulograma, tipagem; RX de tórax e abdome em pé (pneumomediastino, pneumoperitônio)",
    "TC de tórax e abdome com contraste se suspeita de perfuração ou lesão grave",
    "Endoscopia digestiva alta nas primeiras 12–24 h (até 48 h) se sintomas ou ingestão intencional; evitar entre o 5º e o 15º dia (maior risco de perfuração)",
    "Criança assintomática após ingestão acidental pequena de produto doméstico diluído (ex.: água sanitária comum): observar, testar aceitação de líquidos; endoscopia se sintomas",
    "Corticoide e antibiótico profiláticos não são indicados de rotina",
    "Notificar intoxicação exógena (SINAN); ingestão intencional: avaliação psiquiátrica antes da alta"
  ],
  exames: [
    "Endoscopia digestiva alta precoce: classifica a lesão (Zargar) e define dieta, internação e prognóstico",
    "RX de tórax e abdome em pé: ar livre no mediastino ou no abdome",
    "TC com contraste: suspeita de perfuração ou necrose transmural",
    "Gasometria, lactato, hemograma, eletrólitos, creatinina e coagulograma"
  ],
  diferenciais: [
    "Ingestão de bateria em botão (urgência endoscópica em até 2 h se no esôfago)",
    "Ingestão de hidrocarboneto (querosene, gasolina): risco de pneumonite química, não de lesão corrosiva",
    "Intoxicação por outros produtos de limpeza com solventes ou pesticidas"
  ],
  tratamento: [
    { droga: "Omeprazol", linha: "l1", dose: "Adulto 40 mg; criança 1 mg/kg (máx. 40 mg)", via: "IV", intervalo: "1 vez ao dia (até 12/12 h nas lesões graves)", duracao: "Até liberar dieta e conforme achado endoscópico", monitorizacao: "Dor, sangramento", contraindicacoes: "Alergia", ajustes: "Diluir em 100 mL de SF 0,9% e infundir em 20–30 min" },
    { droga: "Morfina", linha: "l1", dose: "Adulto 2–4 mg; criança 0,05–0,1 mg/kg (máx. 4 mg por dose)", via: "IV lento", intervalo: "A cada 5–10 min até o controle, depois a cada 4 h se necessário", duracao: "Conforme dor", monitorizacao: "FR, SpO₂, sedação", contraindicacoes: "Depressão respiratória sem suporte", ajustes: "Diluir em 10 mL de SF 0,9%; dor desproporcional pode indicar perfuração" },
    { droga: "Corticoide sistêmico", linha: "ci", dose: "—", via: "—", intervalo: "—", duracao: "—", monitorizacao: "—", contraindicacoes: "Não reduz estenose de forma consistente e pode mascarar perfuração; não usar de rotina", ajustes: "Uso em edema de via aérea a critério do especialista" }
  ],
  prescricao: {
    hospitalar: "1. Dieta zero\n2. SF 0,9% ou Ringer lactato 30 mL/kg/dia IV (ajustar)\n3. Omeprazol 40 mg + SF 0,9% 100 mL IV em 30 min, 1 vez ao dia\n4. Morfina 2–4 mg IV lento SN dor (diluída em 10 mL de SF), a cada 4 h\n5. Dipirona 1 g IV de 6/6 h SN dor ou febre\n6. Cabeceira elevada a 30°; NÃO passar sonda nasogástrica às cegas\n7. Monitorização: SpO₂, FC, PA de 2/2 h; vigiar estridor, enfisema subcutâneo e dor torácica\n8. Endoscopia digestiva alta nas primeiras 12–24 h\n9. Avaliação psiquiátrica se ingestão intencional\nCriança: omeprazol 1 mg/kg IV (máx. 40 mg) 1×/dia; morfina 0,05–0,1 mg/kg IV (máx. 4 mg); hidratação de manutenção pelo peso."
  },
  orientacoesRetorno: [
    "Guardar produtos de limpeza na embalagem original, fechados e fora do alcance das crianças; nunca em garrafas de refrigerante",
    "Após a alta: voltar se dificuldade ou dor para engolir, vômito, febre, dor no peito ou na barriga",
    "Dificuldade para engolir semanas depois pode ser estenose do esôfago: procurar atendimento",
    "Em caso de nova exposição: Disque-Intoxicação 0800 722 6001"
  ],
  tabelas: [
    { titulo: "Classificação endoscópica de Zargar", colunas: ["Grau", "Achado", "Conduta habitual"],
      linhas: [["0", "Normal", "Alta, dieta"], ["1", "Edema e hiperemia", "Dieta líquida em 24–48 h, alta precoce"], ["2A", "Erosões, úlceras superficiais, exsudato", "Internação curta, dieta conforme tolerância"], ["2B", "Úlceras profundas ou circunferenciais", "Internação, risco de estenose; acompanhamento endoscópico"], ["3A / 3B", "Necrose focal / extensa", "UTI, nutrição enteral/parenteral; risco de perfuração e cirurgia"]] }
  ],
  fontes: ["ESGE/ESGAR — Management of caustic ingestion in adults (2021)", "ESPGHAN — Position paper on caustic ingestion in children (2021)", "Ministério da Saúde/ANVISA — RENACIAT, Disque-Intoxicação 0800 722 6001", "Goldfrank's Toxicologic Emergencies, 11ª ed. (2019)"],
  revisao: "2026-12-07",
  versao: "1.0"
});
