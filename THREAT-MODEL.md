# Modelo de Ameaças — Clima Extremo MG

Site estático público (GitHub Pages), sem back-end, sem autenticação,
sem coleta de dados. O ativo principal é a **integridade e a
procedência dos números** — num painel de extremos climáticos, exemplo
disfarçado de medição ou índice disfarçado de alerta oficial pode
induzir decisão errada de segurança.

## Ativos

- Conteúdo publicado (avisos reais, rótulos real/exemplo/derivado,
  método do índice) e sua reputação;
- Repositório e cadeia de suprimentos do CI (Actions, dependências);
- Conta do mantenedor no GitHub;
- Navegador do visitante que importa um CSV (dado não confiável).

## Ameaças e mitigações

| Ameaça | Mitigação |
|---|---|
| Exemplo lido como medição/previsão oficial | Rótulo em tela, README e cada linha (`origem: "exemplo"`), exigido por teste |
| Índice dual lido como alerta INMET | Método escrito, "não oficial" em tela/README, link para a fonte oficial |
| Aviso real desatualizado citado como vigente | Data de publicação/verificação em cada cartão + aviso para conferir a página oficial |
| XSS via busca/CSV importado | Só `textContent`; parser rejeita `<`/`>` em nomes; fuzz determinístico |
| CSV gigante / flood | Tetos de caracteres e linhas antes de processar |
| Injeção de fórmula no CSV exportado | Escape anti-fórmula com apóstrofo e aspas |
| Framing em site de terceiro | Frame-buster; Pages sem header, compensação registrada |
| Action trocada por tag móvel | SHA completo + `actions.lock` verificado em CI |
| Segredo commitado | Gitleaks (trava A51) + TruffleHog verificado + push protection + pre-commit |
| Console com mensagem escondida | Chromium headless com interação completa reprova qualquer mensagem (A39) |

## Canary (A49) — NÃO plantada, ressalva explícita

A criação do token em canarytokens.org foi tentada em 14/12/2026 e
travou sem retorno (mesma falha dos lotes de 12/12 e 13/12). Nenhuma
URL de canário foi acessada. Pendência: criar token tipo URL (nunca
credencial), registrar a URL https no README e aqui, em commit
próprio. Até lá, este item está **não cumprido e declarado** — não é
exceção silenciosa nem cumprimento fingido.

## Fora de escopo (com motivo)

- Autenticação, sessão, RLS, pagamentos, upload para servidor: não
  existem (site estático sem dado de usuário; CSV é leitura local).
- Headers de segurança por HTTP: o Pages não permite header
  customizado; compensação é CSP via `<meta>`, frame-buster e zero
  requisição de rede. Findings de header do ZAP são MEDIUM/LOW;
  HIGH bloqueia.
- Qualidade meteorológica da série de exemplo: é sintética declarada;
  o risco tratado é ser lida como oficial — mitigado por rótulo.
