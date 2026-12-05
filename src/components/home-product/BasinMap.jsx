import MAP from "../../data/socalMap.json";
import BasinPing from "./BasinPing";

// The hero's map: the Los Angeles basin from Malibu to Irvine as dots on land, drawn from the Census Bureau's county
// outlines (scripts/build-socal-map.mjs), lit blue round downtown Los Angeles where the work is based, with a few
// cities named at the Census interior points. Server-rendered SVG; only the ping (BasinPing) runs in the browser.
// Without labels (phones), it sits faintly behind the headline.

export default function BasinMap({ id = "basin", labels = true }) {
  const { width, height, counties, home, places } = MAP.basin;
  const pct = ([x, y]) => ({
    left: `${(x / width) * 100}%`,
    top: `${(y / height) * 100}%`,
  });
  const coords = Object.fromEntries(places.map((p) => [p.name, pct(p.at)]));
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`${id}-land`}
            width="13"
            height="13"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6.5" cy="6.5" r="2.6" className="fill-white/22" />
          </pattern>
          <pattern
            id={`${id}-lit`}
            width="13"
            height="13"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6.5" cy="6.5" r="3.2" className="fill-accent" />
          </pattern>
          <clipPath id={`${id}-clip`}>
            {counties.map((c) => (
              <path key={c.fips} d={c.d} />
            ))}
          </clipPath>
          <radialGradient
            id={`${id}-glow`}
            cx={home.at[0]}
            cy={home.at[1]}
            r="330"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity="1" />
            <stop offset="0.45" stopColor="white" stopOpacity="0.55" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}-lit-mask`}>
            <rect width={width} height={height} fill={`url(#${id}-glow)`} />
          </mask>
        </defs>
        <g clipPath={`url(#${id}-clip)`}>
          <rect width={width} height={height} fill={`url(#${id}-land)`} />
          <rect
            width={width}
            height={height}
            fill={`url(#${id}-lit)`}
            mask={`url(#${id}-lit-mask)`}
          />
        </g>
      </svg>

      {labels &&
        places.map((p) => (
          <span
            key={p.name}
            style={pct(p.at)}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span className="block h-2 w-2 rounded-full bg-white/75 ring-[3px] ring-canvas" />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-canvas/90 px-2 py-0.5 font-mono text-[11px] text-muted backdrop-blur">
              {p.name}
            </span>
          </span>
        ))}

      <span
        style={pct(home.at)}
        className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 ${labels ? "" : "hidden"}`}
      >
        <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
        <span className="relative block h-3.5 w-3.5 rounded-full bg-white ring-4 ring-accent/35 shadow-[0_0_14px_#5e81ff]" />
        <span
          className={`absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-surface/95 px-2.5 ${labels ? "" : "hidden"} py-1 font-mono text-[11px] font-medium text-ink shadow-[0_10px_28px_rgb(0_0_0/0.65)] backdrop-blur`}
        >
          Casa Dev · Los Angeles
        </span>
      </span>

      {labels && <BasinPing coords={coords} />}
    </div>
  );
}
