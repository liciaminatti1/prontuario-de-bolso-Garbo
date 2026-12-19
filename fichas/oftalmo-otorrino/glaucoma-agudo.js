// Glaucoma agudo de ângulo fechado (crise)
registrarFicha({
  id: "glaucoma-agudo",
  especialidade: "oftalmo-otorrino",
  caminho: "ps",
  publico: "adulto",
  formato: "curto",
  titulo: "Glaucoma agudo de ângulo fechado (crise de glaucoma)",
  resumo: "Dor ocular intensa súbita, visão embaçada com halos coloridos, olho vermelho, pupila em médio-midríase pouco reativa, córnea turva e olho duro à palpação; frequentemente cefaleia, náuseas e vômitos. Mais comum em mulheres, > 50 anos, hipermetropes e asiáticos; pode ser desencadeado por escuro, colírio midriático ou fármacos anticolinérgicos. Risco de cegueira em horas.",
  palavrasChave: "glaucoma agudo angulo fechado crise glaucomatosa olho vermelho doloroso halos pupila midriase midriatica olho duro pressao intraocular pio acetazolamida timolol pilocarpina manitol brimonidina iridotomia laser cefaleia vomito",
  critico: {
    tempo: "Baixar a pressão já + oftalmologia em horas",
    texto: "Suspeita clínica basta para tratar: acetazolamida + timolol + brimonidina já; pilocarpina após cerca de 1 h; manitol IV se não melhorar. O tratamento definitivo é a iridotomia a laser pelo oftalmologista no mesmo dia (e no outro olho, preventiva)."
  },
  alarmes: [
    "Baixa visual importante ou percepção só de luz",
    "Dor e pressão que não cedem em 1 h de tratamento clínico",
    "Episódio no outro olho (risco de até 50% sem iridotomia)",
    "Crise desencadeada por medicamento: suspender anticolinérgico, simpaticomimético, topiramato ou sulfonamida",
    "Vômitos intensos com desidratação ou distúrbio eletrolítico (cuidado com acetazolamida e manitol)"
  ],
  conduta: [
    "Reconhecer: olho vermelho doloroso + visão turva + halos + pupila médio-midriática fixa + córnea embaçada + olho duro. Medir a PIO com tonômetro se houver (em geral > 40 mmHg)",
    "Suspender a causa: colírio midriático, anti-histamínicos, tricíclicos, anticolinérgicos, topiramato (este causa fechamento bilateral; tratamento diferente — suspender e oftalmologia)",
    "Iniciar AO MESMO TEMPO: acetazolamida 500 mg VO ou IV, timolol 0,5% 1 gota e brimonidina 0,2% 1 gota no olho afetado",
    "Após cerca de 1 h (quando a PIO começa a cair): pilocarpina 1–2% 1 gota, repetir em 15 min; depois de 6/6 h. Não usar em olho operado de catarata com lente ou em crise por topiramato",
    "Se não houver melhora em 1 h ou PIO muito alta: manitol 20% 1–2 g/kg IV em 30–45 min (cuidado com IC e IR)",
    "Analgesia (dipirona, opioide se necessário) e antiemético (ondansetrona ou metoclopramida); paciente deitado de barriga para cima",
    "Encaminhar ao oftalmologista no mesmo dia para iridotomia a laser (e iridotomia preventiva no outro olho)"
  ],
  exames: [
    "Diagnóstico clínico; tonometria se disponível",
    "Eletrólitos e função renal antes de repetir acetazolamida e antes do manitol (risco de hipocalemia e acidose)",
    "Glicemia em diabético"
  ],
  diferenciais: [
    "Uveíte anterior (pupila MIÓTICA, dor menor, PIO normal ou baixa)",
    "Ceratite / úlcera de córnea (lesão na córnea com fluoresceína)",
    "Conjuntivite (sem dor intensa nem baixa visual)",
    "Enxaqueca, cefaleia em salvas, hemorragia subaracnóidea, arterite temporal",
    "Abdome agudo (vômitos com dor abdominal 'mascaram' a dor ocular no idoso)",
    "Glaucoma neovascular (diabético, oclusão venosa)"
  ],
  tratamento: [
    {
      droga: "Acetazolamida",
      linha: "l1",
      dose: "500 mg dose inicial; depois 250 mg",
      via: "VO (ou IV)",
      intervalo: "Depois da dose inicial: 6/6 h",
      duracao: "Até o tratamento definitivo",
      monitorizacao: "Potássio, bicarbonato, função renal; parestesias",
      contraindicacoes: "Alergia grave a sulfonamida, insuficiência renal grave, hipocalemia ou hiponatremia, cirrose (encefalopatia), anemia falciforme",
      ajustes: "Reduzir dose se ClCr 10–50 mL/min"
    },
    {
      droga: "Timolol 0,5% colírio",
      linha: "l1",
      dose: "1 gota no olho afetado",
      via: "Ocular",
      intervalo: "Dose única agora; depois 12/12 h",
      duracao: "Até o tratamento definitivo",
      monitorizacao: "FC e broncoespasmo",
      contraindicacoes: "Asma, DPOC grave, bradicardia, BAV 2º/3º grau, IC descompensada",
      ajustes: "Comprimir o canto interno do olho por 1–2 min após pingar (reduz absorção sistêmica)"
    },
    {
      droga: "Brimonidina 0,2% colírio",
      linha: "l1",
      dose: "1 gota no olho afetado",
      via: "Ocular",
      intervalo: "Dose única agora; depois 8/8 a 12/12 h",
      duracao: "Até o tratamento definitivo",
      monitorizacao: "Sonolência, hipotensão",
      contraindicacoes: "Criança < 2 anos; uso de IMAO",
      ajustes: "Alternativa: apraclonidina 1% se disponível"
    },
    {
      droga: "Pilocarpina 1–2% colírio",
      linha: "adj",
      dose: "1 gota no olho afetado",
      via: "Ocular",
      intervalo: "Começar ~1 h após as outras; repetir em 15 min; depois 6/6 h",
      duracao: "Até o tratamento definitivo",
      monitorizacao: "Cefaleia frontal, visão escura",
      contraindicacoes: "Olho pseudofácico (operado de catarata com lente), crise por topiramato/sulfonamida, uveíte",
      ajustes: "Com a PIO muito alta, o esfíncter da íris está isquêmico e não responde — por isso dar depois de reduzir a PIO"
    },
    {
      droga: "Manitol 20%",
      linha: "adj",
      dose: "1 a 2 g/kg (5 a 10 mL/kg)",
      via: "IV em 30–45 min",
      intervalo: "Dose única; repetir só com oftalmologista",
      duracao: "—",
      monitorizacao: "Diurese, PA, eletrólitos, sinais de congestão",
      contraindicacoes: "Insuficiência cardíaca, insuficiência renal anúrica, desidratação grave, edema pulmonar",
      ajustes: "Se não houver resposta em 1 h ao tratamento tópico + acetazolamida. Sondagem vesical ou acesso a banheiro (diurese intensa)"
    },
    {
      droga: "Colírio midriático (tropicamida, fenilefrina, ciclopentolato) ou anticolinérgico sistêmico",
      linha: "ci",
      dose: "—",
      via: "—",
      intervalo: "—",
      duracao: "—",
      monitorizacao: "—",
      contraindicacoes: "—",
      ajustes: "Desencadeiam e pioram a crise"
    }
  ],
  prescricao: {
    hospitalar: "CRISE DE GLAUCOMA AGUDO — ADULTO (olho afetado: ______)\n1. Repouso em decúbito dorsal.\n2. Acetazolamida 250 mg — 2 comprimidos VO agora (500 mg); depois 1 comprimido de 6/6 h.\n3. Timolol 0,5% colírio — 1 gota no olho afetado agora, depois de 12/12 h (comprimir o canto interno por 1 minuto).\n4. Brimonidina 0,2% colírio — 1 gota no olho afetado agora, depois de 12/12 h.\n5. Após 1 hora: pilocarpina 2% colírio — 1 gota no olho afetado, repetir em 15 minutos; depois de 6/6 h.\n6. Se não melhorar em 1 hora: manitol 20% ____ mL (1–2 g/kg = 5–10 mL/kg) IV em 30–45 minutos.\n7. Dipirona 1 g IV se dor.\n8. Ondansetrona 4 mg IV se náuseas ou vômitos.\n9. Oftalmologia de urgência (iridotomia a laser)."
  },
  orientacoesRetorno: [
    "É uma emergência: o tratamento definitivo (laser) precisa ser feito pelo oftalmologista no mesmo dia",
    "O outro olho também corre risco: fazer o laser preventivo nele",
    "Evitar remédios que dilatam a pupila (antialérgicos antigos, remédios para enjoo, para bexiga, alguns antidepressivos) até o laser — sempre avisar que teve crise de glaucoma",
    "Voltar imediatamente se a dor ou a visão turva voltarem em qualquer olho"
  ],
  encaminhar: [
    "Oftalmologia de urgência (no mesmo dia, em horas): toda suspeita",
    "Transferência sem atraso se não houver oftalmologista; iniciar o tratamento antes de transferir"
  ],
  relacionadas: ["conjuntivite", "uveite-anterior", "ceratite", "perda-visual-subita"],
  fontes: [
    "American Academy of Ophthalmology — Primary Angle-Closure Disease Preferred Practice Pattern (2020)",
    "European Glaucoma Society — Terminology and Guidelines for Glaucoma, 5ª ed. (2020)",
    "Sociedade Brasileira de Glaucoma — Consenso de glaucoma primário de ângulo fechado (2019)",
    "Ministério da Saúde — RENAME 2024"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
