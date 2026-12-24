# Licia Minatti · Prontuário de Bolso

Sistema web de raciocínio clínico rápido para **UBS / Atenção Primária** e **Pronto-Socorro / Emergência**.
Funciona no celular e no computador, pode ser instalado na tela inicial e continua funcionando sem internet depois do primeiro acesso.

Há dois formatos de ficha:

- **Completo** (condições graves ou complexas): **vista rápida** com meta de tempo crítica, sinais de alarme, primeira conduta, diagnósticos fatais a excluir, doses de 1ª linha e próxima decisão; e **ficha completa** em abas: Clínica · Exames (pedido pronto para copiar) · Tratamento · Prescrição · Conduta e retorno · Fontes.
- **Curto** (temas simples e referências): uma página com alarmes, conduta, prescrição pronta e orientações de retorno.

Toda ficha traz **prescrição ambulatorial e/ou hospitalar pronta para copiar** e **orientações de retorno**. Filtros: UBS/PS, adulto/criança e especialidade.

**Documentos** (botão no topo): atestado médico, declaração de comparecimento, receituário (importa a prescrição de qualquer ficha), prescrição hospitalar, admissão, evolução SOAP e passagem de caso (I-PASS/SBAR). Os dados do paciente não ficam salvos no aparelho; só nome, CRM e local do médico ficam lembrados no navegador.

> ⚠️ Material de apoio para profissionais de saúde. Não substitui julgamento clínico nem protocolos institucionais.
> Todo o conteúdo (doses, diluições, contraindicações) deve ser revisado por médico responsável antes do uso assistencial.

---

## Pré-natal

Menu **Pré-natal** (`#prenatal`), no modelo do SUS: **busca** em todo o material (síntese do curso Cuidado Pré-natal na APS — IFF/Fiocruz, com MS 2022, CAB 32 e Notas Técnicas; trechos `[COMPL]` a conferir), **idade gestacional e DPP** (DUM e/ou USG, regra de datação da ACOG), próxima consulta e **ações por IG**, **pedidos de exame por trimestre** e **receita de suplementação** prontos no Receituário, **estratificação de risco** interativa (MS 2022, absoluta) e o **guia** completo com as fichas relacionadas. Testes: `node ferramentas/testar-prenatal.js`.

## Receituário e pedidos

Menu **Receituário e pedidos** (`#receituario`): receita e solicitação de exames sobre o **timbrado original da médica** (`img/timbrado/receita.png` e `controle-especial.png`, montados a partir dos arquivos dela), preenchendo só os campos (Paciente, Data, via, título, itens e identificação do comprador), com **PDF gerado no aparelho** (jsPDF) e pré-visualização.

- Tipos: receita branca simples; controle especial em 2 vias (C1/C2/C4, retinoides, imunossupressores, antirretrovirais, antimicrobianos — com identificação do comprador e do fornecedor e validade); azul (Notificação B) e amarela (Notificação A) — gera a via de orientação ao paciente e um roteiro para transcrever no talonário oficial numerado, que continua obrigatório; prescrição eletrônica (assinatura ICP-Brasil); solicitação de exames. "Automático" separa os itens no receituário exigido por cada medicamento (campo `receita` da base).
- Preenchimento automático: prescrição copiada no app (botões Copiar ou seleção), texto colado, modelos da base de medicamentos, botão "Abrir no receituário" das fichas e seleção da aba Exames. Quantidade calculada pela posologia e escrita por extenso nos controlados.
- Dados do paciente só na memória da aba.
- Os **Documentos** (atestado, declaração, prescrição hospitalar, admissão, evolução, passagem de plantão, encaminhamento, transferência) também geram PDF no mesmo timbrado.
- Testes: `node ferramentas/validar-receituario.js`.

## Exames

Menu **Exames** (`#exames`), com quatro abas:

