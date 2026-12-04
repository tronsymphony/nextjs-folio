// Logo directions to compare at /lab/logo/ (asked 2026-12-03 with the product homepage). All in the site's one sans
// and the cobalt accent; no serif italic. The winner replaces Logo.js and app/icon.svg.

function Cursor({ className = '' }) {
  return <span aria-hidden="true" className={`logo-cursor inline-block w-[0.1em] h-[0.8em] translate-y-[0.08em] rounded-[1px] bg-accent ${className}`} />;
}

// A: today's mark, cleaned up. Same words and cursor, all sans, heavier.
export function LogoCursor({ size = 22 }) {
  return (
    <span className="inline-flex items-baseline font-semibold leading-none tracking-[-0.045em]" style={{ fontSize: size }}>
      Casa Dev
      <Cursor className="ml-[0.1em]" />
    </span>
  );
}

// B: a path. Lowercase, the slash in the accent: a site, its search and its systems are paths in one project.
export function LogoSlash({ size = 22 }) {
  return (
    <span className="inline-flex items-baseline font-semibold leading-none tracking-[-0.045em]" style={{ fontSize: size }}>
      casa<span className="mx-[0.04em] font-normal text-accent">/</span>dev
    </span>
  );
}

// The square tile used by C and as the favicon: a lowercase "c" with the cursor.
export function Tile({ size = 28, dark = true }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={dark ? '#0b0d12' : '#ffffff'} />
      <path d="M17.5 10.64A7 7 0 1 0 17.5 21.36" fill="none" stroke={dark ? '#f4f5f7' : '#0b0d12'} strokeWidth="3.2" strokeLinecap="round" />
      <rect x="21.4" y="8.5" width="2.8" height="15" rx="0.6" fill="#2952ff" />
    </svg>
  );
}

// C: tile + wordmark, like a product's app icon beside its name.
export function LogoTile({ size = 22, dark = false }) {
  return (
    <span className="inline-flex items-center gap-[0.4em] font-semibold leading-none tracking-[-0.04em]" style={{ fontSize: size }}>
      <Tile size={size * 1.35} dark={!dark} />
      Casa Dev
    </span>
  );
}

// D: two blocks meeting, a storefront and the system behind it, joined. Wordmark beside it.
export function Blocks({ size = 28 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect x="3" y="7" width="15" height="18" rx="4" fill="currentColor" />
      <rect x="14" y="7" width="15" height="18" rx="4" fill="#2952ff" fillOpacity="0.9" />
      <rect x="14" y="7" width="4" height="18" fill="#1a3ad6" />
    </svg>
  );
}

export function LogoBlocks({ size = 22 }) {
  return (
    <span className="inline-flex items-center gap-[0.35em] font-semibold leading-none tracking-[-0.04em]" style={{ fontSize: size }}>
      <Blocks size={size * 1.3} />
      Casa Dev
    </span>
  );
}

export const VARIANTS = [
  { id: 'cursor', name: 'A · Cursor', note: 'Today’s logo without the serif italic: same words, same blinking cursor, one typeface.', Logo: LogoCursor },
  { id: 'slash', name: 'B · Slash', note: 'Lowercase with an accent slash, like a path. Reads as developer-made; no separate icon.', Logo: LogoSlash },
  { id: 'tile', name: 'C · Tile', note: 'The current favicon tile beside the name, like a product. One mark for the header and the favicon.', Logo: LogoTile },
  { id: 'blocks', name: 'D · Blocks', note: 'Two overlapping blocks, the storefront and the system behind it. A new mark.', Logo: LogoBlocks },
];
