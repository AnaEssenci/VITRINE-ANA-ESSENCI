# Ana Essenci — diagnóstico e reconstrução visual 2027

**Estado:** primeira etapa, nova home em branch dedicada. O domínio e a branch main não são alterados. A versão de referência foi analisada a partir do vídeo de 53,3 s enviado pelo proprietário e comparada ao commit público eb0ff1eb1644cffe0b01149a4da626627f5e8b7c.

## Diagnóstico profissional do vídeo
- 0–12 s: contexto e esboço visual, não interface final.
- 14–17 s: abertura com frasco e spray dourado muito luminoso; névoa, partículas pequenas em diferentes profundidades, logo pontual. Não é possível identificar a tecnologia pela gravação.
- 18–21 s: campanha de Lily, cenário fotográfico imersivo, pétalas grandes em planos variados, frasco iluminado, tipografia editorial, texto e CTA sobre uma composição integrada.
- 22–27 s: entrada numa coleção com título grande, fotografia editorial de ingredientes, cards com fundo particular, nome, volume, preço e estado de interação/“ver detalhes”. O produto ganha espaço como peça de campanha.
- 28–32 s: Egeo recebe paleta e motivos gráficos próprios. A navegação mantém contexto da coleção ativa. Não se pode concluir que há filtros avançados ou checkout funcional pelo vídeo.
- 33–42 s: detalhes em duas áreas, cena do perfume e informações comerciais, seleção visual de produtos via miniaturas, informação de notas/aromas, quantidade, preço e botão; transições de cor e máscaras entre fragrâncias. Não copiar a composição exata; criar tratamento reconhecivelmente próprio.
- 43–53 s: coleções de outras categorias, campanhas táteis e rodapé tipográfico. A Ana Essenci vende perfumes e kits, portanto não deve importar categorias de cosméticos que não possui.

## Comparação com a versão atual
A Ana Essenci já possui abertura, dez perfumes reais, catálogo, filtros, páginas de produto, favoritos, sacola, marcas, famílias olfativas, kits, FAQ, newsletter e rodapé. O problema não é ausência de todas essas funções: é direção visual repetitiva, pouca diferença entre campanhas, abertura alta em que controles ficam perto/fora da dobra e cenas menos imersivas. O vídeo demonstra uma experiência editorial coesa com variação de cor, fotografias e interações de detalhe. Não mostra a versão móvel nem prova que a loja conceitual esteja operacional.

## Novo conceito
"Ateliê de Luz" — marfim, preto quente, champagne, materiais naturais e recortes reais. Evitar reproduzir a interface de terceiros. A home nova utiliza:
- Logo desktop e monograma mobile oficiais; menu à esquerda no celular; navegação distinta desktop; busca, favoritos e sacola em diálogos nativos.
- Abertura com Malbec primeiro, outras duas fragrâncias adjacentes, fundo arquitetônico real existente, materiais fotográficos, halo editorial e efeito luminoso silencioso de duração finita. O efeito é um estudo inicial de partículas, não uma simulação 3D de spray.
- Navegação do protagonista por toque, setas e trilho de miniaturas, cenários em função da categoria. Sem rotação artificial de rótulos.
- Galeria editorial com fundos por produto, cards funcionais, filtros feminino/masculino/presentes; catálogo existente, sem inventar ranking.
- Campanhas femininas/masculinas assimétricas, ingredientes com cores próprias, presentes, marcas e utilidades comerciais.
- Busca que consulta o catálogo local de 427 registros; favoritos compatíveis com a chave já usada na loja.
- Compras ainda desativadas. Newsletter sem persistência/envio, vídeo oficial e avaliações em preparação, sem dados inventados.
- Contatos e regras comerciais mantidos (Pix via Mercado Pago, serviço de entrega e WhatsApp). Nenhum Supabase novo.

## Etapas seguintes
1. Aprovação da home em mobile e desktop, QA visual real, melhorar enquadramento e precisão dos recortes.
2. Abertura cinematográfica definitiva: estudar iluminação, névoa/spray e partículas com oclusão, acabamento realista. Testar em aparelhos modestos; não sacrificar legibilidade ou acesso. O estudo atual não reproduz a animação original.
3. Redesign completo de catálogo, páginas por coleção/marca, detalhes temáticos individuais (notas cadastradas, galeria, miniaturas, relacionados): atualmente continuam usando as rotas e páginas existentes.
4. Completar testes de teclado, leitor de tela, swipe, filtros, 320–1920 px, Safari/Android e desempenho. Revisar preços, disponibilidade, vídeo, avaliações e newsletter antes de liberar compras.

## Arquivos
- index.html (nova estrutura do zero)
- assets/css/essenci-2027.css (novo sistema visual independente)
- assets/js/essenci-2027.js (nova interação pública)
- docs/REDESIGN-2027.md (este diagnóstico)

Não alterar o catálogo, fotos, IDs, administração, CNAME ou hospedagem. A branch pode ser revisada sem afetar a main.