- **Interpretar resultados**: anexe foto ou PDF de exame (lido neste aparelho por pdf.js/OCR, nada é enviado a servidor), cole o texto ou digite os valores. O motor (`js/exames/motor.js`) reconhece exame, valor, unidade e o intervalo de referência impresso no laudo (sem ele, usa o do catálogo ajustado a idade, sexo e gestação), classifica (baixo/normal/alto/crítico), cruza os resultados em padrões (anemia por VCM, LRA, ânion gap, padrão hepático pelo fator R, CAD, microangiopatia, ITU...) e aponta as fichas. Laudos de imagem/ECG/endoscopia: identifica os achados (respeitando negações como "sem derrame") e sugere as HD. As imagens em si não são interpretadas, só o texto do laudo.
- **Laboratoriais** e **Imagem e gráficos**: catálogo com valores de referência, valores críticos, quando pedir, quando não pedir, cuidados, preparo, como escrever o pedido, exemplos e causas de cada alteração.
- **Solicitação**: monta o pedido (exames, HD, CID, justificativa, preparo) para copiar ou imprimir.

Contrato dos dados em `docs/EXAMES.md`; validação e testes: `node ferramentas/validar-exames.js`.

## Hipóteses diagnósticas

Menu **Hipóteses diagnósticas** (`#hipoteses`): o médico digita (ou dita) sinais, sintomas, sinais vitais ou a anamnese. O motor (`js/hipoteses.js`) reconhece achados com sinônimos populares e negações ("nega febre"), deduz idade/sexo/gestação do texto, aponta **sinais de gravidade** pelos sinais vitais ajustados à idade, lista os diagnósticos graves **"não deixe passar"** por regras explícitas (com o motivo) e ordena as fichas por afinidade, mostrando por que combinam, sinais de alarme, primeira conduta, próxima decisão e exames. Afinidade não é probabilidade. Testes com casos clínicos: `node ferramentas/testar-hipoteses.js`.

## Terapia de injetáveis

Menu **Terapia de injetáveis** (`#injetaveis`): catálogo de 57 ativos manipulados para uso EV, IM, SC e ID (vitaminas, minerais, aminoácidos, antioxidantes, cognição, cabelo e pele, gordura localizada, anestésico), a partir dos descritivos técnicos de farmácia de manipulação: apresentações com as vias permitidas, indicações descritas pelo fornecedor, efeitos adversos e contraindicações. Cada ativo tem nível de evidência (uso clínico estabelecido / evidência parcial / limitada) e notas de segurança com fonte (G6PD e oxalato na vitamina C, megadose de vitamina D, biotina e imunoensaios, lidocaína máx. 4,5 mg/kg etc.). **Montar protocolo**: escolher apresentação, via, ampolas por sessão, frequência, sessões e diluição; marcar condições do paciente (gestação, doença renal/hepática, antidepressivo/IMAO, G6PD, anticoagulante…) e ver os alertas cruzados, incompatibilidades na mesma bolsa e somas de risco; gerar a prescrição e levá-la ao receituário. O sistema não sugere dose e nada é salvo. Teste: `node ferramentas/testar-injetaveis.js`.

## Vaga Zero — transporte inter-hospitalar

Menu **Vaga Zero** (`#vagazero`): **anexe a ficha da regulação (CORE/SES-MS) e receba o plano de transporte para conferir.** Fluxo: Anexar (PDF de várias páginas, fotos JPG/PNG/HEIC ou texto colado) → Conferir dados — **só o essencial**: nome, idade, sexo, peso, sinais vitais (PA, FC, FR, Glasgow, SpO₂ e se em ar ambiente, temperatura), medicações em uso, comorbidades e história clínica (exame físico e conduta incluídos). Medicações em uso (MUC) e comorbidades são tiradas da própria história quando a ficha não tem campo próprio; casos clínicos (sepse, cirrose/ascite, enfisema/DPOC, câncer metastático) geram choque séptico com foco provável, alvo de SpO₂ 88–92% na DPOC, volume cauteloso e alertas de comorbidade. Cada campo é editável com indicador ✓ lido com certeza / ? provável / ✗ não encontrado, correções de digitação com o original guardado, idade calculada pelo nascimento e peso checado para a idade) → Plano em 5 abas: **Resumo** (gravidade com critério, inconsistências da ficha, alertas de comorbidade e de medicação, decisão de via aérea), **Não sair sem** (doses calculadas, kit de via aérea por idade/peso, ter à mão, não usar), **Monitorização** (metas para a idade, gatilhos "se… então…" e registro do transporte), **Complicações** (por probabilidade, com doses) e **Passagem de caso** (SBAR curto e completo, copiar e WhatsApp, anonimizado por padrão). Exporta PDF e imprime. Rodapé fixo: "Apoio à decisão — conferir doses e condutas antes de administrar."

