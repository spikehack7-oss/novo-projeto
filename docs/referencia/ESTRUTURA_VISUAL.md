# Especificação visual observada

Prévia isolada no navegador integrado, altura de janela 900 px. Cada célula indica corpo do título / entrelinha aproximada / altura do bloco em pixels CSS. A altura inclui o conteúdo original e deve permanecer automática. O rodapé não tem título. Faixa superior e margens externas ficam fora da tabela.

|Bloco|390|820|1440|
|---|---|---|---|
|Abertura|24/26 / 1477|42/45 / 1657|50/54 / 1652|
|Galeria|26/30 / 751|40/46 / 926|40/46 / 1106|
|Conteúdo|26/33 / 1916|38/48 / 2510|38/48 / 1279|
|Promoção|26/30 / 737|40/46 / 659|46/53 / 615|
|Público|34/36 / 1032|42/45 / 860|48/50 / 752|
|Inventário|30/32 / 2603|40/42 / 2608|40/42 / 2615|
|Bônus|28/29 / 3174|40/42 / 2188|40/42 / 1350|
|Planos|24/28 / 2509|36/41 / 2892|36/41 / 1915|
|Garantia|24/29 / 675|32/38 / 595|32/38 / 393|
|Acesso|26/29 / 1526|40/44 / 1158|40/44 / 967|
|FAQ|28/48 / 1942|42/71 / 1750|42/71 / 1685|
|Rodapé|— / 680|— / 426|— / 384|

![Comparativo das alturas](capturas/mapa.svg)

## Composição e medidas

- Família declarada Montserrat, alternativas Inter, Lato e sistema. H1 800, títulos geralmente 700–800, acesso 900 e abertura de bônus 500. Na abertura desktop a promessa usa 27/32 e a explicação 23/34,5. H1 central com largura medida de 325, 685 e 920 px. Inventário limitado a 680 e FAQ a 800 no desktop.
- Fundos em ordem no mapa. Azul #254774, marfim #FCFBF8, coral #DB6057, branco, garantia #2970AE e rodapé preto. Texto escuro #122B1E ou marfim sobre azul. Botões #98E425. Faixa vermelha superior de aproximadamente 62 px no desktop.
- Recuos laterais usuais de 20 px no celular e 60 nas telas maiores, abertura até 80. Respiro vertical por lado de 40/70 nos blocos 3, 5, 6 e 7. Abertura e planos 30/50, galeria 50/90, promoção 35/55, garantia 40/60, acesso 60/80 e FAQ 25/50.
- Abertura sempre empilhada. Quadrado de 325/600/600 px. Galeria com espaços de 316×447, 399×564 e 526×744, proporção A4. Trilho recortado nas bordas, largura por item de 95%, 70%, 55% e 40% conforme classes base, sm, md e lg. Movimento horizontal automático confirmado por mudança de posição. Dez posições, sem setas ou pontos visíveis. Arraste, pausa e velocidade exata não verificados. Na adaptação oferecer controles acessíveis e pausa.
- Conteúdo em uma coluna no celular e duas a partir de md, intervalo de 24/40 px. Imagem à esquerda em 3:4 com 325×433, 315×420 e 625×833. Aos 820 px o bloco cresce para 2510 px. Preferir empilhar até haver largura de leitura.
- Público com cartões em 1/2/2 colunas, intervalos 16/20. Título ao lado da grade apenas na maior largura. Inventário com quadrado de 273/420/420. Bônus em 1/2/4 colunas com intervalos de 20/24 e espaços 4:3 de 323×242, 324×243 e 300×225.
- Planos empilhados em 390 e 820, lado a lado em 1440. Básico com quadrado de 279/300/300. Garantia com selo e texto. Acesso em 1/3/3 colunas com intervalos 20/24. FAQ sempre em coluna.
- Botões desktop em largura × altura, raio e duração de transição. Abertura 636×62, 10, 300 ms. Promoção 494×65, 50, 300 ms. Inventário 601×62, 50, 300 ms. Link básico 346×58, 14,5, 200 ms. Acesso 423×92, cápsula, 200 ms. Cinco chamadas internas aparentes e dois links de compra. Apenas a primeira chamada teve destino testado. Primeira pergunta aberta por clique cresceu de 82 para 155 px enquanto a seguinte permaneceu com 82.
 
## Alcance das evidências

As três larguras são simulações. Os limites exatos dos pontos de quebra não foram medidos. Mockups, galeria e imagens de bônus eram espaços reservados tracejados. Não inferir fotografia ou acabamento 3D. Seis recortes temporários foram capturados para consulta. Por restrição de reprodução, o mapa original registra a página em escala vertical com colunas de largura uniforme, sem redistribuir imagens, textos comerciais ou links de terceiros. Não há captura integral em pixels.
