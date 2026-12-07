export type MediaRole = 'articleHero' | 'editorialMedia' | 'card' | 'portrait';

export type MediaSpec = {
  width: number;
  height: number;
  aspectRatio: string;
  loading: 'eager' | 'lazy';
};

export const mediaSpecs: Record<MediaRole, MediaSpec> = {
  articleHero: {
    width: 1600,
    height: 760,
    aspectRatio: '21 / 10',
    loading: 'eager',
  },
  editorialMedia: {
    width: 1600,
    height: 1000,
    aspectRatio: '8 / 5',
    loading: 'lazy',
  },
  card: {
    width: 960,
    height: 600,
    aspectRatio: '16 / 10',
    loading: 'lazy',
  },
  portrait: {
    width: 800,
    height: 1000,
    aspectRatio: '4 / 5',
    loading: 'lazy',
  },
};
