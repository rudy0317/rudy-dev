import React from 'react';
import { ORG_LOGOS, type OrgLogoKey } from '../data/orgLogos';

const BRAND_MATCHERS: readonly [RegExp, OrgLogoKey][] = [
  [/biznet|supra primatama/i, 'BIZNET'],
  [/telkom/i, 'TELKOM'],
  [/upaya/i, 'UT'],
  [/uniska|universitas/i, 'UNISKA'],
  [/smkn/i, 'SMKN1'],
];

export const OrgBadge: React.FC<{ name: string; role?: string }> = ({ name, role = '' }) => {
  const haystack = `${name} ${role}`;
  const matched = BRAND_MATCHERS.find(([pattern]) => pattern.test(haystack));

  if (matched) {
    return (
      <div className="timeline-logo-badge has-logo" title={name}>
        <img
          src={ORG_LOGOS[matched[1]]}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
    );
  }

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return <div className="timeline-logo-badge">{initials || 'EX'}</div>;
};
