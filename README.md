# Clima Extremo MG

Painel vivo de extremos em Minas Gerais — **calor e tempestade juntos, por município**: mapa dual hora a hora, linha do tempo de 72 horas do fim de semana, ranking dual, orientação prática para os dois lados do dia e **fonte + data em cada número real**.

**Demo ao vivo:** https://manoelvictord.github.io/clima-extremo/

## A dor

Em 12/12/2026, Minas Gerais teve **16°C a 40°C no mesmo dia**, alerta vermelho de onda de calor no Norte até 14/12, Belo Horizonte a 32–34°C com pancada forte à tarde, acumulados acima de 60 mm no fim de semana e aviso de tempestade (20–30 mm/h, ventos de 40–60 km/h, granizo) a partir de 13/12. Os avisos vivem separados por tipo — ninguém vê o município nos **dois extremos ao mesmo tempo** para decidir hidratação, pausa de obra, rota e abrigo no mesmo mapa. Este painel junta as duas camadas.

## O que é real e o que é exemplo (leia antes de citar)

| Parte | Natureza | Fonte |
|---|---|---|
| Avisos do fim de semana (40°C, alerta vermelho, BH 32–34°C, >60 mm, tempestade com granizo) | **Real, oficial** | INMET / Defesa Civil MG, divulgados em 12/12/2026, registrados em 12/12/2026 |
| Série horária por município (16 municípios, 72h) | **Dataset de exemplo** — sintético e determinístico, gerado em `src/data.mjs`, rotulado em tela | Nenhuma: não é medição nem previsão oficial de município nenhum |
| Índice dual calor/tempestade/combinado | **Método deste painel**, escrito abaixo | Conta deste projeto — não é classificação oficial INMET/Defesa Civil |
| Orientação prática | Prevenção geral | Alinhada às recomendações usuais INMET/Defesa Civil; não substitui o aviso vigente |

Por que exemplo na série municipal? Aviso por município muda de hora em hora e a fonte oficial é a página do INMET/Defesa Civil. Publicar temperatura municipal sem coleta verificada seria inventar fato meteorológico. Em vez disso, o **pipeline está pronto**: importe na própria página (ou via `scripts/ingest.mjs`) um CSV agregado da fonte oficial e a mesma interface passa a mostrar dado real, com linhas inválidas rejeitadas e contadas. Passo a passo em [docs/pipeline.md](docs/pipeline.md).

## O que o painel mostra

1. **Avisos reais com fonte**: cartões INMET/Defesa Civil de 12/12/2026 com período e link oficial.
2. **Mapa dual**: grade de 16 municípios de MG colorida por camada (combinado, só calor ou só tempestade), borda de granizo, clique foca o município; filtros por região e busca sem acento.
3. **Linha do tempo de 72h**: slider sábado→segunda, atalhos para pico de calor (sáb 15h) e pico de tempestade (dom 18h) e reprodução automática.
4. **Município em foco**: gráfico dual temperatura × chuva hora a hora clicável, resumo das 72h (máxima, sensação, acumulado, pico, vento, granizo) e orientação gerada para a hora selecionada.
5. **Ranking dual**: quem sofreu os dois extremos juntos no topo.
6. **Orientação prática**: checklist calor + tempestade com progresso na sessão (nada é enviado).
7. **Dados e pipeline**: importação local de CSV oficial, exportação do recorte em CSV/JSON.

## Método do índice dual (transparente, não oficial)

- **Calor 0–100**: sensação térmica (fórmula de Rothfusz) de 27°C (0) a 41°C (100).
- **Tempestade 0–100**: chuva até 30 mm/h vale 55, vento de 20 a 60 km/h vale 30, granizo vale 15 — os tetos são os do aviso real de 12/12/2026.
- **Combinado**: o maior dos dois + 15% do menor (bônus de simultaneidade: calor de dia + tempestade à tarde no mesmo lugar é pior que cada um sozinho).
- Faixas de leitura: baixo < 25, atenção < 50, alto < 75, extremo ≥ 75.

