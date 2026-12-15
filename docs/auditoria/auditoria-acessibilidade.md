# Auditoria de acessibilidade

**Classificação geral:** P2 — melhorias implementadas; validação completa pendente.

## Implementado

- `lang="pt-BR"` nas páginas auditadas.
- Texto alternativo nas imagens de catálogo, detalhe, logo e banners.
- Rótulos nos filtros gerados pelo JavaScript.
- Foco visível em links, botões, campos, `summary` e miniaturas.
- Menu atualiza `aria-expanded` e rótulo de abrir/fechar.
- Miniaturas de produto podem ser acionadas por Enter ou Espaço.
- Diálogo de imagem possui rótulo e botão de fechamento.
- CSS respeita `prefers-reduced-motion`.

## Pendências

- Executar axe-core, leitor de tela, teclado completo e testes em zoom de 200%.
- Revisar contraste real de todas as imagens e estados.
- Revisar todas as páginas legadas e o painel administrativo.

## Fonte

- [WCAG 2.2 — W3C](https://www.w3.org/TR/wcag/)
