# Produto — Clima Extremo MG

Painel vivo de extremos em MG: calor e tempestade juntos por município, avisos reais INMET/Defesa Civil de 12/12/2026 com fonte e data, mapa dual, linha do tempo de 72h e orientação prática. Série municipal de exemplo rotulada, pipeline pronto para dado oficial. Site estático, zero dependência de runtime.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.
