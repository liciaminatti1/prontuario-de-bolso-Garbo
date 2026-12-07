// Carrinho de emergência: composição e conferência
registrarFicha({
  id: "carrinho-emergencia",
  especialidade: "procedimentos",
  caminho: "ps",
  publico: "ambos",
  formato: "procedimento",
  titulo: "Carrinho de emergência: composição, organização e conferência",
  resumo: "Itens mínimos do carrinho de emergência (via aérea, ventilação, circulação, medicamentos e materiais pediátricos), organização por gavetas, teste do desfibrilador e rotina de conferência diária, após cada uso e de validades.",
  palavrasChave: "carrinho de emergencia carrinho de parada crash cart conferencia diaria checklist lacre gavetas desfibrilador teste materiais de emergencia medicamentos de emergencia adrenalina amiodarona atropina via aerea laringoscopio tubo orotraqueal bougie mascara laringea ambu reposicao validade organizacao",
  critico: {
    tempo: "Conferir todo dia e após uso",
    texto: "Carrinho incompleto ou desfibrilador sem teste custa minutos na PCR. Conferir diariamente (lacre e desfibrilador), repor e conferir tudo logo após cada uso, e revisar validades mensalmente."
  },
  alarmes: [
    "Lacre rompido sem registro de uso: conferir o carrinho inteiro antes de liberar",
    "Desfibrilador que não passa no teste ou bateria fraca: substituir e avisar a engenharia clínica",
    "Falta de item crítico (adrenalina, BVM, laringoscópio com luz, aspirador): repor imediatamente; não deixar para o próximo plantão",
    "Medicamento vencido ou com aparência alterada: retirar e repor"
  ],
  indicacoes: [
    "Conferência diária (início do plantão ou conforme protocolo da unidade)",
    "Conferência completa e reposição imediatamente após cada uso",
    "Revisão mensal de validades e de todo o conteúdo",
    "Treinamento da equipe e simulações"
  ],
  contraindicacoes: [
    "Não se aplica: o carrinho nunca deve ficar incompleto, trancado sem chave acessível ou com o desfibrilador desligado da tomada"
  ],
  materiais: [
    "Topo: monitor/desfibrilador (com pás adultas e pediátricas ou eletrodos adesivos), gel condutor, eletrodos de monitorização, tábua de RCP",
    "Via aérea: laringoscópio com lâminas curvas e retas (0–4) e pilhas/lâmpadas de reserva; tubos orotraqueais 2,5–8,5; fio-guia e bougie",
    "Via aérea: cânulas orofaríngeas (Guedel) e nasofaríngeas de vários tamanhos; máscaras laríngeas; fixador de tubo; seringa de 10–20 mL; capnógrafo ou detector de CO₂",
    "Ventilação: bolsas-válvula-máscara adulto, pediátrica e neonatal com reservatório; máscaras de vários tamanhos; extensão de O₂; cilindro de O₂ cheio",
    "Aspiração: sonda rígida (Yankauer) e sondas flexíveis 6–14 Fr; aspirador testado",
    "Circulação: cateteres venosos 14–24 G, agulha intraóssea, equipos, torneirinhas, seringas 1–20 mL, agulhas, garrote, esparadrapo, curativo",
    "Soluções: SF 0,9% e Ringer lactato 500–1.000 mL, SG 5%, água destilada",
    "Medicamentos (conforme padronização local): adrenalina 1 mg/mL; amiodarona 50 mg/mL; atropina; adenosina 3 mg/mL; lidocaína 2% sem vasoconstritor; sulfato de magnésio 50%; gluconato de cálcio 10%; bicarbonato de sódio 8,4%; glicose 50%",
    "Medicamentos (cont.): naloxona; flumazenil; midazolam e diazepam; cetamina/etomidato; succinilcolina e rocurônio; noradrenalina; dobutamina; furosemida; hidrocortisona; nitroglicerina IV",
    "Pediatria: fita de Broselow ou tabela de doses por peso, materiais em tamanhos infantis",
    "EPI: luvas, máscaras, óculos, aventais",
    "Impressos: checklist do carrinho, folha de registro de PCR, tabelas de diluição"
  ],
  checagemAntes: [
    "Carrinho no local definido, desbloqueado e com acesso livre",
    "Desfibrilador ligado à tomada, carregado, com papel e teste do dia realizado (choque de teste conforme fabricante)",
    "Lacre íntegro e número conferido com o registro",
    "Cilindro de O₂ com carga suficiente; aspirador funcionando"
  ],
  passos: [
    { etapa: "Conferência diária", itens: [
      "Testar o desfibrilador (autoteste ou descarga de teste) e registrar",
      "Conferir lacre (número) e itens do topo: tábua, gel, eletrodos, pás",
      "Conferir O₂ e aspirador; laringoscópio com luz forte",
      "Assinar o checklist diário"
    ] },
    { etapa: "Após cada uso", itens: [
      "Repor todos os itens usados conforme a lista padronizada da unidade",
      "Conferir gaveta por gaveta contra o checklist (quantidade e validade)",
      "Limpar e desinfetar o carrinho, o laringoscópio e o monitor",
      "Novo lacre, registrar o número, a data e o responsável"
    ] },
    { etapa: "Revisão mensal", itens: [
      "Conferir validade de todos os medicamentos e materiais estéreis; trocar os que vencem no mês seguinte",
      "Verificar integridade das embalagens e das lâmpadas/pilhas",
      "Atualizar tabelas de doses e diluições"
    ] },
    { etapa: "Organização (sugestão por gavetas)", itens: [
      "Gaveta 1: medicamentos da PCR (adrenalina, amiodarona, atropina, adenosina, lidocaína) separados dos demais",
      "Gaveta 2: outros medicamentos de emergência (sedação, bloqueio neuromuscular, antídotos, vasopressores)",
      "Gaveta 3: via aérea (laringoscópio, tubos, guias, cânulas, máscaras laríngeas)",
      "Gaveta 4: acesso vascular, seringas, equipos e soluções",
      "Gaveta 5: materiais pediátricos e neonatais; laterais: BVM, aspiração, tábua"
    ] }
  ],
  conferirDepois: [
    "Checklist assinado com data, hora e responsável",
    "Lacre novo registrado",
    "Desfibrilador conectado à tomada",
    "Itens em falta comunicados à farmácia/almoxarifado e registrados"
  ],
  complicacoes: [
    "Item faltando durante a PCR: pedir à equipe que traga de outra unidade e registrar a falha para análise (evento adverso)",
    "Desfibrilador falha: usar DEA ou outro aparelho; acionar engenharia clínica",
    "Medicamento trocado de lugar ou com concentração diferente: risco de erro — padronizar e identificar as gavetas"
  ],
  documentacao: "Conferência do carrinho de emergência — [data/hora], setor [ ]: desfibrilador testado [sim/não, resultado], lacre nº [ ] [íntegro/rompido], O₂ [carga], aspirador [ok]. Itens repostos: [ ]. Vencimentos trocados: [ ]. Pendências: [ ]. Responsável: [nome, COREN/CRM].",
  orientacoesRetorno: [
    "Toda a equipe deve saber onde está o carrinho e como abrir o lacre rapidamente",
    "Treinar a localização dos itens em simulações periódicas"
  ],
  relacionadas: ["pcr-adulto", "pcr-pediatrica", "desfibrilacao-cardioversao", "sequencia-rapida-intubacao", "via-aerea-basica", "seguranca-paciente"],
  fontes: ["AHA — Guidelines for CPR and ECC (2020) e atualização 2025", "ANVISA — RDC 7/2010 (UTI) e RDC 63/2011 (boas práticas em serviços de saúde)", "COFEN/COREN-SP — Parecer e orientações sobre carrinho de emergência", "Sociedade Brasileira de Cardiologia — Diretriz de RCP e cuidados cardiovasculares de emergência (2019)"],
  revisao: "2026-12-07",
  versao: "1.0"
});
