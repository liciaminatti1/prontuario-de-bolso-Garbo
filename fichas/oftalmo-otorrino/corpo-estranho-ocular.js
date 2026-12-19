// Corpo estranho de córnea/conjuntiva e abrasão corneana
registrarFicha({
  id: "corpo-estranho-ocular",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "ambos",
  formato: "curto",
  titulo: "Corpo estranho ocular e abrasão (arranhão) de córnea",
  resumo: "Sensação de areia ou cisco, dor, lacrimejamento, fotofobia e olho vermelho após trauma leve, poeira, esmerilhadeira, galho ou unha. A fluoresceína mostra a abrasão em verde. Corpo estranho superficial pode ser retirado na urgência; trauma de alta velocidade (martelar metal, esmerilhar) exige excluir perfuração do globo.",
  palavrasChave: "corpo estranho ocular olho cisco cornea conjuntiva abrasao corneana arranhao fluoresceina anel de ferrugem esmerilhadeira metal everter palpebra irrigacao tetracaina proximetacaina anestesico colirio tobramicina ciprofloxacino pomada lente de contato oclusao",
  critico: {
    tempo: "Alta velocidade = afastar perfuração",
    texto: "Esmerilhar, martelar metal, explosão ou objeto pontiagudo: suspeitar de globo aberto (pupila em gota, câmara anterior rasa, Seidel positivo, baixa visual). Nesse caso NÃO tentar retirar, não comprimir, protetor rígido e oftalmologia/TC — ver ficha trauma-ocular."
  },
  alarmes: [
    "Mecanismo de alta velocidade, objeto pontiagudo ou explosão (corpo estranho intraocular)",
    "Baixa visual importante, pupila irregular ou em gota, câmara anterior rasa ou com sangue (hifema)",
    "Teste de Seidel positivo (líquido saindo e 'lavando' a fluoresceína) — perfuração",
    "Corpo estranho profundo, central (no eixo visual) ou que não sai com irrigação/cotonete",
    "Anel de ferrugem extenso ou central",
    "Infiltrado branco na córnea, secreção purulenta ou piora após 24 h (úlcera infectada)",
    "Usuário de lente de contato com abrasão (risco de Pseudomonas)",
    "Respingo químico (ver ficha queimadura-quimica-ocular — irrigar antes de tudo)"
  ],
  conduta: [
    "Medir a acuidade visual ANTES de tudo (documentação médico-legal)",
    "Pingar colírio anestésico (tetracaína 1% ou proximetacaína 0,5%) 1–2 gotas — somente para o exame, nunca para levar para casa",
    "Examinar com lanterna/luz azul após fluoresceína: abrasão (verde), corpo estranho, Seidel; EVERTER a pálpebra superior (corpo estranho subtarsal causa riscos verticais)",
    "Corpo estranho solto na conjuntiva ou córnea: irrigar com soro fisiológico ou retirar com cotonete úmido",
    "Corpo estranho aderido e superficial (profissional treinado, com boa luz/lupa): agulha 25–27G tangencial à córnea, bisel para cima, apoiando a mão na face. Se não sair com facilidade ou anel de ferrugem → oftalmologia em 24 h",
    "Após retirada ou abrasão: antibiótico tópico 4×/dia por 3–5 dias (pomada é mais confortável); usuário de lente de contato: fluoroquinolona colírio (cobre Pseudomonas) e sem lente até curar",
    "Analgesia oral (dipirona, paracetamol ou ibuprofeno). Não ocluir o olho (não acelera a cicatrização e atrasa a detecção de infecção)",
    "Atualizar a vacina antitetânica se trauma com material contaminado",
    "Reavaliar em 24 h se abrasão grande, central, lente de contato ou corpo estranho metálico"
  ],
  exames: [
    "Teste com fluoresceína (fita ou colírio) e luz azul",
    "TC de órbitas sem contraste se suspeita de corpo estranho intraocular (metal: NÃO fazer ressonância)"
  ],
  diferenciais: [
    "Globo aberto / corpo estranho intraocular",
    "Ceratite (infiltrado branco, sem história de trauma, lente de contato)",
    "Ceratite herpética (lesão dendrítica com fluoresceína)",
    "Ceratite actínica (solda elétrica ou sol na neve: dor bilateral horas depois, múltiplos pontos)",
    "Conjuntivite, triquíase (cílio virado raspando a córnea)"
  ],
  tratamento: [
    {
      droga: "Tetracaína 1% ou proximetacaína 0,5% colírio",
      linha: "l1",
      dose: "1 a 2 gotas",
      via: "Ocular",
      intervalo: "Dose única para o exame",
      duracao: "Só no serviço",
      monitorizacao: "Ardência ao pingar",
      contraindicacoes: "Alergia a anestésico local tipo éster",
      ajustes: "O alívio imediato da dor confirma origem na superfície ocular"
    },
    {
      droga: "Tobramicina 0,3% pomada ou colírio",
      linha: "l1",
      dose: "Pomada: cerca de 1 cm no fundo do olho. Colírio: 1 gota",
      via: "Ocular",
      intervalo: "6/6 h",
      duracao: "3 a 5 dias (até 24 h sem sintomas)",
      monitorizacao: "Melhora da dor em 24–48 h",
      contraindicacoes: "Alergia a aminoglicosídeo",
      ajustes: "Alternativas: ciprofloxacino 0,3% colírio ou pomada de retinol + aminoácidos + cloranfenicol (epitelizante). Lente de contato: ciprofloxacino ou moxifloxacino colírio"
    },
    {
      droga: "Colírio anestésico para uso em casa",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Uso repetido impede a cicatrização e causa úlcera e perfuração da córnea"
    },
    {
      droga: "Colírio de corticoide",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Atrasa a cicatrização e favorece infecção fúngica e herpética"
    }
  ],
  prescricao: {
    ambulatorial: "ABRASÃO DE CÓRNEA / PÓS-RETIRADA DE CORPO ESTRANHO — ADULTO E CRIANÇA\nUSO OFTÁLMICO\n1. Tobramicina 0,3% pomada oftálmica ----------------- 1 bisnaga\n   Aplicar cerca de 1 cm no olho ______ de 6 em 6 horas por 5 dias.\n   (Usuário de lente de contato: ciprofloxacino 0,3% colírio, 1 gota de 6 em 6 horas por 5 dias, e não usar lente até curar.)\nUSO ORAL\n2. Dipirona 500 mg ------------------------------------ 1 caixa\n   Tomar 1 a 2 comprimidos de 6 em 6 horas se dor (criança: 10–15 mg/kg/dose).\n   (Ou ibuprofeno 400 mg de 8 em 8 horas por até 3 dias, se não houver contraindicação.)\n\nUse óculos de proteção para esmerilhar, roçar e trabalhar com metal."
  },
  orientacoesRetorno: [
    "A dor costuma melhorar muito em 24–48 h",
    "Não coçar nem esfregar o olho; não usar lente de contato até curar e liberar",
    "Nunca pingar colírio anestésico em casa",
    "Voltar em 24 h (ou antes) se a dor piorar, a visão baixar, aparecer mancha branca no olho ou secreção amarela",
    "Usar óculos de proteção no trabalho"
  ],
  encaminhar: [
    "Oftalmologia de urgência (mesmo dia): suspeita de perfuração ou corpo estranho intraocular, Seidel positivo, hifema, infiltrado/úlcera, baixa visual importante",
    "Oftalmologia em 24 h: corpo estranho que não saiu, anel de ferrugem, abrasão grande ou central, lente de contato, sem melhora em 24–48 h"
  ],
  relacionadas: ["trauma-ocular", "queimadura-quimica-ocular", "ceratite", "conjuntivite", "tetano-profilaxia"],
  fontes: [
    "Wipperman JL, Dorsch JN — Evaluation and management of corneal abrasions. Am Fam Physician 2013;87(2):114-20",
    "American Academy of Ophthalmology — EyeWiki: Corneal Abrasion e Corneal Foreign Body (revisão 2024)",
    "Lim CH, Turner A, Lim BX — Patching for corneal abrasion. Cochrane Database Syst Rev 2016",
    "Ministério da Saúde — Cadernos de Atenção Básica nº 28, vol. II (2013): olho vermelho e trauma ocular"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
