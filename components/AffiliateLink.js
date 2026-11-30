'use client';
import { track } from '@/lib/analytics';

export default function AffiliateLink({ href, id, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener"
      onClick={() => track('affiliate_click', { link_id: id, page: typeof location !== 'undefined' ? location.pathname : '' })}
    >
      {children}
    </a>
  );
}