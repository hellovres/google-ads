# Image Asset Inventory

Generated: 2026-12-16T05:33:45.726Z

This inventory is generated from the files present in the project working tree, the unified image registry and the current production build. It is a file-level inventory: every physical image file is listed in the companion CSV, while the tables below also provide a logical-asset view.

## Scope

- Included: tracked and untracked image files returned by Git, excluding ignored files.
- Included formats: .avif, .bmp, .gif, .ico, .jpeg, .jpg, .png, .svg, .tif, .tiff, .webp.
- Excluded: `node_modules/`, `dist/`, `.git/`, `.tmp/` and other ignored dependency, build or temporary files.
- Image files discovered: 1043.
- Logical image assets in registry: 315.
- Total physical image payload: 302.56 MB.
- Current build usage scan: available; latest dist mtime 2026-12-16T05:32:34.354Z.

## Coverage Summary

| Metric | Value |
| --- | ---: |
| Physical files | 1043 |
| Logical assets | 315 |
| Files with a registry match | 1043 |
| Unregistered physical files | 0 |
| Files matching multiple logical assets | 0 |
| Missing registered local files | 0 |
| Logical assets referenced in production | 195 |
| Logical assets not referenced in production | 120 |
| Exact duplicate content groups | 93 |
| Redundant duplicate files | 97 |
| Redundant duplicate payload | 17.57 MB |
| Metadata read failures | 0 |
| Remote image references in built HTML | 731 |

## Physical Formats

| Format | Files | Payload |
| --- | ---: | ---: |
| .jpg | 240 | 212.92 MB |
| .webp | 748 | 88.63 MB |
| .svg | 55 | 1.02 MB |

## Directory Distribution

| Directory | Files | Payload |
| --- | ---: | ---: |
| `public/images/attractions` | 54 | 45.88 MB |
| `public/images/places` | 42 | 31.86 MB |
| `public/images/experiences/family` | 18 | 31.82 MB |
| `public/images/culture/architecture` | 35 | 26.19 MB |
| `public/images/experiences/nightlife` | 23 | 18.32 MB |
| `public/images/guides` | 35 | 14.69 MB |
| `public/images/experiences/nature` | 6 | 12.34 MB |
| `public/images/culture/history` | 17 | 11.28 MB |
| `public/images/attractions/editorial` | 108 | 10.90 MB |
| `public/images/home` | 12 | 9.82 MB |
| `public/images/food/hotpot` | 10 | 9.34 MB |
| `public/images/practical` | 48 | 8.49 MB |
| `public/images/shared` | 12 | 7.87 MB |
| `public/images/experiences/day-trips` | 11 | 6.76 MB |
| `public/images/first-visit` | 37 | 6.27 MB |
| `public/images/food/dish` | 64 | 5.50 MB |
| `public/images/articles/cableway` | 56 | 4.25 MB |
| `public/images/attractions/stories` | 62 | 4.15 MB |
| `public/images/home-questions` | 42 | 4.11 MB |
| `public/images/food/hero` | 24 | 3.05 MB |
| `public/images/attractions/heroes` | 26 | 2.88 MB |
| `public/images/food/street-food` | 10 | 2.62 MB |
| `public/images/food/category` | 24 | 2.17 MB |
| `public/images/food/culture` | 24 | 2.12 MB |
| `public/images/articles/food` | 18 | 1.91 MB |
| `public/images/places/featured` | 9 | 1.86 MB |
| `public/images/places/routes` | 12 | 1.82 MB |
| `public/images/food/occasion` | 16 | 1.73 MB |
| `public/images/places/regional` | 18 | 1.64 MB |
| `public/images` | 64 | 1.40 MB |
| `public/images/places/experiences` | 12 | 1.35 MB |
| `public/images/food/snacks` | 5 | 1.28 MB |
| `public/images/food/need` | 16 | 1.03 MB |
| `public/images/articles/stay` | 12 | 1.00 MB |
| `public/images/food/noodles` | 5 | 895.1 KB |
| `public/images/articles/itinerary` | 9 | 819.5 KB |
| `public/images/culture/art` | 6 | 816.2 KB |
| `public/images/places/places` | 4 | 754.7 KB |
| `public/images/home/themes` | 9 | 617.6 KB |
| `public/images/location-maps` | 18 | 498.1 KB |
| `public/images/places/map` | 3 | 254.9 KB |
| `public/images/places/beyond` | 3 | 211.3 KB |
| `public/images/places/hero` | 3 | 150.4 KB |
| `public/favicon.svg` | 1 | 298 B |

## Logical Assets By Category

| Category | Assets | Files | Payload | Approved | Pending | Unknown | Rejected | Production referenced |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home, Maps & Shared | 84 | 216 | 93.51 MB | 36 | 1 | 46 | 1 | 47 |
| Attractions & Places | 115 | 356 | 103.68 MB | 16 | 67 | 32 | 0 | 78 |
| Culture & Heritage | 10 | 58 | 38.27 MB | 10 | 0 | 0 | 0 | 10 |
| Food & Culture | 54 | 216 | 31.61 MB | 46 | 8 | 0 | 0 | 30 |
| First-time Guides | 10 | 37 | 6.27 MB | 4 | 4 | 2 | 0 | 9 |
| Practical Travel | 12 | 48 | 8.49 MB | 9 | 2 | 0 | 1 | 9 |
| Guides & Articles | 30 | 112 | 20.73 MB | 13 | 0 | 17 | 0 | 12 |

## Review Status

| Status | Logical assets | Physical files | Payload |
| --- | ---: | ---: | ---: |
| approved | 134 | 554 | 239.27 MB |
| pending | 82 | 248 | 40.07 MB |
| unknown | 97 | 231 | 15.12 MB |
| rejected | 2 | 10 | 8.11 MB |
| unregistered | 0 | 0 | 0 B |

## Usage State Definitions

- `served`: the physical file path is directly referenced by at least one production route or stylesheet.
- `source_or_unserved_variant`: the individual file is not directly referenced, but another file in the same logical asset is used in production.
- `credits_only`: the logical asset is not used in production and is referenced only by `/image-credits/`.
- `unreferenced`: no production or image-credits reference was found in the current build.

## License Distribution

| License | Logical assets | Physical files | Payload |
| --- | ---: | ---: | ---: |
| Not documented | 167 | 435 | 37.31 MB |
| CC BY-SA 4.0 | 64 | 289 | 146.73 MB |
| Project-generated artwork | 21 | 21 | 931.6 KB |
| CC BY-SA 3.0 | 16 | 83 | 31.32 MB |
| CC0 | 15 | 70 | 33.83 MB |
| CC BY 2.0 | 10 | 47 | 25.78 MB |
| CC BY 3.0 | 8 | 39 | 12.06 MB |
| CC BY 4.0 | 5 | 22 | 10.00 MB |
| CC BY-SA 2.0 | 4 | 18 | 2.65 MB |
| Public domain | 4 | 15 | 1.38 MB |
| Multiple licenses; component-level terms apply | 1 | 4 | 605.3 KB |

## Largest Physical Files

| File | Dimensions | Payload | Logical asset | Status |
| --- | --- | ---: | --- | --- |
| `public/images/experiences/family/chongqing-zoo-red-panda.jpg` | 6000 x 4000 | 18.29 MB | `experience-zoo-red-panda` | approved |
| `public/images/experiences/nightlife/chongqing-eling-park-panorama.jpg` | 9644 x 2908 | 12.65 MB | `experience-eling-panorama` | pending |
| `public/images/experiences/nature/chongqing-nanshan-bonsai-garden.jpg` | 4752 x 3168 | 11.40 MB | `experience-nanshan-bonsai` | approved |
| `public/images/places/dongshuimen-bridge-huguang-howeyyuan.jpg` | 8400 x 6300 | 8.86 MB | `places-dongshuimen-bridge-huguang-howeyyuan` | approved |
| `public/images/attractions/chongqing-zoo-giant-panda-tarnishedpath.jpg` | 5705 x 3803 | 8.18 MB | `attractions-chongqing-zoo-giant-panda-tarnishedpath` | approved |
| `public/images/places/shibati-suicasmo.jpg` | 5184 x 3456 | 7.60 MB | `places-shibati-suicasmo` | approved |
| `public/images/food/hotpot/chongqing-concentric-hotpot.jpg` | 4252 x 2835 | 7.55 MB | `images-food-hotpot-chongqing-concentric-hotpot` | approved |
| `public/images/experiences/family/chongqing-happy-valley.jpg` | 4096 x 3072 | 6.31 MB | `experience-happy-valley` | rejected |
| `public/images/shared/chongqing-fog-yeung-ming.jpg` | 4896 x 2760 | 6.22 MB | `shared-chongqing-fog-yeung-ming` | approved |
| `public/images/culture/architecture/chongqing-great-hall-of-the-people.jpg` | 4032 x 3024 | 6.06 MB | `culture-great-hall-of-the-people` | approved |
| `public/images/attractions/raffles-city-chongqing-suicasmo.jpg` | 5184 x 3456 | 6.05 MB | `attractions-raffles-city-chongqing-suicasmo` | approved |
| `public/images/attractions/huguang-guild-hall-zhangzhugang.jpg` | 5472 x 3648 | 5.71 MB | `attractions-huguang-guild-hall-zhangzhugang` | approved |
| `public/images/places/ciqikou-willi-weasel.jpg` | 4624 x 3472 | 5.31 MB | `places-ciqikou-willi-weasel` | approved |
| `public/images/home/hongyadong-lianguanlun.jpg` | 4128 x 6192 | 5.23 MB | `home-hongyadong-lianguanlun` | approved |
| `public/images/culture/architecture/chongqing-tongnan-yang-family-residence.jpg` | 4000 x 3000 | 4.65 MB | `culture-tongnan-yang-family-residence` | approved |
| `public/images/attractions/three-gorges-museum-justus.jpg` | 3872 x 2592 | 4.41 MB | `attractions-three-gorges-museum-justus` | approved |
| `public/images/culture/architecture/chongqing-ciqikou-old-dwelling.jpg` | 4000 x 3000 | 4.07 MB | `culture-ciqikou-old-dwelling` | approved |
| `public/images/attractions/luohan-temple-huangdan2060.jpg` | 3024 x 4032 | 3.85 MB | `attractions-luohan-temple-huangdan2060` | approved |
| `public/images/guides/chongqing-three-gorges-museum-interior.jpg` | 4000 x 3000 | 3.83 MB | `guides-three-gorges-museum-interior` | approved |
| `public/images/attractions/chongqing-grand-theatre-suicasmo.jpg` | 5184 x 3456 | 3.70 MB | `attractions-chongqing-grand-theatre-suicasmo` | approved |
| `public/images/culture/architecture/chongqing-baixiangju-dongshuimen-view.jpg` | 4096 x 3072 | 3.67 MB | `culture-baixiangju-dongshuimen-view` | approved |
| `public/images/experiences/nightlife/chongqing-nanbin-road-night.jpg` | 4608 x 3456 | 3.58 MB | `experience-nanbin-night` | approved |
| `public/images/experiences/family/chongqing-garden-expo-park.jpg` | 4000 x 3000 | 3.49 MB | `experience-garden-expo-park` | approved |
| `public/images/culture/history/chongqing-zhazidong-historic-site.jpg` | 2560 x 1920 | 3.27 MB | `culture-zhazidong` | approved |
| `public/images/experiences/day-trips/wulong-chongqing-town-view.jpg` | 4032 x 3024 | 3.07 MB | `experience-wulong-town` | approved |
| `public/images/culture/history/chongqing-palace-museum-relocation-memorial.jpg` | 4032 x 2016 | 2.77 MB | `culture-palace-museum-relocation-memorial` | approved |
| `public/images/attractions/wulong-three-natural-bridges-royalcathayan.jpg` | 4320 x 3240 | 2.67 MB | `attractions-wulong-three-natural-bridges-royalcathayan` | approved |
| `public/images/practical/chongqing-hongyancun-station-escalator.jpg` | 4160 x 3120 | 2.58 MB | `practical-hongyancun-escalator` | approved |
| `public/images/home/chongqing-chaotianmen-city-panorama.jpg` | 7840 x 1744 | 2.55 MB | `home-chaotianmen-panorama` | approved |
| `public/images/culture/architecture/chongqing-huguang-guild-hall-stage.jpg` | 3264 x 2448 | 2.31 MB | `culture-huguang-guild-hall-stage` | approved |