- **Doses só da tabela fixa** `js/vagazero/tabela-medicamentos.js` (fonte em cada linha; revisão em `docs/VAGA-ZERO-TABELA-MEDICAMENTOS.md`, gerado por `node ferramentas/gerar-tabela-vagazero.js`). O motor (`js/vagazero/plano.js`) só escolhe as linhas e faz a conta por extenso: peso indicado (real/ideal/ajustado) × dose/kg, **teto de adulto em menores de 18 anos**, mL da ampola, diluição e mL/h, arredondado ao que a seringa aspira; alergia e contraindicação bloqueiam.
- Leitura da ficha: `js/vagazero/ficha-core.js` (rótulos com tolerância a erro de OCR, alinhamento por coluna, unidades mmHg/bpm/rpm/%/ºC/Kg, blocos de texto, mensagens do regulador, CID e especialidade). Fotos: orientação EXIF, endireitamento leve, binarização adaptativa (tira sombra e fundo cinza) e OCR por blocos.
- Privacidade: tudo é processado no aparelho; nada é enviado nem salvo. Botão **Limpar caso**. Teste obrigatório com ficha fictícia: `node ferramentas/testar-vagazero-plano.js`.
- O módulo anterior (calculadora livre, guias e complicações por categoria) continua em `#vagazero-completo` (botão "Módulo completo"): Painel, Dados do paciente, ABCDE, Preparação da saída (checklist), Riscos e complicações, Medicamentos e doses (calculadora com dupla checagem), Via aérea e ventilação (cânula, peso predito, autonomia do cilindro), Monitorização (linha do tempo), Contingência ("se acontecer X, faça Y") e Relatório SBAR (copiar/PDF).

- Foto ou PDF da ficha são lidos **no aparelho** (`vendor/`: pdf.js e Tesseract com português) e os campos são **preenchidos automaticamente** (identificação, sinais vitais, O₂, exame físico, resumo, pontos importantes, diagnóstico, origem/destino). Conflitos usam o registro mais recente nos sinais vitais e oferecem a troca em um toque; o que o médico digitou não é sobrescrito; campos ausentes e "não aferidos" são apontados.
- Rascunho só na aba do navegador (sessionStorage); histórico só no prontuário criptografado de Pacientes.
- Esquema e regras: `docs/VAGA-ZERO.md` · validação e testes: `node ferramentas/validar-vagazero.js`.

## Painel, calculadoras e segurança (v3.0)

- **Início em formato de painel:** saudação, atalhos (Busca clínica, Medicamentos, Calculadoras, Documentos), acesso rápido por cenário (UBS/PS), últimos acessados, indicadores, módulos em destaque e dica do dia. Menu lateral com especialidades; no celular o menu abre como gaveta.
- **Perfil:** "Dra. Licia Minatti · CRM-MS 16.871" vem preenchido (editável em Configurações) e assina os documentos.
- **Favoritos e histórico** guardados no navegador.
- **Paciente em atendimento** (peso, idade, sexo, altura, creatinina, gestação, alergias, medicações em uso). Fica só na memória e some ao recarregar.
- **Função renal:** Cockcroft-Gault (ajuste de dose), CKD-EPI 2021 (estadiamento) e Schwartz na criança.
- **Calculadora de doses por peso**, com conversão para mL, gotas e comprimidos e limite de dose máxima (`js/medicamentos.js`).
- **Segurança de medicamentos:** cada ficha reconhece os remédios citados e mostra gestação, ajuste renal, alergia (com reatividade cruzada) e interações com as medicações em uso, destacando o que se aplica ao paciente informado.
- **21 escores** integrados às fichas (Wells, PERC, sPESI, HEART, CURB-65, CRB-65, CHA₂DS₂-VA, HAS-BLED, qSOFA, Glasgow, regra canadense, ABCD², Ottawa HSA, Centor/McIsaac, Westley, PHQ-9, GAD-7, IPSS, Pádua, Fagerström, AUDIT-C) em `js/scores.js`.
- **Cálculos rápidos:** IMC e superfície corporal, peso estimado da criança, Holliday-Segar, reposição em queimaduras, gotejamento, ânion gap, sódio corrigido, osmolalidade, idade gestacional e DPP.

