# ADR 0001 — Registro de decisões de arquitetura

Status: aceito (2026-12-18, elevação ESP-02).

## Contexto
Painel vivo de extremos em MG: calor e tempestade juntos por município, avisos reais INMET/Defesa Civil de 12/12/2026 com fonte e data, mapa dual, linha do tempo de 72h e orientação prática. Série municipal de exemplo rotulada, pipeline pronto para dado oficial. Site estático, zero dependência de runtime. evolui com auditorias recorrentes de especialistas
(ESP-01–21). Decisão relevante sem registro vira retrabalho e regressão.

## Decisão
Toda decisão estrutural (fronteira de módulo, dependência, formato de
dado, controle de segurança, superfície pública) ganha um ADR numerado
nesta pasta, com contexto, decisão, alternativas e consequência.
Núcleo de regra de negócio fica puro e testável; borda (UI, rede, disco)
depende do núcleo, nunca o contrário (fitness conferida nos testes).

## Consequência
Histórico auditável; revisão de arquitetura compara código × ADR.
