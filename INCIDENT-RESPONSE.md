# Resposta a incidente — clima-extremo (baseline A26/A64)

## Se algo der errado
1. **Conter**: revogar o que vazou (token/sessão/chave) antes de investigar;
   segredo exposto é tratado como comprometido, sem exceção.
2. **Preservar evidência**: logs do CI, alertas (Dependabot/secret/code
   scanning), horário e HEAD afetado — sem apagar nada.
3. **Corrigir**: commit próprio com a correção + teste de regressão que
   falha se o problema voltar (A69); CI verde no novo HEAD antes de declarar
   resolvido.
4. **Comunicar**: se houver dado de terceiro envolvido, avaliar dever de
   comunicação LGPD/ANPD (B7) e registrar a decisão com data.
5. **Aprender**: lição entra na baseline/checklist/CI na mesma passada
   (baseline viva); tabletop trimestral registrado (A64/A68).

## Contatos e canais
- Reporte privado de vulnerabilidade: aba Security do repositório (A44).
- SECURITY.md na raiz traz o canal e o prazo de resposta.
- Canário A49 no README/THREAT-MODEL avisa sondagem silenciosa (nunca
  acessar a URL do canário para testar).

Último exercício: tabletop da auditoria quíntupla 14/12/2026 (cenários:
segredo vazado, conta GitHub roubada, phishing/deepfake — decisão, dono e
tempo registrados no relatório da auditoria). Próximo: até 2027-03-14.

## Comando de incidente (ESP-10, 2026-12-25)

Este painel junta calor e tempestade por município de Minas
Gerais, com mapa hora a hora e orientação prática para os dois
lados do dia. Incidente é orientação errada para a hora errada:
mandar sair no pico de calor, esconder tempestade prevista ou
mostrar número sem fonte e data como se fosse atual.

Canais de alerta: uptime do Pages, relato pelo canal do
`SECURITY.md` e conferência de frescor do pipeline em
`src/pipeline.mjs`. O sinal que declara é a orientação exibida
divergir da calculada por `orientacaoHora` para aquele município e
horário, ou aviso oficial vigente não aparecer no painel. Um
município com orientação invertida já abre o comando, porque a
decisão de quem lê é imediata.

Papéis nomeados, um de cada vez com Manoel Victor Duarte:

- Comandante: decide tirar o painel do ar, congelar a orientação
  com aviso de conferência na fonte oficial ou corrigir no ar.
- Operações: corrige pipeline e regra de orientação, roda os
  testes incluindo a trava de Host do serve local e republica.
- Comunicação: avisa no repositório e na página qual município e
  horário estavam errados e aponta a fonte oficial para conferir
  enquanto durar a correção.

O CSV importado fica no navegador de quem usa, então não há base
para vazar nem restaurar. A reversão volta `data/` e a página ao
último estado com fonte e data conferidas, republicando no Pages;
número sem procedência não volta ao ar.

Estado vivo em nota datada única no repositório: fato confirmado
contra a fonte oficial, decisão, próxima ação e hora da próxima
atualização. Encerra com painel ao vivo batendo com a fonte e
orientação conferida hora a hora no município do defeito.
