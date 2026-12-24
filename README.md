# GeoNome 🌍

Jogo de geografia em **3 arquivos** — `index.html` + `styles.css` + `app.js`: você escreve os nomes
dos países do mundo e cada país certo **aparece pintado no mapa** e entra na lista alfabética
abaixo do mapa.

Abra o `index.html` direto no navegador (duplo clique) ou sirva a pasta:
`python -m http.server 8123` → http://localhost:8123/index.html

## Como jogar

- Digite o nome do país e pressione **Enter**.
- Valem nomes em **português e inglês**, com ou sem acento, em qualquer caixa
  (MAIÚSCULO, minúsculo, Título) e com ou sem hífen/espaço/apóstrofo.
  Também valem formas curtas/alternativas (ex.: `holanda`/`paises baixos`, `tchequia`/`czech republic`).
- **Scroll** = zoom · **arrastar** = mover o mapa (no Globo, arrastar gira o planeta).
- Microestados (Vaticano, Mônaco, Tuvalu, etc.) aparecem como um ponto colorido + pulso.

### 200 países e nações

- **192** dos 193 Estados-membros da ONU — o Estado que reúne quatro nações entra
  **desmembrado** (cada nação é cobrada uma a uma; digitar o nome do Estado inteiro não vale);
- **4** entidades reconhecidas internacionalmente: Vaticano, Palestina, Taiwan e Kosovo.
- A **Antártida** é um continente sem países: aparece **sempre** desenhada (em todas as
  projeções), tem nome no tooltip, mas **não pontua** — digitar "antártida" conta como erro.

### Ilhas e territórios

Territórios administrados por um país do jogo são **pintados junto com o país dono**
(Aruba, Curaçao e Sint Maarten com os Países Baixos; Groenlândia e Ilhas Feroe com a Dinamarca;
Porto Rico, Guam, Marianas e Samoas com os EUA; Nova Caledônia, Polinésia Francesa, Wallis e
Futuna com a França; Hong Kong e Macau com a China; Norfolk e Heard/McDonald com a Austrália;
Cook e Niue com a Nova Zelândia; Åland com a Finlândia). Territórios do antigo Reino Unido
(Bermudas, Falklands etc.) não são pintados por nenhuma das nações britânicas.

## Tema claro/escuro

Botão no canto superior direito (🌙 / ☀️). O padrão é o **tema claro**; a escolha fica salva em
`localStorage` e vale também para o canvas (oceano, gelo, grade, bordas).

## Projeções cartográficas (troca ao vivo)

O **`<select>` fica acima do canvas** (fora da área do mapa) e pode ser trocado durante a partida
sem perder acertos/erros:

| Projeção | Tipo | Observação |
| --- | --- | --- |
| **Mercator** (padrão) | cilíndrica conforme | distorce áreas nos polos; a Antártida é limitada a 72°S para não inflar o polo |
| **Globo (ortográfica)** | perspectiva | arrastar gira o planeta; o zoom (roda ou botões) é sempre em volta do centro, então o globo não sai do lugar |
| **Mollweide** | pseudocilíndrica equivalente | mundo em elipse, áreas fiéis |
| **Equal Earth** | pseudocilíndrica equivalente | proporções parecidas com o globo, áreas fiéis |
| **Equiretangular** | cilíndrica equidistante | mapa "plano" simples |

Todas as fórmulas estão implementadas no próprio arquivo (sem biblioteca de projeções).

### Grade de referência

Sempre desenhada: **meridianos a cada 30°** (com o de Greenwich destacado), **paralelos a cada
30°**, **equador**, **trópicos (±23,44°)** e **círculos polares (±66,56°)** — os trópicos e os
círculos polares em tracejado. No Globo a grade segue o hemisfério visível.

### Antimeridiano

Países que cruzam ±180° (Rússia, Fiji) são **recortados em ±180°** — aparecem uma única vez, sem
cópia do outro lado do mapa. No Globo, os países são recortados no horizonte do hemisfério
visível (o corte acompanha o limbo do globo).

## Configurações (antes do "Começar a jogar")

| Opção | Comportamento |
| --- | --- |
| Erros máximos no total | `0` = sem limite. Ao atingir o limite, a partida termina. |
| Erros máximos por tentativa | Zera a cada país acertado. `0` = sem limite. Ao atingir, a partida termina. |
| Bordas dos países | Desenha os contornos de todos os países (ajuda). |
| Bandeiras na lista | Ícone da bandeira (flag-icons) ao lado do país acertado. |
| Agrupar acertados por continente | Lista separada por continente, em ordem alfabética dentro de cada um. |
| Contadores por continente | Mostra `x de total · faltam y` e barra de progresso por continente. |
| Tempo total | Cronômetro regressivo; mínimo **3 minutos** (aceita horas, minutos e segundos). |
| Projeção do mapa | Projeção inicial (pode ser trocada depois ao vivo). |

Continentes usados nos contadores: África (54), Ásia (49), Europa (48), América do Norte (2:
Canadá e Estados Unidos), América Central (21: México, istmo e Caribe), América do Sul (12) e
Oceania (14).

**Tipografia:** nenhum texto da página usa fonte menor que **16px** (o corpo usa 17px); há um
teste automático que percorre todos os elementos e falha se encontrar algo abaixo disso.

## Dados

- **Nomes e variantes**: `src/countries.json` (pt-BR + inglês + formas alternativas,
  normalizadas sem acento/pontuação e sem conectores como *de/do/e/and/of/the*).
- **Bandeiras**: código **ISO 3166-1 alfa-2** → classe `fi-XX` da
  [flag-icons 7.2.3](https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/7.2.3/css/flag-icons.min.css)
  (as nações britânicas usam `gb-eng`, `gb-sct`, `gb-wls` e `gb-nir`). Os códigos são conferidos
  contra o CSS real da biblioteca.
- **Geometria dos países**: [world-atlas](https://www.npmjs.com/package/world-atlas) 2.0.2
  (`countries-50m.json`, TopoJSON do Natural Earth, domínio público), carregado via CDN
  (jsDelivr com fallback para unpkg) e decodificado no próprio arquivo.
- **Nações do Reino Unido**: `src/uk.json` — polígonos de Inglaterra, Escócia, País de Gales e
  Irlanda do Norte extraídos do Natural Earth 10m admin-1 (`geonunit`), unidos por nação com
  `polygon-clipping`, simplificados (Douglas–Peucker, 0,006°) e arredondados para 3 decimais.
- **Armadilhas do dataset já tratadas**: o id `036` vem em duas geometrias (Austrália continental
  + ilhas Ashmore/Cartier) e ambas são somadas; Tuvalu não tem polígono em 50m e é desenhado
  como ponto; Kosovo não tem id ISO e é casado pelo nome.

