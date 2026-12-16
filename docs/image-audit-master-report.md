# Chongqing Field Guide Image Audit Master Report

Generated: 2026-12-16T05:33:46.605Z

## Final Answers

| Question | Answer |
| --- | ---: |
| Physical image files | 1043 |
| Logical image assets | 315 |
| Logical assets referenced in the current production build | 195 |
| Physical files directly referenced by production pages/CSS | 515 |
| Rights category A: reviewed and compliant | 134 |
| Rights category B: source known, authorization incomplete | 3 |
| Rights category C: source unknown | 177 |
| Rights category D: confirmed content/subject mismatch | 1 |
| Source image located outside Chongqing | 13 |
| E: unused logical assets in the current production build | 120 |
| Exact duplicate content groups | 93 |
| Redundant physical files | 97 |
| Redundant duplicate payload | 17.57 MB |
| Production-used assets still non-approved in registry | 103 |
| Production-used assets with any rights work remaining | 103 |
| First six batches: current production evidence for unique candidate assets | 52 |
| First six batches: current production evidence for planned positions | 54/60 |
| Confirmed content replacements needed among production-used assets | 0 |
| Production-used source/authorization investigations needed | 103 |
| Production-used outside-Chongqing location checks | 1 |

The generated registry's own strict audit reports **108** referenced assets that are not approved. The master audit reports **103** production-used non-approved assets because it also independently found the site favicon in production output.

## Scope And Method

This audit uses four independent evidence sources:

1. Actual local image files discovered from Git-tracked and non-ignored untracked files.
2. The physical-file inventory in `docs/image-asset-inventory.csv`.
3. The unified registry in `src/data/images.generated.json`.
4. The current production build in `dist/`, plus static references found in source files.

Static source scanning covers Astro, TypeScript, JavaScript, CSS/SCSS, Markdown, JSON, YAML and HTML. References produced dynamically are checked against the built HTML and CSS. `node_modules/`, `dist/` as source input, `.git/` and `.tmp/` are excluded from the project asset count.

The current build status supplied to this report is: **not supplied**.

## Important Counting Rule

- **Physical file count** counts every original and responsive derivative once.
- **Logical asset count** groups an original image and all its responsive variants into one image record.
- The governance and authorization counts use **logical assets**, so one photograph is not counted five times merely because it has multiple WebP/JPG variants.
- A file used on several pages is counted once as an asset; page associations are counted separately as references.

Physical file usage states:

| State | Physical files |
| --- | ---: |
| Directly served by a production page or stylesheet | 515 |
| Source or unserved variant of a production-used logical asset | 177 |
| Referenced only by Image Credits | 120 |
| Unreferenced in the current build | 231 |

## Rights Classification

- **A** requires an approved review status, known source, known creator, recognized license, commercial-use and modification verification, an evidence record, and satisfied attribution/Image Credits requirements.
- **B** means the source is recorded, but one or more authorization requirements remain incomplete.
- **C** means no sufficient original source can be established.
- **D** means review evidence confirms a subject/content mismatch, not merely that the image source location is outside Chongqing.
- **Location risk** is tracked separately when the recorded source location is outside Chongqing. It becomes a content problem only if page copy presents the image as a Chongqing photograph.
- **E** is an operational disposition, not a mutually exclusive rights class: an asset is E when no current production page or stylesheet references it. An E asset can still also be B, C or D.
- Unknown or unverified authorization is not treated as proof of infringement.

| Rights class | All logical assets | Production-used | Unused |
| --- | ---: | ---: | ---: |
| A. Reviewed and compliant | 134 | 92 | 42 |
| B. Source known, authorization incomplete | 3 | 1 | 2 |
| C. Source unknown | 177 | 102 | 75 |
| D. Confirmed content/subject mismatch | 1 | 0 | 1 |

## Registry Evidence Coverage

| Evidence field | Logical assets present |
| --- | ---: |
| Displayed on `/image-credits/` | 315/315 |
| Original source recorded | 138/315 |
| Creator recorded | 151/315 |
| Recognized license recorded | 148/315 |
| Proof/source record complete | 138/315 |
| Commercial use verified | 147/315 |
| Modification permission verified | 147/315 |
| Attribution required | 108/315 |
| Required attribution satisfied | 101/108 |

