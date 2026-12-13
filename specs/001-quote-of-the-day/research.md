# Research: Quote of the Day

## Decisions

### Static client-side application

- **Decision**: Use plain HTML, CSS, and browser JavaScript. Keep the quote collection in the
  page's JavaScript and make no application API or backend calls.
- **Rationale**: This follows the user's explicit technology and scope constraints and is
  sufficient for one built-in quote list and local favorites.
- **Alternatives considered**: A frontend framework or server-backed application. Both add
  dependencies and behavior outside the requested scope.

### Favorite persistence

- **Decision**: Store a JSON array of stable quote IDs in localStorage under a versioned key.
  Treat the IDs as a set: adding an existing favorite has no duplicate effect, and removing a
  favorite removes its ID.
- **Rationale**: localStorage persists across browser sessions for the same origin and is
  available without a backend. Stable IDs preserve favorite identity independently of quote
  text formatting.
- **Alternatives considered**: sessionStorage, which is session-scoped; cookies or remote
  storage, which are unnecessary for this single-device, no-backend feature.

### localStorage origin and failure handling

- **Decision**: Serve the page from an HTTP(S) origin for development and testing. Validate
  stored JSON and quote IDs when loading. If access, parsing, or writing fails, show a clear
  non-blocking status message; do not claim a favorite change succeeded if it could not be
  persisted. Quote browsing remains available.
- **Rationale**: MDN documents localStorage as origin-scoped and persistent across sessions,
  notes that it can throw `SecurityError`, and states that behavior for `file:` URLs is
  undefined. Explicit feedback follows the project constitution's failure-handling principle.
- **Alternatives considered**: Opening `index.html` directly from disk or silently falling
  back to in-memory favorites. Neither guarantees reload persistence or gives the visitor an
  accurate indication of saved state.

### Repeated quote selection

- **Decision**: On "New quote", select from the built-in collection excluding the currently
  displayed quote. Previously displayed quotes may appear again on later selections.
- **Rationale**: This satisfies the spec's requirement that each selection differ from the
  current quote without introducing history or no-repeat-session behavior.
- **Alternatives considered**: Preventing repeats until the entire collection has been shown.
  That behavior is not requested and adds unnecessary state.

### Browser testing

- **Decision**: Use `@playwright/test` only for development-time browser tests. Use accessible
  roles and names in tests, especially for the "New quote" and favorite controls. Serve the
  static page over HTTP during tests.
- **Rationale**: The repository has no existing test infrastructure. Playwright provides
  browser-level interaction and reload testing for the required localStorage behavior while
  leaving the application framework-free.
- **Alternatives considered**: Manual-only testing, which does not meet the constitution's
  requirement for automated tests of behavior; unit-only tests, which cannot verify browser
  reload persistence end to end.

## Sources

- MDN, [`Window.localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage):
  origin scope, persistence, `SecurityError`, and undefined `file:` URL behavior.
- WHATWG HTML Living Standard, [Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html):
  normative Web Storage API reference.
- Playwright, [Introduction](https://playwright.dev/docs/intro): browser test framework and
  supported browsers.
- Playwright, [Locators](https://playwright.dev/docs/locators): recommended role-based,
  user-facing locators for robust interaction tests.
