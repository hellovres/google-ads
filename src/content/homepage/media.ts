export interface HomepageImage {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  credit?: {
    label: string;
    href: string;
  };
}

export interface HomepageVideo {
  mp4?: string;
  webm?: string;
}

export const homepageVideo = (
  mp4: string | undefined,
  webm: string | undefined,
): HomepageVideo | undefined => {
  const cleanMp4 = mp4?.trim();
  const cleanWebm = webm?.trim();

  if (!cleanMp4 && !cleanWebm) return undefined;
  return {
    mp4: cleanMp4 || undefined,
    webm: cleanWebm || undefined,
  };
};
