# Oráculo Visual — página de vendas

Página de vendas estática e responsiva para a coleção digital **Oráculo Visual**, baseada na arquitetura de 12 seções documentada em `docs/referencia/`.

## Missão 1 concluída em 16/12/2026

A página usa cinco capas, sete mockups e dez prévias reais em WebP. Consulte o [inventário](docs/INVENTARIO_ARTES.md) e os [testes](docs/PROGRESSO_CODEX.md). [Página de vendas](https://ooraculovisual.halesesame8.chatgpt.site/) com os dois checkouts oficiais da Cakto.

## Arquivos

- `index.html`: página e conteúdo.
- `styles.css`: design editorial bordô, azul profundo, dourado e marfim, responsivo.
- `script.js`: galeria de dez posições, botões, navegação via teclado, pausa e preferência por movimento reduzido.
- `docs/referencia/`: pesquisa do Work e mapa proporcional do modelo de referência.

## Pré-visualização

Abra `index.html` em um navegador ou use um servidor estático local. O site não requer build nem bibliotecas JavaScript de terceiros. Fontes vêm do Google Fonts, com fontes locais alternativas.

## Publicação

O Sites hospeda a página na raiz e em [colecao](https://ooraculovisual.halesesame8.chatgpt.site/colecao/). Manter os dois endereços sincronizados ao publicar revisões.

A validação do rastreamento e da jornada da cliente precede a divulgação.

## Origem das vendas

Use o endereço da página com parâmetros de campanha, por exemplo `?utm_source=instagram&utm_medium=organic&utm_campaign=oraculo_visual&utm_content=bio`. Use identificadores de campanha sem dados pessoais.

Os dois botões repassam utm_source, utm_medium, utm_campaign, utm_content, utm_term, src e sck da URL atual para a Cakto. Sem parâmetros, os links continuam diretos. O site não grava a origem para visitas futuras. Para auditar a atribuição após uma compra, consulte os detalhes da venda e o painel Analytics → UTM Pro da Cakto.

[Guia da Cakto](https://ajuda.cakto.com.br/pt-br/articles/54-como-usar-utm-e-src-no-link-do-checkout)
