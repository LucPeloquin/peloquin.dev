/*
 * Draws the site's octagonal display face from stroke centrelines and writes a TrueType file.
 * Original letterforms: no outlines are taken from another font. Lowercase maps to capitals.
 * Usage: node scripts/display-font.mjs
 */
import fs from "node:fs";

const OUT = "public/brand/tour/peloquin-block.ttf";
const S = 150, H = S / 2, CAP = 700;
const L = H, B = H, T = CAP - H, M = CAP / 2;

const area = (p) => p.reduce((sum, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return sum + x * b - a * y; }, 0) / 2;
const clockwise = (p) => (area(p) > 0 ? [...p].reverse() : p);
const counter = (p) => (area(p) < 0 ? [...p].reverse() : p);

function offset(points, distance, closed) {
  const n = points.length;
  const normal = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
  return points.map((p, i) => {
    const before = closed || i > 0 ? normal(points[(i - 1 + n) % n], p) : null;
    const after = closed || i < n - 1 ? normal(p, points[(i + 1) % n]) : null;
    const u = before ?? after, v = after ?? before;
    const k = distance / (1 + u[0] * v[0] + u[1] * v[1]);
    return [p[0] + (u[0] + v[0]) * k, p[1] + (u[1] + v[1]) * k];
  });
}
const line = (points, h = H) => [clockwise([...offset(points, h, false), ...offset(points, -h, false).reverse()])];
const loop = (points, h = H) => {
  const [a, b] = [offset(points, h, true), offset(points, -h, true)];
  const [outer, inner] = Math.abs(area(a)) > Math.abs(area(b)) ? [a, b] : [b, a];
  return [clockwise(outer), counter(inner)];
};
const poly = (...points) => [clockwise(points)];
const hole = (...points) => [counter(points)];
const rect = (x0, y0, x1, y1) => poly([x0, y0], [x1, y0], [x1, y1], [x0, y1]);
const slant = (x0, y0, x1, y1, w) => poly([x0, y0], [x0 + w, y0], [x1 + w, y1], [x1, y1]);
const octagon = (w, c, b = B, t = T) => loop([[L + c, b], [w - H - c, b], [w - H, b + c], [w - H, t - c], [w - H - c, t], [L + c, t], [L, t - c], [L, b + c]]);
const stem = (x = 0) => rect(x, 0, x + S, CAP);

const E = poly([0, 0], [0, 700], [490, 700], [490, 550], [150, 550], [150, 418], [440, 418], [440, 282], [150, 282], [150, 150], [490, 150], [490, 0]);

const glyphs = {};
const add = (chars, width, ...parts) => { for (const c of chars) glyphs[c] = { width, contours: parts.flat() }; };
const r = (w) => w - H;

add("Aa", 560, line([[L, 0], [L, T - 120], [L + 120, T], [r(560) - 120, T], [r(560), T - 120], [r(560), 0]]), rect(L, 190, r(560), 325));
add("Bb", 560, poly([0, 0], [0, 700], [431, 700], [535, 596], [535, 385], [508, 354], [560, 302], [560, 109], [451, 0]),
  hole([150, 425], [368, 425], [385, 442], [385, 534], [369, 550], [150, 550]), hole([150, 150], [389, 150], [410, 171], [410, 254], [389, 275], [150, 275]));
add("Cc", 540, line([[r(540), 465], [r(540), T - 90], [r(540) - 90, T], [L + 90, T], [L, T - 90], [L, B + 90], [L + 90, B], [r(540) - 90, B], [r(540), B + 90], [r(540), 235]]));
add("Dd", 560, loop([[L, B], [r(560) - 120, B], [r(560), B + 120], [r(560), T - 120], [r(560) - 120, T], [L, T]]));
add("Ee", 490, E);
add("Ff", 480, poly([0, 0], [0, 700], [480, 700], [480, 550], [150, 550], [150, 402], [430, 402], [430, 262], [150, 262], [150, 0]));
add("Gg", 560, line([[r(560), 505], [r(560), T - 90], [r(560) - 90, T], [L + 90, T], [L, T - 90], [L, B + 90], [L + 90, B], [r(560) - 90, B], [r(560), B + 90], [r(560), 330], [295, 330]]));
add("Hh", 560, poly([0, 0], [0, 700], [150, 700], [150, 422], [410, 422], [410, 700], [560, 700], [560, 0], [410, 0], [410, 278], [150, 278], [150, 0]));
add("Ii", 150, stem());
add("Jj", 490, line([[r(490), 700], [r(490), B + 90], [r(490) - 90, B], [L + 90, B], [L, B + 90], [L, 240]]));
add("Kk", 565, poly([0, 0], [0, 700], [150, 700], [150, 420], [365, 700], [555, 700], [315, 387], [565, 0], [375, 0], [215, 248], [150, 163], [150, 0]));
add("Ll", 470, poly([0, 0], [0, 700], [150, 700], [150, 150], [470, 150], [470, 0]));
add("Mm", 720, poly([0, 0], [0, 700], [170, 700], [360, 368], [550, 700], [720, 700], [720, 0], [570, 0], [570, 438], [445, 220], [275, 220], [150, 438], [150, 0]));
add("Nn", 590, poly([0, 0], [0, 700], [175, 700], [440, 253], [440, 700], [590, 700], [590, 0], [415, 0], [150, 447], [150, 0]));
add("Oo", 560, octagon(560, 90));
add("Pp", 540, poly([0, 0], [0, 700], [411, 700], [540, 571], [540, 329], [411, 200], [150, 200], [150, 0]),
  hole([150, 350], [349, 350], [390, 391], [390, 509], [349, 550], [150, 550]));
