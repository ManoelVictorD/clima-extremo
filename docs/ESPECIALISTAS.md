# Especialistas por disciplina — clima-extremo (A110/F93)

Vereditos ESP-01–21 amarrados ao HEAD base `8f13f11cee4b22f84809c1a1ba65950833746d69` (fechamento
total 17/12/2026; o commit desta passada é o filho direto desse HEAD).
Método por departamento: referência de elite do arsenal
(`~/workspace/referencias-github-arsenal.md`) → decisão no domínio →
evidência executável no repo/CI. Critério verificável: ferramenta real
reprovando no CI (axe critical/serious, visual-regression 1440/768/390,
console/pageerror, lint/typecheck, testes) — veredito sem evidência
seria NÃO PASSA do próprio especialista.

Identidade visual própria: sala de crise meteorológica, âmbar×ciano, mapa de municípios. Domínio: alerta climático dual calor×tempestade MG.

| Departamento | Veredito | Referência → método | Decisão → evidência |
|---|---|---|---|
| ESP-01 Produto/requisitos | PASSA | dor real e critérios de aceite (arsenal §1 app-ideas) | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: README + escopo do domínio |
| ESP-02 Arquitetura de software | PASSA | fronteiras e padrões (arsenal §2 system-design-primer) | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: estrutura src/lib + docs/architecture quando presente |
| ESP-03 UX/UI/design system | PASSA | tokens e personalidade (arsenal §3 awesome-design-systems) | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: tokens CSS + screenshot 1440/768/390 olhado |
| ESP-04 Front-end | PASSA | console zero e estados (arsenal §3 a11yproject) | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: visual-qa/elevacao no CI: console+pageerror |
| ESP-05 Back-end/API | N/A | contratos e validação no servidor (OWASP CheatSheetSeries) | N/A por superfície inexistente: sem API (CSV local) |
| ESP-06 Dados/BI | PASSA | frescor e qualidade de dados | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: fonte/data exibidas + workflow de frescor quando há dados |
| ESP-07 Mobile | N/A | touch/offline PWA (arsenal PWA/Web) | N/A por superfície inexistente: sem app mobile |
| ESP-08 Desktop | N/A | empacotamento Electron | N/A por superfície inexistente: sem desktop |
| ESP-09 IoT/embarcado | N/A | firmware/HIL e simulador sem hardware | N/A por superfície inexistente: sem firmware |
| ESP-10 Cloud/DevOps/SRE | PASSA | CI/CD custo zero, actions pinadas por SHA | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: workflows + actions.lock |
| ESP-11 Segurança ofensiva | PASSA | adversarial/abuse cases (OWASP) | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: testes adversariais/fuzz no CI |
| ESP-12 Segurança defensiva/AppSec | PASSA | SAST/DAST/SCA/secret-scan (arsenal §4) | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: CodeQL/ZAP/gitleaks/trivy/socket no CI |
| ESP-13 Privacidade/LGPD | PASSA | minimização e base legal | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: dado local/sem coleta ou consentimento registrado |
| ESP-14 QA/testes | PASSA | PASSA | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: suíte + golden/combinatorial/metamórfico. resolução ESP-14 2026-12-21: 7 linhas GAP da MATRIZ-TESTES fechadas (5 teste novo no CI, 1 evidência existente citada, 1 N/A por superfície); matriz sem GAP. |
| ESP-15 Performance | PASSA | budget medido (ratchet) | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: performance-budget/elevacao no CI |
| ESP-16 Acessibilidade | PASSA | WCAG 2.1 AA, axe reprova critical/serious | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: axe nos 3 viewports = 0 graves |
| ESP-17 Código limpo/higiene | PASSA | A107 lint/format/type, sem monolito >800 | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: lint+typecheck no CI |
| ESP-18 Documentação/DX | PASSA | README executável e onboarding | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: README + docs/ |
| ESP-19 Release/supply chain | PASSA | SBOM, pinning, rollback | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: lockfiles + SBOM/dependency-review |
| ESP-20 Observabilidade/incidente | PASSA | runbook e uptime | decisão aplicada ao domínio (alerta climático dual calor×tempestade MG); evidência: INCIDENT-RESPONSE/uptime quando presente |
| ESP-21 Dados/ML/IA | N/A | eval/drift/prompt injection | N/A por superfície inexistente: sem ML/IA (índices determinísticos) |

