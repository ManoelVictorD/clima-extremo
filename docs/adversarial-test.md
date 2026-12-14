# Teste adversário — Clima Extremo MG (antes da publicação)

| Vetor | Resultado | Prova |
|---|---|---|
| XSS pela busca/CSV (`<script>`, `{{7*7}}`, `${7*7}`) | Texto como texto; `<`/`>` em nome rejeita a linha | `tests/fuzz.test.js` (2.000 linhas hostis) + só `textContent` (`tests/security.test.js`) |
| CSV gigante / flood | Recusado por teto de caracteres/linhas | `tests/fuzz.test.js`, `src/pipeline.mjs` |
| Valor fisicamente absurdo (999°C, vento 999) | Rejeitado por faixa, contado com motivo | `tests/pipeline.test.js` |
| Linha inválida virando zero | Rejeitada e contada; painel mantém dados anteriores se nada for válido | `tests/pipeline.test.js`, `src/app.mjs` |
| Injeção de fórmula no CSV exportado | Célula neutralizada com apóstrofo e aspas | `tests/analytics.test.js`, `tests/fuzz.test.js` |
| Score fora de 0–100 com entrada extrema | Clamp em todas as funções; fuzz 2.000 casos | `tests/fuzz.test.js` |
| Exemplo disfarçado de fato | Rótulo em tela/README/dados exigido por teste | `tests/security.test.js` |
| Aviso real sem fonte na vitrine | `validarContexto()` reprova; exportador aborta | `tests/analytics.test.js` |
| Framing em site de terceiro | Frame-buster; sem header no Pages, compensação registrada | `src/app.mjs`, THREAT-MODEL |
| Script/estilo inline ou CDN | Não existem; CSP `script-src 'self'` + `connect-src 'none'` | `tests/security.test.js` |
| Action por tag móvel | Toda `uses:` por SHA de 40 hex; `actions.lock` verificado | `tests/security.test.js` + job `lockfile` |
| Segredo commitado | Gitleaks (trava A51) + TruffleHog verificado + push protection + pre-commit | workflows |
| Console com mensagem escondida | Chromium headless com interação completa; qualquer mensagem reprova | `scripts/console-check.mjs` + job `console` (A39) |

Nenhum vetor produziu execução de código, quebra com perda de
conteúdo ou número sem procedência na vitrine.
