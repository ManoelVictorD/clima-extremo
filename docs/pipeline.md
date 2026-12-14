# Pipeline para o dado oficial (INMET / Defesa Civil MG)

A série municipal padrão do Clima Extremo é **dataset de exemplo
rotulado**. Este é o passo a passo para substituí-la por dado real
verificado, sem mudar a interface.

## Formato de entrada

CSV (separador `;` ou `,`), uma linha por município/hora:

```
municipio;regiao;hora_global;temperatura_c;umidade_pct;chuva_mm_h;vento_kmh;granizo
Belo Horizonte;Metropolitana de BH;42;28,5;82;22;48;1
```

- `hora_global`: 0–71 (sáb 00h → seg 23h da janela exibida);
- `granizo`: 0 ou 1; duplicata município/hora é rejeitada;
- faixas físicas validadas (temperatura -10–55°C, umidade 0–100%,
  chuva 0–300 mm/h, vento 0–250 km/h); linha inválida é contada com
  motivo, nunca vira zero.

## Coleta — fontes oficiais

1. **INMET** (https://portal.inmet.gov.br/): avisos meteorológicos
   vigentes e dados das estações automáticas (temperatura, umidade,
   chuva, vento) por município/estação.
2. **Defesa Civil MG** (https://www.defesacivil.mg.gov.br/): avisos à
   população, acumulados e ocorrências (granizo, alagamento).
3. Agregar por município/hora na janela desejada e registrar: data e
   hora da coleta, estação/fonte de cada variável e definição usada
   (medido vs. previsto — nunca misturar sem declarar).

## Validação e uso

```bash
node scripts/ingest.mjs clima-real.csv   # valida e grava data/importado.json
```

Ou importe o mesmo CSV na própria página (leitura local, nada é
enviado). Para publicar edição com dado real, substitua o gerador de
exemplo em `src/data.mjs` mantendo `origem` com fonte e data da
coleta, atualize o README e rode `npm run export-data` + `npm test`.

## Cuidados

- Aviso tem validade: registrar início/fim e nunca citar aviso
  vencido como vigente.
- Medido, previsto e estimado são naturezas diferentes — declarar.
- Granizo é ocorrência pontual: ausência de registro não prova
  ausência do fenômeno.
