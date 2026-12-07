'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** V mark with a play triangle (same drawing as public/brand/volartv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#35202b" />
      <path d="M13 17h11l8 21 8-21h11L37 49h-10z" fill="#d9a441" />
      <path d="M29 21l8 5-8 5z" fill="#35202b" />
    </svg>
  );
}

/** VolarTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="VolarTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Volar</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
