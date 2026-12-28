# Pré-visualização local do catálogo

## Como ativar

Inicie um servidor local na pasta `VITRINE-ANA-ESSENCI` e abra a página em `localhost`, `127.0.0.1` ou `::1`.

O frontend detecta automaticamente esses hosts e carrega somente `assets/data/catalog.local.json`. Não é necessário adicionar query string, publicar arquivos ou alterar o Supabase.

## Regras de segurança

- O modo local só é ativado em hosts de loopback.
- Em produção, o frontend importa o cliente oficial do Supabase e consulta somente produtos `published = true` e `review_status = approved`.
- O modo local não consulta o Supabase.
- Produtos locais aparecem com nome, marca, categoria, kit e imagens reais do catálogo.
- Preços continuam como “Preço sob consulta” quando ausentes.
- Sacola, WhatsApp e compra ficam desativados no modo local e para produtos sem preço/disponibilidade.
- Nenhum produto é publicado, aprovado, alterado ou enviado ao banco.
- Nenhuma chave administrativa é usada ou exposta.
