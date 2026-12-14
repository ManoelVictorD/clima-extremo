# Arquitetura — Clima Extremo MG

## Decisão central: procedência ou não entra

O produto é enxergar os dois extremos juntos **sem inventar número**.
A arquitetura separa três naturezas e impede, por teste, que uma se
disfarce de outra:

```
src/data.mjs        avisos REAIS INMET/Defesa Civil (fonte+data) +
                    gerador determinístico da série de EXEMPLO +
                    orientações práticas
src/analytics.mjs   funções puras: sensação térmica (Rothfusz),
                    índice dual calor/tempestade/combinado,
                    filtros, ranking, orientação por hora, CSV/JSON
src/pipeline.mjs    parser defensivo do CSV da fonte oficial
src/app.mjs         interface: só textContent, zero rede
data/               CSV/JSON gerados (scripts/export-data.mjs)
```

## Regras de integridade

1. **Real tem fonte, período e data** — `validarContexto()` reprova
   cartão sem URL https ou sem data de verificação.
2. **Exemplo é rotulado** em tela, README e cada linha
   (`origem: "exemplo"`); teste exige o rótulo.
3. **Índice não é alerta** — método escrito, tetos do aviso real,
   "não oficial" declarado onde o número aparece.
4. **Importado é não confiável** — parser com tetos e faixas físicas;
   linha inválida rejeitada e contada.

## Por que site estático sem build

Custo zero e superfície mínima: sem back-end não há dado de visitante
para vazar nem servidor para invadir. Zero dependência de runtime,
fontes do sistema, mapa de grade em CSS (sem biblioteca de mapa nem
tile externo), gráfico dual em SVG gerado no cliente. A única
devDependency é `playwright-core`, para o console silencioso (A39).

## Identidade visual

Sala de crise meteorológica: azul-noite de radar, âmbar do calor
contra ciano da tempestade, números em mono de estação automática.
Paleta própria, distinta dos projetos irmãos.

## Reuso em BI

`data/serie-exemplo.csv` (separador `;`) e `data/contexto-real.json`
abrem em Power BI/Excel/DuckDB. Regenerar com `npm run export-data`
após editar `src/data.mjs` — nunca editar o CSV à mão.
