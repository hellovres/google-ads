# Content Verification Standard

Status: Complete for P0-2  
Created: 2026-12-06  
Primary audience: Content, product and engineering contributors  
Applies to: Every guide, attraction page, day-trip page, practical page, food page, itinerary and map place record.
Language: Public-facing copy is English. Chinese names, addresses and phrases are allowed where they help on the ground.

## 1. Principles

1. A page is not verified because it was published. It is verified because its volatile facts were checked against a source and the check date is recorded.
2. Every price, opening time, transport detail, policy, booking rule and location claim must have a source and a checked date.
3. Estimates are allowed, but they must be labelled as estimates. They must not be presented as live or official information.
4. When sources conflict, use the official source for policy, use the field check for current physical access, record both, and mark the page `needs-review` until the conflict is resolved.
5. A page can be useful without being verified, but it must not display a Verified badge until the standard is met.

## 2. Status Model

| Status | Meaning | Page label | When to set | Minimum requirement |
|---|---|---|---|---|
| `verified` | The volatile facts on the page were checked within their review windows and no known conflict remains | `Verified 6 Dec 2026` | After a full fact check | `lastVerified` plus at least one official or field source per volatile fact |
| `updated` | The page changed after the last fact check, but the volatile facts were not re-checked | `Updated 6 Dec 2026 · facts verified 18 Nov 2026` | Copy, link, photo or section changes only | `updatedDate`; keep the earlier `lastVerified` visible |
| `needs-review` | The page is past its review window, a source changed, a reader reported an issue, or sources conflict | `Last checked 18 Nov 2026 · may be out of date` | Any of the triggers above | Keep the last known date and add an internal issue note |

`updated` is not a stronger form of `verified`. It means the page is fresher in presentation, not that the facts were re-checked.

## 3. Frontmatter Contract

| Field | Required | Type | Notes |
|---|---|---|---|
| `verificationStatus` | Yes | `verified` / `updated` / `needs-review` | Drives the page badge and review queue |
| `lastVerified` | For `verified` | Date | The oldest check date among the page's volatile facts |
| `updatedDate` | Yes for changed pages | Date | Existing field; the date the page content last changed |
| `reviewDue` | Recommended | Date | Earliest next review date; compute from the most volatile fact if omitted |
| `sources` | For `verified` | Array | At least one official or field source per volatile fact |
| `factChecks` | Optional | Array | Use on visa, payment, transport and ticket pages where facts change independently |
| `gettingThere` | Attraction and day-trip pages | String or structured list | Metro exit, entrance, walking route, taxi drop-off |
| `visitDuration` | Attraction and day-trip pages | String | Recommended time range, including queue buffer |
| `bestTime` | Attraction and day-trip pages | String | Best hour, season or light condition |
| `difficulty` | Attraction and day-trip pages | String | Stairs, slope, distance and mobility notes |
| `combineNearby` | Attraction and day-trip pages | Array | Nearby places and recommended order |
| `commonMistakes` | Attraction and day-trip pages | Array | Wrong entrance, wrong exit, crowd timing, navigation trap |

### Example

```yaml
verificationStatus: verified
lastVerified: 2026-12-06
reviewDue: 2027-03-06
sources:
  - label: "Hongyadong official WeChat account"
    url: "https://example.com/official"
    type: official
    checkedAt: 2026-12-06
    note: "Opening hours and last-entry time"
  - label: "On-site entrance sign"
    url: ""
    type: field
    checkedAt: 2026-12-06
    note: "Entrance location and current queue"
```

For high-volatility pages, add a fact-level record:

```yaml
factChecks:
  - fact: "Ticket price"
    value: "Free"
    sourceUrl: "https://example.com/tickets"
    checkedAt: 2026-12-06
    nextReview: 2027-03-06
```

## 4. Review Windows

| Content type | Window | What must be re-checked |
|---|---:|---|
| Visa, entry and transit policy | 30 days | Eligibility, ports, documents, duration, official notice |
| Payments, banking and connectivity | 60 days | Card support, app flow, fees, limits, eSIM activation |
| Attraction hours, tickets and booking | 90 days | Opening hours, last entry, price, booking channel, closures |
| Transport, metro, airport and rail | 90 days | Line, exit, fare, first or last train, transfer time |
| Itineraries and routes | 90 days | Stop order, hours, transport links, meal breaks, rain backup |
| Hotels and neighbourhood advice | 120 days | Foreign-passport acceptance, check-in rules, area changes |
| Food prices and opening hours | 180 days | Price range, hours, menu changes, dietary options |
| Coordinates and entrances | 180 days | Pin, entrance, station exit, walking route |
| Culture, history and background | 365 days | Names, dates, museum interpretation, official exhibits |
| Calculator and planner data | 90 days | Fares, ticket prices, travel times, opening hours |

