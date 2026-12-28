# Configuracao do Hangman Pro no Discord

Guia verificado no Discord Developer Portal e na documentacao oficial de Interactions.

## Aplicativo

- Nome: Hangman Pro
- APP_ID publico: 1432765626560155719
- Bot: Hangman Pro
- Contextos de instalacao: guild e usuario
- Escopos de guild: applications.commands e bot
- Permissoes de guild: Ver canais, Enviar mensagens, Inserir links e Ver historico de mensagens (inteiro 84992)

## Variaveis de ambiente

Copie .env.example para .env e preencha localmente, sem commitar valores:

```env
APP_ID=
PUBLIC_KEY=
BOT_TOKEN=
```

Nunca publique BOT_TOKEN ou PUBLIC_KEY em chat, issue, commit ou README. O token deve ser copiado ou redefinido somente pelo dono da conta no Developer Portal, na aba Bot.

## Interactions Endpoint URL

O servidor Express expoe POST /interactions e GET /health. Publique o servidor em uma URL HTTPS publica e configure no Developer Portal, em General Information > Interactions Endpoint URL:

```text
https://SEU-DOMINIO/interactions
```

O Discord envia um PING de verificacao ao salvar; o endpoint precisa responder PONG e validar a assinatura Ed25519 com PUBLIC_KEY. Sem uma URL publica ativa, esse campo nao pode ser concluido. Para desenvolvimento local, exponha a porta com ngrok e use a URL HTTPS gerada seguida de /interactions.

## Comandos

Com .env preenchido localmente:

```bash
npm install
npm run register
npm start
```

npm run register cadastra os slash commands do projeto usando APP_ID e BOT_TOKEN do ambiente local.

## Referencias oficiais

- https://docs.discord.com/developers/interactions/overview
- https://docs.discord.com/developers/interactions/receiving-and-responding
- https://discord.com/developers/applications
