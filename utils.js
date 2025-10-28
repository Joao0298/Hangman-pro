const fetch = require('node-fetch');
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const path = require('path');
const fs = require('fs');

const dbFile = path.join(__dirname, 'db', 'db.json');
if (!fs.existsSync(path.join(__dirname, 'db'))) fs.mkdirSync(path.join(__dirname, 'db'));
const adapter = new JSONFile(dbFile);
const lowdb = new Low(adapter);
(async () => { await lowdb.read(); lowdb.data ||= { stats: {}, games: {}, words: {} }; await lowdb.write(); })();

function setToArray(value) {
  if (value instanceof Set) return Array.from(value);
  return value;
}
function arrayToSet(arr) { return new Set(arr || []); }

async function request(url, options = {}, retryCount = 0) {
  const res = await fetch(url, options);
  if (res.status === 429) {
    const retryAfter = res.headers.get('retry-after');
    const waitMs = (retryAfter ? parseFloat(retryAfter) * 1000 : (500 * Math.pow(2, retryCount)));
    await new Promise(r => setTimeout(r, waitMs));
    if (retryCount < 5) return request(url, options, retryCount + 1);
    throw new Error('Too many rate limit retries');
  }
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return res.json();
}

// Minimal DiscordRequest stub (registerCommands should be implemented by user)
const DiscordRequest = {
  async registerCommands() { console.log('registerCommands called (stub)'); }
};

module.exports = { request, lowdb, setToArray, arrayToSet, DiscordRequest };
