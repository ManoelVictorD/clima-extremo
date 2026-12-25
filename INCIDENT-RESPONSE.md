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

Referência: Google SRE Workbook, capítulo de gestão de incidentes.
Vale para o incidente típico deste produto: aviso oficial desatualizado apresentado como vigente, série de exemplo confundida com medição, CSV importado gerando orientação errada ou site adulterado.

| Papel | Quem assume | Responsabilidade neste produto |
|---|---|---|
| Comandante do incidente | Manoel Victor Duarte, mantenedor | Abre o incidente, classifica a gravidade, decide conter, corrigir ou tirar do ar e declara o encerramento |
| Operações | Manoel Victor Duarte, em turno separado do comando | Executa a contenção e a correção, roda os testes e confere o resultado ao vivo |
| Comunicação | Manoel Victor Duarte, em turno separado da operação | Avisa quem usa pelo canal do SECURITY.md e pelo registro público do repositório, dizendo o que houve, o que já foi feito e o que a pessoa deve fazer |

Como é uma pessoa só, os três papéis nunca são exercidos ao mesmo
tempo: primeiro o comando decide e registra, depois a operação
executa, depois a comunicação avisa. Se outra pessoa entrar no
projeto, cada papel passa a ter nome próprio nesta tabela antes de
qualquer incidente.

Documento vivo do estado: enquanto o incidente estiver aberto, o
comandante mantém uma única nota datada no repositório, com hora de
abertura, fato confirmado na fonte, gravidade, decisão tomada,
próxima ação e hora da próxima atualização. Alerta de ferramenta não
abre incidente sozinho: o fato é confirmado na fonte antes de
qualquer comunicação. O encerramento exige correção publicada,
conferência ao vivo e registro de causa e prevenção nova, se houver.