add("Qq", 580, octagon(560, 90), slant(255, 250, 420, -40, 170));
add("Rr", 560, poly([0, 0], [0, 700], [416, 700], [545, 571], [545, 359], [449, 263], [560, 0], [390, 0], [282, 230], [150, 230], [150, 0]),
  hole([150, 380], [354, 380], [395, 421], [395, 509], [354, 550], [150, 550]));
const sCurve = (w, c) => line([[r(w), 480], [r(w), T - c], [r(w) - c, T], [L + c, T], [L, T - c], [L, M + c], [L + c, M], [r(w) - c, M], [r(w), M - c], [r(w), B + c], [r(w) - c, B], [L + c, B], [L, B + c], [L, 220]]);
add("Ss", 540, sCurve(540, 75));
add("Tt", 530, poly([0, 550], [0, 700], [530, 700], [530, 550], [340, 550], [340, 0], [190, 0], [190, 550]));
add("Uu", 560, line([[L, 700], [L, B + 90], [L + 90, B], [r(560) - 90, B], [r(560), B + 90], [r(560), 700]]));
add("Vv", 610, poly([0, 700], [190, 700], [305, 307], [420, 700], [610, 700], [405, 0], [205, 0]));
add("Ww", 880, poly([0, 700], [170, 700], [248, 325], [355, 700], [525, 700], [632, 325], [710, 700], [880, 700], [735, 0], [555, 0], [440, 402], [325, 0], [145, 0]));
add("Xx", 570, poly([0, 0], [185, 350], [0, 700], [190, 700], [285, 520], [380, 700], [570, 700], [385, 350], [570, 0], [380, 0], [285, 180], [190, 0]));
add("Yy", 570, poly([0, 700], [180, 700], [285, 485], [390, 700], [570, 700], [360, 290], [360, 0], [210, 0], [210, 290]));
add("Zz", 520, poly([0, 0], [0, 110], [325, 550], [0, 550], [0, 700], [520, 700], [520, 590], [195, 150], [520, 150], [520, 0]));

add("0", 550, octagon(550, 90));
add("1", 310, poly([0, 590], [125, 700], [310, 700], [310, 0], [160, 0], [160, 510], [0, 510]));
add("2", 530, line([[L, 480], [L, T - 75], [L + 75, T], [r(530) - 75, T], [r(530), T - 75], [r(530), M + 75], [r(530) - 75, M], [L + 75, M], [L, M - 75], [L, B], [530, B]]));
add("3", 530, line([[L, 490], [L, T - 70], [L + 70, T], [r(520) - 65, T], [r(520), T - 65], [r(520), M + 65], [r(520) - 65, M], [170, M]]),
  line([[170, M], [r(530) - 65, M], [r(530), M - 65], [r(530), B + 65], [r(530) - 65, B], [L + 70, B], [L, B + 70], [L, 210]]));
