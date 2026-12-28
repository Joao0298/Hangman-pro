# Hangman Pro — Discord Bot

![Hangman Pro](assets/hangman-pro-banner.svg)

**Hangman Pro** é um jogo da forca interativo e multiplayer para Discord, com botões, dicas, categorias, níveis de dificuldade, placares e persistência de dados. Desenvolvido em **Node.js + Express** com suporte a interações do Discord via webhook HTTP.

## Recursos

- Partidas multiplayer com botões de letras e navegação
- Dicas, categorias e níveis de dificuldade
- Placares e persistência de dados
- Slash commands e componentes interativos do Discord
- Endpoint de interações com validação de assinatura
- Health check em `GET /health`

## Quickstart

Requisitos: Node.js 18 ou superior.

```bash
git clone https://github.com/Joao0298/Hangman-pro.git && cd Hangman-pro && npm install && cp .env.example .env
```

Preencha o `.env` localmente, sem commitar valores, com as variáveis `APP_ID`, `PUBLIC_KEY` e `BOT_TOKEN` (veja `.env.example`).

Registre os slash commands e inicie o servidor:

```bash
npm run register && npm start
```

Configure no Discord Developer Portal a **Interactions Endpoint URL** como `https://SEU-DOMINIO/interactions`. Para desenvolvimento local, exponha a porta do servidor com ngrok e use a URL HTTPS gerada seguida de `/interactions`.

Guia detalhado e verificado: [docs/discord-setup.md](docs/discord-setup.md).

## Docker

```bash
docker build -t hangman-pro . && docker-compose up -d
```

## Comandos e testes

- `npm start` — inicia o servidor de interações
- `npm run register` — registra os slash commands
- `npm test` — executa a suíte de testes

## Deploy

O projeto pode ser publicado em serviços como Render ou DigitalOcean, desde que a URL pública HTTPS aponte para o servidor Express e as variáveis `APP_ID`, `PUBLIC_KEY` e `BOT_TOKEN` sejam configuradas no painel do provedor, nunca no repositório. Depois do deploy, atualize a Interactions Endpoint URL no Discord Developer Portal para `https://SEU-DOMINIO/interactions` e confirme `GET /health`.

## Criativos

Artes originais sem emojis, em azul-marinho, azul elétrico e dourado:

- Banner do repositório: `assets/hangman-pro-banner.svg`
- Variação arcade: `assets/hangman-pro-arcade.svg`

![Hangman Pro arcade](assets/hangman-pro-arcade.svg)

As versões PNG geradas no Gemini/Nano Banana ficam na pasta Downloads do mantenedor para upload manual com os nomes esperados `assets/hangman-pro-banner.png` e `assets/hangman-pro-arcade.png`.

## Licença

MIT © 2025 João Nunes
