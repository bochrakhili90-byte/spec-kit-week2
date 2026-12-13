# Week 2: Spec-Driven Development

## Environment and tools

- GitHub Copilot with Spec Kit **1.5.0**.
- PowerShell on Windows.
- Python **3.12.10** was available through the Python launcher. At final verification, the
  unqualified `python` command resolved to Python 3.14.3.
- Plain HTML, CSS, and JavaScript; no backend. Favorites are persisted in `localStorage`.
- Playwright (`@playwright/test`) for Chromium browser tests. The system Node version was
  12.22.12, so test commands used a temporary Node **22.24.0** runtime:
  `npx --package=node@22 -c "npm test"`.
- A Python static HTTP server on port 8000 provided the local origin for browser tests.

## Prompts used

The feature workflow prompts were:

1. `/speckit-constitution Create principles focused on code quality, testing, and maintainability.`
2. `/speckit-specify A quote-of-the-day page: one random quote from a built-in list, a "New quote" button, and favoriting that persists across reloads.`
3. `/speckit-plan Use plain HTML/CSS/JavaScript, no backend; persist favorites in localStorage.`
4. `/speckit-tasks`
5. Implementation and convergence were invoked three times each, in this order:

   ```text
   /speckit-implement
   /speckit-converge
   /speckit-implement
   /speckit-converge
   /speckit-implement
   /speckit-converge
   ```

The constitution was subsequently ratified with this follow-up:

> Set the initial constitution ratification date to 2026-12-13. Resolve the TODO(RATIFICATION_DATE) placeholder and verify that no unresolved placeholders remain. Preserve all five principles and version 1.0.0. Do not proceed to specification or implementation yet.

The specification review and refinement prompts were:

> Review the existing specification in specs/001-quote-of-the-day/spec.md.
>
> Identify one genuine ambiguity or missing behavioral requirement, particularly regarding repeated quotes, removing favorites, or persistence across page reloads.
>
> Show me the exact original requirement, explain why it is ambiguous, and propose a clearer, testable version.
>
> Do not modify any files or implement anything yet. Keep the feature within the professor's original scope.

> I approve the proposed specification refinement regarding favorite removal persistence. Update spec.md with the refined acceptance scenario and ensure all related functional requirements and acceptance criteria are consistent with it.
>
> Preserve all unrelated requirements. Revalidate the requirements checklist and show me the exact before-and-after changes for our final writeup.
>
> Do not implement any code or proceed to planning yet.

## Specification refinement: persistent favorite removal

The refinement made removal persistence explicit, not just saving a favorite. The exact
before-and-after wording recorded during the session follows.

**FR-007 — before**

> Favorites MUST remain available after the page is reloaded on the same browser and device.

**FR-007 — after**

> Favorite selections MUST persist across page reloads on the same browser and device: quotes that remain favorited MUST remain available, and quotes removed from favorites MUST remain absent and not be identified as favorites if displayed again.

**Acceptance Scenario 3 — before**

> Given a quote is in the favorites collection, when the visitor removes it from favorites, then it is no longer identified as a favorite or listed in the collection.

**Acceptance Scenario 3 — after**

> Given a quote is in the favorites collection, When the visitor removes it from favorites and reloads the page on the same browser and device, Then it remains absent from the collection and is not identified as a favorite if displayed again.

The related measurable criterion was added:

> **SC-005:** Every quote removed from favorites before a page reload remains absent from the collection afterward on the same browser and device.

This refinement led to browser coverage that removes a saved quote, reloads the page, and verifies it remains absent and is not marked as a favorite if shown again. The implementation stores favorite IDs in `localStorage`; removing a favorite persists the updated set before the UI reflects the change.

## Implementation and convergence history

| Round | Implementation | Convergence |
|---|---|---|
| 1 | Completed T001–T011. The initial browser suite passed **8 tests**. | Identified missing coverage for quote attribution and stored unknown favorite IDs; appended T012 and T013. |
| 2 | Implemented T012 with an attributed public-domain Shakespeare quote and attribution tests; implemented T013 with invalid stored-ID coverage. The complete suite passed **10 tests**. | Identified that activating Favorite on an already-saved quote removed it, conflicting with US2/AC5; appended T014. |
| 3 | Implemented T014: Favorite became idempotent, removal remained available through each favorite’s Remove control, and the UI contract and tests were updated. After adjusting an existing test to use the explicit Remove control, the full suite passed **11 tests**. | No remaining findings. Final outcome: **Converged**; no new tasks were appended. |

T012 covered attribution for attributed and unattributed quotes. T013 verified that unknown quote IDs in stored favorites produce visible load feedback while quote browsing remains available. T014 covered repeating the Favorite action without removing or duplicating the saved quote.

All 14 tasks were marked complete at final verification.

## Reflection

Specifying the small page in separate artifacts felt like overhead before any code existed, and the first implementation pass seemed complete before convergence found additional test gaps. That extra structure paid off by turning the gaps into traceable tasks and making the favorite-removal behavior testable across reloads. Test-first work exposed the repeated-Favorite toggle mismatch and the full suite caught an older test that still expected toggle removal. The final convergence pass provided a clear check that the implementation and artifacts agreed.

## Limitation

**SC-004 was not evaluated:** no usability study with 10 first-time visitors was conducted, so the criterion that at least 9 can complete the actions without assistance remains unverified.
