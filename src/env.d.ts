/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_MEDIA_BASE_URL?: string;
  readonly PUBLIC_GA_MEASUREMENT_ID?: string;
  readonly PUBLIC_GOOGLE_SITE_VERIFICATION?: string;
  readonly PUBLIC_BING_SITE_VERIFICATION?: string;
  readonly PUBLIC_ADSENSE_CLIENT?: string;
  readonly PUBLIC_HOMEPAGE_HERO_VIDEO_MP4?: string;
  readonly PUBLIC_HOMEPAGE_HERO_VIDEO_WEBM?: string;
  readonly PUBLIC_HOMEPAGE_CYBERPUNK_VIDEO_MP4?: string;
  readonly PUBLIC_HOMEPAGE_CYBERPUNK_VIDEO_WEBM?: string;
  readonly PUBLIC_HOMEPAGE_NIGHTSCAPE_VIDEO_MP4?: string;
  readonly PUBLIC_HOMEPAGE_NIGHTSCAPE_VIDEO_WEBM?: string;
  readonly PUBLIC_HOMEPAGE_MOTION_VIDEO_MP4?: string;
  readonly PUBLIC_HOMEPAGE_MOTION_VIDEO_WEBM?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
