const MessageComponentTypes = { BUTTON: 2, ACTION_ROW: 1 };
const ButtonStyleTypes = { PRIMARY: 1, SECONDARY: 2, SUCCESS: 3, DANGER: 4 };

function createGameComponents(gameId, guessedLetters = new Set(), page = 0) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const lettersPerPage = 10;
  const totalPages = Math.ceil(alphabet.length / lettersPerPage);
  const start = page * lettersPerPage;
  const pageLetters = alphabet.slice(start, start + lettersPerPage).split('');

  const actionRows = [];
  for (let i = 0; i < pageLetters.length; i += 5) {
    const rowLetters = pageLetters.slice(i, i + 5);
    const components = rowLetters.map(letter => ({
      type: MessageComponentTypes.BUTTON,
      custom_id: `hangman_guess_${gameId}_${letter}`,
      label: letter.toUpperCase(),
      style: guessedLetters.has(letter) ? ButtonStyleTypes.SECONDARY : ButtonStyleTypes.PRIMARY,
      disabled: guessedLetters.has(letter)
    }));
    actionRows.push({ type: MessageComponentTypes.ACTION_ROW, components });
  }

  actionRows.push({
    type: MessageComponentTypes.ACTION_ROW,
    components: [
      { type: MessageComponentTypes.BUTTON, custom_id: `hangman_hint_${gameId}`, label: '💡 Hint', style: ButtonStyleTypes.SUCCESS },
      { type: MessageComponentTypes.BUTTON, custom_id: `hangman_surrender_${gameId}`, label: '🏳️ Surrender', style: ButtonStyleTypes.DANGER },
      { type: MessageComponentTypes.BUTTON, custom_id: `hangman_new_game_${gameId}`, label: '🔄 New Game', style: ButtonStyleTypes.SECONDARY }
    ]
  });

  const navComponents = [];
  if (page > 0) navComponents.push({ type: MessageComponentTypes.BUTTON, custom_id: `hangman_page_${gameId}_${page - 1}`, label: '◀️ Prev', style: ButtonStyleTypes.SECONDARY });
  if (page < totalPages - 1) navComponents.push({ type: MessageComponentTypes.BUTTON, custom_id: `hangman_page_${gameId}_${page + 1}`, label: 'Next ▶️', style: ButtonStyleTypes.SECONDARY });
  if (navComponents.length) actionRows.push({ type: MessageComponentTypes.ACTION_ROW, components: navComponents });

  return actionRows;
}

module.exports = { createGameComponents };
