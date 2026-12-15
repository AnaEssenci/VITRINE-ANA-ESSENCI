# Auditoria LGPD e privacidade

**Classificação geral:** P1 — dados do controlador e operação real pendentes.

## Evidências técnicas

- Não foram encontrados Google Analytics, Google Tag Manager, Meta Pixel, `localStorage`, `sessionStorage` ou coleta de newsletter ativa no código da vitrine.
- O painel Supabase trata dados de produtos e autenticação de administradores; o uso real do projeto Supabase não foi conectado neste ambiente.
- O fluxo comercial informado envolve WhatsApp, Mercado Pago, fornecedores, transportadoras e possivelmente Mercado Livre; o compartilhamento efetivo ainda precisa ser documentado.

## Correções

- A política de privacidade foi reescrita para não afirmar que dados nunca são coletados ou compartilhados.
- O canal de solicitação foi mantido no e-mail já existente, mas controlador, prazos e procedimento precisam ser validados.
- A newsletter não coleta dados até existir integração aprovada.
- A política de cookies registra o diagnóstico atual e evita banner fictício.

## Pendências

- Identificar controlador, operador, encarregado/canal e retenção.
- Mapear bases legais por fluxo.
- Registrar fornecedores, transportadoras, Mercado Pago, WhatsApp e possíveis transferências internacionais.
- Definir processo de atendimento aos direitos do titular.

## Fonte

- [Lei Geral de Proteção de Dados — Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)
- [ANPD](https://www.gov.br/anpd/pt-br)
