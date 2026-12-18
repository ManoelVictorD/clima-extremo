# Changelog — Clima Extremo MG

## [Não publicado]

### Adicionado
- Elevações ESP-01–21 aplicadas (especialistas 2026-12-18): documentação de produto/arquitetura/privacidade/SLO/rollback, release fechada com SBOM e atestação, acessibilidade de teclado, lint/format reais e dependências vigiadas.

## 1.0.0 — 2026-12-14

- Painel vivo de extremos em MG: avisos reais INMET/Defesa Civil de
  12/12/2026 (16–40°C, alerta vermelho de calor no Norte até 14/12,
  BH 32–34°C + pancada, >60 mm no fim de semana, tempestade com
  granizo) com fonte+data em cada cartão; mapa dual calor ×
  tempestade de 16 municípios com linha do tempo de 72h e reprodução;
  gráfico dual temperatura × chuva do município em foco; ranking
  dual; orientação prática calor + tempestade; importação local de
  CSV oficial e exportação do recorte.
- Série municipal padrão é dataset de exemplo sintético e
  determinístico, rotulado em tela, README e dados; pipeline de
  ingestão da fonte oficial pronto e documentado (`docs/pipeline.md`).
- Índice dual transparente (sensação de Rothfusz; tetos do aviso
  real; bônus de simultaneidade), declarado não oficial.
- Site estático sem build, zero dependência de runtime, identidade
  própria (sala de crise: azul-noite, âmbar × ciano), CSP estrita,
  console silencioso verificado, CI completo de segurança e Pages.
- Ressalva A49: canary não plantada (criação travou em 14/12/2026);
  registrado no README, SECURITY e THREAT-MODEL.
