// Blefarite e disfunção das glândulas de meibômio
registrarFicha({
  id: "blefarite",
  especialidade: "oftalmo-otorrino",
  caminho: "ubs",
  publico: "ambos",
  formato: "curto",
  titulo: "Blefarite (inflamação crônica das pálpebras)",
  resumo: "Inflamação crônica e recorrente da borda das pálpebras: vermelhidão, crostas e escamas na base dos cílios, ardor, coceira, sensação de areia e olho seco, pior ao acordar. Associa-se a dermatite seborreica, rosácea e Demodex. Não tem cura definitiva: controle com higiene palpebral diária.",
  palavrasChave: "blefarite palpebra borda crostas escamas cilios ardor coceira olho seco meibomio meibomite disfuncao glandulas rosacea dermatite seborreica demodex higiene palpebral compressa morna xampu infantil tobramicina pomada doxiciclina azitromicina lagrima artificial",
  alarmes: [
    "Perda de cílios localizada, ulceração ou espessamento de uma só pálpebra que não melhora (suspeita de tumor palpebral)",
    "Dor ocular, fotofobia, baixa visual ou mancha na córnea (ceratite)",
    "Edema palpebral difuso com febre (celulite)",
    "Olho vermelho intenso com secreção purulenta (conjuntivite bacteriana associada)"
  ],
  conduta: [
    "Explicar que é crônica e que o controle depende da rotina diária",
    "Compressa morna sobre as pálpebras fechadas por 5–10 min, 1–2×/dia, seguida de massagem suave da borda (amolece a secreção das glândulas)",
    "Higiene da borda palpebral 1–2×/dia com cotonete ou gaze e xampu neutro infantil diluído em água morna (ou lenço/espuma de limpeza palpebral)",
    "Lágrima artificial 4×/dia se olho seco associado",
    "Pomada antibiótica na borda palpebral à noite por 1–2 semanas se crostas abundantes ou componente estafilocócico",
    "Casos moderados a graves, rosácea ou disfunção meibomiana importante: doxiciclina oral em dose baixa por 6–12 semanas (adulto); alternativa: azitromicina oral",
    "Tratar dermatite seborreica do couro cabeludo e sobrancelhas; controlar rosácea",
    "Suspender maquiagem dos olhos durante a crise"
  ],
  exames: [
    "Diagnóstico clínico; não pedir exames de rotina"
  ],
  diferenciais: [
    "Conjuntivite alérgica ou bacteriana",
    "Olho seco",
    "Hordéolo / calázio (nódulo)",
    "Pediculose dos cílios (lêndeas aderidas)",
    "Carcinoma basocelular ou sebáceo (lesão unilateral persistente, perda de cílios)"
  ],
  tratamento: [
    {
      droga: "Tobramicina 0,3% pomada oftálmica",
      linha: "l1",
      dose: "Pequena quantidade na borda palpebral",
      via: "Tópica palpebral",
      intervalo: "1 vez à noite (até 2×/dia)",
      duracao: "1 a 2 semanas",
      monitorizacao: "Melhora das crostas",
      contraindicacoes: "Alergia a aminoglicosídeo",
      ajustes: "Alternativa: pomada de oxitetraciclina + polimixina B ou eritromicina oftálmica"
    },
    {
      droga: "Doxiciclina",
      linha: "alt",
      dose: "50 a 100 mg",
      via: "VO",
      intervalo: "1 vez ao dia",
      duracao: "6 a 12 semanas",
      monitorizacao: "Fotossensibilidade, esofagite (tomar com água, sentado)",
      contraindicacoes: "Gestação, amamentação, criança < 8 anos",
      ajustes: "Adulto com disfunção meibomiana/rosácea ocular. Criança ou gestante: azitromicina (adulto 500 mg no 1º dia e 250 mg do 2º ao 5º dia; criança 10 mg/kg no 1º dia e 5 mg/kg do 2º ao 5º)"
    },
    {
      droga: "Lágrima artificial (carmelose 0,5%)",
      linha: "adj",
      dose: "1 gota",
      via: "Ocular",
      intervalo: "4 vezes ao dia",
      duracao: "Contínuo, se necessário",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Sem conservante se usar > 4×/dia"
    },
    {
      droga: "Colírio de corticoide por conta própria",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Só com oftalmologista (risco de glaucoma, catarata e infecção)"
    }
  ],
  prescricao: {
    ambulatorial: "BLEFARITE — ADULTO E CRIANÇA\nORIENTAÇÕES / USO EXTERNO\n1. Compressa morna sobre as pálpebras fechadas por 5 a 10 minutos, 2 vezes ao dia, seguida de massagem suave.\n2. Limpeza da borda das pálpebras com cotonete e xampu neutro infantil diluído em água morna (1 gota em meio copo), 2 vezes ao dia — manter todos os dias, mesmo após melhorar.\nUSO OFTÁLMICO\n3. Tobramicina 0,3% pomada oftálmica ----------------- 1 bisnaga\n   Aplicar pequena quantidade na borda das pálpebras à noite por 14 dias.\n4. Lágrima artificial (carmelose 0,5%) colírio -------- 1 frasco\n   Pingar 1 gota em cada olho 4 vezes ao dia se ardor ou sensação de areia.\n\nSE DISFUNÇÃO DAS GLÂNDULAS / ROSÁCEA (ADULTO, NÃO GESTANTE)\nUSO ORAL\n5. Doxiciclina 100 mg -------------------------------- 42 comprimidos\n   Tomar 1 comprimido ao dia, com água e sentado, por 6 semanas. Evitar sol forte."
  },
  orientacoesRetorno: [
    "A blefarite volta se a limpeza for interrompida: fazer todos os dias, como escovar os dentes",
    "Evitar maquiagem nos olhos durante a crise e trocar os produtos antigos",
    "Lavar o couro cabeludo e sobrancelhas se houver caspa",
    "Retornar se não melhorar em 4–6 semanas ou se aparecer dor, piora da visão ou caroço que não some"
  ],
  encaminhar: [
    "Oftalmologia eletiva: sem melhora após 6–8 semanas de tratamento correto, comprometimento da córnea, lesão palpebral suspeita",
    "Oftalmologia no mesmo dia: dor intensa, baixa visual ou lesão na córnea"
  ],
  relacionadas: ["hordeolo", "conjuntivite", "dacriocistite"],
  fontes: [
    "American Academy of Ophthalmology — Blepharitis Preferred Practice Pattern (2023)",
    "Tear Film & Ocular Surface Society — International Workshop on Meibomian Gland Dysfunction (2011) e DEWS II (2017)",
    "Ministério da Saúde — RENAME 2024"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
