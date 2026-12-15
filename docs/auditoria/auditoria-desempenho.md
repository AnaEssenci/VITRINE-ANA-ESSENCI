# Auditoria de desempenho

**Classificação geral:** P2 — sem medição de laboratório neste ambiente.

## Evidências

- O snapshot contém 773 arquivos de imagem, aproximadamente 48,8 MB.
- Cards usam `loading="lazy"`; o banner principal possui dimensões explícitas.
- Não existem vídeos ativos no catálogo atual.
- O catálogo é carregado via `fetch` e produtos são renderizados no cliente.

## Pendências

- Executar Lighthouse em produção e em servidor local.
- Medir LCP, CLS e INP em dispositivos reais.
- Avaliar compressão e imagens derivadas sem substituir originais.
- Avaliar cache, fontes, scripts externos e impacto do catálogo local.

Nenhuma pontuação ou métrica de Core Web Vitals foi inventada.
