# Secondary page design constraints

Version: 1.0

These constraints apply to every secondary article page, category hub and
content module. The goal is a consistent brand system without forcing every
page into the same content layout.

Normative terms:

- **MUST** is required for acceptance.
- **SHOULD** is the default unless the content requires an exception.
- **MUST NOT** is prohibited.

## 1. Global page constraints

1. Each page MUST choose one primary presentation type:
   - large-image narrative
   - comparison decision
   - timeline/route
   - visual discovery
2. A page MAY add one supporting module, but the primary presentation must stay
   visually dominant.
3. A page MUST NOT use a generic article list or repeated equal-card grid as its
   main content structure.
4. A page MUST NOT contain more than one conventional card grid.
5. Consecutive sections MUST NOT repeat the same visual rhythm, such as a
   four-card grid followed by another four-card grid.
6. Content width MUST remain within approximately 1100-1200 px, with body copy
   limited to roughly 760 px.
7. Cards MUST only represent repeated items, modals or genuinely framed tools.
   Cards MUST NOT contain other cards.
8. Page sections SHOULD use full-width bands, rules, whitespace, typography and
   image scale rather than surrounding every section with a box.
9. Every page MUST expose a short decision or conclusion before the detailed
   article body.
10. Images MUST carry information about a place, season, transport mode, dish or
    experience. Decorative stock photography MUST NOT replace a specific subject.
11. The first viewport MUST include:
    - breadcrumb
    - one H1
    - short decision summary
    - update or verification state
12. The page shell and brand tokens MUST remain consistent across categories,
    even when layout modules differ.

## 2. Primary layout types

### 2.1 Large-image narrative

Use for seasons, city context, attraction introductions and destination guides.

- The page MUST include one dominant, subject-specific real photograph.
- The H1 MUST identify the page subject directly.
- The first viewport MUST answer one immediate question, such as best season,
  visit duration or suitability.
- Text MUST NOT be placed over a detailed or high-contrast image area when the
  resulting contrast or legibility is unreliable.
- Mobile images MUST use an explicit ratio such as 4:3, 3:2 or 16:9.
- Generic skyline or atmospheric imagery MUST NOT substitute for a specific
  location, season or experience.

### 2.2 Comparison decision

Use for accommodation areas, transport modes, attraction alternatives and
city comparisons.

- The page MUST compare at least three options.
- The comparison MUST cover at least three practical dimensions, such as cost,
  access, audience, difficulty or tradeoffs.
- Every option MUST state who it suits, its strengths, its weaknesses and its
  transport or usage implications.
- The page MUST provide a clear quick recommendation.
- The page MUST include reverse guidance: who should not choose an option or
  when an option stops being useful.
- Tables MAY scroll horizontally on mobile, but the page itself MUST NOT
  overflow horizontally.
- Real place names and usable price ranges SHOULD be preferred over abstract
  labels.

### 2.3 Timeline and route

Use for itineraries, airport transfers, arrival flows and walking routes.

- Steps MUST be ordered by time or sequence.
- Each step MUST include time or sequence, place, expected duration and
  transport method where applicable.
- Every step MUST explain what happens next, not just name a location.
- Multi-day itineraries MUST be divided by day and identify the day theme,
  intensity and flexible alternatives.
- The layout MUST show at least two of: walking effort, transfer count or
  terrain difficulty.
- Routes MUST connect to a map, place guide, transport guide or external
  directions.
- A timeline MUST NOT be represented only as bold text inside normal prose.

### 2.4 Visual discovery

Use for food, attractions, experiences and category hubs.

- Images in one group MUST use one consistent aspect ratio.
- Each item MUST be limited to a name, category, one short explanation and one
  key tag or rating.
- The grid MUST establish hierarchy through a lead image or varied tile scale.
  Equal-weight tiles MUST NOT dominate the entire module.
- The module MUST provide at least one exploration mechanism: category, filter,
  spice level, audience or use case.
- Mobile SHOULD use a two-column grid or a deliberate horizontal rail. Tiny
  three-or-more-column mobile grids are prohibited.
- Every image MUST have specific alternative text.

## 3. Page-to-layout mapping

