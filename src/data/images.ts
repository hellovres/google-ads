import registryData from './images.generated.json';

export type ImageReviewStatus = 'approved' | 'pending' | 'unknown' | 'rejected';

export interface ImageAsset {
  id: string;
  category: string;
  file: string;
  variants: string[];
  format: string;
  width: number | null;
  height: number | null;
  bytes: number;
  title: string;
  alt: string;
  sourceType: string;
  sourceUrl: string;
  creator: string;
  creatorStatus: string;
  creatorUrl: string;
  copyrightOwner: string;
  originalFilename: string;
  evidencePath: string;
  sourceFileSizeBytes: number | null;
  sourceWidth: number | null;
  sourceHeight: number | null;
  captureDate: string;
  licenseName: string;
  licenseUrl: string;
  commercialUseVerified: boolean;
  modificationAllowed: boolean;
  attributionRequired: boolean;
  shareAlike: boolean;
  attributionText: string;
  originalTitle: string;
  modificationNote: string;
  verifiedAt: string;
  usageLabel: string;
  websiteUsage: string;
  components: Array<{
    id: string;
    originalTitle: string;
    sourceUrl: string;
    proofPath: string;
    creator: string;
    licenseName: string;
    licenseUrl: string;
    attributionRequired: boolean;
    attributionText: string;
    modificationNote: string;
    verifiedAt: string;
  }>;
  acquiredAt: string;
  proofPath: string;
  reviewStatus: ImageReviewStatus;
  usedOn: string[];
  contentAccuracy: string;
  auditNotes: string;
}

export interface ImageAuditSummary {
  generatedAt: string;
  localImageFiles: number;
  logicalAssets: number;
  externalAssets: number;
  remoteImageReferences: number;
  referencedAssets: number;
  duplicateUsageAssets: number;
  statusCounts: Record<ImageReviewStatus, number>;
  riskCounts: {
    outsideChongqing: number;
    missingSource: number;
    missingCreator: number;
    missingLicense: number;
  };
}

export interface ImageRegistry {
  summary: ImageAuditSummary;
  assets: ImageAsset[];
}

export const imageRegistry = registryData as ImageRegistry;
export const imageAssets = imageRegistry.assets;
export const imageAuditSummary = imageRegistry.summary;

export const imageCategoryOrder = [
  'Home, Maps & Shared',
  'Attractions & Places',
  'Culture & Heritage',
  'Food & Culture',
  'First-time Guides',
  'Practical Travel',
  'Guides & Articles',
] as const;

export const getImageAsset = (id: string) =>
  imageAssets.find((asset) => asset.id === id);

export const requireApprovedImage = (id: string) => {
  const asset = getImageAsset(id);
  if (!asset || asset.reviewStatus !== 'approved') {
    throw new Error(`Approved registered image required: ${id}`);
  }
  return asset;
};

export const imageSrcSet = (asset: ImageAsset) =>
  asset.variants
    .map((variant) => {
      const width = variant.match(/-(\d{2,4})(?:x\d+)?\.(?:avif|jpe?g|webp)$/i)?.[1];
      return width ? `${variant} ${width}w` : '';
    })
    .filter(Boolean)
    .join(', ');

export const imageFallback = (asset: ImageAsset) =>
  asset.variants.find((variant) => /-960\.(?:jpe?g|webp)$/i.test(variant))
  ?? asset.file;
