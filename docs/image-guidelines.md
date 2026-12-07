# Article image guidelines

These dimensions and usage rules are the source of truth for new editorial
images added to article pages.

| Role | Output | Aspect | Loading |
| --- | --- | --- | --- |
| Article hero | 1600 x 760 px minimum | 21:10 | eager, high priority |
| Editorial scene | 1600 x 1000 px minimum | 8:5 | lazy |
| Card media | 960 x 600 px | 16:10 | lazy |
| Portrait story | 800 x 1000 px | 4:5 | lazy |

## Delivery rules

- Provide WebP as the primary format and JPG as the fallback.
- Generate 480 px and 960 px card variants when the image appears in a grid.
- Keep the main subject inside the central 70% of the frame.
- Article heroes must remain usable after a mobile 4:3 crop.
- Do not place critical text inside the image. Render labels in HTML.
- Write specific alternative text that identifies the subject and context.
- Avoid decorative stock images when a real location, dish or transport mode can
  be shown instead.
- Keep editorial images under roughly 250 KB each after compression.

## Naming

Use descriptive lowercase filenames:

```text
<page-or-section>-<subject>-<width>.<ext>
```

Examples:

```text
best-time-spring-blossom-1600.webp
where-to-stay-jiefangbei-960.jpg
metro-line2-bridge-960.webp
```