## Duplicate Content

| Files | Payload each | Redundant payload | Paths |
| ---: | ---: | ---: | --- |
| 2 | 755.5 KB | 755.5 KB | `public/images/experiences/family/chongqing-zoo-red-panda-1600.webp`<br>`public/images/experiences/family/chongqing-zoo-red-panda-full.webp` |
| 4 | 238.6 KB | 715.7 KB | `public/images/attractions/editorial/liziba/building-960.webp`<br>`public/images/attractions/editorial/liziba/building-full.webp`<br>`public/images/places/featured/liziba-960.webp`<br>`public/images/places/featured/liziba-full.webp` |
| 2 | 624.8 KB | 624.8 KB | `public/images/home/hongyadong-lianguanlun-1600.webp`<br>`public/images/home/hongyadong-lianguanlun-full.webp` |
| 2 | 603.9 KB | 603.9 KB | `public/images/attractions/luohan-temple-huangdan2060-1600.webp`<br>`public/images/attractions/luohan-temple-huangdan2060-full.webp` |
| 2 | 583.4 KB | 583.4 KB | `public/images/culture/history/chongqing-zhazidong-historic-site-1600.webp`<br>`public/images/culture/history/chongqing-zhazidong-historic-site-full.webp` |
| 2 | 494.8 KB | 494.8 KB | `public/images/attractions/wulong-three-natural-bridges-royalcathayan-1600.webp`<br>`public/images/attractions/wulong-three-natural-bridges-royalcathayan-full.webp` |
| 2 | 402.7 KB | 402.7 KB | `public/images/culture/architecture/chongqing-baixiangju-dongshuimen-view-1600.webp`<br>`public/images/culture/architecture/chongqing-baixiangju-dongshuimen-view-full.webp` |
| 2 | 400.0 KB | 400.0 KB | `public/images/experiences/family/chongqing-happy-valley-1600.webp`<br>`public/images/experiences/family/chongqing-happy-valley-full.webp` |
| 2 | 398.7 KB | 398.7 KB | `public/images/attractions/editorial/shibati/stairs-full.webp`<br>`public/images/places/featured/shibati-full.webp` |
| 2 | 383.8 KB | 383.8 KB | `public/images/culture/architecture/chongqing-ciqikou-old-dwelling-1600.webp`<br>`public/images/culture/architecture/chongqing-ciqikou-old-dwelling-full.webp` |
| 2 | 375.0 KB | 375.0 KB | `public/images/shared/chongqing-yuzhong-night-jonipoon-1600.webp`<br>`public/images/shared/chongqing-yuzhong-night-jonipoon-full.webp` |
| 2 | 374.8 KB | 374.8 KB | `public/images/attractions/chongqing-zoo-giant-panda-tarnishedpath-1600.webp`<br>`public/images/attractions/chongqing-zoo-giant-panda-tarnishedpath-full.webp` |
| 2 | 361.8 KB | 361.8 KB | `public/images/attractions/editorial/shibati/stairs-960.webp`<br>`public/images/places/featured/shibati-960.webp` |
| 2 | 359.5 KB | 359.5 KB | `public/images/places/ciqikou-willi-weasel-1600.webp`<br>`public/images/places/ciqikou-willi-weasel-full.webp` |
| 2 | 344.0 KB | 344.0 KB | `public/images/places/liziba-monorail-chen-hualin-1600.webp`<br>`public/images/places/liziba-monorail-chen-hualin-full.webp` |
| 2 | 340.4 KB | 340.4 KB | `public/images/places/shibati-suicasmo-1600.webp`<br>`public/images/places/shibati-suicasmo-full.webp` |
| 2 | 335.6 KB | 335.6 KB | `public/images/experiences/nature/chongqing-nanshan-bonsai-garden-1600.webp`<br>`public/images/experiences/nature/chongqing-nanshan-bonsai-garden-full.webp` |
| 2 | 332.7 KB | 332.7 KB | `public/images/attractions/huguang-guild-hall-zhangzhugang-1600.webp`<br>`public/images/attractions/huguang-guild-hall-zhangzhugang-full.webp` |
| 2 | 322.3 KB | 322.3 KB | `public/images/guides/chongqing-three-gorges-museum-interior-1600.webp`<br>`public/images/guides/chongqing-three-gorges-museum-interior-full.webp` |
| 2 | 319.8 KB | 319.8 KB | `public/images/attractions/jiefangbei-monument-aiden-young-1600.webp`<br>`public/images/attractions/jiefangbei-monument-aiden-young-full.webp` |
| 2 | 316.9 KB | 316.9 KB | `public/images/culture/history/chongqing-palace-museum-relocation-memorial-1600.webp`<br>`public/images/culture/history/chongqing-palace-museum-relocation-memorial-full.webp` |
| 2 | 299.0 KB | 299.0 KB | `public/images/guides/chongqing-downtown-pedestrian-street-1600.webp`<br>`public/images/guides/chongqing-downtown-pedestrian-street-full.webp` |
| 2 | 296.8 KB | 296.8 KB | `public/images/places/places/hongyadong-1600.webp`<br>`public/images/places/places/hongyadong-full.webp` |
| 2 | 291.2 KB | 291.2 KB | `public/images/guides/chongqing-metro-station-1600.webp`<br>`public/images/guides/chongqing-metro-station-full.webp` |
| 2 | 264.3 KB | 264.3 KB | `public/images/guides/chongqing-yangtze-river-cruise-boats-1600.webp`<br>`public/images/guides/chongqing-yangtze-river-cruise-boats-full.webp` |
| 2 | 262.1 KB | 262.1 KB | `public/images/attractions/heroes/ciqikou-960.webp`<br>`public/images/attractions/stories/ciqikou-aerial-960.webp` |
| 2 | 260.8 KB | 260.8 KB | `public/images/attractions/three-gorges-museum-justus-1600.webp`<br>`public/images/attractions/three-gorges-museum-justus-full.webp` |
| 2 | 259.4 KB | 259.4 KB | `public/images/culture/architecture/chongqing-huguang-guild-hall-stage-1600.webp`<br>`public/images/culture/architecture/chongqing-huguang-guild-hall-stage-full.webp` |
| 2 | 247.7 KB | 247.7 KB | `public/images/places/dongshuimen-bridge-huguang-howeyyuan-1600.webp`<br>`public/images/places/dongshuimen-bridge-huguang-howeyyuan-full.webp` |
| 2 | 247.2 KB | 247.2 KB | `public/images/places/regional/gongtan-960.webp`<br>`public/images/places/regional/gongtan-full.webp` |
| 2 | 239.7 KB | 239.7 KB | `public/images/experiences/nightlife/chongqing-nanbin-road-night-1600.webp`<br>`public/images/experiences/nightlife/chongqing-nanbin-road-night-full.webp` |
| 2 | 237.4 KB | 237.4 KB | `public/images/culture/architecture/chongqing-great-hall-of-the-people-1600.webp`<br>`public/images/culture/architecture/chongqing-great-hall-of-the-people-full.webp` |
| 2 | 233.7 KB | 233.7 KB | `public/images/experiences/family/chongqing-garden-expo-park-1600.webp`<br>`public/images/experiences/family/chongqing-garden-expo-park-full.webp` |
| 2 | 221.6 KB | 221.6 KB | `public/images/experiences/day-trips/wulong-chongqing-town-view-1600.webp`<br>`public/images/experiences/day-trips/wulong-chongqing-town-view-full.webp` |
| 2 | 219.9 KB | 219.9 KB | `public/images/attractions/raffles-city-chongqing-suicasmo-1600.webp`<br>`public/images/attractions/raffles-city-chongqing-suicasmo-full.webp` |
| 2 | 176.4 KB | 176.4 KB | `public/images/attractions/heroes/chongqing-night-960.webp`<br>`public/images/attractions/stories/hongyadong-river-960.webp` |
| 2 | 175.0 KB | 175.0 KB | `public/images/attractions/editorial/overview/old-street-960.webp`<br>`public/images/attractions/editorial/overview/old-street-full.webp` |
| 2 | 170.3 KB | 170.3 KB | `public/images/attractions/hongyadong-youyiy33-1600.webp`<br>`public/images/attractions/hongyadong-youyiy33-full.webp` |
| 2 | 169.6 KB | 169.6 KB | `public/images/places/chongqing-center-oliver-ren-1600.webp`<br>`public/images/places/chongqing-center-oliver-ren-full.webp` |
| 4 | 56.5 KB | 169.5 KB | `public/images/attractions/editorial/viewpoints/confluence-960.webp`<br>`public/images/attractions/editorial/viewpoints/confluence-full.webp`<br>`public/images/places/hero/brief-hero-960.webp`<br>`public/images/places/hero/brief-hero-full.webp` |
| 2 | 157.8 KB | 157.8 KB | `public/images/culture/architecture/chongqing-tongnan-yang-family-residence-1600.webp`<br>`public/images/culture/architecture/chongqing-tongnan-yang-family-residence-full.webp` |
| 2 | 156.3 KB | 156.3 KB | `public/images/places/changjiang-cableway-munich-beer-1600.webp`<br>`public/images/places/changjiang-cableway-munich-beer-full.webp` |
| 2 | 151.3 KB | 151.3 KB | `public/images/attractions/heroes/jiefangbei-960.webp`<br>`public/images/attractions/stories/jiefangbei-square-960.webp` |
| 2 | 150.0 KB | 150.0 KB | `public/images/culture/art/chongqing-huangjueping-graffiti-1600.webp`<br>`public/images/culture/art/chongqing-huangjueping-graffiti-full.webp` |
| 2 | 139.9 KB | 139.9 KB | `public/images/places/routes/old-chongqing-960.webp`<br>`public/images/places/routes/old-chongqing-full.webp` |
| 2 | 131.0 KB | 131.0 KB | `public/images/attractions/heroes/shibati-960.webp`<br>`public/images/attractions/stories/shibati-night-960.webp` |
| 2 | 129.8 KB | 129.8 KB | `public/images/attractions/editorial/shibati/lanterns-960.webp`<br>`public/images/attractions/editorial/shibati/lanterns-full.webp` |
| 2 | 126.5 KB | 126.5 KB | `public/images/places/qiansimen-bridge-bill-thompson-1600.webp`<br>`public/images/places/qiansimen-bridge-bill-thompson-full.webp` |
| 2 | 125.4 KB | 125.4 KB | `public/images/practical/chongqing-hongyancun-station-escalator-1600.webp`<br>`public/images/practical/chongqing-hongyancun-station-escalator-full.webp` |
| 2 | 122.5 KB | 122.5 KB | `public/images/attractions/heroes/liziba-960.webp`<br>`public/images/attractions/stories/liziba-train-960.webp` |

Only the 50 largest duplicate groups are shown here. The companion CSV retains every physical file and SHA-256 hash.

## Production-Unreferenced Logical Assets

These assets are present in the registry and may still appear on `/image-credits/`, but no production page or stylesheet references them in the current build.

