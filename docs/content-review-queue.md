# Content Review Queue

Status: Active  
Updated: 2026-12-06  
Owner: Solo editor  
Source of truth: `src/content/articles` plus the verification standard in `docs/content-verification.md`.

## Current Status

| Status | Articles |
|---|---:|
| `verified` | 3 |
| `updated` | 42 |
| `needs-review` | 7 |
| **Total** | **52** |

The Phase 0 samples and the new Field Guides are inside their normal review windows. The seven `needs-review` pages are intentionally marked because at least one volatile rule, app flow or emergency detail still needs a dated official or field check. They remain useful, but they do not display a Verified badge.

## Review Queue

| Page | Status | Last check | Next review | Trigger | Next action |
|---|---|---|---|---|---|
| `240-hour-visa-free-transit.md` | `needs-review` | 2026-12-06 | 2026-12-20 | Eligible-country list, ports, permitted area and onward-ticket rules | Re-check the National Immigration Administration notice and update the country/port lists before setting `verified` |
| `alipay-wechat-pay-foreigners.md` | `needs-review` | 2026-12-06 | 2027-02-06 | Card support, fees, limits, identity checks and merchant acceptance | Test both apps with a foreign card, check the fee screen and record a dated result |
| `esim-connectivity.md` | `needs-review` | 2026-12-06 | 2027-02-06 | Provider coverage, roaming rules, activation and local-network access | Confirm China coverage with at least two providers and test the install/activation flow |
| `chongqing-airport-to-city.md` | `needs-review` | 2026-12-06 | 2027-03-06 | Metro hours, terminal assignments, K01 operation, taxi and Didi zones | Re-check the airport operator pages before the spring schedule change; field-test the T3 arrivals route |
| `metro-didi-guide.md` | `needs-review` | 2026-12-06 | 2027-03-06 | QR setup, fare rules, exits, last trains and Didi pickup zones | Test the Alipay/WeChat transit activation and two central Didi pickup points |
| `ticket-booking-wechat-mini-programs.md` | `needs-review` | 2026-12-06 | 2027-03-06 | Mini-program names, passport acceptance, timed entry and refund rules | Re-check the booking flow for each linked attraction and replace any dead mini-program instructions |
| `essential-travel-tips-safety.md` | `needs-review` | 2026-12-06 | 2027-02-06 | Emergency numbers, hospital advice, consular contacts and night travel | Verify every number and add a dated official source for each emergency claim |

## Recently Completed

- Airport transfer guide now distinguishes T2 and T3, documents Line 10 and the K01 airport express, and covers late arrivals.
- Metro/Didi guide now explains QR activation, exit strategy, fares, last trains and street-level pickup pins.
- Ticket guide now covers official mini-program discovery, passport fields, timed slots, refunds and counter fallbacks.
- Food cluster added: `15-foods-to-try-chongqing.md`, `vegetarian-chongqing.md` and `food-allergies-chongqing.md`.
- Practical hubs added: foreign-traveler hub, maps guide and foreign-passport hotel guide.
- New attraction guides and day trips now use the Field Guide schema and source/fact-check blocks.

## Queue Rules

1. Work top to bottom unless a reader report creates a higher-priority trigger.
2. Set a page to `needs-review` before starting a re-check; restore `verified` only when every volatile fact has a dated source.
3. A copy-only edit sets `updated` and does not reset `lastVerified`.
4. Add the checked URL, check date and next review date to `sources` and `factChecks`.
5. Run `node scripts/validate-content.mjs` after every content change. Builds also run it through the Astro integration.
6. If a review is missed, keep the page live but mark it `needs-review`; do not silently extend the date.

## Adding a Page

Use this template:

```yaml
verificationStatus: verified
lastVerified: 2026-12-06
reviewDue: 2027-03-06
sources:
  - label: "Official source name"
    url: "https://example.com/"
    type: official
    checkedAt: 2026-12-06
    note: "What this source confirms"
factChecks:
  - fact: "Opening hours"
    value: "Exact published value"
    sourceUrl: "https://example.com/"
    checkedAt: 2026-12-06
    nextReview: 2027-03-06
```
