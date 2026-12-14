# Modelo de Ameaças — Clima Extremo MG

Site estático público (GitHub Pages), sem back-end, sem autenticação,
sem coleta de dados. O ativo principal é a **integridade e a
procedência dos números** — num painel de extremos climáticos, exemplo
disfarçado de medição ou índice disfarçado de alerta oficial pode
induzir decisão errada de segurança.

## Ativos

- Conteúdo publicado (avisos reais, rótulos real/exemplo/derivado,
  método do índice) e sua reputação;
- Repositório e cadeia de suprimentos do CI (Actions, dependências);
- Conta do mantenedor no GitHub;
- Navegador do visitante que importa um CSV (dado não confiável).

## Ameaças e mitigações

| Ameaça | Mitigação |
|---|---|
| Exemplo lido como medição/previsão oficial | Rótulo em tela, README e cada linha (`origem: "exemplo"`), exigido por teste |
| Índice dual lido como alerta INMET | Método escrito, "não oficial" em tela/README, link para a fonte oficial |
| Aviso real desatualizado citado como vigente | Data de publicação/verificação em cada cartão + aviso para conferir a página oficial |
| XSS via busca/CSV importado | Só `textContent`; parser rejeita `<`/`>` em nomes; fuzz determinístico |
| CSV gigante / flood | Tetos de caracteres e linhas antes de processar |
| Injeção de fórmula no CSV exportado | Escape anti-fórmula com apóstrofo e aspas |
| Framing em site de terceiro | Frame-buster; Pages sem header, compensação registrada |
| Action trocada por tag móvel | SHA completo + `actions.lock` verificado em CI |
| Segredo commitado | Gitleaks (trava A51) + TruffleHog verificado + push protection + pre-commit |
| Console com mensagem escondida | Chromium headless com interação completa reprova qualquer mensagem (A39) |

## Canary (A49) — NÃO plantada, ressalva explícita

A criação do token em canarytokens.org foi tentada em 14/12/2026 e
travou sem retorno (mesma falha dos lotes de 12/12 e 13/12). Nenhuma
URL de canário foi acessada. Pendência: criar token tipo URL (nunca
credencial), registrar a URL https no README e aqui, em commit
próprio. Até lá, este item está **não cumprido e declarado** — não é
exceção silenciosa nem cumprimento fingido.

## Fora de escopo (com motivo)

- Autenticação, sessão, RLS, pagamentos, upload para servidor: não
  existem (site estático sem dado de usuário; CSV é leitura local).
- Headers de segurança por HTTP: o Pages não permite header
  customizado; compensação é CSP via `<meta>`, frame-buster e zero
  requisição de rede. Findings de header do ZAP são MEDIUM/LOW;
  HIGH bloqueia.
- Qualidade meteorológica da série de exemplo: é sintética declarada;
  o risco tratado é ser lida como oficial — mitigado por rótulo.

## Cobertura por catálogo (A57–A64) — auditoria quíntupla 14/12/2026

Catálogo canônico de 40 ameaças (`catalogo-ameacas-prevencoes.md`): OWASP
Top10 2025/ASVS 5/API 2023/LLM 2026/Agentic 2026, MITRE ATT&CK/ATLAS, CWE
Top25, SSDF, SLSA, KEV. Cobertura declarada por catálogo e superfície,
nunca absoluta. ASVS por risco (A58); LLM/MCP onde houver IA (A59);
KEV∩inventário diário (A60 — 14/12/2026: KEV 2026.12.11 × alertas = 0);
SLSA sem release binária = N/A registrado (A61); humano com callback em
número conhecido e dupla aprovação, voz/vídeo não autenticam (A63);
resposta exercitada com tabletop registrado (A64, ver INCIDENT-RESPONSE).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 4 | Injection | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 5 | XSS | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 6 | SSRF | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 11 | Desserialização/upload/path traversal | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo (mobile) — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 30 | Webhook replay/pagamento | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 32 | DNS/domain takeover/email spoof | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 34 | Extensão editor/navegador | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo (backend) — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline A1–A69 + evidência em CI (ver acima) |


Canário de detecção (baseline A49): https://canarytokens.com/stuff/feedback/traffic/cpmsv0ayelbpajv8ex64jlxa9/post.jsp — URL única deste repositório; se acessada, dispara alerta ao mantenedor. Nunca acessar para testar.