## Category Breakdown

| Category | Assets | A | B | C | D | Production-used |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home, Maps & Shared | 84 | 36 | 1 | 46 | 1 | 47 |
| Attractions & Places | 115 | 16 | 0 | 99 | 0 | 78 |
| Culture & Heritage | 10 | 10 | 0 | 0 | 0 | 10 |
| Food & Culture | 54 | 46 | 2 | 6 | 0 | 30 |
| First-time Guides | 10 | 4 | 0 | 6 | 0 | 9 |
| Practical Travel | 12 | 9 | 0 | 3 | 0 | 9 |
| Guides & Articles | 30 | 13 | 0 | 17 | 0 | 12 |

## First Six Batches: Actual Verification

The six planned batches total **60 planned positions**. The repository contains **59 candidate manifest records**, because Batch 01 uses nine unique source images across ten positions.

| Batch | Planned positions | Manifest records | Downloaded records present | Reused records | Registered | In Image Credits | Current production records | Build evidence |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 01 | 10 | 9 | 9 | 0 | 9/9 | 9/9 | 9 | yes |
| 02 | 10 | 10 | 10 | 0 | 10/10 | 10/10 | 8 | yes |
| 03 | 10 | 10 | 5 | 5 | 10/10 | 10/10 | 10 | yes |
| 04 | 10 | 10 | 8 | 2 | 10/10 | 10/10 | 8 | yes |
| 05 | 10 | 10 | 10 | 0 | 10/10 | 10/10 | 8 | yes |
| 06 | 10 | 10 | 10 | 0 | 10/10 | 10/10 | 10 | yes |

- Batch reports present: 6/6.
- Reports recording a passed production build: 6/6.
- Current production evidence supports **54/60 planned positions**.
- Those positions use **52 unique candidate assets**, because the shared fog image appears in both Batch 02 and Batch 04 and Batch 01 reuses one skyline image for two positions.
- Candidate manifest rows currently present in production: 53/59.
- Candidate records not currently referenced in production: 6.

### Candidate Exceptions

| Batch | Candidate | Registry status | Registered | Image Credits | Finding |
| --- | --- | --- | --- | --- | --- |
| 02 | `attractions-raffles-city-chongqing-suicasmo` | approved | yes | yes | No current production reference |
| 02 | `attractions-chongqing-zoo-giant-panda-tarnishedpath` | approved | yes | yes | No current production reference |
| 04 | `home-chaotianmen-panorama` | approved | yes | yes | No current production reference |
| 04 | `guides-central-park` | approved | yes | yes | No current production reference |
| 05 | `experience-eling-panorama` | pending | yes | yes | No current production reference |
| 05 | `experience-happy-valley` | rejected | yes | yes | Explicitly not adopted |

### Candidate-Level Verification

