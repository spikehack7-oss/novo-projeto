# Oráculo Visual — página de vendas

Página de vendas estática e responsiva para a coleção digital **Oráculo Visual**, baseada na arquitetura de 12 seções documentada em `docs/referencia/`.

## Situação atual

[Relatório de validação e materiais pendentes](docs/PROGRESSO_CODEX.md) · 15/12/2026. O Chrome foi testado em 390, 820 e 1440 px de largura por 900 px de altura. O CSS agora centraliza os livros na coluna disponível e permite alcançar a décima prévia em todas essas larguras.

- Implementados: abertura, galeria com dez prévias ilustrativas, benefícios, método, público, coleção, três materiais adicionais, planos, informações de acesso e FAQ.
- Preços configurados: **Essencial R$ 27,90** (2 PDFs) e **Completo R$ 37,90** (5 PDFs).
- Pendentes: inserir as **capas e mockups originais**, substituir a galeria ilustrativa por **páginas reais**, adicionar e testar os **links oficiais do checkout Cakto**, validar garantia/entrega de acordo com a configuração real e publicar na hospedagem.
- **Importante:** os botões de compra ficam desabilitados até a chegada dos links verdadeiros; não há falsa oferta, contagem regressiva ou garantia inventada.
- Não foram alterados arquivos ou configurações do projeto original do Lovable.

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

1. Trazer as imagens oficiais dos cinco livros e mockups, já produzidos em conversas anteriores, para `assets/` no repositório. As composições CSS atuais são **ilustrativas e temporárias**.
2. Inserir prévias de páginas reais, garantindo que cada miniatura corresponda ao PDF anunciado.
3. Obter os links oficiais de compra dos dois pacotes da Cakto e trocar os botões desabilitados por links reais com destinos separados.
4. Confirmar garantia, acesso, suporte, política de privacidade, termos e eventuais requisitos legais na Cakto.
5. Após integrar as imagens, repetir os testes em celular 390px, tablet 820px, desktop 1440px, menu, teclado, carrossel, FAQ, checkout, rastreamento e recebimento dos produtos.
6. Somente após a validação do funil, iniciar as postagens orgânicas.

## Referências de material produzido

Foram encontrados arquivos anteriores na Biblioteca do ChatGPT, incluindo:
- `Oraculo-Visual-v2.html` (versão anterior da landing page);
- `Mockup_Oraculo_Visual_Oferta_Completa.webp`;
- `Mockup_Oraculo_Visual_Guia.webp`;
- `Mockup_Oraculo_Visual_Pacote_Quadrado.webp`;
- `Capa_A_Sabedoria_das_52_Cartas.jpg`;
- `Meu_Diario_das_Cartas.pdf`;
- `Quando_a_Leitura_Trava.pdf`;
- `Da_Tiragem_a_Primeira_Consulta.pdf`.

Estarem na Biblioteca do ChatGPT **não** significa que estejam publicados no GitHub ou disponíveis por URL pública.

**Fonte oficial:** GitHub `spikehack7-oss/novo-projeto`, branch `main`. Lovable é apenas referência/preview.
