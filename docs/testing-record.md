# Final Project - Testing Record

Project: My Movie Watchlist
Developer: Kouseila Kehoul
Date: December 13, 2026

## Functional Testing

| Test | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|---|---|---|---|---|---|
| 1 | Empty watchlist | Add Interstellar | Movie appears | Movie appeared | Pass |
| 2 | Interstellar exists | Add Interstellar again | Duplicate error | Error displayed | Pass |
| 3 | One movie exists | Add Titanic | Two movies displayed | Both movies displayed | Pass |
| 4 | Two unwatched movies | Mark Interstellar as watched | Status changes | Status changed | Pass |
| 5 | One watched movie | Select Watched filter | Only Interstellar appears | Correct movie displayed | Pass |
| 6 | One unwatched movie | Select To Watch filter | Only Titanic appears | Correct movie displayed | Pass |
| 7 | Filter selected | Select All | Both movies appear | Both movies displayed | Pass |
| 8 | Two saved movies | Refresh page | Movies and statuses restored | Data restored | Pass |
| 9 | Two movies exist | Remove Titanic | Titanic disappears | Movie removed | Pass |
| 10 | One movie exists | Cancel Clear List | Movie remains | Movie remained | Pass |
| 11 | One movie exists | Confirm Clear List | List becomes empty | List cleared | Pass |
| 12 | Cleared watchlist | Refresh page | List remains empty | List remained empty | Pass |
| 13 | Empty input | Click Add Movie | Validation error | Error displayed | Pass |
| 14 | Input contains spaces | Click Add Movie | Validation error | Error displayed | Pass |
| 15 | Avatar exists | Add avatar | Duplicate error | Error displayed | Pass |
| 16 | No watched movies | Select Watched filter | Empty message | Message displayed | Pass |
| 17 | Application open | Navigate using Tab | Visible keyboard focus | Focus visible | Pass |
| 18 | Desktop layout | Reduce browser width | Responsive layout | Layout fits correctly | Pass |

## Testing Summary

All 18 recorded tests passed during local testing.
The four core features work correctly.

Local Storage successfully restores saved movies
and their watched status after refreshing.

Input validation prevents empty and duplicate titles.

The interface supports keyboard navigation and
narrow and wide screen layouts.

## Remaining Testing

- Test long movie titles.
- Test repeated watched and unwatched changes.
- Verify that clearing data preserves unrelated storage keys.
- Retest the published GitHub Pages website.
- Record final client feedback.

## Published Website Testing

Date: December 14, 2026

Issue: The published website displayed the old
prototype and the buttons were not working.

Solution: Updated the JavaScript file reference
in index.html to script.js?v=2 to force the
browser to load the latest version.

Retest: The published website functionality
worked after the update.

Outcome: Pass.

## Final Acceptance Testing

Date: December 14, 2026

 Starting Conditions  Action  Expected Result  Actual Result  Outcome 

| Empty list | Add a long movie title | Layout remains responsive | Layout fits correctly | Pass |
| Movie exists | Change watched status repeatedly | Status updates correctly | Status updated | Pass |
| Saved movie | Refresh website | Final status is restored | Status restored | Pass |
| Multiple movies | Test filters and Remove | Correct list displayed | Features worked | Pass |
| Saved movies | Cancel and confirm Clear List | Correct confirmation behaviour | Worked correctly | Pass |
| Unrelated storage key exists | Clear watchlist | Other storage key remains | Test key preserved | Pass |

## Final Testing Conclusion

All recorded functional and acceptance tests passed.
The published application works correctly on desktop
and mobile screen sizes.

Local Storage saves and restores movie data without
affecting unrelated storage keys.

The client was invited to test the completed
application. Final feedback is pending.