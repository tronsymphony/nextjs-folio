// The Casa Dev logo (chosen 2026-12-03 from /lab/logo/, option C): the tile, a lowercase "c" with an accent text
// cursor on ink, beside "Casa Dev" in the site's sans. The cursor blinks once when the logo's link is hovered
// (.logo-cursor in globals.css). The same tile is the favicon (app/icon.svg) and the iOS icon (app/apple-icon.jsx).

export function LogoMark({ size = 28, inverted = false, className = '' }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={inverted ? '#ffffff' : '#0b0d12'} />
      <path d="M17.5 10.64A7 7 0 1 0 17.5 21.36" fill="none" stroke={inverted ? '#0b0d12' : '#f4f5f7'} strokeWidth="3.2" strokeLinecap="round" />
      <rect className="logo-cursor" x="21.4" y="8.5" width="2.8" height="15" rx="0.6" fill="#2952ff" />
    </svg>
  );
}

export default function Logo({ inverted = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[20px] font-semibold leading-none tracking-[-0.04em] ${className}`}>
      <LogoMark size={28} inverted={inverted} />
      Casa Dev
    </span>
  );
}
