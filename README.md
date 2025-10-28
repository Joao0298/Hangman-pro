# 🎯 Hangman Pro — Discord Bot

**Hangman Pro** é um jogo da forca interativo e multiplayer para Discord, com botões, dicas, placares e persistência de dados.  
Desenvolvido em **Node.js + Express** com suporte a **interações do Discord via Webhook**.


## Quickstart

1. Copy `.env.example` to `.env` and fill your Discord APP_ID, PUBLIC_KEY and BOT_TOKEN.
2. `npm install`
3. `npm run register`  # registers slash commands
4. `npm start`
5. Configure Discord Interactions endpoint to `https://<your-host>/interactions`

## Docker
Build: `docker build -t hangman-pro .`
Up: `docker-compose up -d`


---

## 🧱 Requisitos

- Node.js 18+  
- Conta no Discord Developer Portal  
- npm instalado  
- (opcional) Docker e ngrok

---

## ⚙️ Instalação local

```bash
git clone https://github.com/seu-usuario/hangman-pro.git
cd hangman-pro
npm install
cp .env.example .env
```
Preencha o `.env` com suas credenciais Discord (APP_ID, PUBLIC_KEY, BOT_TOKEN).

---

## 🌐 Configurar Endpoint (com ngrok)

```bash
npm start
ngrok http 3000
```
Use o link HTTPS do ngrok no campo **Interactions Endpoint URL** do Discord Developer Portal.

---

## 🚀 Comandos principais

```bash
npm run register   # registra comandos no Discord
npm start          # inicia o servidor
npm test           # executa testes Jest
docker-compose up  # sobe com Docker
```

---

## ☁️ Deploy (Render / DigitalOcean)

Configure variáveis de ambiente (APP_ID, PUBLIC_KEY, BOT_TOKEN, PORT=3000)  
Start command: `npm start`  
Interaction URL: `https://<sua-url>/interactions`

---

## 📜 Licença

MIT © 2025 João Nunes
