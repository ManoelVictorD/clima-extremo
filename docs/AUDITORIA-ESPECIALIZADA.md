# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/clima-extremo/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA, sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio
Regressão: tests/design-personalidade.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `4849d17` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 02) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (alerta climático) na folha de contato 02; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 52 elementos interativos, foco de teclado em A:Avisos reais, overflow 0px, erros de console 0; tablet: HTTP 200, 52 elementos interativos, foco de teclado em A:Avisos reais, overflow 0px, erros de console 0; mobile: HTTP 200, 52 elementos interativos, foco de teclado em A:Avisos reais, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Correção 2026-12-19 (AUD-02)

- HEAD base auditado: `55dbdab04f28e615f5d919d26ea070413e1c9772`.
- Erro confirmado visualmente: no mobile, a grade geográfica do mapa tem 9 colunas de posição, mas a folha forçava 5 colunas em tela estreita. As colunas implícitas espremiam os blocos (Contagem com 16px de largura) e os botões de municípios vizinhos se sobrepunham.
- Correção: em tela de até 900px o mapa empilha em fluxo de 4 colunas, e 3 colunas até 640px, mantendo a ordem norte-sul e oeste-leste, sem posição geográfica forçada. Acima de 900px a grade geográfica continua igual. A troca de tamanho de tela redesenha o mapa.
- Os spans de índice apontados como cortados são texto só para leitor de tela (classe `sr-only`, 1px por 1px com recorte), comportamento legítimo e mantido.
- Evidência depois, servindo a raiz localmente nos 3 tamanhos: overflow horizontal zero, console com zero erros, nenhuma sobreposição de botões do mapa e screenshot mobile do mapa olhado: blocos legíveis, sem sobreposição nem corte. O único par restante na asserção geométrica é o rodapé, onde o segundo link quebra em duas linhas e o retângulo unido encosta no primeiro; os retângulos por linha são disjuntos e o texto não se sobrepõe.
- Regressão nomeada pelo erro: `tests/regressao-mapa-sobreposicao-2026-12-19.test.js`.

## Auditoria especializada — 2026-12-21 (AUD-04, CLS)

- Erro confirmado servindo a interface local (1440/768/390): CLS 0 / 0,423 / 0,058 — aviso de origem nascia vazio, skeleton era removido do fluxo e KPIs/mapa/gráfico/ranking/checklist nasciam pelo JS sem reserva, deslocando sumário e seções (re-medição pré-correção: 0,121 também em 1440).
- Correção na mesma passada: aviso de origem pré-renderizado no HTML com o mesmo texto do JS, skeleton em overlay fixo e altura reservada de cada bloco que nasce, por largura, em `styles.css`. Identidade e interação preservadas.
- Re-medição local pós-correção (1440/768/390, mesma rota): CLS 0,000 / 0,000 / 0,000, overflow horizontal 0, nenhum erro de console novo, screenshots nos 3 tamanhos olhados.
- Regressão nomeada pelo erro: `tests/regressao-cls-sumario-2026-12-21.test.js`. Suíte: node --test local 71/71; CI do HEAD resultante é o gate final.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | Mantido (base 04:40 de 2026-12-21) | Sem mudança de identidade nesta correção |
| AUD-02 Layout visual | Mantido (base 04:40 de 2026-12-21) | Screenshots 1440/768/390 pós-correção olhados, overflow 0 |
| AUD-03 UX/navegação | Mantido (base 04:40 de 2026-12-21) | Interação inalterada |
| AUD-04 Acessibilidade/performance | PASSA | CLS 0,000/0,000/0,000 pós-correção (antes 0 / 0,423 / 0,058), regressão `tests/regressao-cls-sumario-2026-12-21.test.js` |
| AUD-05 Front-end/console | Mantido (base 04:40 de 2026-12-21) | Nenhum erro de console novo na re-medição |
| AUD-06 Back-end/dados/segurança | Mantido (base 04:40 de 2026-12-21) | Sem mudança de contrato/dado |
| AUD-07 Full-stack | Mantido (base 04:40 de 2026-12-21) | Fluxo principal inalterado |
| AUD-08 Arsenal aplicado | Mantido (base 04:40 de 2026-12-21) | Correção segue a causa provada de CLS (reserva/pré-renderização) |
| AUD-09 Cético independente | Mantido (base 04:40 de 2026-12-21) | Re-medição independente pós-correção contra o erro nomeado |