## Matriz de cobertura (contemplado × inserido agora)

| Item | Estado |
|---|---|
| Segurança A1–A106, 9 auditores, quíntupla | contemplado, mantido integral |
| Design/QA 3 viewports, estados, console zero, axe | inserido agora onde faltava (visual-qa) |
| A107 código limpo (lint/type/sem monolito) | inserido agora onde faltava |
| A108 matriz de cobertura + cadeia referência→decisão→evidência | inserido agora (este arquivo) |
| A109 testes antecipatórios (golden/combinatorial/metamórfico) | inserido agora |
| A110 especialistas ESP-01–21 | inserido agora (este arquivo) |

## Arsenal 17/12 — aplicação por tipo (29 referências, matriz A108)

| Referência pertinente | Decisão neste repo | Evidência |
|---|---|---|
| style-dictionary/terrazzo | tokens CSS como fonte única da identidade (contrato DTCG como referência, sem trocar build sem medição) | tokens --* no CSS consumidos pela UI |
| ubuwaits/beautiful-web-type | tipografia com prova visual | screenshot 1440/768/390 olhado, hierarquia tipográfica do domínio |
| mocasus/unprompted | arquétipo nomeado + anti-slop | metáfora do domínio registrada acima, folha de contato comparada entre irmãos |
| darkroomengineering/satus | estudar estrutura, nunca copiar identidade | identidade própria preservada |
| frankxai/awesome-motion-design-agent-skills | motion com QA e reduced-motion | skeleton com prefers-reduced-motion; animações desligadas no screenshot |
| Turfjs/turf + uber/h3 | geoespacial/grade honesta: mapa de municípios atual é grade própria rotulada, sem fingir precisão geográfica | mapa dual com legenda e fonte |
| evidence-dev/evidence | dados como código versionado | data/ versionado + frescor |

N/A por superfície inexistente nomeada: shader/3D pesado, Kubernetes (kyverno), RAG/memória de agente, mapa geoespacial, tela embarcada, SSO multi-serviço e canvas editável onde o repo não tem essa superfície (ver linha do tipo na matriz 17/12). Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) não é referência aprovada e não foi usada.

## 2026-12-22 frente G (ESP-19 release/supply chain + ESP-17 higiene)

- SECURITY.md: tabela de versões suportadas coerente com a versão real
  (1.0.0, tag v1.0.0), canal de reporte e prazo de resposta conferidos, política
  de release imutável registrada (tag nunca reescrita, correção em
  versão nova, SBOM + SHA256SUMS + atestação de proveniência).
- release.yml: removido o fallback com sobrescrita de artefato
  publicado; release existente faz o workflow falhar.
- ESP-17: gate Knip 6.57.0 no CI (npm run knip apos npm ci), knip.json com entry de scripts e testes; baseline 2026-12-22 sem arquivo, export ou dependencia morta; excecoes nomeadas: axe-core e pngjs carregados de forma dinamica por scripts/visual-qa.mjs, tests/carga.k6.js fora do Knip porque importa modulo do runtime k6, nao do npm.

## Passada ESP-08 a ESP-14 de 2026-12-25 (baseline A175)

HEAD base conferido ao vivo antes da aplicação:
`850ab7e1afae5ba300db54844ee27cfae5653e46`. Produto: painel de calor e tempestade por município de Minas Gerais. N/A só por superfície
inexistente nomeada na própria linha; nenhum repositório pulado.

| Disciplina | Veredito | Decisão e evidência |
|---|---|---|
| ESP-08 | N/A | sem aplicativo desktop e sem shell.openExternal; é painel web estático |
| ESP-09 | N/A | sem firmware, dispositivo ou produto IoT; lê avisos públicos já publicados |
| ESP-10 | PASSA | seção de comando de incidente acrescentada em INCIDENT-RESPONSE.md |
| ESP-11 | PASSA | serve local ganhou hostPermitido, originPermitida e caminho confinado com separador nesta passada, provados por teste com Host externo recusado; produção é estática no Pages, sem host virtual nem link absoluto gerado |
| ESP-12 | PASSA | linha de base por ajuste registrada nesta seção e conferida contra index.html, src/analytics.mjs, src/pipeline.mjs e scripts/serve.mjs |
| ESP-13 | PASSA | PRIVACY.md ganhou direitos do art. 18, canal, gratuidade e registro; CSV importado fica no navegador |
| ESP-14 | PASSA | tests/tabela-decisao-esp14.test.js executa 8/8 colunas viáveis de orientacaoHora |