Event-driven reviews override the calendar: a policy change, a closure, a new metro exit, a fare change, a reader report or a broken source link.

## 5. Source Hierarchy

| Tier | Source type | Use | Examples |
|---:|---|---|---|
| 1 | `official` | Required for policy, prices, hours and transport | Government, embassy, attraction official site or WeChat, metro or rail operator, hospital, police |
| 2 | `operator` | Useful for booking flow and inventory | Official ticketing platform, hotel, tour operator, airline |
| 3 | `field` | Required for physical access and current conditions | Timestamped photo, entrance sign, receipt, staff confirmation |
| 4 | `secondary` | Context only; never the sole source for a volatile fact | Wikipedia, news media, travel magazines, other blogs |

Rules:

- Visa and entry pages need an official source. A blog or a social post is not enough.
- Ticket and opening-hour pages need an official source plus, where possible, a field check.
- Transport pages need the operator's current map or schedule plus a field check for the exit or walking route.
- Food prices can use a field check and a menu photo; a platform listing is supporting evidence, not the only source.
- Culture pages can use books, museums and reputable secondary sources because the facts are stable.
- Record what the source confirms, not only the URL.
- If a source disappears, keep the last checked date and mark the page `needs-review`.

## 6. Fact Checklist by Page Type

### Attraction page

- Official name, Chinese name and address
- Coordinates and the correct entrance
- Opening hours and last-entry time
- Ticket price and booking channel
- Nearest metro station and exit
- Walking route from the exit, including stairs or escalators
- Recommended visit duration, including queue buffer
- Best time, light and crowd pattern
- Walking difficulty and accessibility
- Nearby places and a recommended order
- Common mistakes and navigation traps
- Useful Mandarin for the entrance, ticket desk and exit
- Sources and `lastVerified`

### Day-trip page

- Distance and rail or road time from central Chongqing
- Departure station, train times and return options
- Local transfer from the station to the site
- One-day feasibility and the latest sensible return
- Overnight recommendation, if relevant
- Cost breakdown
- Advance booking and passport requirements
- Suitability for children, older travellers and limited mobility
- Weather and seasonal constraints
- Sources and `lastVerified`

### Practical page

- Eligibility or scope
- Official rule or product link
- Step-by-step setup or use
- Common failure point and fallback
- Chinese phrases or screenshots where useful
- What changed since the last check
- Sources and `lastVerified`

### Food page

- Dish name and Chinese name
- Price range
- Spice level and numbing level
- Dietary flags: pork, beef, seafood, egg, dairy, peanuts, gluten
- Area or named shop, if specific
- Allergy and vegetarian communication card
- Sources and `lastVerified`

### Itinerary page

- Stops and order
- Transport mode and realistic travel time
- Opening hours and last-entry constraints
- Meal breaks and reservation needs
- Rain backup
- Stairs, slope and energy load
- Sources and `lastVerified`

### Culture page

- Names, dates and historical claims
- Museum or official interpretation
- Clear separation between fact and local story
- Sources and `lastVerified`

## 7. Page Presentation

- Put the verification badge directly under the title or in the Quick Facts block.
- Show the badge in plain language: `Verified 6 Dec 2026`, `Updated 6 Dec 2026 · facts verified 18 Nov 2026`, or `Last checked 18 Nov 2026 · may be out of date`.
- If `lastVerified` is absent, show `Updated [date]` for an `updated` page and `Not yet verified · may be out of date` for a `needs-review` page. Never imply a fact check that did not happen.
- Add a short "What we checked" box with three to five concrete items.
- Add a Sources section with labelled links. Field checks can show a date and a note instead of a URL.
- Keep a `Last verified` line in the footer or the Quick Facts block.
- Add a dynamic-information note near prices, hours and transport: `Opening hours, prices and transport can change. Confirm before you travel.`
- Do not use `live`, `real-time` or `updated daily` unless the data is actually automated and timestamped.
- On map place records, keep `verifiedAt`, `locationPrecision` and `accuracyMeters` visible in the place detail or the method page.

