# Map Layout Phase 1

Date: 2026-12-01

## Delivered

- Added responsive static map variants for standard desktop, wide desktop and mobile.
- Static map preview now uses `object-fit: contain`, preventing boundary clipping on wide screens.
- Increased homepage map height from the previous short fixed band to a viewport-aware range.
- Expanded map mode remains a full `100dvh` viewport.
- Interactive map fitting now uses dynamic padding based on:
  - mobile versus desktop layout
  - place drawer open or closed state
  - map container resize
  - fullscreen transitions
- Center-city fitting is derived from all central-city place coordinates instead of a fixed center and zoom.
- Added `ResizeObserver` handling so the interactive map refits when the container changes size.

## Verification

| Viewport | Static preview | Map height / viewport | Initial overflow |
| --- | --- | ---: | --- |
| 1920 x 1080 | wide | 64.0% | none |
| 1280 x 720 | standard | 69.4% | none |
| 390 x 844 | mobile | 62.0% | none |

Fullscreen interactive map at `1920 x 1080` measured `1920 x 1080` and displayed the complete Chongqing boundary.

`npm run build` succeeds with 35 generated pages and no browser runtime errors during the layout checks.
