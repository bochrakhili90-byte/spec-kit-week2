---
description: "Implementation tasks for Quote of the Day"
---

# Tasks: Quote of the Day

**Input**: Design documents from `specs/001-quote-of-the-day/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui-contract.md`,
and `quickstart.md`

**Organization**: Tasks are grouped by user story so each increment can be implemented and
validated independently where its dependencies allow.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Task can run in parallel with another task in the phase because it edits separate
  files and has no dependency on unfinished work.
- **[Story]**: User-story label (`US1` or `US2`); setup, foundational, and polish tasks have no
  story label.
- Every task names the file or files to create, change, or verify.

## Phase 1: Setup

**Purpose**: Add the minimal browser-test tooling for this static application.

- [X] T001 [P] Add `package.json` with an `npm test` script and `@playwright/test` as a
  development dependency; keep application runtime dependencies empty.
- [X] T002 [P] Configure Chromium and the `http://localhost:8000` base URL in
  `playwright.config.js`, with browser tests discovered under `tests/`.

---

## Phase 2: Foundational

**Purpose**: Create the shared static page shell and visual foundation required by both stories.

- [X] T003 [P] Create the semantic page scaffold in `index.html` with a quote block using
  `.quote-card`, `.quote-text`, and `.quote-attribution`; buttons `#new-quote` and
  `#favorite-quote` with pressed-state support; a favorites list `#favorites-list`; and a polite
  status region `#status-message`. Load `styles.css` and `app.js`.
- [X] T004 [P] Add responsive page, `.quote-card`, `.quote-text`, `.quote-attribution`,
  `#favorites-list`, button, visible keyboard-focus, and pressed-state styles in `styles.css`,
  using the selectors defined in T003.

**Checkpoint**: Static page shell and browser-test setup are ready; user-story behavior can
begin.

---

## Phase 3: User Story 1 - Read and Refresh a Quote (Priority: P1) — MVP

**Goal**: Show one built-in quote and let the visitor request a different quote.

**Independent Test**: Open the page over HTTP, verify one quote from the built-in collection is
displayed, then select "New quote" and verify a different collection entry is shown.

### Tests for User Story 1

- [X] T005 [US1] Write and run failing Playwright acceptance tests in
  `tests/quote-page.spec.js` for one valid initial quote, at least two unique available quotes,
  and "New quote" displaying a different quote from the collection.

### Implementation for User Story 1

- [X] T006 [US1] Add the built-in quote catalog, initial random selection, quote rendering, and
  "New quote" behavior in `app.js`; follow `specs/001-quote-of-the-day/data-model.md` constraints
  for `Quote.id` (required, unique, stable), `Quote.text` (required and non-empty), and
  `Quote.attribution` (optional).
- [X] T007 [US1] Run and fix the US1 Playwright acceptance tests in
  `tests/quote-page.spec.js`; verify quote text and optional attribution render and each new
  selection differs from the currently displayed quote.

**Checkpoint**: US1 is independently usable and testable as the MVP.

---

## Phase 4: User Story 2 - Save and Revisit Favorites (Priority: P2)

**Goal**: Let the visitor add and remove favorites, see the favorites collection, and preserve
the selection state across reloads on the same browser and device.

**Independent Test**: Favorite a displayed quote, reload and verify it remains listed; remove it,
reload again and verify it remains absent. Also verify duplicate additions do not create
duplicate entries.

### Tests for User Story 2

- [X] T008 [US2] Write and run failing Playwright tests in `tests/quote-page.spec.js` for adding
  a favorite, visible pressed state and collection membership, persistence after reload,
  removal remaining absent after reload, duplicate prevention, and visible handling of
  malformed or unavailable storage.

### Implementation for User Story 2

- [X] T009 [US2] Implement favorite add/remove, favorites-list rendering, per-item removal
  controls, localStorage load/save, and explicit storage error feedback in `app.js` and
  `styles.css`; follow
  `specs/001-quote-of-the-day/data-model.md` constraints for `Favorite.quoteId` (must match an
  existing `Quote.id` and occur at most once). Persist a successful change before reflecting it
  as saved in the UI.
