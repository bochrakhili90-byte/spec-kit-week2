# UI Contract: Quote of the Day

## Page Content

- The page presents one quote at a time, with attribution when available.
- A visible favorites collection lists saved quotes and their attribution when available.
- An empty favorites collection is valid and does not prevent quote browsing.

## Controls and Behavior

- **New quote**: A native button with the accessible name "New quote". Activating it displays
  a different quote from the built-in collection and does not change favorites.
- **Favorite**: A native button associated with the displayed quote, with the stable
  accessible name "Favorite quote" and a pressed state that indicates whether it is saved.
  Activating it adds the quote if it is not already saved; activating it again leaves the
  existing favorite unchanged.
- **Favorite removal**: Each saved quote has a native button with an accessible name that
  identifies the quote and says it removes it from favorites. Activating it removes that quote
  from the collection and clears the displayed quote's pressed state if it is the same quote.
- A quote appears no more than once in the favorites collection.
- Adding a favorite persists it across page reloads on the same browser and device.
- Removing a favorite keeps it absent after reload; if it is displayed again, it is not marked
  as a favorite.

## Storage Feedback

If favorites cannot be read, validated, or saved, the page provides a visible, non-blocking
message that explains that favorites could not be loaded or saved. It does not show a failed
change as persisted. Quote display and quote selection remain available.
