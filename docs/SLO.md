# SLO e recuperação: Clima Extremo MG

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Quando chamar uma pessoa (ESP-20, 2026-12-27)

Mapa de calor de 40 graus e granizo no mesmo estado não pode ficar
errado em silêncio. Chama uma pessoa se a sonda confirmar a página
fora do ar em duas verificações ou se o dado servido aparecer
quebrado, município sem leitura onde havia leitura ou extremo
sumindo do mapa. A urgência é de quem decide sair de casa ou proteger
a lavoura; a ação é restaurar a release anterior e reconferir a
fonte; o impacto é visível para quem consulta. Uma sondagem falha
sozinha, sem repetição, não acorda ninguém.