## 8. Workflow

1. **Draft**: write the page and list every volatile fact in a working fact sheet.
2. **Source**: assign an official, operator or field source to each volatile fact.
3. **Check**: verify the fact, record `checkedAt`, and note what the source confirms.
4. **Status**: set `verificationStatus`, `lastVerified` and `reviewDue`.
5. **Publish**: only publish a new page as `verified` when every volatile fact meets the minimum source rule.
6. **Queue**: add the page to the review calendar based on its most volatile fact.
7. **Update**: if only copy or links change, set `updated`; if a volatile fact changes, re-check and return to `verified`.
8. **Recheck**: when the window expires, set `needs-review` first, then re-check and restore `verified` only after the facts pass.

Service targets for a solo editor:

- New page: verified before publish, no exceptions for prices, hours, visas or transport.
- Reader correction: acknowledge within 2 business days; verify and fix within 7 days.
- Broken official link: mark `needs-review` within 2 business days and replace the source.
- High-volatility page: monthly queue review, even if the page is not rewritten.
- Stable page: annual review unless an event triggers an earlier check.

Optional: keep a `docs/content-corrections-log.md` with date, page, issue, source, action and reviewer.

## 9. Legacy Migration for the 43 Existing Articles

Do not bulk-mark all 43 articles as `verified`. The current articles were written before this standard, and most do not have source-level records.

| Group | Articles | Initial status | Action |
|---|---|---|---|
| Phase 0 samples | Hongyadong, Wulong | `verified` after the P0-4 check | Use as the template benchmark |
| High-volatility legacy | `240-hour-visa-free-transit.md`, `alipay-wechat-pay-foreigners.md`, `esim-connectivity.md`, `chongqing-airport-to-city.md`, `metro-didi-guide.md`, `ticket-booking-wechat-mini-programs.md`, `essential-travel-tips-safety.md` | `needs-review` until checked | Check first; these pages can cause real trip failures |
| Stable legacy | All other existing articles | `updated` with `updatedDate`, no Verified badge | Add links now; verify during Phase 1 or Phase 2 |
| New Phase 1 pages | All new articles | `verified` before publish | No legacy exemption |
| Map records | `src/data/chongqing-places.json` | Keep `verifiedAt` | Align date format and surface precision in the UI |

Migration rules:

- A legacy article with no `lastVerified` may display `Updated [date]` but must not display `Verified`.
- If an existing article is upgraded in Phase 1, it must meet the full standard before it is marked `verified`.
- If an article is moved to a new URL, add a 301 and keep the old source records with the new page.
- If an article is merged, move its sources to the surviving URL and record the merge in the corrections log.

## 10. Acceptance Checklist

- [x] `src/content.config.ts` supports `verificationStatus`, `lastVerified`, `reviewDue`, `sources`, `factChecks`, `gettingThere`, `visitDuration`, `bestTime`, `difficulty`, `combineNearby` and `commonMistakes`.
- [x] `ArticleLayout.astro` renders the badge, the "What we checked" block and the Sources list.
- [x] All 43 existing articles have an initial status: `verified`, `updated` or `needs-review`.
- [x] All high-volatility legacy pages have at least one official source or are marked `needs-review`.
- [ ] Phase 1 new and upgraded pages have `lastVerified` and at least one source per volatile fact.
- [x] A review queue exists with page, owner, last check, next review and trigger in `docs/content-review-queue.md`.
- [x] No page claims live or real-time data.
- [x] `npm run build` passes after the schema and layout changes.

## 11. P0-3 Implementation Notes

P0-3 should implement this standard in code, not just in documentation:

1. Add the fields to the article schema with sensible defaults so existing Markdown files still build.
2. Add a small verification utility that computes `reviewDue` from the page type and the most volatile fact.
3. Add a badge and sources component that handles all three states without looking like a warning everywhere.
4. Keep the existing `verifiedAt` fields on map places and use the same date format.
5. Do not add a fourth public status. If an internal state is needed, keep it out of the public badge.
6. Add a build-time warning for `verified` pages that have no `sources`.
7. Add a build-time warning for attraction pages that have no `gettingThere` or `visitDuration`.