add("4", 570, poly([0, 120], [0, 260], [230, 700], [415, 700], [180, 260], [330, 260], [330, 430], [480, 430], [480, 260], [570, 260], [570, 120], [480, 120], [480, 0], [330, 0], [330, 120]));
add("5", 530, line([[505, T], [L, T], [L, 390], [r(530) - 80, 390], [r(530), 310], [r(530), B + 80], [r(530) - 80, B], [L + 75, B], [L, B + 75], [L, 210]]));
add("6", 540, octagon(540, 80, B, 390), line([[L, 260], [L, T - 85], [L + 85, T], [r(540) - 85, T], [r(540), T - 85], [r(540), 510]]));
add("7", 500, poly([0, 550], [0, 700], [500, 700], [500, 600], [260, 0], [75, 0], [295, 550]));
add("8", 540, octagon(540, 75), rect(L, 278, r(540), 422));
add("9", 540, octagon(540, 80, 310, T), line([[r(540), 440], [r(540), B + 85], [r(540) - 85, B], [L + 85, B], [L, B + 85], [L, 190]]));
add("$", 540, sCurve(540, 75), rect(205, 640, 335, 790), rect(205, -90, 335, 60));
const small = (x, y) => loop([[x + 45, y], [x + 125, y], [x + 170, y + 45], [x + 170, y + 165], [x + 125, y + 210], [x + 45, y + 210], [x, y + 165], [x, y + 45]], 55);
add("%", 800, small(55, 435), small(575, 55), slant(190, 0, 470, 700, 135));
add("+", 420, poly([0, 285], [0, 415], [145, 415], [145, 560], [275, 560], [275, 415], [420, 415], [420, 285], [275, 285], [275, 140], [145, 140], [145, 285]));
add("-‑–", 260, rect(0, 280, 260, 415));
add("—", 520, rect(0, 280, 520, 415));
add(".", 150, rect(0, 0, S, S));
add(",", 150, poly([0, 0], [55, -120], [120, -120], [150, 0], [150, 150], [0, 150]));
add("'’", 140, poly([0, 700], [140, 700], [140, 570], [75, 450], [15, 450], [0, 570]));
add(":", 150, rect(0, 40, S, 190), rect(0, 400, S, 550));
add("/", 420, slant(0, -40, 265, 740, 155));
add("?", 520, line([[L, 480], [L, T - 80], [L + 80, T], [r(520) - 80, T], [r(520), T - 80], [r(520), 450], [r(520) - 90, 360], [270, 360], [270, 205]]), rect(195, 0, 345, 140));
add("!", 150, rect(0, 220, S, 700), rect(0, 0, S, 140));
add("Éé", 490, E, slant(150, 760, 270, 900, 160));

const kerning = { "LT": -70, "LV": -70, "LY": -80, "AT": 0, "AV": -20, "TJ": -40, "PA": -20, "TA": -30, "YA": -20, "VA": -20, "FA": -30, "KO": -20, "RT": -10, "7.": -60, "L’": -80, "L-": -20, "-L": 0, "RK": 0 };

/* TrueType tables */
const SIDE = 38, SPACE = 250, UPM = 1000, ASC = 920, DESC = -140;
const u16 = (...v) => Buffer.from(v.flatMap((n) => [(n >> 8) & 255, n & 255]));
const u32 = (...v) => Buffer.concat(v.map((n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n >>> 0); return b; }));
const pad = (b) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4)]);

const outlines = [{ width: 500, contours: [rect(0, 0, 420, 700)[0], counter([[60, 60], [360, 60], [360, 640], [60, 640]])] }, { width: SPACE - SIDE * 2, contours: [] }];
const codeToGlyph = new Map([[32, 1], [160, 1]]);
const seen = new Map();
for (const [char, glyph] of Object.entries(glyphs)) {
  const key = JSON.stringify(glyph);
  if (!seen.has(key)) { seen.set(key, outlines.length); outlines.push(glyph); }
  codeToGlyph.set(char.codePointAt(0), seen.get(key));
}

