# Data Model: Quote of the Day

## Quote

A distinct entry in the built-in collection.

| Field | Type | Rules |
|---|---|---|
| `id` | String | Required and unique within the collection; stable across page reloads and releases |
| `text` | String | Required and non-empty |
| `attribution` | String or absent | Optional; display when present |

The collection contains at least two unique quotes. The currently displayed quote is selected
from this collection and held only for the current page view; it is not persisted.

## Favorite

A relationship between the visitor's saved set and a `Quote`.

| Field | Type | Rules |
|---|---|---|
| `quoteId` | String | Must match a quote `id`; occurs at most once in the saved set |

The saved set is serialized as a JSON array of quote IDs using the versioned localStorage key
`quote-of-the-day:favorites:v1`. An absent key represents an empty favorites collection.
Duplicate IDs are reduced to one favorite. If the stored value is malformed or contains an ID
that does not exist in the built-in collection, the page reports that saved favorites could
not be loaded rather than silently presenting invalid state as valid.

## State and Transitions

| Action | State transition |
|---|---|
| Page opens | Select one quote at random; load and validate saved favorite IDs |
| New quote | Select a quote other than the current quote; leave saved favorites unchanged |
| Add favorite | Add the current quote ID if absent, persist the set, then reflect the saved state |
| Remove favorite | Remove the current quote ID, persist the set, then reflect the removed state |
| Reload page | Select a quote again and restore the saved favorite set |

Favorite changes are reflected in the UI only after persistence succeeds. If storage access,
JSON parsing, stored-ID validation, or writing fails, the page reports the problem and does not
present an unsaved change as successful. The quote view and "New quote" action remain usable.
