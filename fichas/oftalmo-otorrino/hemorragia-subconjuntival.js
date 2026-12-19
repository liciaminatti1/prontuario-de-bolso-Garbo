// Hemorragia subconjuntival (hiposfagma)
registrarFicha({
  id: "hemorragia-subconjuntival",
  especialidade: "oftalmo-otorrino",
  caminho: "ubs",
  publico: "ambos",
  formato: "curto",
  titulo: "Hemorragia subconjuntival (mancha de sangue no olho)",
  resumo: "Mancha vermelho-vivo bem delimitada na parte branca do olho, sem dor, sem secreção e sem alteração da visão. Causas: tosse, vômito, esforço, coçar o olho, lente de contato, hipertensão, anticoagulantes. É benigna e some sozinha em 1–3 semanas.",
  palavrasChave: "hemorragia subconjuntival hiposfagma mancha vermelha olho sangue no olho esforco tosse hipertensao anticoagulante varfarina inr lagrima artificial",
  alarmes: [
    "Trauma importante, especialmente hemorragia em 360° com edema (pode esconder ruptura do globo)",
    "Dor, baixa visual, fotofobia ou secreção (não é hemorragia subconjuntival isolada)",
    "Episódios repetidos ou outros sangramentos (gengiva, nariz, hematomas) — investigar coagulopatia",
    "Usuário de varfarina (medir INR)",
    "PA muito elevada com sintomas (cefaleia, alteração visual)",
    "Recém-nascido: comum após o parto; lactente sem história de parto recente — pensar em trauma (violência)"
  ],
  conduta: [
    "Confirmar o diagnóstico: mancha plana de sangue, limites nítidos, córnea transparente, visão e pupilas normais",
    "Medir a PA; perguntar sobre anticoagulante, antiagregante, trauma, tosse/vômitos, sangramentos",
    "Tranquilizar: não ameaça a visão; pode aumentar nos primeiros 1–2 dias e muda de cor (amarelado) ao reabsorver",
    "Lágrima artificial se sensação de areia; não precisa de colírio antibiótico nem de corticoide",
    "Varfarina: INR; se dentro da faixa, manter o anticoagulante",
    "Recorrente sem causa aparente: hemograma com plaquetas e coagulograma"
  ],
  exames: [
    "Nenhum no episódio isolado típico",
    "INR se usa varfarina; hemograma, plaquetas e coagulograma se recorrente ou outros sangramentos"
  ],
  diferenciais: [
    "Conjuntivite (hiperemia difusa, secreção)",
    "Trauma com globo aberto (hemorragia em 360°, baixa visual)",
    "Episclerite (hiperemia setorial, vasos dilatados, leve desconforto)",
    "Sarcoma de Kaposi conjuntival (lesão elevada, persistente)"
  ],
  prescricao: {
    ambulatorial: "HEMORRAGIA SUBCONJUNTIVAL — ADULTO E CRIANÇA\nUSO OFTÁLMICO (se desconforto)\n1. Lágrima artificial (carmelose 0,5%) colírio -------- 1 frasco\n   Pingar 1 gota no olho afetado 4 vezes ao dia por 7 dias, se sensação de areia.\n\nA mancha some sozinha em 1 a 3 semanas. Não precisa de outro colírio."
  },
  orientacoesRetorno: [
    "A mancha não afeta a visão e desaparece sozinha em 1 a 3 semanas; pode ficar amarelada antes de sumir",
    "Não coçar o olho",
    "Medir a pressão arterial regularmente se for hipertenso",
    "Voltar se aparecer dor, piora da visão, secreção, se a mancha voltar muitas vezes ou se tiver outros sangramentos"
  ],
  encaminhar: [
    "Oftalmologia no mesmo dia: trauma importante, hemorragia em 360° com edema, baixa visual ou dor",
    "Clínica/hematologia: episódios recorrentes ou sangramentos em outros locais"
  ],
  relacionadas: ["conjuntivite", "trauma-ocular"],
  fontes: [
    "Cronau H, Kankanala RR, Mauger T — Diagnosis and management of red eye in primary care. Am Fam Physician 2010;81(2):137-44",
    "American Academy of Ophthalmology — EyeWiki: Subconjunctival Hemorrhage (revisão 2024)",
    "Ministério da Saúde — Cadernos de Atenção Básica nº 28, vol. II (2013): olho vermelho"
  ],
  revisao: "2026-12-19",
  versao: "1.0"
});
