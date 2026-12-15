# Homepage Video Configuration

The homepage is production-ready with approved still images in every video slot. A video
element is only created when an MP4 or WebM URL is configured.

## Media slots

| Slot | MP4 variable | WebM variable | Playback |
| --- | --- | --- | --- |
| Hero | `PUBLIC_HOMEPAGE_HERO_VIDEO_MP4` | `PUBLIC_HOMEPAGE_HERO_VIDEO_WEBM` | Muted, looping, autoplay on desktop after page load |
| A Cyberpunk City | `PUBLIC_HOMEPAGE_CYBERPUNK_VIDEO_MP4` | `PUBLIC_HOMEPAGE_CYBERPUNK_VIDEO_WEBM` | Click to play |
| A City of Lights | `PUBLIC_HOMEPAGE_NIGHTSCAPE_VIDEO_MP4` | `PUBLIC_HOMEPAGE_NIGHTSCAPE_VIDEO_WEBM` | Click to play |
| A City in Motion | `PUBLIC_HOMEPAGE_MOTION_VIDEO_MP4` | `PUBLIC_HOMEPAGE_MOTION_VIDEO_WEBM` | Click to play |

The same values can be supplied through Cloudflare build environment variables or a local
`.env` file. Use the Cloudflare R2 custom domain rather than a temporary signed URL.

```dotenv
PUBLIC_HOMEPAGE_HERO_VIDEO_MP4=https://media.example.com/homepage/hero.mp4
PUBLIC_HOMEPAGE_HERO_VIDEO_WEBM=https://media.example.com/homepage/hero.webm
PUBLIC_HOMEPAGE_CYBERPUNK_VIDEO_MP4=https://media.example.com/homepage/cyberpunk.mp4
PUBLIC_HOMEPAGE_NIGHTSCAPE_VIDEO_MP4=https://media.example.com/homepage/nightscape.mp4
PUBLIC_HOMEPAGE_MOTION_VIDEO_MP4=https://media.example.com/homepage/motion.mp4
```

Each slot can use MP4 alone. WebM is optional.

## Playback behavior

- No video request is made on initial page render for the three theme slots.
- The hero video is added after the page load event and only on viewports at least 761px wide.
- Mobile and `prefers-reduced-motion: reduce` visitors keep the still poster.
- Theme video controls use the browser's native HTML5 controls and start muted.
- If a remote video fails, the poster remains visible and an accessible status message explains
  the fallback.
- Do not commit video files to this repository.

## Posters

Current poster assignments are defined in:

- `src/content/homepage/hero.ts`
- `src/content/homepage/themes.ts`

All current posters are approved local Chongqing images. Replace a poster there if the final film
needs a different frame. Keep the image dimensions and source credit accurate.
