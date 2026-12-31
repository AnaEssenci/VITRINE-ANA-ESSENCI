# Ana Essenci — reconstrução comercial local 2027
## Direção aprovada
Exposição direta, sem abertura animada, inspirada nos padrões de apresentação vistos no vídeo enviado pelo proprietário (22–53 s): catálogo com materiais temáticos, fundos individuais, cards com foco nos frascos, apresentação imersiva, miniaturas e troca de perfume. A interface é uma composição própria em marfim, champagne e cacau. A arte gourmand foi criada para a Ana Essenci; recortes, fotografias, logos, cenas e ícones originais do repositório foram reaproveitados. Não foram reproduzidos layout nem assets de terceiros.
## Operação comercial
- Exclusivamente Nerópolis, GO. Entrega em mãos gratuita quando combinada nessa modalidade; demais condições são confirmadas. Nenhuma entrega nacional, frete nacional ou prazo antigo anunciado.
- Sacola de **consulta**, com quantidades, remoção, persistência local e mensagem WhatsApp preenchida. Confirmar entrega na cidade antes de abrir a conversa. Nenhum checkout, pagamento ou pedido automático. Pagamento Pix via link Mercado Pago somente após confirmação.
- Os 427 registros do Git foram preservados, sem Supabase. Todos estavam pendentes, não publicados, indisponíveis e sem preço. A vitrine de aprovação mostra os produtos para consulta, sem afirmar disponibilidade. Antes de lançar a loja, o proprietário precisa confirmar quais pode fornecer e revisar valores/estoque. Não alterar o arquivo de catálogo só para simular uma venda.
- Favoritos e sacola usam as mesmas chaves de localStorage da versão anterior.
- Oferta consultiva: texto de desejo, utilidade e chamada para consultar condições de hoje. Não incluir contagem regressiva, desconto, avaliação ou escassez falsos.
- Para uma oferta real, editar `assets/data/offers-local.json`. Exemplo de estrutura (valores de exemplo não são preços reais; **não ativar sem validação**):
  ```json
  {"offerProducts":[{"productId":"ID_REAL_DO_CATALOGO","enabled":false,"originalPrice":199.90,"price":179.90,"startsAt":"2027-01-01T00:00:00-03:00","endsAt":"2027-01-07T23:59:00-03:00"}]}
  ```
  O código exibe uma oferta somente se o produto real estiver aprovado, publicado e disponível, se os valores forem positivos e reduzidos, e se o momento atual estiver no intervalo. A data final é exibida de acordo com a data/hora de Brasília. Para qualquer valor regular, revisar o catálogo.
- Newsletter: solicitação voluntária de novidades via WhatsApp; não armazena e-mails. Avaliações: convite para enviar experiências reais; publicar somente avaliações autorizadas. Tutorial de compra em texto e área destinada ao vídeo real.
## Arquitetura
- Home, catálogo, categorias, kits, marcas e página de produto no mesmo sistema visual. Rotas institucionais preservadas e adaptadas à entrega local.
- `assets/css/essenci-2027.css`, `assets/js/essenci-2027.js`, `assets/data/offers-local.json`, `assets/images/cenarios/campanha-gourmand.webp`.
- Favicon, logos desktop e mobile, foto real, filtros de marca/categoria, busca, ordenação, modal, páginas individuais, menu à esquerda, WhatsApp flutuante e ícone oficial Pix.
- Interface adaptativa para celular/PC. Preferência de movimento reduzido respeitada; sem áudio, sem abertura, sem dependência de animação pesada.
- Catálogo e fotos permanecem no Git. A prévia HTML autônoma inclui imagens locais disponíveis e consulta fotos restantes por URL do site; a branch usa os caminhos do Git.
## Antes de lançar
Aprovar aparência em navegador real, conferir valores/volume/notas/disponibilidade, confirmar termos comerciais e políticas com profissional habilitado, adicionar vídeo real e avaliações autorizadas. A branch de reconstrução é uma prévia, com noindex. O domínio e a main permanecem intocados.