| ID | Category | Files | Payload | Status | License |
| --- | --- | ---: | ---: | --- | --- |
| `attractions-chongqing-zoo-giant-panda-tarnishedpath` | Attractions & Places | 6 | 9.21 MB | approved | CC BY-SA 4.0 |
| `attractions-raffles-city-chongqing-suicasmo` | Attractions & Places | 6 | 6.69 MB | approved | CC0 |
| `images-attractions-editorial-viewpoints-nanbin` | Attractions & Places | 3 | 332.1 KB | pending | Not documented |
| `images-attractions-editorial-viewpoints-nanbin-dusk` | Attractions & Places | 3 | 313.6 KB | pending | Not documented |
| `images-attractions-editorial-viewpoints-nanshan-dusk` | Attractions & Places | 3 | 180.0 KB | pending | Not documented |
| `images-attractions-heroes-ciqikou` | Attractions & Places | 2 | 333.9 KB | unknown | Not documented |
| `images-attractions-heroes-eling-park` | Attractions & Places | 3 | 374.5 KB | pending | Not documented |
| `images-attractions-heroes-kuixinglou` | Attractions & Places | 2 | 119.0 KB | unknown | Not documented |
| `images-attractions-heroes-liziba` | Attractions & Places | 2 | 160.9 KB | unknown | Not documented |
| `images-attractions-heroes-shibati` | Attractions & Places | 2 | 173.3 KB | unknown | Not documented |
| `images-attractions-heroes-three-gorges-museum` | Attractions & Places | 2 | 99.9 KB | unknown | Not documented |
| `images-attractions-heroes-wulong-karst` | Attractions & Places | 3 | 350.9 KB | unknown | Not documented |
| `images-attractions-stories-ciqikou-aerial` | Attractions & Places | 2 | 333.9 KB | unknown | Not documented |
| `images-attractions-stories-ciqikou-gate` | Attractions & Places | 2 | 157.0 KB | unknown | Not documented |
| `images-attractions-stories-eling-skywalk` | Attractions & Places | 2 | 189.9 KB | pending | Not documented |
| `images-attractions-stories-great-hall` | Attractions & Places | 2 | 199.3 KB | pending | Not documented |
| `images-attractions-stories-kuixinglou-entrance` | Attractions & Places | 2 | 94.9 KB | unknown | Not documented |
| `images-attractions-stories-kuixinglou-walkway` | Attractions & Places | 2 | 134.5 KB | unknown | Not documented |
| `images-attractions-stories-liziba-platform` | Attractions & Places | 2 | 128.1 KB | unknown | Not documented |
| `images-attractions-stories-liziba-river` | Attractions & Places | 2 | 77.2 KB | unknown | Not documented |
| `images-attractions-stories-liziba-train` | Attractions & Places | 2 | 160.9 KB | unknown | Not documented |
| `images-attractions-stories-longmenhao-bridge` | Attractions & Places | 2 | 124.1 KB | unknown | Not documented |
| `images-attractions-stories-mountain-city-trail` | Attractions & Places | 2 | 139.7 KB | pending | Not documented |
| `images-attractions-stories-museum-collection` | Attractions & Places | 2 | 59.3 KB | unknown | Not documented |
| `images-attractions-stories-museum-gate` | Attractions & Places | 2 | 99.9 KB | unknown | Not documented |
| `images-attractions-stories-museum-hall` | Attractions & Places | 2 | 65.4 KB | unknown | Not documented |
| `images-attractions-stories-nanbin-road` | Attractions & Places | 2 | 53.1 KB | pending | Not documented |
| `images-attractions-stories-nanshan-sunset` | Attractions & Places | 2 | 38.6 KB | pending | Not documented |
| `images-attractions-stories-shibati-night` | Attractions & Places | 2 | 173.3 KB | unknown | Not documented |
| `images-attractions-stories-shibati-street` | Attractions & Places | 2 | 216.9 KB | pending | Not documented |
| `images-places-experiences-nature-day-trips` | Attractions & Places | 3 | 531.7 KB | pending | Not documented |
| `images-places-experiences-old-streets` | Attractions & Places | 3 | 498.5 KB | pending | Not documented |
| `images-places-experiences-river-night` | Attractions & Places | 3 | 131.5 KB | pending | Not documented |
| `images-places-featured-hongyadong` | Attractions & Places | 3 | 469.3 KB | pending | Not documented |
| `images-places-featured-liziba` | Attractions & Places | 3 | 568.3 KB | pending | Not documented |
| `images-places-featured-shibati` | Attractions & Places | 3 | 868.3 KB | pending | Not documented |
| `images-places-hero-brief-hero` | Attractions & Places | 3 | 150.4 KB | pending | Not documented |
| `images-first-visit-weather-fog` | First-time Guides | 4 | 152.0 KB | pending | CC BY 2.0 |
| `images-food-category-category-desserts` | Food & Culture | 4 | 143.9 KB | approved | Public domain |
| `images-food-category-category-hotpot` | Food & Culture | 4 | 602.6 KB | approved | CC0 |
| `images-food-category-category-noodles` | Food & Culture | 4 | 268.4 KB | approved | CC BY 2.0 |
| `images-food-category-category-street-food` | Food & Culture | 4 | 519.9 KB | approved | CC0 |
| `images-food-category-category-vegetables` | Food & Culture | 4 | 326.5 KB | approved | CC BY 3.0 |
| `images-food-culture-night-market-culture` | Food & Culture | 4 | 391.2 KB | approved | CC BY-SA 4.0 |
| `images-food-culture-xiaomian-culture` | Food & Culture | 4 | 305.4 KB | approved | CC BY 2.0 |
| `images-food-dish-bingfen` | Food & Culture | 4 | 502.8 KB | approved | CC BY-SA 4.0 |
| `images-food-dish-fried-ciba` | Food & Culture | 4 | 101.1 KB | approved | CC0 |
| `images-food-dish-fried-rice` | Food & Culture | 4 | 199.3 KB | approved | CC BY-SA 2.0 |
| `images-food-dish-hotpot-nine-grid` | Food & Culture | 4 | 574.7 KB | approved | CC BY-SA 4.0 |
| `images-food-dish-laziji-rice` | Food & Culture | 4 | 710.6 KB | approved | CC BY-SA 4.0 |
| `images-food-dish-pea-noodles` | Food & Culture | 4 | 485.6 KB | approved | CC BY-SA 3.0 |
| `images-food-dish-savory-douhua` | Food & Culture | 4 | 245.5 KB | approved | CC BY-SA 4.0 |
| `images-food-dish-spicy-xiaomian` | Food & Culture | 4 | 297.7 KB | approved | CC BY-SA 4.0 |
| `images-food-dish-vegetable-plate` | Food & Culture | 4 | 378.9 KB | approved | CC BY 3.0 |
| `images-food-hero-food-table` | Food & Culture | 4 | 605.3 KB | pending | Multiple licenses; component-level terms apply |
| `images-food-hero-hotpot-origin` | Food & Culture | 4 | 746.2 KB | approved | Public domain |
| `images-food-hotpot-chongqing-concentric-hotpot` | Food & Culture | 5 | 8.03 MB | approved | CC BY-SA 4.0 |
| `images-food-need-family-buns` | Food & Culture | 4 | 230.9 KB | approved | CC BY-SA 4.0 |
| `images-food-need-mild-douhua` | Food & Culture | 4 | 240.4 KB | approved | CC0 |
| `images-food-need-quick-noodles` | Food & Culture | 4 | 286.6 KB | approved | CC BY-SA 4.0 |
| `images-food-occasion-breakfast-noodles` | Food & Culture | 4 | 370.1 KB | approved | CC0 |
| `images-food-occasion-late-night-market` | Food & Culture | 4 | 438.1 KB | approved | CC BY-SA 4.0 |
| `guides-central-park` | Guides & Articles | 5 | 712.6 KB | approved | CC BY-SA 4.0 |
| `images-articles-cableway-cableway-image-placeholder` | Guides & Articles | 1 | 27.6 KB | unknown | Not documented |
| `images-articles-cableway-cableway-route-map` | Guides & Articles | 1 | 3.8 KB | unknown | Not documented |
| `images-articles-cableway-cableway-route-map-mobile` | Guides & Articles | 1 | 3.9 KB | unknown | Not documented |
| `images-articles-cableway-nanbin-night` | Guides & Articles | 3 | 39.9 KB | unknown | Not documented |
| `images-articles-cableway-p09` | Guides & Articles | 4 | 333.4 KB | unknown | Not documented |
| `images-articles-cableway-p11` | Guides & Articles | 4 | 448.4 KB | unknown | Not documented |
| `images-articles-cableway-p127` | Guides & Articles | 3 | 211.4 KB | unknown | Not documented |
| `images-articles-cableway-p133` | Guides & Articles | 4 | 460.7 KB | unknown | Not documented |
| `images-articles-cableway-p191` | Guides & Articles | 4 | 405.8 KB | unknown | Not documented |
| `images-articles-cableway-p195` | Guides & Articles | 4 | 428.1 KB | unknown | Not documented |
| `images-articles-cableway-p210` | Guides & Articles | 3 | 99.6 KB | unknown | Not documented |
| `images-articles-cableway-p40` | Guides & Articles | 4 | 304.0 KB | unknown | Not documented |
| `images-articles-cableway-p59` | Guides & Articles | 4 | 415.2 KB | unknown | Not documented |
| `images-articles-cableway-p60` | Guides & Articles | 4 | 286.6 KB | unknown | Not documented |
| `images-articles-cableway-ride-over-river` | Guides & Articles | 4 | 327.5 KB | unknown | Not documented |
| `images-articles-cableway-south-station` | Guides & Articles | 4 | 291.8 KB | unknown | Not documented |
| `images-articles-cableway-yangtze-river-cableway-hero` | Guides & Articles | 4 | 260.5 KB | unknown | Not documented |
| `experience-eling-panorama` | Home, Maps & Shared | 6 | 12.98 MB | pending | CC BY-SA 4.0 |
| `experience-happy-valley` | Home, Maps & Shared | 6 | 7.41 MB | rejected | CC BY-SA 4.0 |
| `home-chaotianmen-panorama` | Home, Maps & Shared | 6 | 2.79 MB | approved | CC BY-SA 4.0 |
| `images-art-attractions` | Home, Maps & Shared | 2 | 49.8 KB | unknown | Not documented |
| `images-art-cableway` | Home, Maps & Shared | 2 | 28.5 KB | unknown | Not documented |
| `images-art-ciqikou` | Home, Maps & Shared | 2 | 28.9 KB | unknown | Not documented |
| `images-art-cruise` | Home, Maps & Shared | 2 | 28.6 KB | unknown | Not documented |
| `images-art-dazu` | Home, Maps & Shared | 2 | 20.2 KB | unknown | Not documented |
| `images-art-fuling` | Home, Maps & Shared | 2 | 24.3 KB | unknown | Not documented |
| `images-art-liziba` | Home, Maps & Shared | 2 | 56.4 KB | unknown | Not documented |
| `images-art-museum` | Home, Maps & Shared | 1 | 3.4 KB | unknown | Not documented |
| `images-art-wulong` | Home, Maps & Shared | 2 | 27.4 KB | unknown | Not documented |
| `images-hero-chongqing` | Home, Maps & Shared | 2 | 70.1 KB | unknown | Not documented |
| `images-home-questions-adapt` | Home, Maps & Shared | 3 | 233.1 KB | unknown | Not documented |
| `images-home-questions-arrive` | Home, Maps & Shared | 3 | 392.7 KB | unknown | Not documented |
| `images-home-questions-book-eat` | Home, Maps & Shared | 3 | 357.7 KB | unknown | Not documented |
| `images-home-questions-book-navigate` | Home, Maps & Shared | 3 | 245.9 KB | unknown | Not documented |
| `images-home-questions-connect` | Home, Maps & Shared | 3 | 102.9 KB | unknown | Not documented |
| `images-home-questions-eat` | Home, Maps & Shared | 3 | 147.6 KB | unknown | Not documented |
| `images-home-questions-eat-theme` | Home, Maps & Shared | 3 | 289.1 KB | unknown | Not documented |
| `images-home-questions-navigate` | Home, Maps & Shared | 3 | 390.3 KB | unknown | Not documented |
| `images-home-questions-plan` | Home, Maps & Shared | 3 | 292.9 KB | unknown | Not documented |
| `images-home-questions-plan-trip` | Home, Maps & Shared | 3 | 254.7 KB | unknown | Not documented |
| `images-home-questions-stay` | Home, Maps & Shared | 3 | 372.9 KB | unknown | Not documented |
| `images-location-maps-baidi` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-cableway` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-ciqikou` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-diaoyu` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-eling` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-gongtan` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-jinfo` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-kuixinglou` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-liziba` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-shibati` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-simian` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-three-gorges-museum` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-location-maps-wushan` | Home, Maps & Shared | 1 | 27.7 KB | approved | Project-generated artwork |
| `images-practical-airport-t3` | Practical Travel | 4 | 587.0 KB | approved | CC BY 4.0 |
| `images-practical-mobile-pay-qr` | Practical Travel | 4 | 427.4 KB | approved | CC BY-SA 2.0 |
| `images-practical-practical-hero-skyline` | Practical Travel | 4 | 708.9 KB | rejected | Not documented |

## Integrity Findings

- Unregistered physical files: 0.
- Files matched by more than one logical asset: 0.
- Registry records pointing to missing local files: 0.
- Duplicate logical asset IDs: 0.
- Unreadable image metadata: 0.
- Logical assets missing creator: 164.
- Logical assets missing source URL: 199.
- Logical assets missing license: 167.

## Complete Logical Asset Index

