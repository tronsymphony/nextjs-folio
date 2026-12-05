import MAP from "../../data/socalMap.json";
import BasinPing from "./BasinPing";

// The hero's map: the Los Angeles basin from Malibu to Irvine as dots on land, drawn from the Census Bureau's county
// outlines (scripts/build-socal-map.mjs), lit blue round downtown Los Angeles where the work is based, with a few
// cities named at the Census interior points. Server-rendered SVG; only the ping (BasinPing) runs in the browser.
// Without labels (phones), it sits faintly behind the headline.

export default function BasinMap({ id = "basin", labels = true, dark = false }) {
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
            <circle cx="6.5" cy="6.5" r="2.6" className={dark ? "fill-sky-200/25" : "fill-ink/20"} />
          </pattern>
          <pattern
            id={`${id}-lit`}
            width="13"
            height="13"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6.5" cy="6.5" r="3.2" className={dark ? "fill-[#38bdf8]" : "fill-accent"} />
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
            r="340"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity="1" />
            <stop offset="0.48" stopColor="white" stopOpacity="0.6" />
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
        {dark && (
          <>
            {/* Ambient pulsing beacons across LA, Santa Monica, Long Beach & Irvine */}
            <circle cx={home.at[0]} cy={home.at[1]} r="7" className="fill-[#7dd3fc]" />
            <circle
              cx={home.at[0]}
              cy={home.at[1]}
              r="7"
              fill="none"
              className="stroke-[#7dd3fc] motion-safe:animate-[homePing_3s_ease-out_infinite]"
              strokeWidth="2.5"
              style={{ transformOrigin: `${home.at[0]}px ${home.at[1]}px`, transformBox: 'view-box' }}
            />
            {places.map((p, idx) => (
              <g key={p.name}>
                <circle cx={p.at[0]} cy={p.at[1]} r="4.5" className="fill-sky-200/80" />
                <circle
                  cx={p.at[0]}
                  cy={p.at[1]}
                  r="4.5"
                  fill="none"
                  className="stroke-[#38bdf8]/75 motion-safe:animate-[homePing_3.6s_ease-out_infinite]"
                  strokeWidth="2"
                  style={{
                    transformOrigin: `${p.at[0]}px ${p.at[1]}px`,
                    transformBox: 'view-box',
                    animationDelay: `${(idx + 1) * 650}ms`,
                  }}
                />
              </g>
            ))}
          </>
        )}
      </svg>

      {labels &&
        places.map((p) => (
          <span
            key={p.name}
            style={pct(p.at)}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span className={`block h-2 w-2 rounded-full ring-[3px] ${dark ? "bg-[#7dd3fc] ring-[#06253b]" : "bg-ink ring-canvas"}`} />
            <span className={`absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] backdrop-blur ${dark ? "border border-sky-200/20 bg-[#06253b]/80 text-sky-100/80" : "border border-line bg-canvas/90 text-muted"}`}>
              {p.name}
            </span>
          </span>
        ))}

      <span
        style={pct(home.at)}
        className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 ${labels ? "" : "hidden"}`}
      >
        <span className={`absolute inset-0 rounded-full motion-safe:animate-ping ${dark ? "bg-[#38bdf8]" : "bg-accent"}`} />
        <span className={`relative block h-3.5 w-3.5 rounded-full ring-4 ${dark ? "bg-white ring-[#38bdf8]/40 shadow-[0_0_14px_#38bdf8]" : "bg-ink ring-canvas"}`} />
        <span
          className={`absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 ${labels ? "" : "hidden"} py-1 font-mono text-[11px] font-medium shadow-lg backdrop-blur ${dark ? "border border-sky-200/25 bg-[#06253b]/90 text-white" : "bg-ink text-canvas"}`}
        >
          Los Angeles
        </span>
      </span>

      {labels && <BasinPing coords={coords} />}
    </div>
  );
}