| Batch | # | Candidate ID | Registry | Source JPEG/source file | Registered | Image Credits | Current production |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| 01 | 1 | `home-hongyadong-lianguanlun` | approved | yes | yes | yes | yes |
| 01 | 2 | `attractions-hongyadong-youyiy33` | approved | yes | yes | yes | yes |
| 01 | 3 | `places-chongqing-center-oliver-ren` | approved | yes | yes | yes | yes |
| 01 | 4 | `places-shibati-suicasmo` | approved | yes | yes | yes | yes |
| 01 | 5 | `places-ciqikou-willi-weasel` | approved | yes | yes | yes | yes |
| 01 | 6 | `places-changjiang-cableway-munich-beer` | approved | yes | yes | yes | yes |
| 01 | 7 | `places-liziba-chen-hualin` | approved | yes | yes | yes | yes |
| 01 | 8 | `attractions-three-gorges-museum-justus` | approved | yes | yes | yes | yes |
| 01 | 9 | `attractions-wulong-three-natural-bridges-royalcathayan` | approved | yes | yes | yes | yes |
| 02 | 1 | `attractions-jiefangbei-monument-aiden-young` | approved | yes | yes | yes | yes |
| 02 | 2 | `attractions-raffles-city-chongqing-suicasmo` | approved | yes | yes | yes | no |
| 02 | 3 | `attractions-huguang-guild-hall-zhangzhugang` | approved | yes | yes | yes | yes |
| 02 | 4 | `attractions-luohan-temple-huangdan2060` | approved | yes | yes | yes | yes |
| 02 | 5 | `attractions-chongqing-zoo-giant-panda-tarnishedpath` | approved | yes | yes | yes | no |
| 02 | 6 | `attractions-chongqing-grand-theatre-suicasmo` | approved | yes | yes | yes | yes |
| 02 | 7 | `places-qiansimen-bridge-bill-thompson` | approved | yes | yes | yes | yes |
| 02 | 8 | `places-dongshuimen-bridge-huguang-howeyyuan` | approved | yes | yes | yes | yes |
| 02 | 9 | `shared-chongqing-yuzhong-night-jonipoon` | approved | yes | yes | yes | yes |
| 02 | 10 | `shared-chongqing-fog-yeung-ming` | approved | yes | yes | yes | yes |
| 03 | 1 | `food-xiaomian-fried-egg` | approved | no | yes | yes | yes |
| 03 | 2 | `food-wanza-noodles` | approved | yes | yes | yes | yes |
| 03 | 3 | `food-family-dinner` | approved | no | yes | yes | yes |
| 03 | 4 | `food-street-food-stand` | approved | yes | yes | yes | yes |
| 03 | 5 | `food-bayi-food-street` | approved | yes | yes | yes | yes |
| 03 | 6 | `food-chen-mahua` | approved | yes | yes | yes | yes |
| 03 | 7 | `food-hotpot-shared-dining` | approved | no | yes | yes | yes |
| 03 | 8 | `food-traditional-hotpot` | approved | yes | yes | yes | yes |
| 03 | 9 | `food-brown-sugar-bingfen` | approved | no | yes | yes | yes |
| 03 | 10 | `food-ciba` | approved | no | yes | yes | yes |
| 04 | 1 | `practical-airport-arrivals-tim-wu` | approved | no | yes | yes | yes |
| 04 | 2 | `guides-metro-station` | approved | yes | yes | yes | yes |
| 04 | 3 | `practical-hongyancun-escalator` | approved | yes | yes | yes | yes |
| 04 | 4 | `guides-downtown-pedestrian-street` | approved | yes | yes | yes | yes |
| 04 | 5 | `shared-chongqing-fog-yeung-ming` | approved | yes | yes | yes | yes |
| 04 | 6 | `home-chaotianmen-panorama` | approved | yes | yes | yes | no |
| 04 | 7 | `guides-yangtze-river-cruise` | approved | yes | yes | yes | yes |
| 04 | 8 | `guides-chaotianmen-city-view` | approved | yes | yes | yes | yes |
| 04 | 9 | `guides-central-park` | approved | yes | yes | yes | no |
| 04 | 10 | `guides-three-gorges-museum-interior` | approved | yes | yes | yes | yes |
| 05 | 1 | `experience-nanbin-night` | approved | yes | yes | yes | yes |
| 05 | 2 | `experience-zoo-red-panda` | approved | yes | yes | yes | yes |
| 05 | 3 | `experience-nanshan-bonsai` | approved | yes | yes | yes | yes |
| 05 | 4 | `experience-dazu-rock-carvings` | approved | yes | yes | yes | yes |
| 05 | 5 | `experience-wulong-town` | approved | yes | yes | yes | yes |
| 05 | 6 | `experience-eling-panorama` | pending | yes | yes | yes | no |
| 05 | 7 | `experience-happy-valley` | rejected | yes | yes | yes | no |
| 05 | 8 | `experience-garden-expo-park` | approved | yes | yes | yes | yes |
| 05 | 9 | `experience-yuzhong-night` | approved | yes | yes | yes | yes |
| 05 | 10 | `experience-cbd-night` | approved | yes | yes | yes | yes |
| 06 | 1 | `culture-huguang-guild-hall-stage` | approved | yes | yes | yes | yes |
| 06 | 2 | `culture-baixiangju-dongshuimen-view` | approved | yes | yes | yes | yes |
| 06 | 3 | `culture-baigongguan` | approved | yes | yes | yes | yes |
| 06 | 4 | `culture-zhazidong` | approved | yes | yes | yes | yes |
| 06 | 5 | `culture-huangjueping-graffiti` | approved | yes | yes | yes | yes |
| 06 | 6 | `culture-kangzhuang-old-house` | approved | yes | yes | yes | yes |
| 06 | 7 | `culture-tongnan-yang-family-residence` | approved | yes | yes | yes | yes |
| 06 | 8 | `culture-great-hall-of-the-people` | approved | yes | yes | yes | yes |
| 06 | 9 | `culture-palace-museum-relocation-memorial` | approved | yes | yes | yes | yes |
| 06 | 10 | `culture-ciqikou-old-dwelling` | approved | yes | yes | yes | yes |

