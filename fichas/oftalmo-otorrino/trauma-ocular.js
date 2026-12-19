// Trauma ocular: contuso, hifema, globo aberto, fratura de órbita
registrarFicha({
  id: "trauma-ocular",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "ambos",
  formato: "curto",
  titulo: "Trauma ocular: hifema, globo aberto e fratura de órbita",
  resumo: "Soco, bola, objeto pontiagudo, queda ou acidente atingindo o olho. Decidir rápido se há globo aberto (perfuração ou ruptura), hifema (sangue na câmara anterior), fratura de órbita ou hematoma retrobulbar com síndrome compartimental — todos exigem oftalmologia no mesmo dia.",
  palavrasChave: "trauma ocular olho soco murro bola hifema globo aberto perfuracao ruptura ocular pupila em gota seidel fratura de orbita blow out assoalho diplopia enfisema hematoma retrobulbar sindrome compartimental orbitaria cantotomia protetor rigido",
  critico: {
    tempo: "Globo aberto: proteger, jejum, não comprimir",
    texto: "Suspeita de globo aberto: protetor rígido (copinho) sem apoiar no olho, não pingar nada, não medir pressão, não retirar objeto cravado, jejum, antiemético, analgesia, antitetânica, TC de órbitas sem contraste e oftalmologia de urgência. Proptose tensa + baixa visual após trauma = hematoma retrobulbar → cantotomia lateral em até 1–2 h."
  },
  alarmes: [
    "Globo aberto: pupila em gota ou irregular, câmara anterior rasa ou muito profunda, conteúdo escuro exteriorizado, Seidel positivo, hemorragia subconjuntival extensa (360°) com edema, baixa visual grave",
    "Hematoma retrobulbar: proptose tensa, dor intensa, olho 'duro', baixa visual, defeito pupilar aferente, oftalmoplegia",
    "Hifema (nível de sangue atrás da córnea), especialmente em anemia falciforme ou anticoagulados (risco de ressangramento e glaucoma)",
    "Fratura de órbita com músculo preso: diplopia ao olhar para cima, dor ao movimentar, bradicardia/náuseas (reflexo oculocardíaco — criança: fratura 'em alçapão')",
    "Laceração palpebral na margem ou no canto interno (via lacrimal)",
    "Flashes, moscas volantes ou sombra no campo visual (descolamento de retina)"
  ],
  conduta: [
    "Seguir o ABCDE do trauma; o olho vem depois das lesões que ameaçam a vida",
    "Acuidade visual de cada olho (mesmo que só contar dedos ou percepção de luz), pupilas e defeito pupilar aferente, motilidade ocular, palpação do rebordo orbitário",
    "Suspeita de globo aberto: protetor rígido, cabeceira 30°, jejum, ondansetrona (evitar vômito e Valsalva), analgesia IV, antitetânica, TC de órbitas sem contraste (não fazer RM se metal); antibiótico sistêmico na chegada à referência (protocolos com vancomicina + ceftazidima IV ou fluoroquinolona) — oftalmologia de urgência",
    "Hifema: repouso relativo com cabeceira a 30–45°, protetor rígido, analgesia com paracetamol/dipirona (evitar AAS e AINE), antiemético; oftalmologia no mesmo dia (medir PIO); triagem para anemia falciforme em pacientes de risco",
    "Hematoma retrobulbar com baixa visual: cantotomia e cantólise lateral imediatas por quem souber fazer (não esperar TC); acetazolamida e manitol enquanto prepara",
    "Fratura de órbita sem encarceramento: TC de face/órbitas, não assoar o nariz (enfisema), gelo nas primeiras 48 h, descongestionante; cirurgia eletiva conforme buco-maxilo/oftalmo. Encarceramento (especialmente criança) = cirurgia urgente",
    "Trauma contuso sem sinais de alarme: compressa fria, analgesia, fluoresceína para abrasão; oftalmologia em 24–72 h para fundo de olho dilatado (descolamento de retina)",
    "Laceração palpebral superficial fora da margem: sutura simples; margem, canto interno ou perda de tecido → oftalmologia"
  ],
  exames: [
    "TC de órbitas e face sem contraste, cortes finos: suspeita de globo aberto, corpo estranho intraocular ou fratura",
    "NÃO fazer RM se possibilidade de corpo estranho metálico",
    "Coagulograma se anticoagulado; triagem para hemoglobina S se hifema em paciente de risco",
    "Não fazer ultrassom ocular se suspeita de globo aberto"
  ],
  diferenciais: [
    "Hemorragia subconjuntival isolada (sem outros achados) — benigna",
    "Abrasão de córnea",
    "Irite traumática (dor e fotofobia 1–3 dias após)",
    "Descolamento de retina, hemorragia vítrea, neuropatia óptica traumática"
  ],
  tratamento: [
    {
      droga: "Ondansetrona",
      linha: "l1",
      dose: "Adulto: 4–8 mg. Criança: 0,1–0,15 mg/kg (máx. 4 mg)",
      via: "IV",
      intervalo: "8/8 h se necessário",
      duracao: "—",
      monitorizacao: "QT",
      contraindicacoes: "QT longo",
      ajustes: "Evitar vômito (aumenta a pressão no olho aberto)"
    },
    {
      droga: "Dipirona ou paracetamol",
      linha: "l1",
      dose: "Dipirona adulto 1 g; criança 15–25 mg/kg. Paracetamol adulto 750 mg–1 g; criança 15 mg/kg",
      via: "IV ou VO",
      intervalo: "6/6 h",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "Alergia",
      ajustes: "No hifema, evitar AAS e anti-inflamatórios (risco de ressangramento). Morfina se dor intensa"
    },
    {
      droga: "Profilaxia antitetânica",
      linha: "l1",
      dose: "Conforme situação vacinal",
      via: "IM",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Ver ficha tetano-profilaxia"
    },
    {
      droga: "Colírios ou pomadas no olho com suspeita de globo aberto",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Não pingar nada nem comprimir; não remover objeto cravado"
    }
  ],
  prescricao: {
    hospitalar: "SUSPEITA DE GLOBO OCULAR ABERTO — ADULTO\n1. Dieta zero. Cabeceira elevada a 30°.\n2. Protetor ocular rígido no olho ______ (sem curativo compressivo). Não pingar colírios.\n3. Ondansetrona 4 mg IV de 8/8 h (prevenir vômitos).\n4. Dipirona 1 g IV de 6/6 h; morfina 2–4 mg IV se dor intensa.\n5. Profilaxia antitetânica conforme carteira vacinal.\n6. TC de órbitas sem contraste.\n7. Oftalmologia de urgência (antibiótico sistêmico conforme protocolo do serviço de referência).\n\nHIFEMA — ADULTO\n1. Repouso relativo com cabeceira a 30–45°; protetor rígido.\n2. Dipirona 1 g VO/IV de 6/6 h se dor. Não usar AAS nem anti-inflamatório.\n3. Ondansetrona 4 mg se náuseas.\n4. Oftalmologia no mesmo dia (pressão intraocular)."
  },
  orientacoesRetorno: [
    "Não esfregar nem apertar o olho; não assoar o nariz se fratura de órbita",
    "Evitar esforço físico e abaixar a cabeça nos primeiros dias se hifema",
    "Voltar imediatamente se a visão piorar, a dor aumentar, aparecer sombra/cortina, flashes ou muitas 'moscas' na visão",
    "Comparecer ao oftalmologista no prazo indicado mesmo se melhorar (lesões de retina podem aparecer depois)",
    "Usar óculos de proteção no trabalho e em esportes com bola/raquete"
  ],
  encaminhar: [
    "Oftalmologia de urgência: globo aberto, hifema, hematoma retrobulbar, corpo estranho intraocular, baixa visual, laceração da margem palpebral ou via lacrimal",
    "Cirurgia buco-maxilo-facial/oftalmo: fratura de órbita (urgente se encarceramento muscular)",
    "Oftalmologia em 24–72 h: trauma contuso sem alarmes (fundo de olho dilatado)"
  ],
  relacionadas: ["corpo-estranho-ocular", "queimadura-quimica-ocular", "hemorragia-subconjuntival", "tetano-profilaxia"],
  fontes: [
    "American Academy of Ophthalmology — EyeWiki: Open Globe Injury, Traumatic Hyphema e Orbital Floor Fracture (revisão 2024)",
    "American College of Surgeons — ATLS, 10ª ed. (2018): trauma ocular",
    "Gerstenblith AT, Rabinowitz MP — The Wills Eye Manual, 8ª ed. (2022): trauma",
    "Ministério da Saúde — Cadernos de Atenção Básica nº 28, vol. II (2013)"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