> ⚠️ As bases de medicamentos e escores são referências resumidas e precisam passar pela mesma revisão médica das fichas.

## Pacientes (prontuário de acompanhamento)

- Menu **Pacientes**: cadastro e acompanhamento longitudinal com dados pessoais, patologias (ligadas às fichas), medicações em uso (com suspensão/reativação), alergias, exames com tendência gráfica e consultas com PA, peso, FC e evolução.
- **Indicações e alertas automáticos**: interações entre as medicações em uso, alergias, gestação, ajuste pela função renal (calculada da última creatinina), valores críticos (potássio, INR), metas e exames de seguimento (diabetes, hipertensão, dislipidemia, hipotireoidismo, IECA/BRA, varfarina, metformina) e rastreios por idade e sexo, com link para a ficha correspondente.
- **Usar no atendimento**: carrega o paciente nas calculadoras e nas fichas (doses e alertas personalizados). **Copiar resumo** gera um texto para o prontuário.
- **Privacidade**: os dados ficam somente no navegador do aparelho, criptografados (AES-GCM 256 + PBKDF2) com uma senha definida pelo médico; bloqueio após 15 min sem uso e ao recarregar. Sem a senha os dados não podem ser recuperados. **Exportar backup** gera um arquivo criptografado para guardar ou levar a outro aparelho (Importar backup na tela de senha).

## Estrutura

```
prontuario-de-bolso/
├── index.html              Página única; carrega o registro, as fichas e o app
├── css/estilo.css          Visual (tema claro e escuro, layout de celular)
├── js/registro.js          Lista de especialidades, registrarFicha() e validação
├── js/app.js               Interface: filtros, lista, fichas (completo, curto e procedimento), busca
├── js/medicamentos/        Base de medicamentos por classe (receituário e modelos de prescrição)
├── js/documentos.js        Documentos médicos (atestado, receituário, evolução, encaminhamento, transferência...)
├── docs/
│   ├── ESQUEMA-FICHAS.md   Formato de cada campo e regras de conteúdo
│   └── PENDENCIAS-REVISAO.md  Pontos a conferir na revisão médica
├── fichas/
│   ├── _modelo.js          Modelo comentado para criar uma ficha nova
│   ├── cardiologia/        Uma pasta por especialidade, uma ficha por arquivo
│   ├── pneumologia/
│   ├── neurologia/
│   └── ...                 (20 especialidades)
├── ferramentas/
│   ├── gerar-indice.js     Atualiza a lista de fichas no index.html
│   └── validar.js          Confere as fichas antes de publicar (Node.js)
├── sw.js                   Service worker (uso offline)
├── manifest.webmanifest    Instalação como app (PWA)
└── icons/                  Ícones do app
```

Não há etapa de build nem dependências. São arquivos estáticos: qualquer hospedagem de site estático serve.

## Rodar no computador

Com Python (já vem no Mac e no Linux):

```bash
cd prontuario-de-bolso
python3 -m http.server 8000
```

Abra http://localhost:8000. Para testar no celular na mesma rede Wi-Fi, use `http://IP-DO-COMPUTADOR:8000`.

Também dá para abrir o `index.html` direto com dois cliques. Tudo funciona, menos o modo offline, que exige servidor.

## Publicar na internet (grátis)

