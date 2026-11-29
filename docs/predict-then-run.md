# Predict, Then Run

## Function I wrote

Function name: `normalizeSearchQuery`

File: `js/CatalogViewModel.js`

In one sentence, what it does: It trims whitespace around a search and replaces repeated whitespace inside it with one space.

## Predictions written before running

| Input | My predicted output |
| --- | --- |
| `"  Jazzmaster  "` | `"Jazzmaster"` |
| `"Gibson   Les Paul"` | `"Gibson Les Paul"` |
| `"   "` | `""` |

## Actual run

Explain how you ran the function: I wrote the three predictions as Node test assertions, ran the tests once to confirm the missing function failed, implemented the function, then ran `node --test tests/view-model.test.mjs` again.

| Input | Actual output | Match? |
| --- | --- | --- |
| `"  Jazzmaster  "` | `"Jazzmaster"` | Yes |
| `"Gibson   Les Paul"` | `"Gibson Les Paul"` | Yes |
| `"   "` | `""` | Yes |

## Mismatches

There were no mismatches. `trim()` removed whitespace at both ends, and the regular expression `/\s+/g` replaced each run of internal whitespace with one normal space. An input containing only spaces therefore became an empty string.