The count of **60 planned positions** from the planning document is not the same as the number of unique images. The audited conclusion is:

- Planned positions: 60.
- Candidate manifest rows: 59.
- Unique candidate assets in manifests: 58.
- Unique candidate assets with current production evidence: 52.
- Planned-position evidence from current production: 54.

## Current Production Backlog

| Metric | Assets |
| --- | ---: |
| Production-used | 195 |
| Production-used and approved | 92 |
| Production-used and non-approved | 103 |
| Production-used category A | 92 |
| Production-used category B | 1 |
| Production-used category C | 102 |
| Production-used category D | 0 |
| Source unknown and production-used | 102 |
| Rights incomplete and production-used | 1 |
| Confirmed content mismatch and production-used | 0 |
| Outside-Chongqing location risk and production-used | 1 |
| Unique production page/CSS references | 628 |

For replacement planning:

- **0** production-used assets have a confirmed subject/content mismatch and should be replaced or removed.
- **1** production-used assets have a recorded non-Chongqing source location and must be checked for misleading copy or relabeled.
- **102** production-used assets lack sufficient source evidence and require source verification or replacement.
- **1** production-used assets have a recorded source but still need authorization/evidence work.
- The combined production rights backlog is **103** logical assets.

## Confirmed Content Issues In Production

| Asset | Finding | Used on |
| --- | --- | --- |
| - | No production-used asset has a confirmed content issue under the audit rules. | - |

## Location-Risk Images In Production

| Asset | Finding | Used on |
| --- | --- | --- |
| `public/images/food/culture/dessert-culture-1600.webp` | Image source location is outside Chongqing; verify page copy does not present it as a Chongqing photograph. | /food/<br>/food/15-foods-to-try-chongqing/<br>/food/best-xiaomian/<br>/food/breakfast-night-markets/<br>/food/chongqing-desserts/<br>/food/chongqing-hotpot-culture/<br>/food/chongqing-hotpot-ordering/<br>/food/chongqing-street-food/<br>/food/chongqing-xiaomian-culture/<br>/food/food-allergies-chongqing/<br>/food/hotpot-spice-levels/<br>/food/mala-flavors/<br>/food/mild-food-in-chongqing/<br>/food/street-food-map/<br>/food/vegetarian-chongqing/ |

## Next Work Queue

The next image batch should not be another new-photo selection batch. It should clear the highest-impact production-used records below, ordered by content/source risk and page reach.

