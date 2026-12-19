// Ceratite infecciosa / úlcera de córnea
registrarFicha({
  id: "ceratite",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "ambos",
  formato: "curto",
  titulo: "Ceratite infecciosa e úlcera de córnea",
  resumo: "Infecção da córnea: olho vermelho com dor, fotofobia, baixa visual e mancha branca (infiltrado) na córnea que cora com fluoresceína. Principais fatores: lente de contato (Pseudomonas, acantameba), trauma com vegetal (fungo), herpes, olho seco grave e uso de colírio de corticoide. Pode perfurar em 24–48 h.",
  palavrasChave: "ceratite ulcera de cornea infiltrado mancha branca lente de contato pseudomonas acantameba fungo fungica trauma vegetal herpetica dendritica fotofobia hipopio moxifloxacino ciprofloxacino colirio fortificado aciclovir",
  critico: {
    tempo: "Oftalmologia no mesmo dia",
    texto: "Olho vermelho doloroso + mancha branca na córnea = ceratite até prova em contrário. Suspender a lente de contato, não ocluir o olho, não usar corticoide; levar a lente e o estojo para cultura. Se o oftalmologista não for acessível em poucas horas, iniciar fluoroquinolona colírio de hora em hora."
  },
  alarmes: [
    "Infiltrado > 1–2 mm, central (no eixo visual) ou com afinamento da córnea",
    "Hipópio (nível de pus branco na câmara anterior)",
    "Perfuração: câmara anterior rasa, Seidel positivo",
    "Trauma com galho, folha ou terra (fungo) — não melhora com antibiótico",
    "Lente de contato com dor desproporcional ao exame (acantameba)",
    "Lesão em ramos (dendrítica) com fluoresceína (herpes)",
    "Recém-nascido, imunossuprimido, olho único"
  ],
  conduta: [
    "Acuidade visual, inspeção com lanterna e fluoresceína: infiltrado branco + defeito epitelial que cora = úlcera",
    "Retirar e suspender a lente de contato; guardar lente, estojo e solução para cultura",
    "Não ocluir, não usar colírio de corticoide nem anestésico para casa",
    "Encaminhar ao oftalmologista no mesmo dia (raspado para Gram e cultura antes do antibiótico, se possível)",
    "Se houver atraso: fluoroquinolona colírio (moxifloxacino 0,5% ou ciprofloxacino 0,3%) 1 gota de hora em hora acordado, inclusive com 'dose de ataque' de 1 gota a cada 5 min por 30 min nas úlceras maiores — conforme orientação do oftalmologista",
    "Ceratite herpética dendrítica: aciclovir oral (400 mg 5×/dia) ou pomada oftálmica de aciclovir 5×/dia, sem corticoide; oftalmologia em 24 h",
    "Analgesia oral; cicloplégico (ciclopentolato 1%) pelo oftalmologista para dor e reação inflamatória"
  ],
  exames: [
    "Fluoresceína com luz azul",
    "Raspado de córnea para Gram, fungos e cultura (oftalmologista); cultura da lente e do estojo",
    "Glicemia (diabetes predispõe)"
  ],
  diferenciais: [
    "Abrasão de córnea não infectada (sem infiltrado, história de trauma recente)",
    "Infiltrado estéril por lente de contato (pequeno, periférico, pouco doloroso — só o oftalmologista diferencia)",
    "Uveíte anterior, glaucoma agudo",
    "Conjuntivite (sem lesão de córnea)"
  ],
  tratamento: [
    {
      droga: "Moxifloxacino 0,5% colírio",
      linha: "l1",
      dose: "1 gota",
      via: "Ocular",
      intervalo: "1/1 h acordado (até avaliação oftalmológica)",
      duracao: "Conforme oftalmologista",
      monitorizacao: "Tamanho do infiltrado e dor em 24–48 h",
      contraindicacoes: "Alergia a quinolona",
      ajustes: "Alternativa: ciprofloxacino 0,3% (RENAME), mesma frequência. Úlceras grandes/centrais: colírios fortificados (vancomicina + tobramicina/ceftazidima) pelo oftalmologista"
    },
    {
      droga: "Aciclovir (ceratite herpética epitelial)",
      linha: "l1",
      dose: "Oral: 400 mg. Pomada oftálmica 3%: 1 cm",
      via: "VO ou ocular",
      intervalo: "5 vezes ao dia",
      duracao: "7 a 10 dias",
      monitorizacao: "Oftalmologia em 24 h",
      contraindicacoes: "Alergia",
      ajustes: "Oral: ajustar na insuficiência renal. Criança: 20 mg/kg/dose 3 a 4×/dia (máx. 400 mg/dose), com oftalmologista"
    },
    {
      droga: "Colírio de corticoide; oclusão do olho; colírio anestésico para casa",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Corticoide piora fungo e herpes; oclusão favorece Pseudomonas; anestésico impede a cicatrização"
    }
  ],
  prescricao: {
    ambulatorial: "CERATITE BACTERIANA — ENQUANTO AGUARDA OFTALMOLOGISTA (até 24 h)\nUSO OFTÁLMICO\n1. Moxifloxacino 0,5% colírio ----------------------- 1 frasco\n   Pingar 1 gota no olho ______ de 1 em 1 hora enquanto acordado, até a consulta com o oftalmologista.\n   (Alternativa SUS: ciprofloxacino 0,3% colírio, mesma posologia.)\nUSO ORAL\n2. Dipirona 500 mg ------------------------------------ 1 caixa\n   Tomar 1 a 2 comprimidos de 6 em 6 horas se dor.\n\nNão usar lente de contato. Levar a lente, o estojo e a solução na consulta.\n\nCERATITE HERPÉTICA DENDRÍTICA — ADULTO\nUSO ORAL\n1. Aciclovir 200 mg ----------------------------------- 50 comprimidos\n   Tomar 2 comprimidos (400 mg) 5 vezes ao dia por 10 dias."
  },
  orientacoesRetorno: [
    "É uma infecção que pode furar o olho em pouco tempo: ir ao oftalmologista hoje",
    "Não usar lente de contato até liberação; jogar fora o estojo e a solução usados",
    "Nunca dormir, nadar ou tomar banho de lente; não limpar a lente com água da torneira",
    "Voltar imediatamente se a dor ou a mancha branca aumentarem ou a visão piorar"
  ],
  encaminhar: [
    "Oftalmologia de urgência (no mesmo dia): toda suspeita de ceratite bacteriana, fúngica ou por acantameba; hipópio; perfuração",
    "Oftalmologia em 24 h: ceratite herpética dendrítica pequena já com antiviral"
  ],
  relacionadas: ["conjuntivite", "corpo-estranho-ocular", "uveite-anterior", "herpes-zoster"],
  fontes: [
    "American Academy of Ophthalmology — Bacterial Keratitis Preferred Practice Pattern (2023)",
    "American Academy of Ophthalmology — Herpes Simplex Virus Keratitis: a treatment guideline (2014, revisado)",
    "Ministério da Saúde — RENAME 2024"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