**GitHub Pages**
1. Crie um repositório no GitHub e envie esta pasta.
2. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
3. O endereço fica `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

**Netlify:** em app.netlify.com/drop, arraste a pasta. O endereço sai na hora.

**Vercel / Cloudflare Pages:** importe o repositório; não há comando de build e o diretório de saída é a raiz.

O endereço precisa ser **HTTPS** (todos esses são) para o modo offline e a instalação funcionarem.

### Instalar no celular
- **Android (Chrome):** menu ⋮ → *Adicionar à tela inicial* / *Instalar app*.
- **iPhone (Safari):** botão Compartilhar → *Adicionar à Tela de Início*.

## Criar ou editar uma ficha

As fichas ficam em pastas por especialidade (`fichas/cardiologia/`, `fichas/pediatria/`...).
Cada ficha também diz se é do caminho **UBS** ou **PS** (campo `caminho`). No app, os dois filtros se combinam.

1. Copie `fichas/_modelo.js` para a pasta da especialidade com o nome igual ao `id`, por exemplo `fichas/neurologia/vertigem.js`.
2. Preencha os campos. O `id` vira o link direto da ficha (`.../#vertigem`).
3. Atualize a lista de fichas do `index.html` e confira:
   ```bash
   node ferramentas/gerar-indice.js
   node ferramentas/validar.js
   ```
   O `gerar-indice` também carimba cada arquivo com uma impressão digital (`?v=...`), para que o navegador e o modo offline nunca fiquem presos a uma versão antiga. Rode-o sempre antes de publicar.
   O validador aponta campo faltando, id repetido, pasta diferente da especialidade, ficha fora do `index.html` e revisões com mais de 12 meses.
4. Ao alterar conteúdo clínico, atualize `revisao` (AAAA-MM-DD) e aumente `versao`. As duas aparecem no topo da ficha e na aba Fontes.

No campo `linha` de cada tratamento use: `l1` (1ª escolha), `alt` (alternativa), `adj` (adjuvante) ou `ci` (não usar).
Os 4 primeiros tratamentos `l1` aparecem como "Doses de 1ª linha" na vista rápida.

Uma ficha com campo faltando **não quebra o sistema**: ela é ignorada e o erro aparece no console do navegador (F12).

### Criar uma especialidade nova

1. Crie a pasta, por exemplo `fichas/ginecologia/`.
2. Acrescente uma linha em `ESPECIALIDADES` no `js/registro.js`: `"ginecologia": "Ginecologia e obstetrícia",`
3. Rode `node ferramentas/gerar-indice.js`.

## Fichas incluídas (revisão 21/10/2026)

**470 fichas** em 23 especialidades, incluindo **30 procedimentos** com passo a passo (pasta `fichas/procedimentos/`) e **Cirurgia geral e perioperatório**: Emergência e suporte de vida (PCR adulto e pediátrica, pós-PCR, SRI, ventilação, choque, sepse pediátrica...), Cardiologia, Pneumologia, Neurologia, Infectologia (TB, ILTB, sífilis, hanseníase, PEP, exantemáticas...), Endócrino e metabólico, Ginecologia e obstetrícia (pré-natal, ITU e hipertensão na gestação, anticoncepção, IST...), Pediatria (puericultura, sinais vitais por idade, crupe, coqueluche...), Gastroenterologia, Hematologia (anemias, doença falciforme), Urologia e saúde do homem, Dermatologia, Olhos/ouvido/nariz/garganta, Ortopedia/reumatologia/dor, Saúde mental, Intoxicações e acidentes (antídotos, ofídicos, escorpião, aranhas, abelhas), Trauma, Alergia, Prevenção e rastreamento, Prescrição e referências (analgésicos, anti-histamínicos, vias e diluições, hidratação venosa).

Para ver a lista atualizada com a contagem por especialidade: `node ferramentas/validar.js`.

> ⚠️ **Antes do uso assistencial**, a revisão médica deve passar por `docs/PENDENCIAS-REVISAO.md`. Lá estão os pontos que a revisão automática não conseguiu confirmar no texto original das diretrizes e as correções que ela aplicou.

## Fluxo sugerido de revisão de conteúdo

- Um médico responsável revisa cada ficha antes de liberar para a equipe.
- Use Git para histórico: cada alteração vira um commit com o motivo (ex.: "Dengue: atualiza hidratação do grupo C conforme MS 2024").
- Revise todas as fichas ao menos uma vez por ano. O validador avisa quais estão vencidas.
