const { test, expect } = require('@playwright/test');

test('shows one quote and changes it when New quote is selected', async ({ page }) => {
  await page.goto('/');

  const quote = page.locator('#quote-text');
  await expect(quote).toBeVisible();
  await expect(quote).toHaveText(/\S+/);
  await expect(page.locator('.quote-text:visible')).toHaveCount(1);

  const initialQuote = (await quote.textContent()).trim();
  await page.getByRole('button', { name: 'New quote' }).click();

  await expect(quote).toHaveText(/\S+/);
  const nextQuote = (await quote.textContent()).trim();
  expect(nextQuote).not.toBe(initialQuote);
});

test('adds and removes a favorite across page reloads', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await page.goto('/');

  const quote = page.locator('#quote-text');
  const quoteText = (await quote.textContent()).trim();
  const favoriteButton = page.getByRole('button', { name: 'Favorite quote' });
  const favorites = page.locator('#favorites-list');

  await favoriteButton.click();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'true');
  await expect(favorites.locator('li')).toHaveCount(1);
  await expect(favorites).toContainText(quoteText);

  await page.getByRole('button', { name: 'New quote' }).click();
  await expect(quote).not.toHaveText(quoteText);
  await expect(favorites).toContainText(quoteText);
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'false');

  await page.reload();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'true');
  await expect(favorites).toContainText(quoteText);

  await page.getByRole('button', { name: `Remove ${quoteText} from favorites` }).click();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'false');
  await expect(favorites.locator('li')).toHaveCount(0);

  await page.reload();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'false');
  await expect(favorites.locator('li')).toHaveCount(0);
});

test('deduplicates stored favorite IDs', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem(
      'quote-of-the-day:favorites:v1',
      JSON.stringify(['small-steps', 'small-steps']),
    );
  });
  await page.reload();

  await expect(page.locator('#favorites-list li')).toHaveCount(1);
});

test('keeps an existing favorite when Favorite is activated again', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await page.goto('/');

  const quoteText = (await page.locator('#quote-text').textContent()).trim();
  const favoriteButton = page.getByRole('button', { name: 'Favorite quote' });
  const favorites = page.locator('#favorites-list');

  await favoriteButton.click();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'true');
  await expect(favorites.locator('li')).toHaveCount(1);

  await favoriteButton.click();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'true');
  await expect(favorites.locator('li')).toHaveCount(1);
  await expect(favorites).toContainText(quoteText);

  await page.getByRole('button', { name: `Remove ${quoteText} from favorites` }).click();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'false');
  await expect(favorites.locator('li')).toHaveCount(0);
});

test('removes a favorite from its list and updates the displayed quote state', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await page.goto('/');

  const quoteText = (await page.locator('#quote-text').textContent()).trim();
  const favoriteButton = page.getByRole('button', { name: 'Favorite quote' });
  await favoriteButton.click();

  await page.getByRole('button', { name: `Remove ${quoteText} from favorites` }).click();
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#favorites-list li')).toHaveCount(0);

  await page.reload();
  await expect(page.locator('#favorites-list li')).toHaveCount(0);
});

test('reports malformed favorite data while keeping quote browsing available', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem('quote-of-the-day:favorites:v1', 'not-json');
  });
  await page.reload();

  await expect(page.locator('#status-message')).toContainText(/could not be loaded/i);
  await expect(page.locator('#quote-text')).toHaveText(/\S+/);
  await page.getByRole('button', { name: 'New quote' }).click();
  await expect(page.locator('#quote-text')).toHaveText(/\S+/);
});

test('reports localStorage read failures while keeping quote browsing available', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new DOMException('Storage is unavailable', 'SecurityError');
      },
    });
  });
  await page.goto('/');

  await expect(page.locator('#status-message')).toContainText(/could not be loaded/i);
  await expect(page.locator('#quote-text')).toHaveText(/\S+/);
  await page.getByRole('button', { name: 'New quote' }).click();
  await expect(page.locator('#quote-text')).toHaveText(/\S+/);
});

test('does not report a favorite as saved when localStorage writes fail', async ({ page }) => {
  await page.addInitScript(() => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'quote-of-the-day:favorites:v1') {
        throw new DOMException('Storage is unavailable', 'QuotaExceededError');
      }

      return originalSetItem.call(this, key, value);
    };
  });
  await page.goto('/');

  const favoriteButton = page.getByRole('button', { name: 'Favorite quote' });
  await favoriteButton.click();

  await expect(page.locator('#status-message')).toContainText(/could not be saved/i);
  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#favorites-list li')).toHaveCount(0);
  await expect(page.locator('#quote-text')).toHaveText(/\S+/);
});

test('supports keyboard operation and the empty-favorites state', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await page.goto('/');

  const quote = page.locator('#quote-text');
  const initialQuote = (await quote.textContent()).trim();
  const newQuoteButton = page.getByRole('button', { name: 'New quote' });
  const favoriteButton = page.getByRole('button', { name: 'Favorite quote' });
  const emptyMessage = page.locator('#favorites-empty');

  await expect(emptyMessage).toBeVisible();
  await expect(page.locator('#favorites-list li')).toHaveCount(0);

  await page.keyboard.press('Tab');
  await expect(newQuoteButton).toBeFocused();
  await expect
    .poll(() => newQuoteButton.evaluate((button) => getComputedStyle(button).outlineStyle))
    .not.toBe('none');

  await page.keyboard.press('Enter');
  await expect(quote).not.toHaveText(initialQuote);
  await page.keyboard.press('Tab');
  await expect(favoriteButton).toBeFocused();
  await page.keyboard.press('Space');

  await expect(favoriteButton).toHaveAttribute('aria-pressed', 'true');
  await expect(emptyMessage).toBeHidden();
  await expect(page.locator('#favorites-list li')).toHaveCount(1);
});

test('renders attribution when available and hides it otherwise', async ({ page }) => {
  await page.addInitScript(() => {
    window.__quoteRandomValue = 0;
    Math.random = () => window.__quoteRandomValue;
  });
  await page.goto('/');

  const attribution = page.locator('#quote-attribution');
  await expect(attribution).toBeHidden();

  await page.evaluate(() => {
    window.__quoteRandomValue = 0.99;
  });
  await page.getByRole('button', { name: 'New quote' }).click();

  await expect(page.locator('#quote-text')).toHaveText(
    'We know what we are, but know not what we may be.',
  );
  await expect(attribution).toBeVisible();
  await expect(attribution).toHaveText('— William Shakespeare');

  await page.getByRole('button', { name: 'Favorite quote' }).click();
  await expect(page.locator('#favorites-list')).toContainText(
    'We know what we are, but know not what we may be. — William Shakespeare',
  );
});

test('rejects stored favorites that reference an unknown quote', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem(
      'quote-of-the-day:favorites:v1',
      JSON.stringify(['unknown-quote-id']),
    );
  });
  await page.reload();

  await expect(page.locator('#status-message')).toContainText(/could not be loaded/i);
  await expect(page.locator('#favorites-list li')).toHaveCount(0);
  await expect(page.locator('#favorites-empty')).toHaveText('Favorites could not be loaded.');
  await expect(page.locator('#quote-text')).toHaveText(/\S+/);

  await page.getByRole('button', { name: 'New quote' }).click();
  await expect(page.locator('#quote-text')).toHaveText(/\S+/);
});
