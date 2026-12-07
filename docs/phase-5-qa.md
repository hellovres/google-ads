# Phase 5 quality checklist

Run these checks before publishing a layout or content change:

```bash
npm run check:qa
npm run build
```

## Mobile

- Test at 360 px, 390 px, 768 px and desktop widths.
- Confirm `document.documentElement.scrollWidth` does not exceed the viewport.
- Confirm primary links and controls remain at least 44 px high.
- Check that headings, filter buttons, map pins and route cards do not overlap.
- Confirm images load as WebP when supported and keep their declared dimensions.

## Accessibility

- Every image has useful alternative text, or is explicitly decorative.
- Every button has a visible label or an accessible name.
- Tab controls support arrow keys, Home and End.
- Focus remains visible against both light and dark backgrounds.
- Modal, menu and escape-key behavior returns focus to the initiating control.
- Reduced-motion users do not receive image zoom or scroll animation.

## Performance

- Hero images use eager loading and high fetch priority.
- Below-the-fold images use lazy loading.
- Grid images provide 480 px and 960 px sources.
- New bitmap assets should normally stay below 250 KB.
- Interactive maps load after a user action rather than during the initial view.

## Content verification

- `check:content` runs in strict mode.
- Every `verified` article has `lastVerified` and at least one source.
- Source `checkedAt` dates are valid and not in the future.
- Past-due reviews fail strict validation.
- Reviews due within 30 days are reported as upcoming tasks.
