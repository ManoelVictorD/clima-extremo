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

## Árvore de oportunidade e solução (OST, baseline A131)

North Star registrada nesta passada a partir da métrica de sucesso
existente, como definição registrada e sem telemetria afirmada:
leituras municipais em que calor e tempestade do mesmo dia são vistos
juntos, com fonte e data, sem série de exemplo citada como medição.

Resultado buscado: quem decide hidratação, pausa de obra, rota e
abrigo num dia de extremos em Minas Gerais vê o município nos dois
extremos ao mesmo tempo, no mesmo mapa, em vez de juntar aviso de
calor e aviso de tempestade de cabeça.

Oportunidades, da dor documentada:

- Aviso de onda de calor e aviso de tempestade vivem separados por
  tipo, e o dia perigoso é justamente o que tem os dois.
- Temperatura municipal sem coleta verificada vira fato inventado se
  publicada como medição.
- Índice combinado sem método escrito parece classificação oficial e
  pode ser citado como se fosse do INMET.
- Orientação prática genérica não muda com a hora: o risco das 15h de
  calor não é o risco das 18h de tempestade.

Soluções comparadas:

| Solução | Veredito | Motivo |
|---|---|---|
| Painel com mapa dual, linha do tempo de 72 horas, ranking dual e fonte com data em cada número real (adotada) | Adotada | Junta as duas camadas sem fingir que a série municipal é medição |
| Republicar os avisos oficiais em texto, um por tipo | Descartada | Repete a separação que cria a dor e não mostra simultaneidade |
| Mapa em tempo real com radar e estação | Descartada nesta etapa | Sem coleta verificada e contínua, tempo real viraria encenação com cara de oficial |
| Importação de CSV oficial agregado na própria página | Adotada como ponte, evolução seguinte é coleta assistida | O pipeline pronto troca exemplo por dado real sem reescrever a interface; coleta automática só com fonte estável provada |

Teste de suposição da próxima evolução: antes de investir em coleta
assistida, testar se o leitor distingue aviso real de série de exemplo
na tela atual. Hipótese declarada antes de medir: pelo menos 8 de 10
leitores apontam corretamente o que é oficial e o que é exemplo depois
de 1 minuto no painel. Abaixo disso, a evolução prioritária vira deixar
a fronteira real e exemplo impossível de confundir.

## Classificação de Kano (baseline A158)

Origem declarada: hipótese fundamentada no uso documentado no README,
sem amostra de leitores e sem nenhum coeficiente de satisfação ou de
insatisfação inventado. Coeficiente só entra quando o par de perguntas
funcional e disfuncional for aplicado a amostra real.

| Funcionalidade | Classe | Justificativa |
|---|---|---|
| Fonte e data em cada número real, com link oficial | Obrigatória | Número de extremo sem fonte não pode sustentar decisão |
| Série municipal de exemplo rotulada em tela como exemplo | Obrigatória | Sem rótulo, o painel inventa meteorologia de município |
| Mapa dual com camada combinada, só calor e só tempestade | Obrigatória | É a leitura simultânea que os avisos separados não entregam |
| Método do índice dual escrito e declarado não oficial | Obrigatória | Índice sem método vira autoridade falsa |
| Linha do tempo de 72 horas com atalhos para os picos | Desempenho | Quanto mais rápido chegar à hora crítica, melhor a decisão do dia |
| Ranking de quem sofreu os dois extremos juntos | Desempenho | Ordena a atenção para onde o dia foi pior dos dois lados |
| Orientação prática gerada para a hora selecionada | Atrativa | Traduz índice em conduta de hidratação, pausa e abrigo |
| Importação local de CSV oficial e exportação do recorte | Atrativa | Quem tem dado oficial troca o exemplo sem depender do autor |
| Checklist de orientação com progresso na sessão | Indiferente para a maioria | Ajuda a cumprir, mas a leitura do mapa é o centro |
| Notificação de alerta novo a partir do painel | Reversa | Painel de recorte histórico notificando como se fosse alerta vigente confunde com o canal oficial |

Regra de lançamento: funcionalidade obrigatória incompleta reprova o
lançamento. Indiferente ou reversa não entra sem justificativa
registrada neste documento.
