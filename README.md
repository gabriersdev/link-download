# VideoLink Downloader

Aplicação web estática para transformar listas de texto contendo nomes e URLs de vídeos em botões prontos para download.

Demo disponível em: https://gabriersdev.github.io/link-download

## Como Funciona

O usuário cola no campo de entrada um texto com o título de cada vídeo seguido de sua URL (`http://` ou `https://`). Ao clicar em **Gerar Downloads**, a página faz o parsing linha a linha (ignorando linhas em branco) e exibe um card com botão de download para cada item identificado.

Se uma URL não tiver título na linha anterior, ela recebe automaticamente um nome sequencial (`Video 1`, `Video 2`, etc.).

### Formato de Entrada

```text
Trabalhando com Listas e Arrays

https://example.com/video1.mp4


Trabalhando com Set

https://example.com/video2.mp4
```

## Funcionalidades

- **Parsing automático de listas:** identifica títulos e URLs HTTP/HTTPS ignorando espaços e linhas vazias.
- **Sanitização do nome do arquivo:** remove caracteres inválidos para sistemas de arquivos Windows e Linux (`\`, `/`, `:`, `*`, `?`, `"`, `<`, `>`, `|`) e salva o arquivo com extensão `.mp4`.
- **Download via Fetch/Blob com fallback:** tenta baixar o arquivo via `fetch` para forçar o nome configurado e exibe indicador de progresso; em caso de bloqueio por CORS ou erro de rede, abre o link em nova aba como fallback.
- **Cópia do título:** copia o nome sanitizado do vídeo para a área de transferência ao iniciar o download (em contextos seguros com suporte à Clipboard API).
- **Feedback visual:** notificações toast (Bootstrap), marcação visual dos itens já baixados, botão **Carregar Exemplo** e botão **Limpar**.

## Tecnologias

- **HTML5** e **CSS3** (`assets/style.css`)
- **JavaScript (ES6+)** (`assets/scripts.js`)
- **Vue 3** (via CDN)
- **Bootstrap 5.3.0** (via CDN)
- **AOS 2.3.1** (via CDN)
- **Google Fonts** (`Barlow` e `JetBrains Mono`)

## Estrutura do Projeto

```text
.
├── index.html          # Interface principal e integração com Vue 3 / Bootstrap / AOS
├── assets/
│   ├── scripts.js      # Lógica da aplicação Vue, parser de links e download via Blob
│   └── style.css       # Estilos customizados e tipografia
└── package.json        # Manifesto básico sem dependências instaláveis
```

## Como Executar

O projeto é totalmente front-end e carrega as bibliotecas externas por CDN, não exigindo Node.js nem etapa de build:

1. Clone o repositório:
   ```bash
   git clone https://github.com/gabriersdev/link-download.git
   ```
2. Abra o arquivo `index.html` diretamente no navegador ou sirva a pasta com um servidor HTTP estático (por exemplo, a extensão Live Server do VS Code).