- [X] T010 [US2] Run and fix the US2 Playwright tests in `tests/quote-page.spec.js`; verify
  favorite add/remove survives reloads, existing favorites remain unchanged when the current
  quote changes, and storage errors do not appear as successful saves.

**Checkpoint**: Both stories work; saved and removed favorite state is restored correctly.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Verify the integrated page and keep the run guide aligned with the implementation.

- [X] T011 Add and run keyboard acceptance coverage in `tests/quote-page.spec.js`; verify
  keyboard focus, empty-favorites behavior, and storage-failure feedback against
  `specs/001-quote-of-the-day/contracts/ui-contract.md`, then confirm the static-server and
  validation steps in `specs/001-quote-of-the-day/quickstart.md`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001 and T002 can run in parallel.
- **Foundational (Phase 2)**: Starts after setup; T003 and T004 can run in parallel because
  they modify separate files and share the selectors defined in their task descriptions.
- **User Story 1 (Phase 3)**: Starts after the foundation; tests precede quote behavior.
- **User Story 2 (Phase 4)**: Starts after US1 because favorite actions attach to the displayed
  quote; tests precede favorite behavior.
- **Polish (Phase 5)**: Starts after both stories.

### User Story Dependencies

- **US1 (P1)**: Depends only on Setup and Foundational tasks. Delivers the quote page MVP.
- **US2 (P2)**: Depends on US1's displayed quote and page controls; it cannot be integrated
  before US1.

### Within Each User Story

- Write and run the story's tests so they fail for the missing behavior before implementing it.
- Implement the story behavior in its listed files, then run its focused browser tests.
- Complete the story checkpoint before starting the dependent story.

### Parallel Opportunities

- T001 and T002 are independent setup tasks.
- T003 and T004 are independent page-shell and stylesheet tasks.
- Story test tasks must precede implementation tasks; story implementations are sequential
  because US2 depends on the US1 quote view.
- T011 is a cross-cutting final verification after both stories.

---

## Parallel Examples

### Setup and Foundation

```text
Task: T001 Create the package manifest and Playwright test script in package.json
Task: T002 Configure browser test discovery and base URL in playwright.config.js
```

After setup completes:

```text
Task: T003 Create the semantic static page shell in index.html
Task: T004 Add page and keyboard-focus styles in styles.css
```

### User Story Execution

Story behavior is test-first and US2 depends on US1, so these tasks run in order:

```text
T005 -> T006 -> T007 -> T008 -> T009 -> T010
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Setup and Foundational tasks.
2. Complete US1 tests and quote display/refresh behavior.
3. Stop at the US1 checkpoint and verify the page can be previewed over HTTP and the focused
   browser tests pass.
4. Deliver the quote-reading MVP before adding favorites.

### Incremental Delivery

1. Add US1 to deliver one random quote and the "New quote" action.
2. Add US2 to save, list, remove, and persist favorites across reloads.
3. Run cross-cutting keyboard, error-state, and quickstart checks.

---

## Task Format Validation

All tasks use the required unchecked checkbox, sequential task ID, optional parallel marker,
story label only in user-story phases, and an explicit file path.

## Phase 6: Convergence

- [X] T012 Add an accurately attributed public-domain or original built-in quote in `app.js`
  and test attribution display for attributed and unattributed quotes in
  `tests/quote-page.spec.js` per FR-002, US1/AC1, and Constitution II (partial).
- [X] T013 Add a browser test in `tests/quote-page.spec.js` for valid JSON containing an
  unknown favorite quote ID; verify favorites are rejected with visible load feedback while
  quote browsing remains available per `data-model.md` `Favorite.quoteId` and Constitution II
  (partial).

## Phase 7: Convergence

- [X] T014 Make the Favorite action idempotent when the displayed quote is already saved,
  retain removal through each favorite's Remove control, and add a browser regression test;
  update `contracts/ui-contract.md` to match per FR-005, US2/AC5, and Constitution II (partial).
