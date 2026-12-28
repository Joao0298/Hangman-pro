const express = require('express');

const { verifyKey } = require('discord-interactions');
const { createGameComponents } = require('./component-helpers');
const { GameManager } = require('./game-engine');
const { DiscordRequest, setToArray, arrayToSet } = require('./utils');

const app = express();
const PORT = process.env.PORT || 3000;
app.disable('x-powered-by');
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'hangman-pro' }));

// Interactions route must use raw body for signature verification
app.post('/interactions', express.raw({ type: '*/*', limit: '1mb' }), async (req, res) => {
  const signature = req.get('X-Signature-Ed25519');
  const timestamp = req.get('X-Signature-Timestamp');
  const raw = req.body;
  try {
    if (!verifyKey(raw, process.env.PUBLIC_KEY, signature, timestamp)) {
      return res.status(401).send('invalid request signature');
    }
  } catch (err) {
    console.error('verifyKey error', err);
    return res.status(401).send('invalid signature');
  }

  // parse json after verify
  let payload;
  try {
    payload = JSON.parse(raw.toString());
  } catch (err) {
    console.error('json parse err', err);
    return res.status(400).send('bad request');
  }

  // PING
  if (payload.type === 1) return res.send({ type: 1 });

  // minimal example: respond to a button custom_id starting with hangman_guess_
  if (payload.type === 3) { // MESSAGE_COMPONENT
    const customId = payload.data.custom_id;
    if (customId && customId.startsWith('hangman_guess_')) {
      // echo back a small ephemeral message
      return res.send({
        type: 4,
        data: {
          content: `You pressed ${customId.split('_').pop()}`,
          flags: 64
        }
      });
    }
  }

  res.send({ type: 4, data: { content: 'Interaction received', flags: 64 } });
});

// other routes
app.use(express.json());

// Vercel imports this module as a serverless function; listen only when run directly.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Hangman Pro Server running on port ${PORT}`);
  });
}

module.exports = app;
