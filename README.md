# Oráculo Visual — página de vendas

Página de vendas estática e responsiva para a coleção digital **Oráculo Visual**, baseada na arquitetura de 12 seções documentada em `docs/referencia/`.

## Missão 1 concluída em 16/12/2026

A página usa cinco capas, sete mockups e dez prévias reais em WebP. Consulte o [inventário](docs/INVENTARIO_ARTES.md) e os [testes](docs/PROGRESSO_CODEX.md). As compras ficam desativadas até a integração dos checkouts oficiais.

## Arquivos

- `index.html`: página e conteúdo.
- `styles.css`: design editorial bordô, azul profundo, dourado e marfim, responsivo.
- `script.js`: galeria de dez posições, botões, navegação via teclado, pausa e preferência por movimento reduzido.
- `docs/referencia/`: pesquisa do Work e mapa proporcional do modelo de referência.

## Pré-visualização

Abra `index.html` em um navegador ou use um servidor estático local. O site não requer build nem bibliotecas JavaScript de terceiros. Fontes vêm do Google Fonts, com fontes locais alternativas.

## Publicação

GitHub Pages: em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`. Isso gera um endereço gratuito quando a publicação for concluída. Alternativa: conectar o repositório à Cloudflare Pages; framework **None** e diretório de saída `/` (site estático). Nenhuma dessas configurações foi executada automaticamente.

## Checklist antes das vendas

1. Conferir os produtos, preços, imagens, entrega, garantia e área de membros na Cakto.
2. Publicar a página e integrar os dois checkouts oficiais.
3. Validar rastreamento e jornada da cliente antes da divulgação.