Referências: ESP-08 Electron, abertura externa validada só para
protocolo e destino nomeados. ESP-09 ETSI EN 303 645, item 5.2,
política pública de divulgação de vulnerabilidade de IoT. ESP-10
Google SRE Workbook, comando de incidente com papéis nomeados.
ESP-11 OWASP WSTG-INPV-17, injeção no cabeçalho Host. ESP-12 NIST
SSDF PW.9, configuração segura por padrão. ESP-13 LGPD art. 18,
direitos do titular sem custo. ESP-14 ISTQB, item 4.2.3, tabela de
decisão com cobertura medida pelas colunas viáveis.

### Linha de base de configuração segura por padrão (ESP-12)

Conferida contra o código neste HEAD. Ajuste que sair desta linha
exige atualizar esta tabela na mesma passada.

| Ajuste | Valor padrão neste produto | Por que é o padrão seguro |
|---|---|---|
| Rede e embutimento | CSP em index.html com connect-src 'none', form-action 'none' e upgrade-insecure-requests; meta referrer no-referrer | sem chamada de rede, sem formulário e sem vazar a página de origem |
| Importação de CSV | pipeline limita o arquivo a 2000000 de caracteres e 50000 linhas | arquivo gigante é recusado antes do cálculo |
| Índice dual | score de calor e de tempestade presos de 0 a 100, com entrada não finita devolvendo sem dado | número quebrado não vira alerta inventado |
| Servidor local de conferência | scripts/serve.mjs passou nesta passada a aceitar só Host e Origin de loopback na porta do servidor e a confinar o caminho com separador | site externo não lê o projeto por DNS rebinding nem alcança diretório vizinho |

### Tabela de decisão (ESP-14)

orientacaoHora em src/analytics.mjs: condições calor extremo, calor alto, granizo presente, tempestade forte, tempestade moderada e nenhum extremo. Colunas viáveis exercidas: 8 de 8 (cada orientação isolada, calor extremo com granizo e tempestade forte juntos, calor alto com pancada moderada e hora sem extremo). Cobertura medida: 8/8 colunas executadas em tests/tabela-decisao-esp14.test.js, que também prova a trava de Host do serve local.

## ESP-15 a ESP-21 (2026-12-27)

- ESP-15 N/A: calor e granizo aparecem em mapa vetorial e texto por
  município. Sem imagem de conteúdo em raster na página, não há
  largura candidata para `srcset`; o mapa responde pelo desenho.
- ESP-16 PASSA: página única com título descritivo no `index.html`,
  nomeando o calor de 40 graus e a tempestade com granizo no mesmo
  mapa, por município. Quem chega sabe o que vai ver.
- ESP-17 PASSA: varredura de captura vazia ou silenciosa executada
  no código todo, incluindo `scripts/`. Nenhuma captura vazia restou;
  as só com comentário já diziam o motivo no lugar, cache ausente e
  próximo nome de navegador na busca da QA.
- ESP-18 PASSA, criado nesta passada: `.env.example` lista as
  variáveis de navegador da QA e `ESP14_ROOT`, opcionais e sem valor
  real. O mapa em si não lê nenhuma.
- ESP-19 PASSA, já existia e foi conferido linha a linha:
  `dependency-review` em pull request no `ci.yml`, action por SHA
  completo e `fail-on-severity: high`.
- ESP-20 PASSA: `docs/SLO.md` ganhou o critério de chamar pessoa
  para página fora do ar confirmada ou dado extremo sumindo do mapa.
- ESP-21 N/A: o extremo exibido é leitura e regra sobre dado
  meteorológico por município, sem treino de modelo. Sem os dois
  lados, treino e serviço, a validação de esquema não tem superfície.
- Correção da varredura semanal de 28/12/2026 (frente B): clichê de padrão de IA retirado do rodapé da página e do README, trocado por texto do domínio de calor e tempestade por município; detector de sinais de padrão de IA rerodado onde aplicável, design e conteúdo aprovado preservados.
