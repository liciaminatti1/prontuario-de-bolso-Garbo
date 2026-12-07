// Noções de hemodiálise e diálise peritoneal para o generalista
registrarFicha({
  id: "dialise-nocoes",
  especialidade: "nefrologia",
  caminho: "ps",
  publico: "adulto",
  formato: "curto",
  titulo: "Hemodiálise e diálise peritoneal: noções e intercorrências no PS",
  resumo: "Como funcionam a hemodiálise (acessos, sessões, complicações intradialíticas) e a diálise peritoneal (CAPD/APD, peritonite, problemas do cateter), e o que fazer com o paciente dialítico que chega ao pronto-socorro.",
  palavrasChave: "hemodialise dialise peritoneal capd apd fistula arteriovenosa fav cateter duplo lumen permcath shilley acesso vascular sessao de hemodialise hipotensao intradialitica caibras sindrome do desequilibrio peritonite dialise peritoneal liquido turvo infeccao de cateter sangramento de fistula paciente dialitico no ps hipercalemia interdialitica",
  critico: {
    tempo: "K e volume no dialítico",
    texto: "Paciente em hemodiálise que faltou sessão: pensar primeiro em hipercalemia (ECG imediato) e congestão. Em diálise peritoneal, líquido turvo ou dor abdominal = peritonite até prova em contrário."
  },
  alarmes: [
    "Fraqueza, bradicardia ou alteração de ECG: hipercalemia — tratar já e contatar a diálise",
    "Dispneia, crepitações, hipertensão após sessões perdidas: edema agudo de pulmão — hemodiálise de urgência",
    "Sangramento da fístula que não para com compressão por 10–15 min, ou fístula sem frêmito (trombose)",
    "Febre ou calafrios no paciente com cateter de hemodiálise: infecção de corrente sanguínea",
    "Diálise peritoneal: líquido turvo, dor abdominal ou febre (peritonite); secreção no orifício de saída (infecção do túnel)"
  ],
  conduta: [
    "Hemodiálise (HD): sangue passa por um filtro (dialisador) fora do corpo; em geral 3 sessões por semana de ~4 h. Acessos: fístula arteriovenosa (FAV, preferencial), prótese ou cateter venoso central de duplo lúmen (temporário ou de longa permanência)",
    "Diálise peritoneal (DP): o peritônio é a membrana; solução infundida pelo cateter (Tenckhoff) no abdome e drenada. CAPD: trocas manuais ~4×/dia; APD: cicladora noturna em casa",
    "Paciente dialítico no PS: perguntar o dia e a última sessão, peso seco, diurese residual, acesso e o centro de diálise (contato)",
    "Braço da FAV: NÃO medir PA, NÃO puncionar para coleta ou acesso, NÃO garrotear; checar frêmito e sopro",
    "Cateter de hemodiálise: não usar para infusões ou coletas fora da diálise (exceto emergência), por risco de infecção e trombose",
    "Exames na chegada: potássio (ECG enquanto aguarda), sódio, gasometria, ureia, creatinina, hemoglobina; RX de tórax se dispneia",
    "Hipercalemia: gluconato de cálcio, insulina + glicose, β2-agonista (ver ficha Hipercalemia) e diálise; furosemida só se houver diurese residual",
    "Congestão: O₂, nitrato, VNI se necessário e hemodiálise de urgência (ultrafiltração); diurético funciona pouco sem diurese residual",
    "Intercorrências na sessão de HD: hipotensão (Trendelenburg, reduzir ultrafiltração, SF 100–200 mL), cãibras, náusea, síndrome do desequilíbrio (cefaleia, confusão nas primeiras sessões), reações ao dialisador",
    "Sangramento de FAV: compressão digital firme e contínua no ponto de punção por 10–15 min, sem ocluir todo o fluxo; se não parar, cirurgia vascular",
    "Febre com cateter de HD: hemoculturas (periférica e do cateter), antibiótico empírico com cobertura para Staphylococcus (incluindo MRSA, ex.: vancomicina) e gram-negativos, conforme protocolo do centro de diálise",
    "Peritonite em DP: drenar e enviar o efluente para citologia (> 100 leucócitos/µL com > 50% de neutrófilos), Gram e cultura; antibiótico intraperitoneal empírico cobrindo gram-positivos (cefazolina ou vancomicina) e gram-negativos (ceftazidima ou aminoglicosídeo), conforme ISPD 2022 e o serviço de DP",
    "Doses de medicamentos: ajustar para TFG < 15 / diálise (evitar AINE, metformina, morfina em doses repetidas; preferir fentanil)",
    "Indicações de diálise de urgência (AEIOU): ver ficha Diálise de urgência"
  ],
  diferenciais: [
    "Dispneia no dialítico: congestão, pneumonia, derrame pericárdico/tamponamento (pericardite urêmica), SCA",
    "Rebaixamento: uremia, hipoglicemia, AVC hemorrágico, sepse, intoxicação por medicamentos acumulados"
  ],
  encaminhar: [
    "Contatar o centro de diálise do paciente (nefrologia) em toda intercorrência relevante",
    "Hemodiálise de urgência: hipercalemia refratária, congestão, acidose grave, uremia sintomática",
    "Cirurgia vascular: trombose ou sangramento persistente da FAV",
    "Serviço de DP: peritonite, problema mecânico do cateter (não drena, vazamento)"
  ],
  tabelas: [
    { titulo: "Hemodiálise × diálise peritoneal", colunas: ["", "Hemodiálise", "Diálise peritoneal"],
      linhas: [["Onde", "Clínica/hospital, 3×/semana", "Em casa, todos os dias"], ["Acesso", "FAV, prótese ou cateter central", "Cateter de Tenckhoff no abdome"], ["Complicação típica", "Hipotensão, cãibras, infecção de cateter, hipercalemia interdialítica", "Peritonite, infecção do orifício, hérnias, hiperglicemia"], ["No PS, lembrar", "Não usar o braço da FAV", "Líquido turvo = peritonite"]] }
  ],
  prescricao: {
    hospitalar: "Paciente em hemodiálise internado — cuidados:\n1. Braço da FAV: NÃO verificar PA, NÃO puncionar, NÃO garrotear (identificar no leito); checar frêmito de 6/6 h\n2. Cateter de hemodiálise: uso exclusivo da diálise; curativo conforme protocolo\n3. Restrição hídrica: volume = diurese de 24 h + 500 mL\n4. Dieta pobre em potássio e fósforo, sal restrito\n5. Peso diário em jejum; balanço hídrico\n6. Potássio sérico diário e antes de cada sessão; ECG se K ≥ 6\n7. Ajustar doses de medicamentos para diálise (conferir cada prescrição)\n8. Contatar a nefrologia para programar as sessões"
  },
  orientacoesRetorno: [
    "Não faltar às sessões de hemodiálise; se faltar, procurar a clínica ou o PS no mesmo dia",
    "Sentir o frêmito (vibração) da fístula todos os dias; se sumir, procurar atendimento imediatamente",
    "Não deixar medir pressão nem colher sangue no braço da fístula",
    "Diálise peritoneal: líquido da bolsa turvo, dor na barriga ou febre — procurar o serviço de diálise ou o PS no mesmo dia"
  ],
  fontes: ["KDIGO — CKD evaluation and management (2024)", "ISPD — Peritonitis guideline recommendations (2022)", "KDOQI — Clinical practice guideline for vascular access (2019)", "Sociedade Brasileira de Nefrologia — Censo e diretrizes de diálise"],
  revisao: "2026-12-07",
  versao: "1.0"
});
