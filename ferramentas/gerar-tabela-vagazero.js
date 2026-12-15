// Gera docs/VAGA-ZERO-TABELA-MEDICAMENTOS.md a partir de js/vagazero/tabela-medicamentos.js
// (a tabela fixa de onde saem TODAS as doses do plano de transporte), para revisão linha a linha.
// Uso: node ferramentas/gerar-tabela-vagazero.js
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");
const { VZT_MEDICAMENTOS, VZT_MEDS_CRONICOS } = require(path.join(raiz, "js/vagazero/tabela-medicamentos.js"));
const n = x => String(x).replace(".", ",");
const cel = s => String(s ?? "—").replace(/\|/g, "/").replace(/\n/g, " ");
const dose = r => !r ? "—" : r.fixa != null ? `${n(r.fixa)} ${r.unidade} (fixa)` : `${n(r.porKg)} ${r.unidade.includes("/kg") ? r.unidade : r.unidade + "/kg"}${r.faixa ? ` (faixa ${n(r.faixa[0])}–${n(r.faixa[1])})` : ""}${r.min ? `; mín. ${n(r.min)} ${r.unidade}` : ""}`;

const L = [];
L.push("# Vaga Zero — Tabela fixa de medicamentos para transporte", "");
L.push("**Regra:** todas as doses do plano de transporte saem desta tabela (`js/vagazero/tabela-medicamentos.js`). O sistema só **escolhe** as linhas que se aplicam ao caso e faz a conta. Nenhuma dose é escrita livremente.", "");
L.push("Este arquivo é gerado automaticamente (`node ferramentas/gerar-tabela-vagazero.js`). Para corrigir uma dose, edite o `.js` e gere de novo.", "");
L.push("## Regras de cálculo", "");
L.push("- **Menor de 18 anos:** dose por kg × peso indicado, **limitada à dose máxima** (= dose de adulto). Ex.: 12 anos, 65 kg → nunca passa da dose de adulto.");
L.push("- **18 anos ou mais:** dose de adulto (fixa) ou por kg com o mesmo teto.");
L.push("- **Peso a usar:** a coluna \"Peso\" diz qual (real, ideal ou ajustado). Só faz diferença no obeso (peso real ≥ 120% do ideal, ou obesidade relatada).");
L.push("  - Peso ideal em < 18 anos sem altura: peso esperado para a idade (APLS: 0,5 × meses + 4 no 1º ano; 2 × idade + 8 de 1 a 5 anos; 3 × idade + 7 de 6 a 12 anos). Com altura: IMC do percentil 50 para a idade × altura². Adulto: Devine.");
L.push("  - Peso ajustado = ideal + 0,4 × (real − ideal).");
L.push("- **Volume aspirado** arredondado ao que a seringa mede: < 1 mL → 0,05 mL (seringa de 1 mL); 1–3 mL → 0,1 mL; 3–10 mL → 0,2 mL; 10–20 mL → 0,5 mL; acima → 1 mL. A dose exibida é recalculada após o arredondamento.");
L.push("- **Infusão:** mL/h = dose × peso (× 60 se por minuto) ÷ concentração da solução-padrão.");
L.push("- **Bloqueios:** alergia registrada, contraindicação ativa (ex.: manitol na hipotensão) e ácido tranexâmico após 3 h tiram o remédio da lista e mostram o motivo.", "");
L.push("## Tabela", "");
L.push("| Medicamento | Uso / indicação | Apresentação | Tipo | Peso | Dose pediátrica | Dose adulta | Dose máxima | Diluição / solução | Via e velocidade | Contraindicações | Interações | Fonte |");
L.push("|---|---|---|---|---|---|---|---|---|---|---|---|---|");
for (const m of VZT_MEDICAMENTOS) for (const u of m.usos) {
  const unMax = (u.ped && u.ped.unidade) || "";
  L.push(`| ${cel(m.nome)} | ${cel(u.indicacao)} | ${cel(m.apresentacao.rotulo)} | ${u.tipo} | ${u.peso} | ${cel(dose(u.ped))} | ${cel(dose(u.adulto))} | ${u.max != null ? `${n(u.max)} ${unMax}` : "titulável"} | ${cel(u.solucao ? `${u.solucao.texto} (${n(u.solucao.conc)} ${u.solucao.unidade || "mcg/mL"})` : u.preparo ? u.preparo.texto : "—")} | ${cel([u.via, u.velocidade, u.repetir && "Repetir: " + u.repetir].filter(Boolean).join(". "))} | ${cel((m.contraindicacoes || []).join("; ") || "—")} | ${cel((m.interacoes || []).map(i => `${i.chaves.join("/")}: ${i.alerta}`).join(" ") || "—")} | ${cel(u.fonte)} |`);
}
L.push("", "## Remédios de uso contínuo que geram alerta", "");
L.push("| Remédio | Alertas | Fonte |", "|---|---|---|");
for (const c of VZT_MEDS_CRONICOS) L.push(`| ${cel(c.nome)} (${c.chaves.join(", ")}) | ${cel(c.alertas.join(" • "))} | ${cel(c.fonte)} |`);
L.push("", "## Como o sistema escolhe as linhas", "");
L.push("- **Choque** (PAS abaixo do limite PALS para a idade, ou taquicardia com índice de choque alto): cristaloide em bolus e noradrenalina pronta (não sair sem); sangue e adrenalina (ter à mão).");
L.push("- **Glasgow ≤ 12, choque, síndrome de Down ou indicação de IOT:** kit de sequência rápida (cetamina + rocurônio no \"não sair sem\" se Glasgow ≤ 12 ou IOT indicada); succinilcolina, etomidato, atropina (< 18 anos) e sedação pós-IOT à mão.");
L.push("- **TCE com Glasgow ≤ 12:** salina 3% (não sair sem); manitol só com PA normal (bloqueado na hipotensão).");
L.push("- **TCE, convulsão ou epilepsia:** midazolam (não sair sem); levetiracetam, fenitoína e diazepam à mão (levetiracetam preferido com carbamazepina).");
L.push("- **Trauma com choque, sangramento ou TCE moderado/grave:** ácido tranexâmico, só até 3 h do trauma.");
L.push("- **Trauma/dor:** fentanil (0,5 mcg/kg no choque); dipirona e morfina bloqueadas na hipotensão.");
L.push("- **TCE, trauma ou vômito:** ondansetrona, com alerta de QT se houver risperidona/fluoxetina.");
L.push("- **Autismo, agitação ou TCE:** midazolam e cetamina para agitação à mão; haloperidol desaconselhado se houver droga que prolonga o QT.");
L.push("- **Fratura/ferimento:** cefazolina à mão. **Sempre:** glicose 10%, adrenalina e amiodarona para PCR.");
fs.mkdirSync(path.join(raiz, "docs"), { recursive: true });
fs.writeFileSync(path.join(raiz, "docs/VAGA-ZERO-TABELA-MEDICAMENTOS.md"), L.join("\n") + "\n");
console.log(`docs/VAGA-ZERO-TABELA-MEDICAMENTOS.md: ${VZT_MEDICAMENTOS.length} medicamentos, ${VZT_MEDICAMENTOS.reduce((a, m) => a + m.usos.length, 0)} linhas.`);