const metrics = [], glyf = [], loca = [0];
let maxPoints = 0, maxContours = 0, bounds = [9999, 9999, -9999, -9999], position = 0;
for (const { width, contours } of outlines) {
  const rounded = contours.map((c) => c.map(([x, y]) => [Math.round(x) + SIDE, Math.round(y)]));
  const points = rounded.flat();
  let data = Buffer.alloc(0), xMin = 0;
  if (points.length) {
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
    xMin = Math.min(...xs);
    const box = [xMin, Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    bounds = [Math.min(bounds[0], box[0]), Math.min(bounds[1], box[1]), Math.max(bounds[2], box[2]), Math.max(bounds[3], box[3])];
    let end = -1;
    const ends = rounded.map((c) => (end += c.length));
    // Bit 0 marks on-curve points; bit 6 on the first flag declares overlapping contours.
    const flags = Buffer.from(points.map((_, i) => (i ? 1 : 65)));
    const deltas = (axis) => u16(...points.map((p, i) => p[axis] - (i ? points[i - 1][axis] : 0)));
    data = pad(Buffer.concat([u16(rounded.length, ...box), u16(...ends, 0), flags, deltas(0), deltas(1)]));
    maxPoints = Math.max(maxPoints, points.length);
    maxContours = Math.max(maxContours, rounded.length);
  }
  metrics.push([width + SIDE * 2, xMin]);
  glyf.push(data);
  position += data.length;
  loca.push(position);
}

const codes = [...codeToGlyph.keys()].sort((a, b) => a - b);
const segments = [...codes.map((c) => [c, c, (codeToGlyph.get(c) - c) & 65535]), [65535, 65535, 1]];
const log = Math.floor(Math.log2(segments.length)), search = 2 * 2 ** log;
const subtable = Buffer.concat([u16(segments.length * 2, search, log, segments.length * 2 - search), u16(...segments.map((s) => s[1])), u16(0), u16(...segments.map((s) => s[0])), u16(...segments.map((s) => s[2])), u16(...segments.map(() => 0))]);
const cmap = Buffer.concat([u16(0, 1, 3, 1), u32(12), u16(4, subtable.length + 6, 0), subtable]);

const names = [[1, "Peloquin Block"], [2, "Regular"], [3, "Peloquin Block 1.0"], [4, "Peloquin Block"], [5, "Version 1.0"], [6, "PeloquinBlock-Regular"]];
const strings = names.map(([, s]) => u16(...[...s].map((c) => c.charCodeAt(0))));
let cursor = 0;
const records = names.map(([id], i) => { const rec = u16(3, 1, 0x409, id, strings[i].length, cursor); cursor += strings[i].length; return rec; });

const pairs = Object.entries(kerning).filter(([, v]) => v).map(([p, v]) => [codeToGlyph.get(p.codePointAt(0)), codeToGlyph.get(p.codePointAt(1)), v]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const klog = Math.floor(Math.log2(pairs.length)), ksearch = 6 * 2 ** klog;

const advances = metrics.map((m) => m[0]);
const tables = {
  "OS/2": Buffer.concat([u16(4, Math.round(advances.reduce((a, b) => a + b) / advances.length), 700, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 300, 0), Buffer.alloc(10), u32(3, 0, 0, 0), Buffer.from("PELO"), u16(0x40, codes[0], codes.at(-1), ASC, DESC, 0, ASC, -DESC), u32(1, 0), u16(500, 700, 0, 32, 2)]),
  cmap,
  glyf: Buffer.concat(glyf),
  head: Buffer.concat([u32(0x10000, 0x10000, 0, 0x5f0f3cf5), u16(3, UPM), Buffer.alloc(16), u16(...bounds, 0, 8, 2, 1, 0)]),
  hhea: u16(1, 0, ASC, DESC, 0, Math.max(...advances), 0, 0, bounds[2], 1, 0, 0, 0, 0, 0, 0, 0, metrics.length),
  hmtx: u16(...metrics.flat()),
  kern: u16(0, 1, 0, 14 + pairs.length * 6, 1, pairs.length, ksearch, klog, pairs.length * 6 - ksearch, ...pairs.flat()),
  loca: u32(...loca),
  maxp: Buffer.concat([u32(0x10000), u16(outlines.length, maxPoints, maxContours, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)]),
  name: Buffer.concat([u16(0, names.length, 6 + names.length * 12), ...records, ...strings]),
  post: Buffer.concat([u32(0x30000, 0), u16(-100, 50), u32(0, 0, 0, 0, 0)]),
};

const checksum = (b) => { const p = pad(b); let s = 0; for (let i = 0; i < p.length; i += 4) s = (s + p.readUInt32BE(i)) >>> 0; return s; };
const tags = Object.keys(tables).sort();
const tlog = Math.floor(Math.log2(tags.length)), tsearch = 16 * 2 ** tlog;
let at = 12 + tags.length * 16;
const directory = [u32(0x10000), u16(tags.length, tsearch, tlog, tags.length * 16 - tsearch)];
let headAt = 0;
for (const tag of tags) {
  if (tag === "head") headAt = at;
  directory.push(Buffer.from(tag), u32(checksum(tables[tag]), at, tables[tag].length));
  at += pad(tables[tag]).length;
}
const font = Buffer.concat([...directory, ...tags.map((t) => pad(tables[t]))]);
font.writeUInt32BE((0xb1b0afba - checksum(font)) >>> 0, headAt + 8);
fs.writeFileSync(OUT, font);
console.log(`${OUT}: ${outlines.length} glyphs, ${font.length} bytes`);