| ID | Title | Category | Status | Files | Payload | Production pages | Primary file |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| `experience-cbd-night` | Night view of Chongqing CBD across the Yangtze River | Home, Maps & Shared | approved | 6 | 672.1 KB | 2 | `public/images/experiences/nightlife/chongqing-cbd-night-river-view.jpg` |
| `experience-dazu-rock-carvings` | Dazu Rock Carvings | Home, Maps & Shared | approved | 5 | 3.08 MB | 4 | `public/images/experiences/day-trips/chongqing-dazu-rock-carvings.jpg` |
| `experience-eling-panorama` | Panorama of Chongqing from tower in Eling Park | Home, Maps & Shared | pending | 6 | 12.98 MB | 0 | `public/images/experiences/nightlife/chongqing-eling-park-panorama.jpg` |
| `experience-garden-expo-park` | Chongqing Garden Expo Park gate | Home, Maps & Shared | approved | 6 | 4.14 MB | 1 | `public/images/experiences/family/chongqing-garden-expo-park.jpg` |
| `experience-happy-valley` | Happy Valley station entrance | Home, Maps & Shared | rejected | 6 | 7.41 MB | 0 | `public/images/experiences/family/chongqing-happy-valley.jpg` |
| `experience-nanbin-night` | Chongqing Nanbin Road at night | Home, Maps & Shared | approved | 6 | 4.24 MB | 3 | `public/images/experiences/nightlife/chongqing-nanbin-road-night.jpg` |
| `experience-nanshan-bonsai` | Bonsai garden at Nanshan Botanical Garden | Home, Maps & Shared | approved | 6 | 12.34 MB | 1 | `public/images/experiences/nature/chongqing-nanshan-bonsai-garden.jpg` |
| `experience-wulong-town` | Wulong townscape in Chongqing | Home, Maps & Shared | approved | 6 | 3.67 MB | 1 | `public/images/experiences/day-trips/wulong-chongqing-town-view.jpg` |
| `experience-yuzhong-night` | A Night View of Chongqing | Home, Maps & Shared | approved | 5 | 448.5 KB | 1 | `public/images/experiences/nightlife/chongqing-yuzhong-night-view.jpg` |
| `experience-zoo-red-panda` | Red Panda at Chongqing Zoo | Home, Maps & Shared | approved | 6 | 20.26 MB | 1 | `public/images/experiences/family/chongqing-zoo-red-panda.jpg` |
| `favicon` | Favicon | Home, Maps & Shared | unknown | 1 | 298 B | 74 | `public/favicon.svg` |
| `home-chaotianmen-panorama` | Chongqing - View 01 | Home, Maps & Shared | approved | 6 | 2.79 MB | 0 | `public/images/home/chongqing-chaotianmen-city-panorama.jpg` |
| `home-hongyadong-lianguanlun` | Hongyadong night lights Chongqing | Home, Maps & Shared | approved | 6 | 7.03 MB | 1 | `public/images/home/hongyadong-lianguanlun.jpg` |
| `home-theme-city-in-motion` | Train going through resident building in Liziba Station | Home, Maps & Shared | approved | 3 | 216.3 KB | 1 | `public/images/home/themes/city-in-motion-1440.webp` |
| `home-theme-city-of-lights` | Hongyadong night lights Chongqing | Home, Maps & Shared | approved | 3 | 155.8 KB | 1 | `public/images/home/themes/city-of-lights-1440.webp` |
| `home-theme-cyberpunk-city` | Huangjuewan Interchange | Home, Maps & Shared | approved | 3 | 245.5 KB | 1 | `public/images/home/themes/cyberpunk-city-1440.webp` |
| `images-art-airport` | Art Airport | Home, Maps & Shared | unknown | 2 | 29.0 KB | 4 | `public/images/art-airport.jpg` |
| `images-art-attractions` | Art Attractions | Home, Maps & Shared | unknown | 2 | 49.8 KB | 0 | `public/images/art-attractions.jpg` |
| `images-art-breakfast` | Art Breakfast | Home, Maps & Shared | unknown | 2 | 32.0 KB | 1 | `public/images/art-breakfast.jpg` |
| `images-art-cableway` | Art Cableway | Home, Maps & Shared | unknown | 2 | 28.5 KB | 0 | `public/images/art-cableway.jpg` |
| `images-art-ciqikou` | Art Ciqikou | Home, Maps & Shared | unknown | 2 | 28.9 KB | 0 | `public/images/art-ciqikou.jpg` |
| `images-art-compare` | Art Compare | Home, Maps & Shared | unknown | 2 | 33.7 KB | 1 | `public/images/art-compare.jpg` |
| `images-art-cruise` | Art Cruise | Home, Maps & Shared | unknown | 2 | 28.6 KB | 0 | `public/images/art-cruise.jpg` |
| `images-art-dazu` | Art Dazu | Home, Maps & Shared | unknown | 2 | 20.2 KB | 0 | `public/images/art-dazu.jpg` |
| `images-art-esim` | Art Esim | Home, Maps & Shared | unknown | 2 | 26.1 KB | 1 | `public/images/art-esim.jpg` |
| `images-art-five-day` | Art Five Day | Home, Maps & Shared | unknown | 2 | 20.2 KB | 1 | `public/images/art-five-day.jpg` |
| `images-art-food` | Art Food | Home, Maps & Shared | unknown | 2 | 24.7 KB | 4 | `public/images/art-food.jpg` |
| `images-art-fuling` | Art Fuling | Home, Maps & Shared | unknown | 2 | 24.3 KB | 0 | `public/images/art-fuling.jpg` |
| `images-art-guides` | Art Guides | Home, Maps & Shared | unknown | 2 | 29.5 KB | 17 | `public/images/art-guides.jpg` |
| `images-art-hongyadong` | Art Hongyadong | Home, Maps & Shared | unknown | 2 | 30.0 KB | 1 | `public/images/art-hongyadong.jpg` |
| `images-art-itineraries` | Art Itineraries | Home, Maps & Shared | unknown | 2 | 30.6 KB | 10 | `public/images/art-itineraries.jpg` |
| `images-art-liziba` | Art Liziba | Home, Maps & Shared | unknown | 2 | 56.4 KB | 0 | `public/images/art-liziba.jpg` |
| `images-art-metro` | Art Metro | Home, Maps & Shared | unknown | 2 | 32.9 KB | 1 | `public/images/art-metro.jpg` |
| `images-art-museum` | Art Museum | Home, Maps & Shared | unknown | 1 | 3.4 KB | 0 | `public/images/art-museum.svg` |
| `images-art-one-day` | Art One Day | Home, Maps & Shared | unknown | 2 | 28.7 KB | 2 | `public/images/art-one-day.jpg` |
| `images-art-payments` | Art Payments | Home, Maps & Shared | unknown | 2 | 34.6 KB | 1 | `public/images/art-payments.jpg` |
| `images-art-phrases` | Art Phrases | Home, Maps & Shared | unknown | 2 | 27.6 KB | 4 | `public/images/art-phrases.jpg` |
| `images-art-practical` | Art Practical | Home, Maps & Shared | unknown | 2 | 37.9 KB | 27 | `public/images/art-practical.jpg` |
| `images-art-spice` | Art Spice | Home, Maps & Shared | unknown | 2 | 35.9 KB | 1 | `public/images/art-spice.jpg` |
| `images-art-stay` | Art Stay | Home, Maps & Shared | unknown | 2 | 37.5 KB | 11 | `public/images/art-stay.jpg` |
| `images-art-streetfood` | Art Streetfood | Home, Maps & Shared | unknown | 2 | 32.1 KB | 1 | `public/images/art-streetfood.jpg` |
| `images-art-tickets` | Art Tickets | Home, Maps & Shared | unknown | 2 | 35.9 KB | 1 | `public/images/art-tickets.jpg` |
| `images-art-visa` | Art Visa | Home, Maps & Shared | unknown | 2 | 38.3 KB | 10 | `public/images/art-visa.jpg` |
| `images-art-wulong` | Art Wulong | Home, Maps & Shared | unknown | 2 | 27.4 KB | 0 | `public/images/art-wulong.jpg` |
| `images-art-xiaomian` | Art Xiaomian | Home, Maps & Shared | unknown | 2 | 29.7 KB | 1 | `public/images/art-xiaomian.jpg` |
| `images-chongqing-map-preview` | Chongqing Map Preview | Home, Maps & Shared | approved | 1 | 143.8 KB | 5 | `public/images/chongqing-map-preview.svg` |
| `images-chongqing-map-preview-mobile` | Chongqing Map Preview Mobile | Home, Maps & Shared | approved | 1 | 141.4 KB | 2 | `public/images/chongqing-map-preview-mobile.svg` |
| `images-chongqing-map-preview-wide` | Chongqing Map Preview Wide | Home, Maps & Shared | approved | 1 | 148.4 KB | 2 | `public/images/chongqing-map-preview-wide.svg` |
| `images-hero-chongqing` | Hero Chongqing | Home, Maps & Shared | unknown | 2 | 70.1 KB | 0 | `public/images/hero-chongqing.jpg` |
| `images-home-questions-adapt` | Adapt | Home, Maps & Shared | unknown | 3 | 233.1 KB | 0 | `public/images/home-questions/adapt-960.jpg` |
| `images-home-questions-arrive` | Arrive | Home, Maps & Shared | unknown | 3 | 392.7 KB | 0 | `public/images/home-questions/arrive-960.jpg` |
| `images-home-questions-book-eat` | Book Eat | Home, Maps & Shared | unknown | 3 | 357.7 KB | 0 | `public/images/home-questions/book-eat-960.jpg` |
| `images-home-questions-book-navigate` | Book Navigate | Home, Maps & Shared | unknown | 3 | 245.9 KB | 0 | `public/images/home-questions/book-navigate-960.jpg` |
| `images-home-questions-book-stay` | Book Stay | Home, Maps & Shared | unknown | 3 | 290.0 KB | 1 | `public/images/home-questions/book-stay-960.jpg` |
| `images-home-questions-book-when` | Book When | Home, Maps & Shared | unknown | 3 | 440.2 KB | 1 | `public/images/home-questions/book-when-960.webp` |
| `images-home-questions-connect` | Connect | Home, Maps & Shared | unknown | 3 | 102.9 KB | 0 | `public/images/home-questions/connect-960.jpg` |
| `images-home-questions-eat` | Eat | Home, Maps & Shared | unknown | 3 | 147.6 KB | 0 | `public/images/home-questions/eat-960.jpg` |
| `images-home-questions-eat-theme` | Eat Theme | Home, Maps & Shared | unknown | 3 | 289.1 KB | 0 | `public/images/home-questions/eat-theme-960.jpg` |
| `images-home-questions-explore` | Explore | Home, Maps & Shared | unknown | 3 | 394.5 KB | 2 | `public/images/home-questions/explore-960.jpg` |
| `images-home-questions-navigate` | Navigate | Home, Maps & Shared | unknown | 3 | 390.3 KB | 0 | `public/images/home-questions/navigate-960.jpg` |
| `images-home-questions-plan` | Plan | Home, Maps & Shared | unknown | 3 | 292.9 KB | 0 | `public/images/home-questions/plan-960.jpg` |
| `images-home-questions-plan-trip` | Plan Trip | Home, Maps & Shared | unknown | 3 | 254.7 KB | 0 | `public/images/home-questions/plan-trip-960.jpg` |
| `images-home-questions-stay` | Stay | Home, Maps & Shared | unknown | 3 | 372.9 KB | 0 | `public/images/home-questions/stay-960.jpg` |
| `images-location-maps-baidi` | Baidi | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/baidi.svg` |
| `images-location-maps-cableway` | Cableway | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/cableway.svg` |
| `images-location-maps-ciqikou` | Ciqikou | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/ciqikou.svg` |
| `images-location-maps-dazu` | Dazu | Home, Maps & Shared | approved | 1 | 27.7 KB | 1 | `public/images/location-maps/dazu.svg` |
| `images-location-maps-diaoyu` | Diaoyu | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/diaoyu.svg` |
| `images-location-maps-eling` | Eling | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/eling.svg` |
| `images-location-maps-fuling816` | Fuling816 | Home, Maps & Shared | approved | 1 | 27.7 KB | 1 | `public/images/location-maps/fuling816.svg` |
| `images-location-maps-gongtan` | Gongtan | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/gongtan.svg` |
| `images-location-maps-hongyadong` | Hongyadong | Home, Maps & Shared | approved | 1 | 27.7 KB | 1 | `public/images/location-maps/hongyadong.svg` |
| `images-location-maps-jiefangbei` | Jiefangbei | Home, Maps & Shared | approved | 1 | 27.7 KB | 1 | `public/images/location-maps/jiefangbei.svg` |
| `images-location-maps-jinfo` | Jinfo | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/jinfo.svg` |
| `images-location-maps-kuixinglou` | Kuixinglou | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/kuixinglou.svg` |
| `images-location-maps-liziba` | Liziba | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/liziba.svg` |
| `images-location-maps-shibati` | Shibati | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/shibati.svg` |
| `images-location-maps-simian` | Simian | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/simian.svg` |
| `images-location-maps-three-gorges-museum` | Three Gorges Museum | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/three-gorges-museum.svg` |
| `images-location-maps-wulong` | Wulong | Home, Maps & Shared | approved | 1 | 27.7 KB | 1 | `public/images/location-maps/wulong.svg` |
| `images-location-maps-wushan` | Wushan | Home, Maps & Shared | approved | 1 | 27.7 KB | 0 | `public/images/location-maps/wushan.svg` |
| `images-og-cover` | Og Cover | Home, Maps & Shared | unknown | 2 | 33.3 KB | 7 | `public/images/og-cover.jpg` |
| `shared-chongqing-fog-yeung-ming` | Chongqing in fog 20140822 | Home, Maps & Shared | approved | 6 | 6.38 MB | 3 | `public/images/shared/chongqing-fog-yeung-ming.jpg` |
| `shared-chongqing-yuzhong-night-jonipoon` | Chongqing Night Yuzhong | Home, Maps & Shared | approved | 6 | 1.49 MB | 1 | `public/images/shared/chongqing-yuzhong-night-jonipoon.jpg` |
| `attractions-chongqing-grand-theatre-suicasmo` | Chongqing Grand Theatre 20260507 | Attractions & Places | approved | 6 | 4.03 MB | 1 | `public/images/attractions/chongqing-grand-theatre-suicasmo.jpg` |
| `attractions-chongqing-zoo-giant-panda-tarnishedpath` | Giant Panda at Chongqing Zoo image 1 | Attractions & Places | approved | 6 | 9.21 MB | 0 | `public/images/attractions/chongqing-zoo-giant-panda-tarnishedpath.jpg` |
| `attractions-hongyadong-youyiy33` | Hongyadong in Chongqing | Attractions & Places | approved | 6 | 2.29 MB | 2 | `public/images/attractions/hongyadong-youyiy33.jpg` |
| `attractions-huguang-guild-hall-zhangzhugang` | Chongqing Huguang Huiguan 2014 | Attractions & Places | approved | 6 | 6.63 MB | 1 | `public/images/attractions/huguang-guild-hall-zhangzhugang.jpg` |
| `attractions-jiefangbei-monument-aiden-young` | The Monument to the Liberation of the People at Midnight | Attractions & Places | approved | 6 | 2.28 MB | 17 | `public/images/attractions/jiefangbei-monument-aiden-young.jpg` |
| `attractions-luohan-temple-huangdan2060` | Halls and Incense burner, Luohan Temple | Attractions & Places | approved | 6 | 5.59 MB | 1 | `public/images/attractions/luohan-temple-huangdan2060.jpg` |
| `attractions-raffles-city-chongqing-suicasmo` | Raffles City Chongqing 20260507-1 | Attractions & Places | approved | 6 | 6.69 MB | 0 | `public/images/attractions/raffles-city-chongqing-suicasmo.jpg` |
| `attractions-three-gorges-museum-justus` | Chongqing Three Gorges Museum China | Attractions & Places | approved | 6 | 5.14 MB | 2 | `public/images/attractions/three-gorges-museum-justus.jpg` |
| `attractions-wulong-three-natural-bridges-royalcathayan` | Three Natural Bridges | Attractions & Places | approved | 6 | 4.01 MB | 2 | `public/images/attractions/wulong-three-natural-bridges-royalcathayan.jpg` |
| `images-attractions-editorial-cableway-cabin-view` | Cabin View | Attractions & Places | pending | 3 | 188.4 KB | 1 | `public/images/attractions/editorial/cableway/cabin-view-full.webp` |
| `images-attractions-editorial-cableway-hero` | Hero | Attractions & Places | pending | 3 | 335.2 KB | 3 | `public/images/attractions/editorial/cableway/hero-full.webp` |
| `images-attractions-editorial-cableway-north-station` | North Station | Attractions & Places | pending | 3 | 318.0 KB | 1 | `public/images/attractions/editorial/cableway/north-station-full.webp` |
| `images-attractions-editorial-cableway-queue` | Queue | Attractions & Places | pending | 3 | 154.0 KB | 1 | `public/images/attractions/editorial/cableway/queue-960.webp` |
| `images-attractions-editorial-cableway-south-station` | South Station | Attractions & Places | pending | 3 | 252.6 KB | 1 | `public/images/attractions/editorial/cableway/south-station-full.webp` |
| `images-attractions-editorial-ciqikou-food` | Food | Attractions & Places | pending | 3 | 426.1 KB | 1 | `public/images/attractions/editorial/ciqikou/food-full.webp` |
| `images-attractions-editorial-ciqikou-street` | Street | Attractions & Places | pending | 3 | 465.8 KB | 5 | `public/images/attractions/editorial/ciqikou/street-full.webp` |
| `images-attractions-editorial-ciqikou-tea` | Tea | Attractions & Places | pending | 3 | 143.0 KB | 2 | `public/images/attractions/editorial/ciqikou/tea-960.webp` |
| `images-attractions-editorial-kuixinglou-bridge` | Bridge | Attractions & Places | pending | 3 | 222.9 KB | 1 | `public/images/attractions/editorial/kuixinglou/bridge-960.webp` |
| `images-attractions-editorial-kuixinglou-bridge-square` | Bridge Square | Attractions & Places | pending | 3 | 449.6 KB | 4 | `public/images/attractions/editorial/kuixinglou/bridge-square-full.webp` |
| `images-attractions-editorial-kuixinglou-drop` | Drop | Attractions & Places | pending | 3 | 188.1 KB | 1 | `public/images/attractions/editorial/kuixinglou/drop-960.webp` |
| `images-attractions-editorial-kuixinglou-square` | Square | Attractions & Places | pending | 3 | 251.5 KB | 1 | `public/images/attractions/editorial/kuixinglou/square-full.webp` |
| `images-attractions-editorial-liziba-angle` | Angle | Attractions & Places | pending | 3 | 247.3 KB | 1 | `public/images/attractions/editorial/liziba/angle-960.webp` |
| `images-attractions-editorial-liziba-building` | Building | Attractions & Places | pending | 3 | 568.3 KB | 1 | `public/images/attractions/editorial/liziba/building-960.webp` |
| `images-attractions-editorial-liziba-hero` | Hero | Attractions & Places | pending | 3 | 436.8 KB | 3 | `public/images/attractions/editorial/liziba/hero-full.webp` |
| `images-attractions-editorial-liziba-passing` | Passing | Attractions & Places | pending | 3 | 112.9 KB | 1 | `public/images/attractions/editorial/liziba/passing-960.webp` |
| `images-attractions-editorial-liziba-platform` | Platform | Attractions & Places | pending | 3 | 231.9 KB | 1 | `public/images/attractions/editorial/liziba/platform-960.webp` |
| `images-attractions-editorial-liziba-street` | Street | Attractions & Places | pending | 3 | 244.1 KB | 1 | `public/images/attractions/editorial/liziba/street-960.webp` |
| `images-attractions-editorial-museum-ba-yu` | Ba Yu | Attractions & Places | pending | 3 | 190.7 KB | 2 | `public/images/attractions/editorial/museum/ba-yu-full.webp` |
| `images-attractions-editorial-museum-exterior` | Exterior | Attractions & Places | pending | 3 | 159.6 KB | 10 | `public/images/attractions/editorial/museum/exterior-960.webp` |
| `images-attractions-editorial-museum-modern` | Modern | Attractions & Places | pending | 3 | 175.7 KB | 2 | `public/images/attractions/editorial/museum/modern-960.webp` |
| `images-attractions-editorial-museum-three-gorges` | Three Gorges | Attractions & Places | pending | 3 | 522.7 KB | 3 | `public/images/attractions/editorial/museum/three-gorges-full.webp` |
| `images-attractions-editorial-museum-wartime` | Wartime | Attractions & Places | pending | 3 | 304.8 KB | 2 | `public/images/attractions/editorial/museum/wartime-full.webp` |
| `images-attractions-editorial-overview-city-collage` | City Collage | Attractions & Places | pending | 3 | 456.3 KB | 10 | `public/images/attractions/editorial/overview/city-collage-full.webp` |
| `images-attractions-editorial-overview-old-street` | Old Street | Attractions & Places | pending | 3 | 452.8 KB | 1 | `public/images/attractions/editorial/overview/old-street-960.webp` |
| `images-attractions-editorial-shibati-lane` | Lane | Attractions & Places | pending | 3 | 224.3 KB | 1 | `public/images/attractions/editorial/shibati/lane-960.webp` |
| `images-attractions-editorial-shibati-lanterns` | Lanterns | Attractions & Places | pending | 3 | 339.4 KB | 1 | `public/images/attractions/editorial/shibati/lanterns-960.webp` |
| `images-attractions-editorial-shibati-night` | Night | Attractions & Places | pending | 3 | 343.3 KB | 10 | `public/images/attractions/editorial/shibati/night-full.webp` |
| `images-attractions-editorial-shibati-stairs` | Stairs | Attractions & Places | pending | 3 | 868.3 KB | 1 | `public/images/attractions/editorial/shibati/stairs-full.webp` |
| `images-attractions-editorial-viewpoints-confluence` | Confluence | Attractions & Places | pending | 3 | 150.4 KB | 2 | `public/images/attractions/editorial/viewpoints/confluence-960.webp` |
| `images-attractions-editorial-viewpoints-eling` | Eling | Attractions & Places | pending | 3 | 378.1 KB | 4 | `public/images/attractions/editorial/viewpoints/eling-full.webp` |
| `images-attractions-editorial-viewpoints-eling-aerial` | Eling Aerial | Attractions & Places | pending | 3 | 347.7 KB | 1 | `public/images/attractions/editorial/viewpoints/eling-aerial-full.webp` |
| `images-attractions-editorial-viewpoints-nanbin` | Nanbin | Attractions & Places | pending | 3 | 332.1 KB | 0 | `public/images/attractions/editorial/viewpoints/nanbin-full.webp` |
| `images-attractions-editorial-viewpoints-nanbin-dusk` | Nanbin Dusk | Attractions & Places | pending | 3 | 313.6 KB | 0 | `public/images/attractions/editorial/viewpoints/nanbin-dusk-full.webp` |
| `images-attractions-editorial-viewpoints-nanshan-dusk` | Nanshan Dusk | Attractions & Places | pending | 3 | 180.0 KB | 0 | `public/images/attractions/editorial/viewpoints/nanshan-dusk-960.webp` |
| `images-attractions-editorial-viewpoints-nanshan-night` | Nanshan Night | Attractions & Places | pending | 3 | 185.6 KB | 2 | `public/images/attractions/editorial/viewpoints/nanshan-night-960.webp` |
| `images-attractions-heroes-chongqing-night` | Chongqing Night | Attractions & Places | pending | 3 | 617.3 KB | 1 | `public/images/attractions/heroes/chongqing-night-1600.webp` |
| `images-attractions-heroes-ciqikou` | Ciqikou | Attractions & Places | unknown | 2 | 333.9 KB | 0 | `public/images/attractions/heroes/ciqikou-960.webp` |
| `images-attractions-heroes-dazu-rock-carvings` | Dazu Rock Carvings | Attractions & Places | unknown | 2 | 125.7 KB | 2 | `public/images/attractions/heroes/dazu-rock-carvings-960.webp` |
| `images-attractions-heroes-eling-park` | Eling Park | Attractions & Places | pending | 3 | 374.5 KB | 0 | `public/images/attractions/heroes/eling-park-1600.webp` |
| `images-attractions-heroes-fuling-816` | Fuling 816 | Attractions & Places | unknown | 2 | 52.4 KB | 10 | `public/images/attractions/heroes/fuling-816-960.webp` |
| `images-attractions-heroes-jiefangbei` | Jiefangbei | Attractions & Places | unknown | 3 | 540.1 KB | 2 | `public/images/attractions/heroes/jiefangbei-1600.webp` |
| `images-attractions-heroes-kuixinglou` | Kuixinglou | Attractions & Places | unknown | 2 | 119.0 KB | 0 | `public/images/attractions/heroes/kuixinglou-960.webp` |
| `images-attractions-heroes-liziba` | Liziba | Attractions & Places | unknown | 2 | 160.9 KB | 0 | `public/images/attractions/heroes/liziba-960.webp` |
| `images-attractions-heroes-shibati` | Shibati | Attractions & Places | unknown | 2 | 173.3 KB | 0 | `public/images/attractions/heroes/shibati-960.webp` |
| `images-attractions-heroes-three-gorges-museum` | Three Gorges Museum | Attractions & Places | unknown | 2 | 99.9 KB | 0 | `public/images/attractions/heroes/three-gorges-museum-960.webp` |
| `images-attractions-heroes-wulong-karst` | Wulong Karst | Attractions & Places | unknown | 3 | 350.9 KB | 0 | `public/images/attractions/heroes/wulong-karst-1600.webp` |
| `images-attractions-stories-ciqikou-aerial` | Ciqikou Aerial | Attractions & Places | unknown | 2 | 333.9 KB | 0 | `public/images/attractions/stories/ciqikou-aerial-960.webp` |
| `images-attractions-stories-ciqikou-gate` | Ciqikou Gate | Attractions & Places | unknown | 2 | 157.0 KB | 0 | `public/images/attractions/stories/ciqikou-gate-960.webp` |
| `images-attractions-stories-dazu-baodingshan` | Dazu Baodingshan | Attractions & Places | unknown | 2 | 125.7 KB | 1 | `public/images/attractions/stories/dazu-baodingshan-960.webp` |
| `images-attractions-stories-dazu-goddess` | Dazu Goddess | Attractions & Places | unknown | 2 | 102.6 KB | 1 | `public/images/attractions/stories/dazu-goddess-960.webp` |
| `images-attractions-stories-dazu-reclining` | Dazu Reclining | Attractions & Places | unknown | 2 | 211.8 KB | 1 | `public/images/attractions/stories/dazu-reclining-960.webp` |
| `images-attractions-stories-eling-skywalk` | Eling Skywalk | Attractions & Places | pending | 2 | 189.9 KB | 0 | `public/images/attractions/stories/eling-skywalk-960.webp` |
| `images-attractions-stories-fuling-mountains` | Fuling Mountains | Attractions & Places | pending | 2 | 111.3 KB | 1 | `public/images/attractions/stories/fuling-mountains-960.webp` |
| `images-attractions-stories-fuling-tunnel` | Fuling Tunnel | Attractions & Places | unknown | 2 | 52.4 KB | 1 | `public/images/attractions/stories/fuling-tunnel-960.webp` |
| `images-attractions-stories-great-hall` | Great Hall | Attractions & Places | pending | 2 | 199.3 KB | 0 | `public/images/attractions/stories/great-hall-960.webp` |
| `images-attractions-stories-hongyadong-night` | Hongyadong Night | Attractions & Places | pending | 2 | 277.9 KB | 1 | `public/images/attractions/stories/hongyadong-night-960.webp` |
| `images-attractions-stories-hongyadong-river` | Hongyadong River | Attractions & Places | unknown | 2 | 229.9 KB | 1 | `public/images/attractions/stories/hongyadong-river-960.webp` |
| `images-attractions-stories-jiefangbei-monument` | Jiefangbei Monument | Attractions & Places | unknown | 2 | 56.1 KB | 1 | `public/images/attractions/stories/jiefangbei-monument-960.webp` |
| `images-attractions-stories-jiefangbei-night` | Jiefangbei Night | Attractions & Places | unknown | 2 | 71.4 KB | 1 | `public/images/attractions/stories/jiefangbei-night-960.webp` |
| `images-attractions-stories-jiefangbei-square` | Jiefangbei Square | Attractions & Places | unknown | 2 | 195.3 KB | 1 | `public/images/attractions/stories/jiefangbei-square-960.webp` |
| `images-attractions-stories-kuixinglou-entrance` | Kuixinglou Entrance | Attractions & Places | unknown | 2 | 94.9 KB | 0 | `public/images/attractions/stories/kuixinglou-entrance-960.webp` |
| `images-attractions-stories-kuixinglou-walkway` | Kuixinglou Walkway | Attractions & Places | unknown | 2 | 134.5 KB | 0 | `public/images/attractions/stories/kuixinglou-walkway-960.webp` |
| `images-attractions-stories-liziba-platform` | Liziba Platform | Attractions & Places | unknown | 2 | 128.1 KB | 0 | `public/images/attractions/stories/liziba-platform-960.webp` |
| `images-attractions-stories-liziba-river` | Liziba River | Attractions & Places | unknown | 2 | 77.2 KB | 0 | `public/images/attractions/stories/liziba-river-960.webp` |
| `images-attractions-stories-liziba-train` | Liziba Train | Attractions & Places | unknown | 2 | 160.9 KB | 0 | `public/images/attractions/stories/liziba-train-960.webp` |
| `images-attractions-stories-longmenhao-bridge` | Longmenhao Bridge | Attractions & Places | unknown | 2 | 124.1 KB | 0 | `public/images/attractions/stories/longmenhao-bridge-960.webp` |
| `images-attractions-stories-mountain-city-trail` | Mountain City Trail | Attractions & Places | pending | 2 | 139.7 KB | 0 | `public/images/attractions/stories/mountain-city-trail-960.webp` |
| `images-attractions-stories-museum-collection` | Museum Collection | Attractions & Places | unknown | 2 | 59.3 KB | 0 | `public/images/attractions/stories/museum-collection-960.webp` |
| `images-attractions-stories-museum-gate` | Museum Gate | Attractions & Places | unknown | 2 | 99.9 KB | 0 | `public/images/attractions/stories/museum-gate-960.webp` |
| `images-attractions-stories-museum-hall` | Museum Hall | Attractions & Places | unknown | 2 | 65.4 KB | 0 | `public/images/attractions/stories/museum-hall-960.webp` |
| `images-attractions-stories-nanbin-road` | Nanbin Road | Attractions & Places | pending | 2 | 53.1 KB | 0 | `public/images/attractions/stories/nanbin-road-960.webp` |
| `images-attractions-stories-nanshan-sunset` | Nanshan Sunset | Attractions & Places | pending | 2 | 38.6 KB | 0 | `public/images/attractions/stories/nanshan-sunset-960.webp` |
| `images-attractions-stories-shibati-night` | Shibati Night | Attractions & Places | unknown | 2 | 173.3 KB | 0 | `public/images/attractions/stories/shibati-night-960.webp` |
| `images-attractions-stories-shibati-street` | Shibati Street | Attractions & Places | pending | 2 | 216.9 KB | 0 | `public/images/attractions/stories/shibati-street-960.webp` |
| `images-attractions-stories-wulong-bridges` | Wulong Bridges | Attractions & Places | unknown | 2 | 117.7 KB | 1 | `public/images/attractions/stories/wulong-bridges-960.webp` |
| `images-attractions-stories-wulong-gorge` | Wulong Gorge | Attractions & Places | unknown | 2 | 116.5 KB | 1 | `public/images/attractions/stories/wulong-gorge-960.webp` |
| `images-attractions-stories-wulong-inn` | Wulong Inn | Attractions & Places | unknown | 2 | 131.2 KB | 1 | `public/images/attractions/stories/wulong-inn-960.webp` |
| `images-places-beyond-wulong` | Wulong | Attractions & Places | pending | 3 | 211.3 KB | 1 | `public/images/places/beyond/wulong-960.webp` |
| `images-places-experiences-city-icons` | City Icons | Attractions & Places | pending | 3 | 224.8 KB | 1 | `public/images/places/experiences/city-icons-960.webp` |
| `images-places-experiences-nature-day-trips` | Nature Day Trips | Attractions & Places | pending | 3 | 531.7 KB | 0 | `public/images/places/experiences/nature-day-trips-full.webp` |
| `images-places-experiences-old-streets` | Old Streets | Attractions & Places | pending | 3 | 498.5 KB | 0 | `public/images/places/experiences/old-streets-full.webp` |
| `images-places-experiences-river-night` | River Night | Attractions & Places | pending | 3 | 131.5 KB | 0 | `public/images/places/experiences/river-night-960.webp` |
| `images-places-featured-hongyadong` | Hongyadong | Attractions & Places | pending | 3 | 469.3 KB | 0 | `public/images/places/featured/hongyadong-full.webp` |
| `images-places-featured-liziba` | Liziba | Attractions & Places | pending | 3 | 568.3 KB | 0 | `public/images/places/featured/liziba-960.webp` |
| `images-places-featured-shibati` | Shibati | Attractions & Places | pending | 3 | 868.3 KB | 0 | `public/images/places/featured/shibati-full.webp` |
| `images-places-hero-brief-hero` | Brief Hero | Attractions & Places | pending | 3 | 150.4 KB | 0 | `public/images/places/hero/brief-hero-960.webp` |
| `images-places-map-city-map` | City Map | Attractions & Places | pending | 3 | 254.9 KB | 1 | `public/images/places/map/city-map-960.webp` |
| `images-places-places-hongyadong` | Hongyadong | Attractions & Places | pending | 4 | 754.7 KB | 2 | `public/images/places/places/hongyadong-1600.webp` |
| `images-places-regional-baidi` | Baidi | Attractions & Places | pending | 3 | 426.0 KB | 2 | `public/images/places/regional/baidi-full.webp` |
| `images-places-regional-diaoyu` | Diaoyu | Attractions & Places | pending | 3 | 222.1 KB | 2 | `public/images/places/regional/diaoyu-960.webp` |
| `images-places-regional-gongtan` | Gongtan | Attractions & Places | pending | 3 | 566.3 KB | 2 | `public/images/places/regional/gongtan-960.webp` |
| `images-places-regional-jinfo` | Jinfo | Attractions & Places | pending | 3 | 154.2 KB | 2 | `public/images/places/regional/jinfo-960.webp` |
| `images-places-regional-simian` | Simian | Attractions & Places | pending | 3 | 146.2 KB | 2 | `public/images/places/regional/simian-960.webp` |
| `images-places-regional-wushan` | Wushan | Attractions & Places | pending | 3 | 163.2 KB | 2 | `public/images/places/regional/wushan-960.webp` |
| `images-places-routes-across-yangtze` | Across Yangtze | Attractions & Places | pending | 3 | 419.7 KB | 2 | `public/images/places/routes/across-yangtze-full.webp` |
| `images-places-routes-classic-city-walk` | Classic City Walk | Attractions & Places | pending | 3 | 578.0 KB | 1 | `public/images/places/routes/classic-city-walk-full.webp` |
| `images-places-routes-old-chongqing` | Old Chongqing | Attractions & Places | pending | 3 | 343.7 KB | 2 | `public/images/places/routes/old-chongqing-960.webp` |
| `images-places-routes-vertical-city` | Vertical City | Attractions & Places | pending | 3 | 521.0 KB | 2 | `public/images/places/routes/vertical-city-full.webp` |
| `places-changjiang-cableway-munich-beer` | Chongqing Changjiang Cableway | Attractions & Places | approved | 6 | 1.66 MB | 3 | `public/images/places/changjiang-cableway-munich-beer.jpg` |
| `places-chongqing-center-oliver-ren` | Chongqing center | Attractions & Places | approved | 6 | 1.40 MB | 2 | `public/images/places/chongqing-center-oliver-ren.jpg` |
| `places-ciqikou-willi-weasel` | Street in the Old Town of Ciqikou | Attractions & Places | approved | 6 | 6.29 MB | 3 | `public/images/places/ciqikou-willi-weasel.jpg` |
| `places-dongshuimen-bridge-huguang-howeyyuan` | Dongshuimen Yangtze River Bridge with Huguang Huiguan | Attractions & Places | approved | 6 | 9.59 MB | 2 | `public/images/places/dongshuimen-bridge-huguang-howeyyuan.jpg` |
| `places-liziba-chen-hualin` | A train of Chongqing Rail Transit Line 2 coming through a residential building at Liziba | Attractions & Places | approved | 6 | 2.97 MB | 3 | `public/images/places/liziba-monorail-chen-hualin.jpg` |
| `places-qiansimen-bridge-bill-thompson` | Qiansimen Bridge | Attractions & Places | approved | 6 | 1.42 MB | 1 | `public/images/places/qiansimen-bridge-bill-thompson.jpg` |
| `places-shibati-suicasmo` | Eighteen Stairs 20260507 | Attractions & Places | approved | 6 | 8.53 MB | 3 | `public/images/places/shibati-suicasmo.jpg` |
| `culture-baigongguan` | Chongqing Baigongguan | Culture & Heritage | approved | 5 | 2.81 MB | 1 | `public/images/culture/history/chongqing-baigongguan.jpg` |
| `culture-baixiangju-dongshuimen-view` | View of Dongshuimen Bridge from Baixiang Ju | Culture & Heritage | approved | 6 | 4.78 MB | 1 | `public/images/culture/architecture/chongqing-baixiangju-dongshuimen-view.jpg` |
| `culture-ciqikou-old-dwelling` | Old dwelling in Ciqikou | Culture & Heritage | approved | 6 | 5.16 MB | 1 | `public/images/culture/architecture/chongqing-ciqikou-old-dwelling.jpg` |
| `culture-great-hall-of-the-people` | The People's Great Hall of Chongqing | Culture & Heritage | approved | 6 | 6.70 MB | 1 | `public/images/culture/architecture/chongqing-great-hall-of-the-people.jpg` |
| `culture-huangjueping-graffiti` | Graffiti Street in Huangjueping | Culture & Heritage | approved | 6 | 816.2 KB | 1 | `public/images/culture/art/chongqing-huangjueping-graffiti.jpg` |
| `culture-huguang-guild-hall-stage` | Huguang Guild Hall theatre stage | Culture & Heritage | approved | 6 | 3.05 MB | 1 | `public/images/culture/architecture/chongqing-huguang-guild-hall-stage.jpg` |
| `culture-kangzhuang-old-house` | The 1930s old house in Chongqing | Culture & Heritage | approved | 5 | 1.38 MB | 1 | `public/images/culture/architecture/chongqing-kangzhuang-old-house.jpg` |
| `culture-palace-museum-relocation-memorial` | Palace Museum Relocation Memorial in Chongqing | Culture & Heritage | approved | 6 | 3.63 MB | 1 | `public/images/culture/history/chongqing-palace-museum-relocation-memorial.jpg` |
| `culture-tongnan-yang-family-residence` | Yang Family Residence in Shuangjiang | Culture & Heritage | approved | 6 | 5.11 MB | 1 | `public/images/culture/architecture/chongqing-tongnan-yang-family-residence.jpg` |
| `culture-zhazidong` | Chongqing Zhazidong historic site | Culture & Heritage | approved | 6 | 4.84 MB | 1 | `public/images/culture/history/chongqing-zhazidong-historic-site.jpg` |
| `food-bayi-food-street` | Bayi Food Street | Food & Culture | approved | 5 | 1.72 MB | 1 | `public/images/food/street-food/chongqing-bayi-food-street.jpg` |
| `food-brown-sugar-bingfen` | Brown Sugar Bing Fen | Food & Culture | approved | 4 | 471.0 KB | 15 | `public/images/food/culture/dessert-culture-1600.webp` |
| `food-chen-mahua` | Chen Mahua at Ciqikou | Food & Culture | approved | 5 | 1.28 MB | 1 | `public/images/food/snacks/ciqikou-chen-mahua.jpg` |
| `food-ciba` | Ciba cake | Food & Culture | approved | 4 | 197.1 KB | 1 | `public/images/food/dish/ciba-1600.webp` |
| `food-family-dinner` | Special foods and cuisines in Chongqing - Family Dinner | Food & Culture | approved | 4 | 383.4 KB | 1 | `public/images/food/occasion/family-dinner-1600.webp` |
| `food-hotpot-shared-dining` | ChongqingHotpot | Food & Culture | approved | 4 | 353.4 KB | 15 | `public/images/food/culture/hotpot-family-1600.webp` |
| `food-street-food-stand` | Street food stand in Chongqing, China (2019) | Food & Culture | approved | 5 | 913.4 KB | 15 | `public/images/food/street-food/chongqing-street-food-stand.jpg` |
| `food-traditional-hotpot` | Chongqing Hot Pot | Food & Culture | approved | 5 | 1.31 MB | 1 | `public/images/food/hotpot/chongqing-traditional-hotpot.jpg` |
| `food-wanza-noodles` | Chongqing wanza noodles | Food & Culture | approved | 5 | 895.1 KB | 1 | `public/images/food/noodles/chongqing-wanza-noodles.jpg` |
| `food-xiaomian-fried-egg` | Chongqing Xiaomian with fried eggs | Food & Culture | approved | 4 | 600.5 KB | 5 | `public/images/food/hero/xiaomian-eggs-1600.webp` |
| `images-articles-food-bingfen` | Bingfen | Food & Culture | pending | 3 | 259.6 KB | 15 | `public/images/articles/food/bingfen-960.jpg` |
| `images-articles-food-hotpot` | Hotpot | Food & Culture | pending | 3 | 439.2 KB | 15 | `public/images/articles/food/hotpot-960.webp` |
| `images-articles-food-laziji` | Laziji | Food & Culture | pending | 3 | 212.1 KB | 14 | `public/images/articles/food/laziji-960.jpg` |
| `images-articles-food-maoxuewang` | Maoxuewang | Food & Culture | pending | 3 | 442.7 KB | 14 | `public/images/articles/food/maoxuewang-960.jpg` |
| `images-articles-food-suanlafen` | Suanlafen | Food & Culture | pending | 3 | 294.5 KB | 15 | `public/images/articles/food/suanlafen-960.jpg` |
| `images-articles-food-xiaomian` | Xiaomian | Food & Culture | pending | 3 | 308.6 KB | 15 | `public/images/articles/food/xiaomian-960.jpg` |
| `images-food-category-category-desserts` | Tangyuan-small.JPG | Food & Culture | approved | 4 | 143.9 KB | 0 | `public/images/food/category/category-desserts-1600.webp` |
| `images-food-category-category-hotpot` | Yuanyang Chongqing Hotpot Box Hill.jpg | Food & Culture | approved | 4 | 602.6 KB | 0 | `public/images/food/category/category-hotpot-1600.webp` |
| `images-food-category-category-noodles` | Noodles + wonton in soup, My Noodles, Paris 4 October 2016 002.jpg | Food & Culture | approved | 4 | 268.4 KB | 0 | `public/images/food/category/category-noodles-1600.webp` |
| `images-food-category-category-rice` | Chinese fried rice homemade.jpg | Food & Culture | approved | 4 | 362.3 KB | 1 | `public/images/food/category/category-rice-1600.webp` |
| `images-food-category-category-street-food` | Mala skewers, Chiang Rai, 2018-08-03 (1).jpg | Food & Culture | approved | 4 | 519.9 KB | 0 | `public/images/food/category/category-street-food-1600.webp` |
| `images-food-category-category-vegetables` | 2016-08-27 mixed vegetable dish Great Wall Restaurant Beijing anagoria.jpg | Food & Culture | approved | 4 | 326.5 KB | 0 | `public/images/food/category/category-vegetables-1600.webp` |
| `images-food-culture-douhua-culture` | 豆腐花.jpg | Food & Culture | approved | 4 | 220.0 KB | 2 | `public/images/food/culture/douhua-culture-1600.webp` |
| `images-food-culture-mala-culture` | La zi ji.jpg | Food & Culture | approved | 4 | 432.4 KB | 2 | `public/images/food/culture/mala-culture-1600.webp` |
| `images-food-culture-night-market-culture` | Temple Street Night Market food 01-04-2025(3).jpg | Food & Culture | approved | 4 | 391.2 KB | 0 | `public/images/food/culture/night-market-culture-1600.webp` |
| `images-food-culture-xiaomian-culture` | ChongQing Noodles, Sucrépicé, Paris 003.jpg | Food & Culture | approved | 4 | 305.4 KB | 0 | `public/images/food/culture/xiaomian-culture-1600.webp` |
| `images-food-dish-beef-noodles` | Chinese Beef Noodle Soup - 中式牛肉湯麵.jpg | Food & Culture | approved | 4 | 271.8 KB | 1 | `public/images/food/dish/beef-noodles-1600.webp` |
| `images-food-dish-bingfen` | Hua Shi Bing Fen.jpg | Food & Culture | approved | 4 | 502.8 KB | 0 | `public/images/food/dish/bingfen-1600.webp` |
| `images-food-dish-fried-ciba` | Fried glutinous rice cake.jpg | Food & Culture | approved | 4 | 101.1 KB | 0 | `public/images/food/dish/fried-ciba-1600.webp` |
| `images-food-dish-fried-rice` | Special Fried Rice - Dumplings Plus AUD7 (3522091044).jpg | Food & Culture | approved | 4 | 199.3 KB | 0 | `public/images/food/dish/fried-rice-1600.webp` |
| `images-food-dish-hotpot-nine-grid` | 3x3 hot pot in Chongqing (20180217161707).jpg | Food & Culture | approved | 4 | 574.7 KB | 0 | `public/images/food/dish/hotpot-nine-grid-1600.webp` |
| `images-food-dish-laziji-rice` | Laziji at Beijing Yibin Hostel (20210625111300).jpg | Food & Culture | approved | 4 | 710.6 KB | 0 | `public/images/food/dish/laziji-rice-1600.webp` |
| `images-food-dish-pea-noodles` | 豌杂面.jpg | Food & Culture | approved | 4 | 485.6 KB | 0 | `public/images/food/dish/pea-noodles-1600.webp` |
| `images-food-dish-rice-green-beans` | Typical chinese dish, white rice unsalted with green beans and ground meat.jpg | Food & Culture | approved | 4 | 309.0 KB | 1 | `public/images/food/dish/rice-green-beans-1600.webp` |
| `images-food-dish-savory-douhua` | Douhua - Shantou - 20170302.jpg | Food & Culture | approved | 4 | 245.5 KB | 0 | `public/images/food/dish/savory-douhua-1600.webp` |
| `images-food-dish-spicy-xiaomian` | Spicy chicken xiaomian-20250327.jpg | Food & Culture | approved | 4 | 297.7 KB | 0 | `public/images/food/dish/spicy-xiaomian-1600.webp` |
| `images-food-dish-steamed-buns` | Steamed buns and pancakes.jpg | Food & Culture | approved | 4 | 496.0 KB | 1 | `public/images/food/dish/steamed-buns-1600.webp` |
| `images-food-dish-steamed-eggs` | Chinese steamed eggs with char siu by yomi955.jpg | Food & Culture | approved | 4 | 226.1 KB | 1 | `public/images/food/dish/steamed-eggs-1600.webp` |
| `images-food-dish-stewed-tofu` | Stewed tofu in stone pot.jpg | Food & Culture | approved | 4 | 507.3 KB | 1 | `public/images/food/dish/stewed-tofu-1600.webp` |
| `images-food-dish-tangyuan` | Transparent tangyuan (glutinous rice balls, 汤圆) - Flickr - GeorgeTan^4 - Thanks for your support.jpg | Food & Culture | approved | 4 | 124.4 KB | 1 | `public/images/food/dish/tangyuan-1600.webp` |
| `images-food-dish-vegetable-plate` | 2016-08-14 vegetable dish in Beijing anagoria.jpg | Food & Culture | approved | 4 | 378.9 KB | 0 | `public/images/food/dish/vegetable-plate-1600.webp` |
| `images-food-hero-food-table` | Chongqing Field Guide food-table composition | Food & Culture | pending | 4 | 605.3 KB | 0 | `public/images/food/hero/food-table-1600.webp` |
| `images-food-hero-hotpot-base` | Chongqing.Original Sichuan hotpot base.jpg | Food & Culture | approved | 4 | 454.9 KB | 1 | `public/images/food/hero/hotpot-base-1600.webp` |
| `images-food-hero-hotpot-origin` | Chongqing hotpot 2.jpg | Food & Culture | approved | 4 | 746.2 KB | 0 | `public/images/food/hero/hotpot-origin-1600.webp` |
| `images-food-hero-mala-chicken` | La Zi Ji (Chicken with Chiles) (2269517013).jpg | Food & Culture | approved | 4 | 631.9 KB | 1 | `public/images/food/hero/mala-chicken-1600.webp` |
| `images-food-hero-wonton-soup` | CookbookWontonSoup.jpg | Food & Culture | pending | 4 | 80.7 KB | 1 | `public/images/food/hero/wonton-soup-1600.webp` |
| `images-food-hotpot-chongqing-concentric-hotpot` | Concentric hot pot in Chongqing | Food & Culture | approved | 5 | 8.03 MB | 0 | `public/images/food/hotpot/chongqing-concentric-hotpot.jpg` |
| `images-food-need-family-buns` | Steamed-Pork-Buns-BBQ Siopao-Asado-Recipe.webp | Food & Culture | approved | 4 | 230.9 KB | 0 | `public/images/food/need/family-buns-1600.webp` |
| `images-food-need-mild-douhua` | Peanut Douhua.jpg | Food & Culture | approved | 4 | 240.4 KB | 0 | `public/images/food/need/mild-douhua-1600.webp` |
| `images-food-need-quick-noodles` | Breakfast noodle soup with fried egg on Z1 (20181108074653).jpg | Food & Culture | approved | 4 | 286.6 KB | 0 | `public/images/food/need/quick-noodles-1600.webp` |
| `images-food-need-vegetarian-choice` | Stir-fry spinach with tofu - Golden white jade and Green Parrot (菠菜炒豆腐 - 金鑲白玉板，紅嘴綠鸚哥)(2).jpg | Food & Culture | approved | 4 | 292.9 KB | 1 | `public/images/food/need/vegetarian-choice-1600.webp` |
| `images-food-occasion-breakfast-noodles` | Breakfast noodles in Haikou - 01.jpg | Food & Culture | approved | 4 | 370.1 KB | 0 | `public/images/food/occasion/breakfast-noodles-1600.webp` |
| `images-food-occasion-dinner-table` | Concentric hot pot in Chongqing (20180217165607).jpg | Food & Culture | approved | 4 | 578.3 KB | 1 | `public/images/food/occasion/dinner-table-1600.webp` |
| `images-food-occasion-late-night-market` | Hong Kung Night Market food 30-08-2025.jpg | Food & Culture | approved | 4 | 438.1 KB | 0 | `public/images/food/occasion/late-night-market-1600.webp` |
| `images-first-visit-before-you-go` | Before You Go | First-time Guides | unknown | 4 | 686.5 KB | 1 | `public/images/first-visit/before-you-go-1600.webp` |
| `images-first-visit-cover-hongyadong` | Cover Hongyadong | First-time Guides | pending | 4 | 1.35 MB | 3 | `public/images/first-visit/cover-hongyadong-1600.webp` |
| `images-first-visit-guide-food` | Guide Food | First-time Guides | approved | 4 | 628.1 KB | 1 | `public/images/first-visit/guide-food-1600.webp` |
| `images-first-visit-guide-itinerary` | Guide Itinerary | First-time Guides | approved | 4 | 257.6 KB | 1 | `public/images/first-visit/guide-itinerary-1600.webp` |
| `images-first-visit-guide-transport` | Guide Transport | First-time Guides | approved | 4 | 956.4 KB | 3 | `public/images/first-visit/guide-transport-1600.webp` |
| `images-first-visit-guide-understand` | Guide Understand | First-time Guides | approved | 4 | 542.9 KB | 1 | `public/images/first-visit/guide-understand-1600.webp` |
| `images-first-visit-night-hongyadong` | Night Hongyadong | First-time Guides | pending | 4 | 984.1 KB | 4 | `public/images/first-visit/night-hongyadong-1600.webp` |
| `images-first-visit-og-chongqing-guide` | Og Chongqing Guide | First-time Guides | unknown | 1 | 265.3 KB | 1 | `public/images/first-visit/og-chongqing-guide.jpg` |
| `images-first-visit-stay-jiefangbei` | Stay Jiefangbei | First-time Guides | pending | 4 | 556.6 KB | 1 | `public/images/first-visit/stay-jiefangbei-1600.webp` |
| `images-first-visit-weather-fog` | Weather Fog | First-time Guides | pending | 4 | 152.0 KB | 0 | `public/images/first-visit/weather-fog-1600.webp` |
| `images-practical-accessible-elevator` | Accessible Elevator | Practical Travel | approved | 4 | 1.13 MB | 1 | `public/images/practical/accessible-elevator-1600.webp` |
| `images-practical-airport-t3` | Airport T3 | Practical Travel | approved | 4 | 587.0 KB | 0 | `public/images/practical/airport-t3-1600.webp` |
| `images-practical-alipay-scanner` | Alipay Scanner | Practical Travel | approved | 4 | 371.2 KB | 1 | `public/images/practical/alipay-scanner-1600.webp` |
| `images-practical-chongqing-west-sign` | Chongqing West Sign | Practical Travel | approved | 4 | 675.2 KB | 1 | `public/images/practical/chongqing-west-sign-1600.webp` |
| `images-practical-city-roads` | Chongqing city roads | Practical Travel | pending | 3 | 270.5 KB | 1 | `public/images/practical/city-roads-960.jpg` |
| `images-practical-emergency-department` | Emergency Department | Practical Travel | approved | 4 | 376.5 KB | 1 | `public/images/practical/emergency-department-1600.webp` |
| `images-practical-mobile-pay-qr` | Mobile Pay Qr | Practical Travel | approved | 4 | 427.4 KB | 0 | `public/images/practical/mobile-pay-qr-1600.webp` |
| `images-practical-payment-checkout` | Payment checkout scene | Practical Travel | pending | 3 | 160.1 KB | 1 | `public/images/practical/payment-checkout-960.jpg` |
| `images-practical-practical-hero-skyline` | Practical page Chongqing skyline hero | Practical Travel | rejected | 4 | 708.9 KB | 0 | `public/images/practical/practical-hero-skyline-1600.jpg` |
| `images-practical-travel-budget` | Travel Budget | Practical Travel | approved | 4 | 196.0 KB | 1 | `public/images/practical/travel-budget-1600.webp` |
| `practical-airport-arrivals-tim-wu` | Domestic Arrivals, Terminal 2A, Chongqing Jiangbei International Airport | Practical Travel | approved | 4 | 713.1 KB | 2 | `public/images/practical/airport-arrivals-1600.webp` |
| `practical-hongyancun-escalator` | CRT Hongyancun Exit 2 escalator | Practical Travel | approved | 6 | 2.98 MB | 1 | `public/images/practical/chongqing-hongyancun-station-escalator.jpg` |
| `guides-central-park` | Chongqing Central Park | Guides & Articles | approved | 5 | 712.6 KB | 0 | `public/images/guides/chongqing-central-park.jpg` |
| `guides-chaotianmen-city-view` | Chongqing city view from Chaotianmen | Guides & Articles | approved | 6 | 2.04 MB | 1 | `public/images/guides/chongqing-chaotianmen-city-view.jpg` |
| `guides-downtown-pedestrian-street` | Pedestrian mall in Chongqing downtown | Guides & Articles | approved | 6 | 2.51 MB | 1 | `public/images/guides/chongqing-downtown-pedestrian-street.jpg` |
| `guides-metro-station` | Chongqing Metro Station | Guides & Articles | approved | 6 | 2.22 MB | 1 | `public/images/guides/chongqing-metro-station.jpg` |
| `guides-three-gorges-museum-interior` | Inside entrance of the Three Gorges Museum, Chongqing | Guides & Articles | approved | 6 | 4.78 MB | 1 | `public/images/guides/chongqing-three-gorges-museum-interior.jpg` |
| `guides-yangtze-river-cruise` | Cruise Boats on the Yangzi at Chongqing 001 | Guides & Articles | approved | 6 | 2.44 MB | 8 | `public/images/guides/chongqing-yangtze-river-cruise-boats.jpg` |
| `images-articles-cableway-cableway-image-placeholder` | Cableway Image Placeholder | Guides & Articles | unknown | 1 | 27.6 KB | 0 | `public/images/articles/cableway/cableway-image-placeholder.webp` |
| `images-articles-cableway-cableway-route-map` | Cableway Route Map | Guides & Articles | unknown | 1 | 3.8 KB | 0 | `public/images/articles/cableway/cableway-route-map.svg` |
| `images-articles-cableway-cableway-route-map-mobile` | Cableway Route Map Mobile | Guides & Articles | unknown | 1 | 3.9 KB | 0 | `public/images/articles/cableway/cableway-route-map-mobile.svg` |
| `images-articles-cableway-nanbin-night` | Nanbin Night | Guides & Articles | unknown | 3 | 39.9 KB | 0 | `public/images/articles/cableway/nanbin-night-480.jpg` |
| `images-articles-cableway-p09` | P09 | Guides & Articles | unknown | 4 | 333.4 KB | 0 | `public/images/articles/cableway/p09-1600.webp` |
| `images-articles-cableway-p11` | P11 | Guides & Articles | unknown | 4 | 448.4 KB | 0 | `public/images/articles/cableway/p11-1600.webp` |
| `images-articles-cableway-p127` | P127 | Guides & Articles | unknown | 3 | 211.4 KB | 0 | `public/images/articles/cableway/p127-800.jpg` |
| `images-articles-cableway-p133` | P133 | Guides & Articles | unknown | 4 | 460.7 KB | 0 | `public/images/articles/cableway/p133-960.jpg` |
| `images-articles-cableway-p191` | P191 | Guides & Articles | unknown | 4 | 405.8 KB | 0 | `public/images/articles/cableway/p191-1600.webp` |
| `images-articles-cableway-p195` | P195 | Guides & Articles | unknown | 4 | 428.1 KB | 0 | `public/images/articles/cableway/p195-1600.webp` |
| `images-articles-cableway-p210` | P210 | Guides & Articles | unknown | 3 | 99.6 KB | 0 | `public/images/articles/cableway/p210-568.jpg` |
| `images-articles-cableway-p40` | P40 | Guides & Articles | unknown | 4 | 304.0 KB | 0 | `public/images/articles/cableway/p40-960.jpg` |
| `images-articles-cableway-p59` | P59 | Guides & Articles | unknown | 4 | 415.2 KB | 0 | `public/images/articles/cableway/p59-1600.webp` |
| `images-articles-cableway-p60` | P60 | Guides & Articles | unknown | 4 | 286.6 KB | 0 | `public/images/articles/cableway/p60-1600.webp` |
| `images-articles-cableway-ride-over-river` | Ride Over River | Guides & Articles | unknown | 4 | 327.5 KB | 0 | `public/images/articles/cableway/ride-over-river-1600.webp` |
| `images-articles-cableway-south-station` | South Station | Guides & Articles | unknown | 4 | 291.8 KB | 0 | `public/images/articles/cableway/south-station-1600.webp` |
| `images-articles-cableway-yangtze-river-cableway-hero` | Yangtze River Cableway Hero | Guides & Articles | unknown | 4 | 260.5 KB | 0 | `public/images/articles/cableway/yangtze-river-cableway-hero-1600.webp` |
| `images-articles-itinerary-cableway` | Cableway | Guides & Articles | approved | 3 | 166.7 KB | 2 | `public/images/articles/itinerary/cableway-960.jpg` |
| `images-articles-itinerary-liziba` | Liziba | Guides & Articles | approved | 3 | 436.6 KB | 2 | `public/images/articles/itinerary/liziba-960.webp` |
| `images-articles-itinerary-qiansimen` | Qiansimen | Guides & Articles | approved | 3 | 216.2 KB | 3 | `public/images/articles/itinerary/qiansimen-960.webp` |
| `images-articles-stay-guanyinqiao` | Guanyinqiao | Guides & Articles | approved | 3 | 187.9 KB | 3 | `public/images/articles/stay/guanyinqiao-960.jpg` |
| `images-articles-stay-jiefangbei` | Jiefangbei | Guides & Articles | approved | 3 | 279.9 KB | 5 | `public/images/articles/stay/jiefangbei-960.webp` |
| `images-articles-stay-nanbin` | Nanbin | Guides & Articles | approved | 3 | 314.7 KB | 4 | `public/images/articles/stay/nanbin-960.webp` |
| `images-articles-stay-shapingba` | Shapingba | Guides & Articles | approved | 3 | 241.8 KB | 3 | `public/images/articles/stay/shapingba-960.webp` |

## Reproduce

```powershell
npm run build
npm run inventory:images
```

The complete physical-file inventory is written to `docs/image-asset-inventory.csv`. It includes path, web path, dimensions, aspect ratio, bytes, SHA-256, logical asset, category, review status, source, creator, license, usage state and production pages for every image file.
