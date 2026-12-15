# Ana Essenci

Vitrine estática em HTML5, CSS3 e JavaScript, compatível com GitHub Pages e domínio personalizado. O catálogo local é gerado a partir da estrutura de `perfumes/` e mantém itens sem imagem como rascunhos.

## Estado atual

- 427 produtos identificados nas pastas de `perfumes/` e `kits/`.
- 390 perfumes e 37 kits; todos os 427 registros possuem fotografias no snapshot atual.
- 1.144 fotografias de produtos, aproximadamente 85,26 MB; o inventário inclui os arquivos locais não rastreados preservados durante a auditoria.
- Produtos incompletos permanecem com `published: false`, `review_status: pending` e `developmentOnly: true` no catálogo local.
- O catálogo público em `assets/data/catalog.json` continua separado e não publica automaticamente itens ainda não revisados.
- Não há vídeos no acervo atual; `assets/data/banners.json` já reserva campos opcionais para MP4/WebM.

Para regenerar o catálogo local:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\import-catalog.ps1
```

O importador reconhece produtos em estruturas `categoria/marca/produto`, `categoria/marca/linha/produto` e kits em `kits/genero/produto`, preserva dados já preenchidos quando consegue associá-los por imagem e não inventa dados comerciais.

## Desenvolvimento local

Como os catálogos são carregados por `fetch`, use um servidor local em vez de abrir os HTML diretamente com `file://`:

```powershell
python -m http.server 8000
```

Depois abra `http://localhost:8000/`. Nesse modo, produtos `developmentOnly` podem ser visualizados, mas continuam sem publicação comercial.

## Supabase e painel

O painel está em `admin/` e usa Supabase Auth. Configure somente a URL do projeto e a chave pública `anon` em `admin/admin.js`; nunca coloque `service_role` ou credenciais privadas no frontend.

Execute `supabase/schema.sql` no SQL Editor do projeto. O schema habilita RLS, limita alterações a usuários com perfil `admin`, mantém imagens públicas somente para leitura e restringe escrita no bucket `product-images` a administradores.

O painel permite manter nome, marca, categoria, linha, volume, preço, descrição, família, notas, disponibilidade, status de revisão e imagens. A publicação só é efetivada quando o status é `approved`.

## Páginas da vitrine

As páginas raiz incluem início, feminino, masculino, unissex, kits, páginas das cinco marcas, detalhe de produto e páginas de atendimento, privacidade, entrega e trocas. A vitrine local mostra itens `developmentOnly`; a publicação exige `published: true`, revisão aprovada e configuração do catálogo público.

## Imagens e banners

Os logos responsivos estão em `assets/images/logos/desktop/` e `assets/images/logos/mobile/`. Os banners são descritos por `assets/data/banners.json` e ficam em `assets/images/banners/`. Arquivos JPEG identificados anteriormente com extensão `.webp` foram ajustados para `.jpg`, sem reprocessamento visual.

Produtos sem imagem usam `assets/images/placeholder.svg`. Imagens carregadas nos cards usam lazy loading e caminhos são validados no catálogo e no painel.

## Publicação

Publique o conteúdo desta pasta em uma branch `gh-pages` ou configure GitHub Pages para a raiz do projeto. O domínio oficial configurado é `anaessenci.com.br`, definido também no arquivo `CNAME`.

Pedidos permanecem exclusivamente pelo WhatsApp. Preços, descrições, volumetrias, famílias olfativas e disponibilidade devem ser preenchidos somente após conferência comercial.
