import { formatDate } from './site';

export type VerificationStatus = 'verified' | 'updated' | 'needs-review';

export interface VerificationBadge {
  label: string;
  className: string;
  title: string;
}

export function getVerificationBadge({
  status,
  lastVerified,
  updatedDate,
  note,
}: {
  status: VerificationStatus;
  lastVerified?: Date;
  updatedDate: Date;
  note?: string;
}): VerificationBadge {
  if (status === 'verified' && lastVerified) {
    return {
      label: `Verified ${formatDate(lastVerified)}`,
      className: 'is-verified',
      title: note || `Facts on this page were checked on ${formatDate(lastVerified)}.`,
    };
  }

  if (status === 'needs-review') {
    return {
      label: lastVerified
        ? `Last checked ${formatDate(lastVerified)} · may be out of date`
        : 'Not yet verified · may be out of date',
      className: 'is-review',
      title: note || 'Some details may have changed. Confirm before you travel.',
    };
  }

  return {
    label: lastVerified
      ? `Updated ${formatDate(updatedDate)} · facts verified ${formatDate(lastVerified)}`
      : `Updated ${formatDate(updatedDate)}`,
    className: 'is-updated',
    title: lastVerified
      ? `Content updated on ${formatDate(updatedDate)}; facts last checked on ${formatDate(lastVerified)}.`
      : 'Content updated. Facts on this page have not yet been re-checked to the current standard.',
  };
}