| Class | Asset ID | Category | Production references | Registry | Source known | Recommended action |
| --- | --- | --- | ---: | --- | --- | --- |
| C | `favicon` | Home, Maps & Shared | 74 | unknown | no | verify source or replace |
| C | `images-art-practical` | Home, Maps & Shared | 27 | unknown | no | verify source or replace |
| C | `images-art-guides` | Home, Maps & Shared | 17 | unknown | no | verify source or replace |
| C | `images-articles-food-bingfen` | Food & Culture | 15 | pending | no | verify source or replace |
| C | `images-articles-food-hotpot` | Food & Culture | 15 | pending | no | verify source or replace |
| C | `images-articles-food-suanlafen` | Food & Culture | 15 | pending | no | verify source or replace |
| C | `images-articles-food-xiaomian` | Food & Culture | 15 | pending | no | verify source or replace |
| C | `images-articles-food-laziji` | Food & Culture | 14 | pending | no | verify source or replace |
| C | `images-articles-food-maoxuewang` | Food & Culture | 14 | pending | no | verify source or replace |
| C | `images-art-stay` | Home, Maps & Shared | 11 | unknown | no | verify source or replace |
| C | `images-art-itineraries` | Home, Maps & Shared | 10 | unknown | no | verify source or replace |
| C | `images-art-visa` | Home, Maps & Shared | 10 | unknown | no | verify source or replace |
| C | `images-attractions-editorial-museum-exterior` | Attractions & Places | 10 | pending | no | verify source or replace |
| C | `images-attractions-editorial-overview-city-collage` | Attractions & Places | 10 | pending | no | verify source or replace |
| C | `images-attractions-editorial-shibati-night` | Attractions & Places | 10 | pending | no | verify source or replace |
| C | `images-attractions-heroes-fuling-816` | Attractions & Places | 10 | unknown | no | verify source or replace |
| C | `images-og-cover` | Home, Maps & Shared | 7 | unknown | no | verify source or replace |
| C | `images-attractions-editorial-ciqikou-street` | Attractions & Places | 5 | pending | no | verify source or replace |
| C | `images-art-airport` | Home, Maps & Shared | 4 | unknown | no | verify source or replace |
| C | `images-art-food` | Home, Maps & Shared | 4 | unknown | no | verify source or replace |
| C | `images-art-phrases` | Home, Maps & Shared | 4 | unknown | no | verify source or replace |
| C | `images-attractions-editorial-kuixinglou-bridge-square` | Attractions & Places | 4 | pending | no | verify source or replace |
| C | `images-attractions-editorial-viewpoints-eling` | Attractions & Places | 4 | pending | no | verify source or replace |
| C | `images-first-visit-night-hongyadong` | First-time Guides | 4 | pending | no | verify source or replace |
| C | `images-attractions-editorial-cableway-hero` | Attractions & Places | 3 | pending | no | verify source or replace |
| C | `images-attractions-editorial-liziba-hero` | Attractions & Places | 3 | pending | no | verify source or replace |
| C | `images-attractions-editorial-museum-three-gorges` | Attractions & Places | 3 | pending | no | verify source or replace |
| C | `images-first-visit-cover-hongyadong` | First-time Guides | 3 | pending | no | verify source or replace |
| C | `images-art-one-day` | Home, Maps & Shared | 2 | unknown | no | verify source or replace |
| C | `images-attractions-editorial-ciqikou-tea` | Attractions & Places | 2 | pending | no | verify source or replace |

## Duplicate And Unused Assets

- Exact duplicate groups: 93.
- Redundant physical files: 97, representing 17.57 MB.
- Logical assets sharing identical content with another logical asset: 24.
- Logical assets not used by any production page or stylesheet: 120.
- The full unused list is represented by the `unused` and `recommended_action` columns in the master CSV.
- Unused does not automatically mean safe to delete: it may be a retained original source, a superseded candidate, or a licensing-risk record that must remain for audit.

## Interpretation Limits

- The audit can prove whether a local file and a recorded source/license link exist; it cannot independently prove that an upstream Commons license is legally valid.
- A missing proof URL or creator is classified as incomplete or unknown, not as infringement.
- Static source scanning cannot resolve every dynamically composed path. Built HTML/CSS is used as the final production-reference evidence.
- Exact placement labels such as "hero" or "card" are not stored consistently in the registry, so the CSV reports page routes, CSS locations and source files rather than asserting a component-level slot for every image.

## Files

- Machine-readable logical asset audit: `docs/image-audit-master.csv`.
- Physical file inventory: `docs/image-asset-inventory.csv`.
- Unified registry: `src/data/images.generated.json`.
- Batch reports: `docs/image-audit-batch-01.md` through `docs/image-audit-batch-06-culture.md`.

## Reproduce

```powershell
npm run build
npm run inventory:images
$env:BUILD_STATUS='passed'; npm run audit:images:master
npm run build
```
