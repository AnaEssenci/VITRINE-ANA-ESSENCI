# Auditoria de SEO

**Classificação geral:** P2 — base técnica parcialmente implementada.

## Implementado ou confirmado

- `CNAME` aponta para `anaessenci.com.br`.
- `robots.txt` referencia sitemap e bloqueia `/admin/` e `/docs/auditoria/` para rastreamento.
- Sitemap inclui páginas institucionais e de catálogo sem incluir a área administrativa.
- Canonical é criado nas páginas dinâmicas; a página de produto passou a incluir o identificador carregado.
- Páginas principais possuem `title` e várias possuem `meta description`.
- Open Graph básico e metadados sociais dinâmicos foram adicionados.
- Página `404.html` foi criada com `noindex`.

## Pendências

- Favicon real.
- Dados estruturados Organization/Product/Breadcrumb apenas quando os dados forem reais e visíveis.
- Validação externa do domínio, Search Console e URLs publicadas.
- Revisão da imagem social e dos metadados no domínio publicado.
- Revisão de títulos e descrições das páginas de marcas.

## Fontes

- [Google Search Central](https://developers.google.com/search)