| Page | Primary layout | Required modules | Prohibited fallback |
| --- | --- | --- | --- |
| When to visit | Narrative + seasonal comparison | Four-season comparison, weather, crowds, trip-style recommendations | Four identical text cards with no decision layer |
| Where to stay | Comparison decision | Area map, audience, strengths, tradeoffs, first-trip recommendation | Hotel listing with no area comparison |
| Getting around | Comparison + timeline | Mode selector, cost, payment, transfers, terrain warning | Metro-only long-form text |
| What to eat | Visual discovery | Categorised image wall, spice levels, mild-food section | Equal-size food cards throughout |
| Itinerary | Timeline + route | Day timeline, route order, map entry, walking intensity | Plain list of attractions |
| Attraction guide | Narrative + practical brief | Best time, duration, effort, entrance, alternatives | Hero image without a visit verdict |
| Practical guide | Steps + checklist | Before departure, arrival and in-destination phases | Generic article list |
| Category hub | Category-specific | Food image wall, attraction map cards, itinerary rails or practical checklist | Shared article-card list for every category |

## 4. Shared page shell

Every secondary page MUST preserve the common shell while changing the primary
module:

1. Breadcrumb
2. Category or layout label
3. One H1
4. Deck and quick answer
5. Verification and reading-time metadata
6. Responsive hero or lead media
7. Quick facts or decision summary
8. Primary content module
9. Detailed article body
10. Verification record, related guides and next action

The shell MAY be visually adjusted by layout type, but the information order
MUST remain understandable without animation or JavaScript.

## 5. Responsive constraints

- Test at 360, 390, 768, 1024 and desktop widths.
- The document MUST NOT overflow horizontally.
- Buttons, filters, map pins and menu controls MUST have a touch target of at
  least 44 x 44 px.
- Text MUST NOT overlap, clip or escape its container.
- The mobile first viewport MUST reveal part of the next module.
- Fixed-format media MUST define `aspect-ratio`, width and height to reduce
  layout shift.
- Multi-column desktop layouts MUST collapse to a single column, two columns or
  a deliberate horizontal rail.
- Map controls and image filters MUST remain usable with one hand.

## 6. Accessibility constraints

- Each page MUST contain exactly one H1.
- Heading levels MUST NOT skip.
- Every image MUST have useful alt text, or `alt=""` when genuinely decorative.
- Every button MUST have visible text or an accessible name.
- Tab interfaces MUST support Left, Right, Home and End.
- Focus MUST remain visible on every interactive control.
- Menu and modal workflows MUST restore focus appropriately.
- Dynamic filters MUST expose state through `aria-pressed`, `aria-selected` or
  an equivalent standard attribute.
- `prefers-reduced-motion` MUST disable image zoom and scroll animation.
- Colour alone MUST NOT communicate selection, risk or status.

## 7. Performance constraints

- The primary hero image MUST use eager loading and high fetch priority.
- Below-the-fold media MUST use lazy loading.
- Responsive image sources SHOULD include 480 px and 960 px variants and prefer
  WebP.
- New conventional bitmap assets SHOULD stay below 250 KB after compression.
- The interactive map engine MUST NOT load during the initial page view.
- Fixed media areas MUST declare dimensions or aspect ratio to prevent CLS.
- Decorative scripts and non-critical modules SHOULD avoid blocking initial
  render.

## 8. Content and verification constraints

- Every page MUST answer one primary user decision.
- Volatile facts such as prices, hours, availability and transport rules MUST
  include a check date and source.
- `verified` pages MUST include `lastVerified` and at least one source.
- Source dates MUST NOT be in the future.
- Reviews due within 30 days MUST be reported as upcoming work.
- Page verification state MUST remain visible near the article metadata.
- Layout redesign MUST NOT delete existing verification or source data.

## 9. Acceptance checklist

Before accepting a secondary page:

- [ ] One primary layout is clearly identifiable.
- [ ] The page differs structurally from the other core secondary pages.
- [ ] The first viewport communicates the page decision.
- [ ] No more than one conventional card grid exists.
- [ ] Mobile has no horizontal overflow or text overlap.
- [ ] Interactive controls meet the 44 px touch-target minimum.
- [ ] Heading order, alt text and accessible names pass.
- [ ] Responsive image sources and lazy loading are present.
- [ ] The detailed body and verification record remain available.
- [ ] `npm run check:qa` passes.
- [ ] `npm run build` passes.
