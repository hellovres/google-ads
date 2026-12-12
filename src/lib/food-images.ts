export const foodImageSrcSet = (src: string) => {
  const match = src.match(/^(.*)-(?:480|960|1600)\.webp$/);
  if (!match) return undefined;

  const base = match[1];
  return `${base}-480.webp 480w, ${base}-960.webp 960w, ${base}-1600.webp 1600w`;
};
