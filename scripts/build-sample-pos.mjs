// Draws the sample purchase orders in src/lib/poReader/samples.js as one-page PDFs in public/samples/po/, with no
// PDF library: plain text in Courier (fixed width keeps the columns lined up), [text, size] per line.
//   node scripts/build-sample-pos.mjs
import fs from 'node:fs';
import path from 'node:path';
import { SAMPLES } from '../src/lib/poReader/samples.js';

const OUT = path.join(process.cwd(), 'public/samples/po');
const escape = (s) => s.replace(/[\\()]/g, (c) => `\\${c}`);

function pdf(lines) {
  let y = 760;
  const ops = lines.map(([text, size = 9]) => {
    const op = `BT /F1 ${size} Tf 50 ${y} Td (${escape(text)}) Tj ET`;
    y -= Math.max(size + 6, 14);
    return op;
  });
  const stream = ops.join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>',
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ];
  let body = '%PDF-1.4\n';
  const offsets = objects.map((obj, i) => {
    const at = Buffer.byteLength(body);
    body += `${i + 1} 0 obj\n${obj}\nendobj\n`;
    return at;
  });
  const xref = Buffer.byteLength(body);
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return body;
}

fs.mkdirSync(OUT, { recursive: true });
for (const s of SAMPLES.filter((x) => x.pdfLines)) {
  const file = path.join(OUT, path.basename(s.file));
  fs.writeFileSync(file, pdf(s.pdfLines), 'latin1');
  console.log(`${file}: ${s.pdfLines.length} lines`);
}
