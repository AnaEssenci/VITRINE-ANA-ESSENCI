# Relatório de testes

**Data:** 10 de dezembro de 2026

## Executados

- Parse de `assets/data/catalog.local.json`: aprovado.
- Parse de `assets/data/catalog.json`: aprovado.
- Conferência de imagens referenciadas pelo catálogo local: 0 ausentes.
- Conferência de IDs duplicados: 0.
- Conferência de caminhos de imagem duplicados: 0.
- Conferência de referências `href`/`src` locais existentes no HTML: 0 quebradas na varredura inicial.
- Verificação de presença de produtos publicados/aprovados: 0 publicados e 0 aprovados.
- Verificação do estado Git: sem `git add`, `git commit` ou `git push` executados.

## Não executados

- Lighthouse/Core Web Vitals.
- axe-core e leitor de tela.
- Testes reais em todas as larguras listadas.
- Compra, Pix, Mercado Pago, WhatsApp, entrega ou envio de mensagens.
- Teste de produção, DNS, HTTPS e headers do servidor.
- Testes de segurança invasivos.

## Limitação do ambiente

Node.js não está instalado neste ambiente, portanto `node --check`, Playwright local, Lighthouse e scripts Node não foram executados.
