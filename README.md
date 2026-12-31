# Ana Essenci

Vitrine estática mobile e desktop em HTML, CSS e JavaScript, hospedável no GitHub Pages. O domínio oficial usa o repositório principal. A vitrine está em revisão comercial, sem pagamento automático ou confirmação de estoque.

## Estrutura
- `index.html`, `catalogo.html`, categorias, marcas, produto e páginas de ajuda: rotas existentes.
- `assets/css/essenci-2027.css` e `assets/js/essenci-2027.js`: estilos e lógica da vitrine.
- `assets/data/catalog.local.json`: 427 registros de perfumes e kits; `perfumes/`, `kits/`: fotografias originais.
- `assets/images/`: logos, favicon e ícones; `assets/ae-vitrine/`: recortes fotográficos usados nos produtos.
- `admin/`, scripts de importação, catálogo público e schema original permanecem preservados, sem conexão do novo frontend ao Supabase.

## Prévia e operação
Execute `python -m http.server 8000` na raiz e abra localhost:8000.
A prévia permite consulta de itens ainda não aprovados; não confirma preço, estoque ou compra. Entrega exclusivamente em Nerópolis, GO. Pagamentos Pix, cartão e dinheiro, combinados no WhatsApp. Os dados comerciais devem ser conferidos antes do lançamento.
Para regenerar o catálogo, use o importador existente. Não inclua chaves privadas no frontend.
