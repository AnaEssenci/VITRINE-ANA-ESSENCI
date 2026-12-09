Os banners estáticos atuais são referenciados por `assets/data/banners.json`.

Para futuros banners animados, mantenha versões `desktop` e `mobile` em formatos `.mp4` e `.webm`, com imagem de fallback estática. O HTML deve usar `<video>` com `muted`, `playsinline`, `autoplay` e `<source>` por formato, sem remover o fallback para navegadores sem suporte.
