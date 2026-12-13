# Quickstart: Quote of the Day

## Prerequisites

- Node.js 22 or later.
- Python 3 for the built-in static file server used in the example below.
- A Chromium browser installed by Playwright.

The page has no application backend. The local HTTP server only serves static files; HTTP is
used so browser localStorage has a defined origin.

## Install Test Dependencies

From the repository root:

```text
npm ci
npx playwright install chromium
```

## Run the Page Manually

Start a static server from the repository root:

```text
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. Confirm that one built-in quote is visible, use
"New quote" to display another, and add/remove a quote from the favorites collection.

## Run Automated Browser Tests

With the static server running at `http://localhost:8000`, open a second terminal at the
repository root and run:

```text
npm test
```

The browser tests must verify:

1. Initial display contains exactly one quote from the built-in collection.
2. "New quote" selects a different quote and leaves favorites unchanged.
3. Adding a favorite updates the visible collection and survives a reload.
4. Removing a favorite keeps it absent after a reload.
5. Re-adding an existing favorite does not create a duplicate.
6. Malformed stored favorites and storage read/write failures are surfaced without preventing
   quote browsing or reporting an unsaved favorite change as successful.

**Expected result**: All automated browser checks pass; the page remains usable when favorites
are empty, and storage failures are communicated visibly.
