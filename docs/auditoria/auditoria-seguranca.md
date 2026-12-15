# Auditoria de segurança

**Classificação geral:** P1 enquanto hospedagem, painel e credenciais não forem validados.

## Achados

- Não foram encontrados tokens privados, senhas ou `service_role` no código auditado.
- `admin/admin.js` contém apenas placeholders para URL e chave pública anon do Supabase; o painel permanece desativado até configuração.
- O painel depende de módulo externo `https://esm.sh/@supabase/supabase-js@2`; a dependência e a política de segurança da hospedagem precisam ser controladas.
- Não é possível confirmar cabeçalhos HTTP como CSP, HSTS, `Permissions-Policy` ou `X-Content-Type-Options` apenas pelo repositório estático.
- O catálogo público e o local são separados; a vitrine pública exige publicação aprovada.
- A área `/admin/` está bloqueada para rastreamento, mas `robots.txt` não é controle de acesso.

## Correções

- Validação de URLs de imagens já existente foi preservada.
- Nenhuma integração fictícia com Mercado Pago foi criada.
- O link genérico de WhatsApp foi removido quando não há número configurado.

## Pendências

- Configurar Supabase somente com chave anon pública e aplicar RLS em ambiente real.
- Confirmar headers no servidor/host.
- Revisar dependência externa e política de integridade.
- Fazer teste de segurança autorizado, sem ataques invasivos.
