# Runbook de operação: Clima Extremo MG

Procedimento de operação derivado do README, dos workflows em
`.github/workflows/` e de `docs/ROLLBACK.md` e `docs/SLO.md` deste
repositório. Sem endpoint, contato ou etapa inventados: o que não
existe aqui não está neste roteiro.

## Escopo

Painel de extremos em Minas Gerais, calor e tempestade por município, com fonte e data em cada número real. A série municipal padrão é exemplo rotulado: temperatura municipal sem coleta verificada não se publica como fato.

## Subida local

- `npm ci --ignore-scripts` e `npm run serve` servem o painel em
  `http://127.0.0.1:4173/` (equivalente a `node scripts/serve.mjs 4173`).
- `npm test` roda a suíte, `npm run console-check` confere o console
  silencioso e `npm run export-data` regenera `data/` a partir de
  `src/data.mjs`.

## Publicação

- Push na `main` dispara `.github/workflows/pages.yml` (Deploy GitHub
  Pages), publicando https://manoelvictord.github.io/clima-extremo/ .
- Release sai por tag, pelo workflow `release.yml`.

## Saúde e verificação

- `uptime.yml` roda de hora em hora contra a demo publicada.
- Saúde do dado: cada número real com fonte e data visíveis e o aviso
  de exemplo presente onde a série é exemplo; sem isso, não publica.

## Incidente

- Número sem fonte ou exemplo apresentado como fato é o incidente grave: retire ou rotule na mesma passada, corrija a geração de dados e republique pelo fluxo normal.
- Registre o que foi observado, o commit em produção e o horário
  antes de corrigir; correção entra pelo fluxo normal, com CI verde,
  nunca por edição direta no artefato publicado.
- Vulnerabilidade ou segredo exposto nunca vai para issue pública:
  siga o canal privado de `SECURITY.md` e o roteiro de
  `INCIDENT-RESPONSE.md` quando ele existir na raiz.

## Rollback

- Identifique a última release ou tag boa em GitHub Releases.
- Restaure o artefato dela (no Pages, redeploy do commit da tag; em
  serviço ou binário, a imagem ou o instalador da release), sem tocar
  dado do usuário, conforme `docs/ROLLBACK.md`.
- Verifique depois da restauração: página ou serviço abrindo, console
  limpo e suíte verde no commit restaurado.
- Registre causa e correção no `CHANGELOG.md` antes de nova release.

## Contatos e papéis

- Mantenedor: conta `ManoelVictorD` no GitHub, dona deste repositório.
- Dúvida de uso e bug: templates de issue do repositório, sem dado
  pessoal nem segredo, conforme `SUPPORT.md`.
- Segurança: somente o relato privado descrito em `SECURITY.md`.
- Não há plantão, telefone nem e-mail de suporte publicados neste
  repositório; não prometa prazo de resposta que não esteja em
  `SUPPORT.md` ou `docs/SLO.md`.
