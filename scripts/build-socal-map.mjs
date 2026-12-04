// Draws Southern California's counties for the homepage's maps (the hero's LA basin in components/home-product/
// BasinMap.jsx, the region in Local.jsx) as SVG paths in src/data/socalMap.json, from the Census Bureau's cartographic boundary file (cb_2024_us_county_500k), which
// is clipped to the shoreline, so the coast and the Channel Islands are where they are. No GIS library: the .shp and
// .dbf are read directly. Downloads the file once into scripts/.cache/census/.
//   node scripts/build-socal-map.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SRC = 'https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_county_500k.zip';
const CACHE = path.join(process.cwd(), 'scripts/.cache/census');
const OUT = path.join(process.cwd(), 'src/data/socalMap.json');

// Two views. The region (the local section's map): Santa Barbara to the Imperial Valley, the Mexican border to just
// past the Tehachapis. The basin (the hero's map): Malibu to Irvine, the Palos Verdes coast to the San Gabriels.
const VIEWS = {
  region: { west: -120.75, east: -114.95, south: 32.5, north: 35.15 },
  basin: { west: -118.95, east: -117.55, south: 33.5, north: 34.42 },
};
const WIDTH = 1000;

function view(box) {
  const kx = Math.cos((((box.south + box.north) / 2) * Math.PI) / 180);
  const scale = WIDTH / ((box.east - box.west) * kx);
  const project = ([lon, lat]) => [+((lon - box.west) * kx * scale).toFixed(1), +((box.north - lat) * scale).toFixed(1)];
  return { box, width: WIDTH, height: Math.round((box.north - box.south) * scale), project };
}

// California's counties in the region view (FIPS), with the label the page shows. Kern is drawn but not labelled:
// only its southern edge is in view.
const COUNTIES = {
  '083': 'Santa Barbara',
  111: 'Ventura',
  '037': 'Los Angeles',
  '059': 'Orange County',
  '065': 'Riverside',
  '071': 'San Bernardino',
  '073': 'San Diego',
  '025': 'Imperial',
  '029': null,
};

// Where the label sits, as [lon, lat], inside each county and inside the view (San Bernardino and Riverside are mostly
// desert east of what the label should point at). Chosen by hand on the drawn map.
const LABELS = {
  'Santa Barbara': [-120.05, 34.72],
  Ventura: [-119.1, 34.5],
  'Los Angeles': [-118.2, 34.55],
  'Orange County': [-117.75, 33.72],
  Riverside: [-116.6, 33.75],
  'San Bernardino': [-116.9, 34.55],
  'San Diego': [-116.75, 33.05],
  Imperial: [-115.5, 33.0],
};

// Los Angeles City Hall, 200 N Spring St, as OpenStreetMap places it.
const HOME = { name: 'Los Angeles', lon: -118.2429, lat: 34.0537 };

// Cities the hero's map names, at the Census Bureau's interior point for each (TIGERweb, incorporated places).
const PLACES = ['Santa Monica', 'Burbank', 'Pasadena', 'Long Beach', 'Irvine'];
const PLACES_URL =
  'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Places_CouSub_ConCity_SubMCD/MapServer/4/query' +
  `?where=${encodeURIComponent(`STATE='06' AND BASENAME IN (${PLACES.map((p) => `'${p}'`).join(',')})`)}` +
  '&outFields=BASENAME,INTPTLAT,INTPTLON&returnGeometry=false&f=json';

async function places() {
  const file = path.join(CACHE, 'places.json');
  if (!fs.existsSync(file)) {
    const res = await fetch(PLACES_URL);
    if (!res.ok) throw new Error(`TIGERweb places: ${res.status}`);
    fs.writeFileSync(file, await res.text());
  }
  const found = JSON.parse(fs.readFileSync(file, 'utf8')).features.map((f) => f.attributes);
  return PLACES.map((name) => {
    const p = found.find((f) => f.BASENAME === name);
    if (!p) throw new Error(`Place not found: ${name}`);
    return { name, lon: +p.INTPTLON, lat: +p.INTPTLAT };
  });
}

function download() {
  const shp = path.join(CACHE, 'cb_2024_us_county_500k.shp');
  if (fs.existsSync(shp)) return CACHE;
  fs.mkdirSync(CACHE, { recursive: true });
  const zip = path.join(CACHE, 'cb.zip');
  execFileSync('curl', ['-sfL', '-o', zip, SRC]);
  execFileSync('unzip', ['-o', '-q', zip, '-d', CACHE]);
  return CACHE;
}

// dBase III: a header, field descriptors, then fixed-width records.
function readDbf(file) {
  const b = fs.readFileSync(file);
  const count = b.readUInt32LE(4);
  const headerLen = b.readUInt16LE(8);
  const recLen = b.readUInt16LE(10);
  const fields = [];
  for (let at = 32; b[at] !== 0x0d; at += 32) {
    fields.push({ name: b.toString('latin1', at, at + 11).replace(/\0.*$/, ''), len: b[at + 16] });
  }
  const rows = [];
  for (let i = 0; i < count; i++) {
    let at = headerLen + i * recLen + 1;
    const row = {};
    for (const f of fields) {
      row[f.name] = b.toString('utf8', at, at + f.len).trim();
      at += f.len;
    }
    rows.push(row);
  }
  return rows;
}

