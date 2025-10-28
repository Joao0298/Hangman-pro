const { HangmanGame } = require('../game-engine');

describe('HangmanGame core', () => {
  test('winning the game by guessing all letters', () => {
    const game = new HangmanGame('abc', { maxAttempts: 6 });
    game.processGuess('p1', 'a');
    game.processGuess('p1', 'b');
    const res = game.processGuess('p1', 'c');
    expect(res.won).toBe(true);
    expect(game.getGameState().status).toBe('finished');
  });

  test('losing the game by exceeding attempts', () => {
    const game = new HangmanGame('xy', { maxAttempts: 1 });
    game.processGuess('p1', 'a');
    const res = game.processGuess('p1', 'b');
    expect(res.lost).toBe(true);
    expect(game.getGameState().status).toBe('finished');
  });

  test('hint reveals a letter', () => {
    const game = new HangmanGame('hello', { maxAttempts: 6 });
    const before = game.getGameState().revealedWord;
    game.requestHint('p1');
    const after = game.getGameState().revealedWord;
    expect(after).not.toBe(before);
  });

  test('surrender ends the game', () => {
    const game = new HangmanGame('test', { maxAttempts: 6 });
    game.surrender('p1');
    expect(game.getGameState().status).toBe('finished');
  });
});
