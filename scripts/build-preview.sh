#!/usr/bin/env bash
# Build exclusivo da branch de pré-visualização. Não publica o painel/admin,
# SQL, scripts de importação, documentos internos, CNAME ou sitemap comercial.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."
if ! grep -Fq "export const CATALOG_MODE = 'git-preview';" assets/js/store-config.js; then
  echo "Build de prévia interrompido: catálogo não está em modo git-preview." >&2
  exit 1
fi

output="dist/preview"
rm -rf -- "$output"
mkdir -p "$output"

cp -- ./*.html "$output/"
cp -R -- assets perfumes kits pages "$output/"

# Mantém a prévia fora dos índices de busca sem bloquear a leitura do noindex.
find "$output" -type f -name '*.html' -exec sed -i '0,/<head[^>]*>/s//&<meta name="robots" content="noindex,nofollow,noarchive">/' {} +
while IFS= read -r -d '' page; do
  if ! grep -Fq 'content="noindex,nofollow,noarchive"' "$page"; then
    echo "Não foi possível marcar noindex: $page" >&2
    exit 1
  fi
done < <(find "$output" -type f -name '*.html' -print0)
printf 'User-agent: *\nAllow: /\n' > "$output/robots.txt"
printf '/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n' > "$output/_headers"

test -f "$output/index.html"
test -f "$output/assets/data/catalog.local.json"
test ! -e "$output/CNAME"
test ! -e "$output/admin"
test ! -e "$output/supabase"
echo "Prévia pronta em $output"