// Shapefile polygons (type 5): each record's rings as [lon, lat] arrays, in file order (same as the .dbf).
function readShp(file) {
  const b = fs.readFileSync(file);
  const shapes = [];
  let at = 100;
  while (at < b.length) {
    const len = b.readInt32BE(at + 4) * 2;
    const rec = at + 8;
    const type = b.readInt32LE(rec);
    const rings = [];
    if (type === 5) {
      const parts = b.readInt32LE(rec + 36);
      const points = b.readInt32LE(rec + 40);
      const starts = Array.from({ length: parts }, (_, i) => b.readInt32LE(rec + 44 + i * 4));
      const p0 = rec + 44 + parts * 4;
      starts.forEach((s, i) => {
        const end = i + 1 < parts ? starts[i + 1] : points;
        const ring = [];
        for (let k = s; k < end; k++) ring.push([b.readDoubleLE(p0 + k * 16), b.readDoubleLE(p0 + k * 16 + 8)]);
        rings.push(ring);
      });
    }
    shapes.push(rings);
    at = rec + len;
  }
  return shapes;
}

// Douglas-Peucker in screen units, so detail finer than about half a pixel of the drawn map is dropped.
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, z] = stack.pop();
    const [ax, ay] = pts[a];
    const [zx, zy] = pts[z];
    const dx = zx - ax;
    const dy = zy - ay;
    const d2 = dx * dx + dy * dy || 1;
    let best = -1;
    let far = 0;
    for (let i = a + 1; i < z; i++) {
      const t = Math.max(0, Math.min(1, ((pts[i][0] - ax) * dx + (pts[i][1] - ay) * dy) / d2));
      const ex = ax + t * dx - pts[i][0];
      const ey = ay + t * dy - pts[i][1];
      const e = ex * ex + ey * ey;
      if (e > far) [far, best] = [e, i];
    }
    if (far > tol * tol) {
      keep[best] = 1;
      stack.push([a, best], [best, z]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

// Rings with no point near the view are left out; the rest are drawn whole and the page clips them.
function toPath(rings, v) {
  const pad = 0.3;
  const near = (r) => r.some(([lon, lat]) => lon > v.box.west - pad && lon < v.box.east + pad && lat > v.box.south - pad && lat < v.box.north + pad);
  return rings
    .filter(near)
    .map((r) => simplify(r.map(v.project), 0.6))
    .filter((r) => r.length > 3)
    .map((r) => `M${r.map(([x, y]) => `${x} ${y}`).join('L')}Z`)
    .join('');
}

const dir = download();
const rows = readDbf(path.join(dir, 'cb_2024_us_county_500k.dbf'));
const shapes = readShp(path.join(dir, 'cb_2024_us_county_500k.shp'));
const picked = rows.map((row, i) => ({ row, rings: shapes[i] })).filter(({ row }) => row.STATEFP === '06' && row.COUNTYFP in COUNTIES);
const missing = Object.keys(COUNTIES).filter((c) => !picked.some(({ row }) => row.COUNTYFP === c));
if (missing.length) throw new Error(`Counties not found: ${missing.join(', ')}`);

const region = view(VIEWS.region);
const basin = view(VIEWS.basin);
const out = {
  source: 'U.S. Census Bureau, 2024 cartographic boundary file (counties, 1:500,000) and TIGERweb place interior points',
  region: {
    width: region.width,
    height: region.height,
    home: { name: HOME.name, at: region.project([HOME.lon, HOME.lat]) },
    counties: picked.map(({ row, rings }) => {
      const label = COUNTIES[row.COUNTYFP];
      return { fips: `06${row.COUNTYFP}`, name: row.NAMELSAD, label, at: label ? region.project(LABELS[label]) : null, d: toPath(rings, region) };
    }),
  },
  basin: {
    width: basin.width,
    height: basin.height,
    home: { name: HOME.name, at: basin.project([HOME.lon, HOME.lat]) },
    places: (await places()).map((p) => ({ name: p.name, at: basin.project([p.lon, p.lat]) })),
    counties: picked
      .map(({ row, rings }) => ({ fips: `06${row.COUNTYFP}`, d: toPath(rings, basin) }))
      .filter((c) => c.d),
  },
};
fs.writeFileSync(OUT, `${JSON.stringify(out)}\n`);
console.log(`region ${region.width}x${region.height}, basin ${basin.width}x${basin.height} (${out.basin.counties.length} counties), ${(fs.statSync(OUT).size / 1024).toFixed(1)} kB → ${path.relative(process.cwd(), OUT)}`);
