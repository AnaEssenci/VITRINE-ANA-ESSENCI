# Prévia da loja com o catálogo do GitHub

A branch `preview-ana-essenci` está em modo `git-preview`, definido em `assets/js/store-config.js`.

## Como funciona

- Em qualquer endereço que sirva esta branch, as páginas da loja carregam `assets/data/catalog.local.json` diretamente, sem consultar o Supabase.
- As imagens são as já cadastradas nas pastas `perfumes/`, `kits/` e `assets/`.
- O catálogo, os filtros, a paginação, os destaques e as páginas individuais usam os mesmos IDs existentes.
- Nenhum preço é inventado. Os produtos sem preço exibem “Preço a confirmar”.
- O aviso de prévia permanece visível; a compra e a finalização do pedido ficam desativadas.
- Avaliações reais e newsletter não são simuladas. A configuração e o painel Supabase existentes não são removidos.

## Antes da publicação comercial

Não mesclar esta configuração em produção sem revisão. Depois de confirmar os produtos, preços, disponibilidade e checkout, altere `CATALOG_MODE` para `'published'` se decidir manter a integração comercial com o Supabase. Os hosts locais continuarão em prévia. A branch principal não foi alterada.
