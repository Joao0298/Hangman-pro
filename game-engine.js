class HangmanGame {
  constructor(word, opts = {}) {
    this.word = word.toLowerCase();
    this.maxAttempts = opts.maxAttempts || 6;
    this.attempts = 0;
    this.guessed = new Set();
    this.status = 'playing';
    this.outcome = null;
  }
  processGuess(playerId, letter) {
    if (this.status !== 'playing') return { success: false, error: 'Game finished', won: this.outcome === 'won', lost: this.outcome === 'lost' };
    letter = letter.toLowerCase();
    if (this.guessed.has(letter)) return { success: false, error: 'Already guessed', won: false, lost: false };
    this.guessed.add(letter);
    if (!this.word.includes(letter)) this.attempts++;
    const won = this.word.split('').every(ch => ch === ' ' || this.guessed.has(ch));
    const lost = !won && this.attempts >= this.maxAttempts;
    if (won || lost) { this.status = 'finished'; this.outcome = won ? 'won' : 'lost'; }
    return { success: true, won, lost, message: won ? 'You won!' : lost ? 'You lost' : 'Guess recorded' };
  }
  getGameState() {
    const revealed = this.word.split('').map(ch => (ch === ' ' ? ' ' : this.guessed.has(ch) ? ch : '_')).join('');
    return { revealedWord: revealed, attempts: this.attempts, maxAttempts: this.maxAttempts, guessedLetters: Array.from(this.guessed), status: this.status };
  }
  requestHint(playerId) {
    for (const ch of this.word) {
      if (ch === ' ') continue;
      if (!this.guessed.has(ch)) { this.guessed.add(ch); break; }
    }
  }
  surrender(playerId) {
    this.status = 'finished';
    this.outcome = 'lost';
  }
}

module.exports = { HangmanGame };
