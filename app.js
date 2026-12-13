const quotes = [
  { id: 'small-steps', text: 'Small steps turn intention into distance.' },
  { id: 'clear-questions', text: 'A clear question is the first tool of discovery.' },
  { id: 'careful-work', text: 'Patience gives careful work room to grow.' },
  { id: 'returning-attention', text: 'A path appears where attention returns.' },
  { id: 'new-ideas', text: 'Make space for the idea you have not tried yet.' },
  {
    id: 'what-we-may-be',
    text: 'We know what we are, but know not what we may be.',
    attribution: 'William Shakespeare',
  },
];

const quoteText = document.getElementById('quote-text');
const quoteAttribution = document.getElementById('quote-attribution');
const newQuoteButton = document.getElementById('new-quote');
const favoriteButton = document.getElementById('favorite-quote');
const favoritesList = document.getElementById('favorites-list');
const favoritesEmpty = document.getElementById('favorites-empty');
const statusMessage = document.getElementById('status-message');

const favoritesStorageKey = 'quote-of-the-day:favorites:v1';
const quotesById = new Map(quotes.map((quote) => [quote.id, quote]));

let currentQuote = null;
let favoriteIds = new Set();
let favoriteLoadFailed = false;

function chooseQuote(excludedId) {
  const choices = quotes.filter((quote) => quote.id !== excludedId);
  return choices[Math.floor(Math.random() * choices.length)];
}

function reportStorageFailure(message, error) {
  statusMessage.textContent = message;
  console.error(message, error);
}

function loadFavorites() {
  try {
    const storedFavorites = window.localStorage.getItem(favoritesStorageKey);
    if (storedFavorites === null) {
      return new Set();
    }

    const parsedFavorites = JSON.parse(storedFavorites);
    if (
      !Array.isArray(parsedFavorites) ||
      parsedFavorites.some((quoteId) => typeof quoteId !== 'string' || !quotesById.has(quoteId))
    ) {
      throw new TypeError('Stored favorites must contain known quote IDs.');
    }

    return new Set(parsedFavorites);
  } catch (error) {
    favoriteLoadFailed = true;
    reportStorageFailure(
      'Saved favorites could not be loaded. Quote browsing is still available.',
      error,
    );
    return new Set();
  }
}

function renderQuote(quote) {
  quoteText.textContent = quote.text;

  if (quote.attribution) {
    quoteAttribution.textContent = `— ${quote.attribution}`;
    quoteAttribution.hidden = false;
  } else {
    quoteAttribution.textContent = '';
    quoteAttribution.hidden = true;
  }

  favoriteButton.setAttribute('aria-pressed', String(favoriteIds.has(quote.id)));
}

function renderFavorites() {
  favoritesList.replaceChildren();

  for (const quoteId of favoriteIds) {
    const quote = quotesById.get(quoteId);
    const item = document.createElement('li');
    const content = document.createElement('span');
    content.textContent = quote.text;

    if (quote.attribution) {
      content.append(` — ${quote.attribution}`);
    }

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-favorite';
    removeButton.textContent = 'Remove';
    removeButton.setAttribute('aria-label', `Remove ${quote.text} from favorites`);
    removeButton.addEventListener('click', () => {
      updateFavorite(quote.id, false);
    });

    item.append(content, removeButton);
    favoritesList.append(item);
  }

  favoritesEmpty.hidden = favoriteIds.size > 0;
  favoritesEmpty.textContent = favoriteLoadFailed ? 'Favorites could not be loaded.' : 'No favorites yet.';
}

function updateFavorite(quoteId, shouldBeFavorite) {
  if (favoriteIds.has(quoteId) === shouldBeFavorite) {
    return;
  }

  const updatedIds = new Set(favoriteIds);
  if (shouldBeFavorite) {
    updatedIds.add(quoteId);
  } else {
    updatedIds.delete(quoteId);
  }

  try {
    window.localStorage.setItem(favoritesStorageKey, JSON.stringify([...updatedIds]));
  } catch (error) {
    reportStorageFailure(
      'Favorite could not be saved. Check browser storage permissions and try again.',
      error,
    );
    return;
  }

  favoriteIds = updatedIds;
  favoriteLoadFailed = false;
  statusMessage.textContent = '';
  renderFavorites();
  favoriteButton.setAttribute('aria-pressed', String(favoriteIds.has(currentQuote.id)));
}

favoriteIds = loadFavorites();
currentQuote = chooseQuote();
renderQuote(currentQuote);
renderFavorites();

newQuoteButton.addEventListener('click', () => {
  currentQuote = chooseQuote(currentQuote.id);
  renderQuote(currentQuote);
});

favoriteButton.addEventListener('click', () => {
  updateFavorite(currentQuote.id, true);
});
