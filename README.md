# VideoLink Downloader

Este projeto é uma ferramenta web simples que gera botões de download a partir de uma lista de links de vídeos fornecida em formato de texto. É ideal para extrair e baixar facilmente vídeos de listas onde o nome do vídeo e o link estão intercalados, como por exemplo em anotações ou páginas da web copiadas.

## Como Funciona

A ferramenta possui um campo de texto onde você cola a sua lista de links. Ela processa o texto extraindo o nome do vídeo (texto na linha anterior) e o link, gerando um botão de download para cada vídeo encontrado.

### Formato de Entrada

O texto colado deve seguir o padrão onde o nome do arquivo aparece antes do link. As linhas em branco entre os itens são ignoradas pelo sistema.

Exemplo de entrada suportada:

```text
Trabalhando com Listas e Arrays

https://exemplo.com/videoplayback?expire=1780814932&id=123...



Trabalhando com Set

https://exemplo.com/videoplayback?expire=1780815370&id=456...
```

Ao processar o texto acima, a ferramenta gerará dois botões. O primeiro fará o download do vídeo com o nome "Trabalhando com Listas e Arrays.mp4" e o segundo com o nome "Trabalhando com Set.mp4".

## Tecnologias Utilizadas

-   **HTML5:** Estrutura principal da página.
-   **CSS3:** Estilização base.
-   **JavaScript (ES6+):** Lógica de parsing e geração da lista.
-   **Vue.js (v3):** Framework reativo (via CDN) para gerenciar o estado dos botões e o formulário.
-   **Bootstrap (v5):** Framework CSS para a interface visual e layout responsivo.
-   **AOS (Animate On Scroll):** Animações para exibir o conteúdo de forma mais suave.

## Funcionalidades

-   **Processamento Rápido:** Colou o texto, clicou em gerar e os botões aparecem quase instantaneamente.
-   **Atributo de Download Inteligente:** Os botões gerados contam com a tag `download`, que preenche automaticamente o nome do arquivo a ser salvo com o título extraído do texto.
-   **Exemplo Integrado:** Botão para carregar um modelo de como o texto deve ser estruturado.
-   **Limpeza Fácil:** Botão dedicado para zerar a interface e colar uma nova lista.

## Como Executar o Projeto

Como este projeto é puramente Front-End (HTML, CSS e JS) e utiliza bibliotecas através de CDNs, não é necessária a instalação de nenhuma dependência ou servidor (como Node.js).

Basta baixar o repositório e abrir o arquivo `index.html` em qualquer navegador moderno.