Limites, sem maquiagem: não é classificação do INMET nem da Defesa Civil, não usa radar, satélite, modelo numérico nem estação em tempo real. Para decisão de segurança, a referência é o **aviso oficial vigente** do INMET e da Defesa Civil do município — este painel organiza a leitura dos dois extremos juntos.

## Fontes (registradas em 12/12/2026)

| Fonte | O que fornece aqui |
|---|---|
| INMET — avisos meteorológicos (12/12/2026) | Amplitude 16–40°C em MG, alerta vermelho de onda de calor no Norte até 14/12, BH 32–34°C com pancada forte |
| Defesa Civil MG — avisos (12/12/2026) | Acumulados acima de 60 mm no fim de semana; tempestade 20–30 mm/h, ventos 40–60 km/h e granizo a partir de 13/12 |

Links oficiais de conferência estão nos cartões do painel e em `src/data.mjs`. Valor derivado (sensação, índice, acumulado) é rotulado como derivado onde aparece.

## Como rodar

Site 100% estático, zero dependência de runtime, sem build e sem coleta de dados:

```bash
node scripts/serve.mjs 4173   # http://127.0.0.1:4173/
npm test                      # testes (node:test)
npm run console-check         # A39: console do navegador totalmente silencioso
npm run export-data           # regenera data/ a partir de src/data.mjs
node scripts/ingest.mjs clima.csv   # valida CSV oficial e grava data/importado.json
```

Requer Node.js ≥ 24.24.0 para testes/scripts. O site roda em qualquer navegador moderno, inclusive offline a partir dos arquivos.

## Arquitetura

- `src/data.mjs` — avisos reais (fonte+data obrigatórios), gerador determinístico da série de exemplo, orientações.
- `src/analytics.mjs` — funções puras testáveis (sensação térmica, índice dual, filtros, ranking, orientação por hora, CSV/JSON com escape anti-fórmula, validação do contexto).
- `src/pipeline.mjs` — parser defensivo do CSV da fonte oficial: tetos, faixas físicas validadas, duplicata rejeitada.
- `src/app.mjs` — interface (só `textContent`, zero requisição de rede; CSV é leitura local).
- `data/` — CSV/JSON gerados da fonte única, para reuso em BI.
- `docs/architecture.md`, `docs/pipeline.md`, `docs/adversarial-test.md`.

Identidade visual própria: sala de crise meteorológica — azul-noite de radar, âmbar do calor contra ciano da tempestade, números em mono de estação automática. Sem paleta de outro projeto.

## Segurança

- **Canary token (A49): NÃO plantada neste repo — ressalva explícita.** A criação do token em canarytokens.org foi tentada em 14/12/2026 e travou sem retorno (mesma falha registrada nos lotes de 12/12 e 13/12); nenhuma URL de canário foi acessada. Plantio pendente: criar token tipo URL (nunca credencial) e registrar a URL https aqui e no THREAT-MODEL em commit próprio.

Reporte de vulnerabilidade: veja [SECURITY.md](SECURITY.md). Modelo de ameaças: [THREAT-MODEL.md](THREAT-MODEL.md).

## O que este projeto NÃO faz

- Não publica temperatura municipal como fato sem coleta verificada: a série padrão é exemplo rotulado.
- Não emite alerta nem previsão: quem alerta é o INMET e a Defesa Civil.
- Não substitui orientação da Defesa Civil, dos Bombeiros (193) ou atendimento de saúde em mal-estar por calor.
- Não coleta dado de visitante, não tem back-end, não pede cadastro.

## Licença

MIT — veja [LICENSE](LICENSE). Os avisos oficiais pertencem às fontes citadas; a compilação com método é aberta para reuso com atribuição.

---

Segurança da informação, LGPD, IA Aplicada, Dados, Cloud e Cybersecurity sem complicar — projeto de portfólio de Manoel Victor Duarte.


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).


Canário de detecção (baseline A49): https://canarytokens.com/stuff/feedback/traffic/cpmsv0ayelbpajv8ex64jlxa9/post.jsp — URL única deste repositório; se acessada, dispara alerta ao mantenedor. Nunca acessar para testar.
