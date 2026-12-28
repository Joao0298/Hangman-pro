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

## Cloudflare Workers (prepared; not deployed)

A Cloudflare Workers entry point is available at `src/worker.js`. The
`wrangler.toml` configures the Worker name as `hangman-pro`; no deployment
is performed by the repository tests or this configuration alone.

Before deploying, set the Discord application public key as a Worker secret
(or non-secret Worker variable) named `PUBLIC_KEY` in the Cloudflare project.
It must be the 32-byte hexadecimal public key from the Discord Developer Portal.
The Worker verifies the raw request body and Discord Ed25519 signature before
answering PING or other interactions. Do not put the public key or bot token in
source control; never place `BOT_TOKEN` in client-visible or Worker code.

Routes:

- `GET /health` — returns a JSON health response.
- `POST /interactions` — validates `X-Signature-Ed25519` and
  `X-Signature-Timestamp`, answers PING with PONG, and preserves the current
  Express handler's minimal button-guess/generic acknowledgement behavior.

### Runtime and persistence limitation

The existing `utils.js` initializes LowDB through `fs` and a JSON file at
`db/db.json`. Cloudflare Workers do not provide a writable local filesystem,
and the current HTTP interaction handler does not actually call LowDB or wire
`GameManager` into Discord interactions. The Worker therefore intentionally
runs independently of the Express/LowDB modules and does not claim durable game
state. Multiplayer games, stats, and persistence need a Worker-compatible
storage layer (for example, Durable Objects or D1) before those features can be
considered available on Cloudflare. The Express server and its existing tests
remain unchanged.
