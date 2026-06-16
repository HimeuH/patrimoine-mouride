/**
 * Generates SVG placeholder images for all heritage sites and objects.
 * Run: node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '../public/images');

// Murid color palette
const G  = '#1a5c38'; // murid-green
const Au = '#c9a84c'; // murid-gold
const S  = '#f5efe0'; // murid-sand
const D  = '#0f2218'; // murid-dark
const L  = '#faf7f0'; // murid-light

function write(relPath, content) {
  const full = `${ROOT}/${relPath}`;
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  console.log(`  ✓ ${relPath}`);
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function wrap(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><style>text{font-family:Georgia,serif;}</style></defs>${body}</svg>`;
}

/** Islamic 8-pointed star */
function star8(cx, cy, r1, r2, fill, opacity = 1) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? r1 : r2;
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" opacity="${opacity}"/>`;
}

/** Minaret shape (x = center base, y = top of minaret) */
function minaret(cx, baseY, w, h, fill) {
  const hw = w / 2;
  const topW = w * 0.45;
  const thw = topW / 2;
  return [
    // base block
    `<rect x="${cx - hw}" y="${baseY - h * 0.75}" width="${w}" height="${h * 0.75}" fill="${fill}"/>`,
    // middle band (gallery)
    `<rect x="${cx - hw * 1.2}" y="${baseY - h * 0.78}" width="${w * 1.2}" height="${h * 0.04}" fill="${Au}"/>`,
    // upper shaft
    `<rect x="${cx - thw}" y="${baseY - h}" width="${topW}" height="${h * 0.26}" fill="${fill}"/>`,
    // cap
    `<polygon points="${cx},${baseY - h - h * 0.08} ${cx - thw},${baseY - h} ${cx + thw},${baseY - h}" fill="${Au}"/>`,
    // crescent
    `<circle cx="${cx}" cy="${baseY - h - h * 0.12}" r="${w * 0.15}" fill="${Au}"/>`,
    `<circle cx="${cx + w * 0.1}" cy="${baseY - h - h * 0.12}" r="${w * 0.11}" fill="${fill}"/>`,
  ].join('');
}

/** Dome (arc above a rectangle base) */
function dome(cx, baseY, rx, ry, fill) {
  return [
    `<path d="M ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 1 ${cx + rx} ${baseY} Z" fill="${fill}"/>`,
    `<rect x="${cx - rx}" y="${baseY}" width="${rx * 2}" height="${ry * 0.25}" fill="${fill}"/>`,
  ].join('');
}

/** Decorative Islamic border */
function border(w, h, stroke = Au, thick = 6) {
  const p = thick * 2;
  const stars = [];
  for (let i = 0; i < 4; i++) {
    const x = i % 2 === 0 ? p * 2.5 : w - p * 2.5;
    const y = i < 2 ? p * 2.5 : h - p * 2.5;
    stars.push(star8(x, y, thick * 2, thick, Au, 0.6));
  }
  return `<rect x="${p}" y="${p}" width="${w - p * 2}" height="${h - p * 2}" fill="none" stroke="${stroke}" stroke-width="${thick * 0.5}" opacity="0.5"/>
          <rect x="${p * 1.6}" y="${p * 1.6}" width="${w - p * 3.2}" height="${h - p * 3.2}" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.3"/>
          ${stars.join('')}`;
}

/** Escape XML special chars for SVG text content */
function esc(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Caption bar at bottom */
function caption(w, h, label, sub = '') {
  return `<rect x="0" y="${h - 60}" width="${w}" height="60" fill="${D}" opacity="0.75"/>
          <text x="${w / 2}" y="${h - 36}" text-anchor="middle" fill="${Au}" font-size="16" font-weight="bold">${esc(label)}</text>
          ${sub ? `<text x="${w / 2}" y="${h - 16}" text-anchor="middle" fill="${S}" font-size="12" opacity="0.85">${esc(sub)}</text>` : ''}`;
}

/** Scattered background stars */
function bgStars(w, h, count = 8, size = 18, fill = Au, opacity = 0.12) {
  const positions = [];
  // deterministic "random" positions
  for (let i = 0; i < count; i++) {
    const x = ((i * 137 + 50) % (w - 100)) + 50;
    const y = ((i * 89 + 40) % (h * 0.65 - 60)) + 30;
    positions.push(star8(x, y, size, size * 0.4, fill, opacity));
  }
  return positions.join('');
}

// ── SITE: Grande Mosquée de Touba ─────────────────────────────────────────────

function siteMosquee(w, h) {
  const groundY = h * 0.72;
  const buildX = w * 0.18;
  const buildW = w * 0.64;
  return wrap(w, h, `
    <!-- Sky -->
    <rect width="${w}" height="${h}" fill="${G}"/>
    ${bgStars(w, h, 10, 20, Au, 0.15)}
    <!-- Ground -->
    <rect x="0" y="${groundY}" width="${w}" height="${h - groundY}" fill="${D}"/>
    <rect x="0" y="${groundY}" width="${w}" height="4" fill="${Au}" opacity="0.5"/>
    <!-- Esplanade tiles suggestion -->
    <line x1="0" y1="${groundY + 20}" x2="${w}" y2="${groundY + 20}" stroke="${Au}" stroke-width="0.5" opacity="0.2"/>
    <line x1="0" y1="${groundY + 40}" x2="${w}" y2="${groundY + 40}" stroke="${Au}" stroke-width="0.5" opacity="0.2"/>
    <!-- Main building body -->
    <rect x="${buildX}" y="${h * 0.42}" width="${buildW}" height="${groundY - h * 0.42}" fill="${S}"/>
    <!-- Arched windows on facade -->
    ${[0.28, 0.42, 0.56, 0.70].map(fx =>
      `<path d="M ${w*fx} ${groundY - 15} L ${w*fx} ${groundY - 50} A ${w*0.03} ${w*0.03} 0 0 1 ${w*(fx+0.06)} ${groundY - 50} L ${w*(fx+0.06)} ${groundY - 15} Z" fill="${G}" opacity="0.3"/>`
    ).join('')}
    <!-- Central dome -->
    ${dome(w / 2, h * 0.42, w * 0.1, h * 0.1, G)}
    ${dome(w / 2, h * 0.42 - h * 0.02, w * 0.06, h * 0.06, S)}
    <!-- Lamp Fall (center, tallest) -->
    ${minaret(w / 2, groundY, 28, h * 0.62, S)}
    <!-- 4 corner minarets -->
    ${minaret(w * 0.25, groundY, 20, h * 0.50, S)}
    ${minaret(w * 0.75, groundY, 20, h * 0.50, S)}
    ${minaret(w * 0.33, groundY, 18, h * 0.44, S)}
    ${minaret(w * 0.67, groundY, 18, h * 0.44, S)}
    ${border(w, h)}
    ${caption(w, h, 'Grande Mosquée de Touba', 'Inaugurée 1963 · 5 minarets')}
  `);
}

// ── SITE: Musée Fathul Fatah ───────────────────────────────────────────────────

function siteMusee(w, h) {
  const groundY = h * 0.70;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${D}"/>
    <rect width="${w}" height="${h * 0.65}" fill="#2a3d2e"/>
    ${bgStars(w, h, 6, 16, Au, 0.12)}
    <!-- Ground -->
    <rect x="0" y="${groundY}" width="${w}" height="${h - groundY}" fill="#1a2a1e"/>
    <!-- Building facade -->
    <rect x="${w*0.15}" y="${h*0.28}" width="${w*0.70}" height="${groundY - h*0.28}" fill="${S}"/>
    <!-- Arched entrance portal -->
    <path d="M ${w*0.43} ${groundY} L ${w*0.43} ${h*0.46} A ${w*0.07} ${w*0.07} 0 0 1 ${w*0.57} ${h*0.46} L ${w*0.57} ${groundY} Z" fill="${G}"/>
    <!-- Arch keystone -->
    ${star8(w/2, h*0.39, 18, 8, Au, 0.9)}
    <!-- Windows row -->
    ${[0.22, 0.36, 0.64, 0.78].map(fx =>
      `<rect x="${w*fx}" y="${h*0.38}" width="${w*0.08}" height="${h*0.18}" fill="${G}" opacity="0.5" rx="4"/>
       <path d="M ${w*fx} ${h*0.38} A ${w*0.04} ${w*0.04} 0 0 1 ${w*(fx+0.08)} ${h*0.38} Z" fill="${G}" opacity="0.6"/>`
    ).join('')}
    <!-- Museum sign band -->
    <rect x="${w*0.15}" y="${h*0.26}" width="${w*0.70}" height="${h*0.05}" fill="${Au}"/>
    <text x="${w/2}" y="${h*0.302}" text-anchor="middle" fill="${D}" font-size="13" font-weight="bold">MUSEE FATHUL FATAH</text>
    <!-- Manuscript scroll symbol -->
    <ellipse cx="${w/2}" cy="${h*0.56}" rx="40" ry="14" fill="${Au}" opacity="0.15"/>
    <rect x="${w/2-30}" y="${h*0.50}" width="60" height="${h*0.12}" fill="${Au}" opacity="0.1" rx="4"/>
    ${border(w, h)}
    ${caption(w, h, 'Musée Fathul Fatah (Keur Xassida yi)', 'Inauguré août 2025 · Touba')}
  `);
}

// ── SITE: Daara Kaamil ────────────────────────────────────────────────────────

function siteDaara(w, h) {
  const groundY = h * 0.70;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${G}"/>
    ${bgStars(w, h, 8, 14, Au, 0.12)}
    <rect x="0" y="${groundY}" width="${w}" height="${h-groundY}" fill="${D}"/>
    <!-- Building -->
    <rect x="${w*0.12}" y="${h*0.32}" width="${w*0.76}" height="${groundY - h*0.32}" fill="${S}"/>
    <!-- Dome center -->
    ${dome(w/2, h*0.32, w*0.09, h*0.09, G)}
    <!-- 4 rooms suggested by vertical dividers -->
    ${[w*0.30, w*0.46, w*0.62].map(x =>
      `<line x1="${x}" y1="${h*0.32}" x2="${x}" y2="${groundY}" stroke="${Au}" stroke-width="2" opacity="0.3"/>`
    ).join('')}
    <!-- Book stack symbol -->
    ${[0,1,2,3].map(i =>
      `<rect x="${w/2-45}" y="${h*0.44 + i*14}" width="90" height="12" fill="${[G,Au,G,Au][i]}" opacity="${0.5 - i*0.05}" rx="2"/>`
    ).join('')}
    <!-- Central arch entrance -->
    <path d="M ${w*0.44} ${groundY} L ${w*0.44} ${h*0.52} A ${w*0.06} ${w*0.06} 0 0 1 ${w*0.56} ${h*0.52} L ${w*0.56} ${groundY} Z" fill="${G}" opacity="0.7"/>
    <!-- Sign -->
    <rect x="${w*0.12}" y="${h*0.30}" width="${w*0.76}" height="${h*0.045}" fill="${Au}"/>
    <text x="${w/2}" y="${h*0.332}" text-anchor="middle" fill="${D}" font-size="13" font-weight="bold">DAARA KAAMIL</text>
    ${border(w, h)}
    ${caption(w, h, 'Daara Kaamil', 'Fondé 1977 · Bibliothèque & Mausolée')}
  `);
}

// ── GMT OBJECTS ───────────────────────────────────────────────────────────────

function gmtVueEnsemble(w, h) {
  const gy = h * 0.68;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${G}"/>
    ${bgStars(w, h, 12, 16, Au, 0.12)}
    <rect x="0" y="${gy}" width="${w}" height="${h-gy}" fill="${D}"/>
    <!-- Wide building base -->
    <rect x="${w*0.10}" y="${h*0.44}" width="${w*0.80}" height="${gy-h*0.44}" fill="${S}"/>
    <!-- Central dome -->
    ${dome(w/2, h*0.44, w*0.11, h*0.11, G)}
    <!-- Lamp Fall (center) -->
    ${minaret(w/2, gy, 22, h*0.60, S)}
    <!-- 4 smaller minarets -->
    ${minaret(w*0.28, gy, 16, h*0.46, S)}
    ${minaret(w*0.72, gy, 16, h*0.46, S)}
    ${minaret(w*0.38, gy, 13, h*0.40, S)}
    ${minaret(w*0.62, gy, 13, h*0.40, S)}
    ${border(w, h)}
    ${caption(w, h, 'Vue d\'ensemble', 'Grande Mosquée de Touba')}
  `);
}

function gmtMinaretLampFall(w, h) {
  const gy = h * 0.82;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${G}"/>
    ${bgStars(w, h, 6, 14, Au, 0.10)}
    <rect x="0" y="${gy}" width="${w}" height="${h-gy}" fill="${D}"/>
    <!-- Single tall minaret centered -->
    ${minaret(w/2, gy, 48, h*0.80, S)}
    <!-- Height measurement -->
    <line x1="${w*0.62}" y1="${h*0.06}" x2="${w*0.62}" y2="${gy}" stroke="${Au}" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
    <text x="${w*0.65}" y="${h*0.15}" fill="${Au}" font-size="22" font-weight="bold" opacity="0.9">86.80m</text>
    ${border(w, h)}
    ${caption(w, h, 'Minaret Lamp Fall', 'Le plus haut minaret · 86.80 m')}
  `);
}

function gmtMinaretsAngles(w, h) {
  const gy = h * 0.72;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${G}"/>
    ${bgStars(w, h, 8, 14, Au, 0.10)}
    <rect x="0" y="${gy}" width="${w}" height="${h-gy}" fill="${D}"/>
    <!-- Central building -->
    <rect x="${w*0.25}" y="${h*0.45}" width="${w*0.50}" height="${gy-h*0.45}" fill="${S}"/>
    ${dome(w/2, h*0.45, w*0.08, h*0.08, G)}
    <!-- 4 angle minarets -->
    ${minaret(w*0.22, gy, 22, h*0.52, S)}
    ${minaret(w*0.78, gy, 22, h*0.52, S)}
    ${minaret(w*0.34, gy, 18, h*0.44, S)}
    ${minaret(w*0.66, gy, 18, h*0.44, S)}
    <!-- Label markers -->
    <text x="${w*0.22}" y="${h*0.15}" text-anchor="middle" fill="${Au}" font-size="12" opacity="0.8">66m</text>
    <text x="${w*0.78}" y="${h*0.15}" text-anchor="middle" fill="${Au}" font-size="12" opacity="0.8">66m</text>
    ${border(w, h)}
    ${caption(w, h, 'Les 4 minarets d\'angle', '66 mètres chacun')}
  `);
}

function gmtMausoleeCAB(w, h) {
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${D}"/>
    <rect width="${w}" height="${h*0.65}" fill="#1a2e20"/>
    ${bgStars(w, h, 8, 16, Au, 0.15)}
    <rect x="0" y="${h*0.70}" width="${w}" height="${h*0.30}" fill="${D}"/>
    <!-- Grand dome -->
    ${dome(w/2, h*0.42, w*0.18, h*0.20, G)}
    <!-- Inner dome highlight -->
    ${dome(w/2, h*0.44, w*0.10, h*0.10, Au)}
    <!-- Crescent on top -->
    <circle cx="${w/2}" cy="${h*0.20}" r="18" fill="${Au}"/>
    <circle cx="${w/2+12}" cy="${h*0.20}" r="14" fill="${D}"/>
    <!-- Side walls -->
    <rect x="${w*0.30}" y="${h*0.42}" width="${w*0.40}" height="${h*0.30}" fill="${G}"/>
    <!-- Doorway arch -->
    <path d="M ${w*0.44} ${h*0.72} L ${w*0.44} ${h*0.55} A ${w*0.06} ${w*0.06} 0 0 1 ${w*0.56} ${h*0.55} L ${w*0.56} ${h*0.72} Z" fill="${D}"/>
    <!-- Decorative star -->
    ${star8(w/2, h*0.58, 22, 9, Au, 0.6)}
    <!-- Name -->
    <text x="${w/2}" y="${h*0.83}" text-anchor="middle" fill="${Au}" font-size="15" font-weight="bold">Cheikh Ahmadou Bamba Mbacké</text>
    ${border(w, h)}
    ${caption(w, h, 'Mausolée de Cheikh Ahmadou Bamba', '1853 – 1927 · Fondateur de la Muridiyya')}
  `);
}

function gmtMausoleeFollou(w, h) {
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${D}"/>
    <rect width="${w}" height="${h*0.65}" fill="#1a2e20"/>
    ${bgStars(w, h, 6, 14, Au, 0.12)}
    <rect x="0" y="${h*0.72}" width="${w}" height="${h*0.28}" fill="${D}"/>
    <!-- Dome -->
    ${dome(w/2, h*0.45, w*0.15, h*0.18, G)}
    ${dome(w/2, h*0.47, w*0.08, h*0.08, Au)}
    <!-- Crescent -->
    <circle cx="${w/2}" cy="${h*0.24}" r="15" fill="${Au}"/>
    <circle cx="${w/2+10}" cy="${h*0.24}" r="11" fill="${D}"/>
    <!-- Walls -->
    <rect x="${w*0.32}" y="${h*0.45}" width="${w*0.36}" height="${h*0.28}" fill="${G}"/>
    <!-- Arch door -->
    <path d="M ${w*0.45} ${h*0.73} L ${w*0.45} ${h*0.57} A ${w*0.05} ${w*0.05} 0 0 1 ${w*0.55} ${h*0.57} L ${w*0.55} ${h*0.73} Z" fill="${D}"/>
    ${star8(w/2, h*0.60, 18, 7, Au, 0.5)}
    <text x="${w/2}" y="${h*0.84}" text-anchor="middle" fill="${Au}" font-size="14" font-weight="bold">Serigne Fallou Mbacké</text>
    ${border(w, h)}
    ${caption(w, h, 'Mausolée de Serigne Fallou Mbacké', '2e Khalife Général des Mourides')}
  `);
}

function gmtInterieur(w, h) {
  const nbCols = 6;
  const colW = w / nbCols;
  return wrap(w, h, `
    <!-- Marble floor -->
    <rect width="${w}" height="${h}" fill="#d4e8d4"/>
    <!-- Ceiling -->
    <rect width="${w}" height="${h*0.08}" fill="${D}"/>
    <!-- Columns and arches -->
    ${Array.from({length: nbCols + 1}, (_, i) => {
      const x = i * colW;
      return `<rect x="${x - 14}" y="${h*0.08}" width="28" height="${h*0.80}" fill="${S}"/>
              <rect x="${x - 16}" y="${h*0.06}" width="32" height="${h*0.03}" fill="${Au}" opacity="0.7"/>`;
    }).join('')}
    <!-- Arches between columns -->
    ${Array.from({length: nbCols}, (_, i) => {
      const cx = (i + 0.5) * colW;
      return `<path d="M ${i*colW+14} ${h*0.5} A ${colW*0.45} ${h*0.25} 0 0 1 ${(i+1)*colW-14} ${h*0.5} Z" fill="${G}" opacity="0.25"/>`;
    }).join('')}
    <!-- Blue marble floor pattern -->
    ${Array.from({length: 8}, (_, i) =>
      `<rect x="${i*w/8}" y="${h*0.88}" width="${w/8}" height="${h*0.12}" fill="${i%2===0 ? '#7db8a4' : '#5a9080'}" opacity="0.4"/>`
    ).join('')}
    <!-- Central chandelier suggestion -->
    ${star8(w/2, h*0.25, 35, 14, Au, 0.5)}
    <circle cx="${w/2}" cy="${h*0.25}" r="12" fill="${Au}" opacity="0.4"/>
    ${border(w, h, Au, 5)}
    ${caption(w, h, 'Intérieur de la Mosquée', 'Marbre bleu · Albâtre · Colonnes décorées')}
  `);
}

function gmtCour(w, h) {
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${S}"/>
    <!-- Geometric paving pattern -->
    ${Array.from({length: 12}, (_, row) =>
      Array.from({length: 16}, (_, col) => {
        const x = col * w/16;
        const y = row * h/12;
        const isDark = (row + col) % 2 === 0;
        return `<rect x="${x}" y="${y}" width="${w/16}" height="${h/12}" fill="${isDark ? '#e8dcc8' : L}" opacity="0.6"/>`;
      }).join('')
    ).join('')}
    <!-- Central fountain / well -->
    <circle cx="${w/2}" cy="${h/2}" r="${w*0.08}" fill="${G}" opacity="0.4"/>
    <circle cx="${w/2}" cy="${h/2}" r="${w*0.055}" fill="#5a9ec2" opacity="0.6"/>
    ${star8(w/2, h/2, w*0.04, w*0.016, L, 0.8)}
    <!-- Surrounding arcade suggestion -->
    ${[0,1,2,3].map(i => {
      const angle = i * Math.PI / 2;
      const dist = w * 0.28;
      const x = w/2 + dist * Math.cos(angle);
      const y = h/2 + dist * Math.sin(angle);
      return star8(x, y, 20, 8, Au, 0.4);
    }).join('')}
    <!-- Mosque walls suggestion -->
    <rect x="0" y="0" width="${w}" height="${h*0.06}" fill="${G}" opacity="0.4"/>
    <rect x="0" y="${h*0.94}" width="${w}" height="${h*0.06}" fill="${G}" opacity="0.4"/>
    <rect x="0" y="0" width="${w*0.06}" height="${h}" fill="${G}" opacity="0.4"/>
    <rect x="${w*0.94}" y="0" width="${w*0.06}" height="${h}" fill="${G}" opacity="0.4"/>
    ${border(w, h)}
    ${caption(w, h, 'Cour principale', 'Grande Mosquée de Touba')}
  `);
}

function gmtEsplanade(w, h) {
  const gy = h * 0.55;
  return wrap(w, h, `
    <!-- Sky -->
    <rect width="${w}" height="${h}" fill="${G}"/>
    ${bgStars(w, h, 6, 12, Au, 0.10)}
    <!-- Esplanade paving -->
    <rect x="0" y="${gy}" width="${w}" height="${h-gy}" fill="${S}"/>
    <!-- Paving lines -->
    ${Array.from({length: 8}, (_, i) =>
      `<line x1="0" y1="${gy + (h-gy)*i/8}" x2="${w}" y2="${gy + (h-gy)*i/8}" stroke="${Au}" stroke-width="0.5" opacity="0.25"/>`
    ).join('')}
    ${Array.from({length: 12}, (_, i) =>
      `<line x1="${w*i/12}" y1="${gy}" x2="${w*i/12}" y2="${h}" stroke="${Au}" stroke-width="0.5" opacity="0.25"/>`
    ).join('')}
    <!-- Mosque silhouette on horizon -->
    <rect x="${w*0.15}" y="${gy - h*0.22}" width="${w*0.70}" height="${h*0.22}" fill="${S}" opacity="0.7"/>
    ${dome(w/2, gy - h*0.22, w*0.09, h*0.09, S)}
    ${minaret(w/2, gy, 16, h*0.42, S)}
    ${minaret(w*0.28, gy, 11, h*0.32, S)}
    ${minaret(w*0.72, gy, 11, h*0.32, S)}
    <!-- Pilgrims suggestion (small shapes) -->
    ${Array.from({length: 20}, (_, i) => {
      const x = (i * 127 % (w-100)) + 50;
      const y = gy + (h-gy)*0.3 + (i * 53 % 40);
      return `<ellipse cx="${x}" cy="${y}" rx="5" ry="10" fill="${D}" opacity="0.3"/>`;
    }).join('')}
    ${border(w, h)}
    ${caption(w, h, 'Esplanade', 'Grande Mosquée de Touba · Magal')}
  `);
}

// ── KXY OBJECTS ───────────────────────────────────────────────────────────────

function kxyManuscrits(w, h) {
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="#2a1f0e"/>
    ${bgStars(w, h, 5, 12, Au, 0.08)}
    <!-- Stacked manuscripts -->
    ${[0,1,2,3,4].map(i => {
      const y = h*0.62 - i*h*0.10;
      const skew = (i%2===0 ? 5 : -5);
      return `<rect x="${w*0.20 + skew}" y="${y}" width="${w*0.60}" height="${h*0.09}" fill="${i%2===0 ? '#d4b87a' : '#c9a84c'}" rx="3" opacity="${0.9-i*0.05}"/>
              <!-- Arabic text suggestion lines -->
              <line x1="${w*0.25+skew}" y1="${y+h*0.03}" x2="${w*0.75+skew}" y2="${y+h*0.03}" stroke="${D}" stroke-width="1.5" opacity="0.4"/>
              <line x1="${w*0.25+skew}" y1="${y+h*0.05}" x2="${w*0.65+skew}" y2="${y+h*0.05}" stroke="${D}" stroke-width="1.5" opacity="0.3"/>`;
    }).join('')}
    <!-- Decorative star -->
    ${star8(w/2, h*0.25, 30, 12, Au, 0.5)}
    <text x="${w/2}" y="${h*0.28}" text-anchor="middle" fill="${Au}" font-size="14" font-weight="bold" opacity="0.8">Xassaids de Serigne Touba</text>
    ${border(w, h, Au)}
    ${caption(w, h, 'Manuscrits originaux des Xassaids', 'Keur Xassida yi · Touba')}
  `);
}

function kxyPremiersEcrits(w, h) {
  const bx = w*0.15, by = h*0.18, bw = w*0.70, bh = h*0.55;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="#1a150a"/>
    ${bgStars(w, h, 5, 10, Au, 0.08)}
    <!-- Open book shape -->
    <rect x="${bx}" y="${by}" width="${bw/2}" height="${bh}" fill="#e8d5a3" rx="2"/>
    <rect x="${bx+bw/2}" y="${by}" width="${bw/2}" height="${bh}" fill="#f0ddb0" rx="2"/>
    <!-- Book spine -->
    <rect x="${bx+bw/2-4}" y="${by}" width="8" height="${bh}" fill="${Au}" opacity="0.6"/>
    <!-- Left page lines (Arabic writing suggestion) -->
    ${Array.from({length: 8}, (_, i) =>
      `<line x1="${bx+w*0.05}" y1="${by + bh*0.12 + i*bh*0.10}" x2="${bx+bw/2-w*0.03}" y2="${by + bh*0.12 + i*bh*0.10}" stroke="${D}" stroke-width="1.5" opacity="0.4"/>`
    ).join('')}
    <!-- Right page lines -->
    ${Array.from({length: 8}, (_, i) =>
      `<line x1="${bx+bw/2+w*0.03}" y1="${by + bh*0.12 + i*bh*0.10}" x2="${bx+bw-w*0.05}" y2="${by + bh*0.12 + i*bh*0.10}" stroke="${D}" stroke-width="1.5" opacity="0.4"/>`
    ).join('')}
    <!-- Illuminated header on left page -->
    <rect x="${bx+w*0.03}" y="${by+bh*0.04}" width="${bw/2-w*0.06}" height="${bh*0.06}" fill="${Au}" opacity="0.4"/>
    ${border(w, h, Au)}
    ${caption(w, h, 'Premiers écrits de Serigne Touba', 'Qasidas originales · Keur Xassida yi')}
  `);
}

function kxyObjetsQuotidien(w, h) {
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="#1f1a10"/>
    ${bgStars(w, h, 5, 10, Au, 0.07)}
    <!-- Shelf/table surface -->
    <rect x="${w*0.10}" y="${h*0.68}" width="${w*0.80}" height="${h*0.04}" fill="#5a3d1a" rx="2"/>
    <!-- Teapot -->
    <ellipse cx="${w*0.30}" cy="${h*0.60}" rx="${w*0.08}" ry="${h*0.10}" fill="${Au}" opacity="0.85"/>
    <ellipse cx="${w*0.30}" cy="${h*0.50}" rx="${w*0.05}" ry="${h*0.04}" fill="${Au}" opacity="0.7"/>
    <line x1="${w*0.38}" y1="${h*0.56}" x2="${w*0.46}" y2="${h*0.52}" stroke="${Au}" stroke-width="3" opacity="0.8"/>
    <!-- Prayer beads (tasbih) -->
    ${Array.from({length: 12}, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const r = w*0.10;
      const cx = w*0.62 + r * Math.cos(angle);
      const cy = h*0.54 + r * Math.sin(angle) * 0.6;
      return `<circle cx="${cx}" cy="${cy}" r="7" fill="${G}" opacity="0.8" stroke="${Au}" stroke-width="1"/>`;
    }).join('')}
    <circle cx="${w*0.62}" cy="${h*0.54}" r="4" fill="${Au}" opacity="0.6"/>
    <!-- Fabric/cloth suggestion -->
    <path d="M ${w*0.10} ${h*0.68} Q ${w*0.30} ${h*0.65} ${w*0.60} ${h*0.68} Q ${w*0.75} ${h*0.70} ${w*0.90} ${h*0.66}" fill="none" stroke="#7db87d" stroke-width="20" opacity="0.25"/>
    ${border(w, h, Au)}
    ${caption(w, h, 'Objets de la vie quotidienne', 'Serigne Touba · Keur Xassida yi')}
  `);
}

function kxyVueEnsemble(w, h) {
  const gy = h*0.70;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${D}"/>
    <rect width="${w}" height="${h*0.60}" fill="#1a2e20"/>
    ${bgStars(w, h, 6, 12, Au, 0.10)}
    <rect x="0" y="${gy}" width="${w}" height="${h-gy}" fill="#0d1a10"/>
    <!-- Museum building -->
    <rect x="${w*0.12}" y="${h*0.28}" width="${w*0.76}" height="${gy-h*0.28}" fill="${S}"/>
    <!-- Entrance portico -->
    <rect x="${w*0.38}" y="${h*0.36}" width="${w*0.24}" height="${gy-h*0.36}" fill="${G}"/>
    <path d="M ${w*0.38} ${h*0.36} A ${w*0.12} ${w*0.12} 0 0 1 ${w*0.62} ${h*0.36} Z" fill="${G}"/>
    <!-- Windows -->
    ${[w*0.18, w*0.72].map(x =>
      [h*0.38, h*0.52].map(y =>
        `<rect x="${x}" y="${y}" width="${w*0.10}" height="${h*0.12}" fill="${G}" opacity="0.5" rx="3"/>`
      ).join('')
    ).join('')}
    <!-- Museum sign -->
    <rect x="${w*0.12}" y="${h*0.26}" width="${w*0.76}" height="${h*0.05}" fill="${Au}"/>
    <text x="${w/2}" y="${h*0.296}" text-anchor="middle" fill="${D}" font-size="12" font-weight="bold">KEUR XASSIDA YI · MUSÉE FATHUL FATAH</text>
    ${star8(w/2, h*0.52, 18, 7, Au, 0.5)}
    ${border(w, h)}
    ${caption(w, h, 'Vue d\'ensemble du musée', 'Keur Xassida yi · Touba')}
  `);
}

// ── DK OBJECTS ────────────────────────────────────────────────────────────────

function dkBibliotheque(w, h) {
  const shelfY = [h*0.22, h*0.40, h*0.58];
  const bookColors = [G, Au, '#8b4513', G, Au, '#5a6e3a', '#c9a84c', G, Au];
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="#1a100a"/>
    <!-- Back wall -->
    <rect x="${w*0.08}" y="${h*0.10}" width="${w*0.84}" height="${h*0.72}" fill="#2d1f0f"/>
    <!-- Shelves -->
    ${shelfY.map(sy => {
      const books = Array.from({length: 18}, (_, i) => {
        const bx = w*0.10 + i*(w*0.80/18);
        const bh2 = h*0.12 + (i*37 % 30);
        const col = bookColors[i % bookColors.length];
        return `<rect x="${bx}" y="${sy - bh2}" width="${w*0.80/18 - 2}" height="${bh2}" fill="${col}" opacity="${0.7+i%3*0.1}" rx="1"/>`;
      }).join('');
      return `${books}<rect x="${w*0.08}" y="${sy}" width="${w*0.84}" height="${h*0.025}" fill="#5a3d1a"/>`;
    }).join('')}
    <!-- Reading lamp suggestion -->
    <circle cx="${w*0.85}" cy="${h*0.75}" r="${w*0.04}" fill="${Au}" opacity="0.3"/>
    <line x1="${w*0.85}" y1="${h*0.75}" x2="${w*0.85}" y2="${h*0.88}" stroke="#5a3d1a" stroke-width="4"/>
    ${border(w, h, Au)}
    ${caption(w, h, 'La bibliothèque', 'Qasidas de CAB · Daara Kaamil')}
  `);
}

function dkSalleManuscrits(w, h) {
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="#12100a"/>
    <!-- Room walls -->
    <rect x="${w*0.08}" y="${h*0.10}" width="${w*0.84}" height="${h*0.72}" fill="#1e160c"/>
    <!-- Table -->
    <rect x="${w*0.15}" y="${h*0.58}" width="${w*0.70}" height="${h*0.08}" fill="#5a3d1a" rx="4"/>
    <rect x="${w*0.20}" y="${h*0.66}" width="${w*0.08}" height="${h*0.15}" fill="#4a3018"/>
    <rect x="${w*0.72}" y="${h*0.66}" width="${w*0.08}" height="${h*0.15}" fill="#4a3018"/>
    <!-- Open manuscript on table -->
    <rect x="${w*0.22}" y="${h*0.44}" width="${w*0.26}" height="${h*0.16}" fill="#e8d5a3" rx="2"/>
    <rect x="${w*0.48}" y="${h*0.44}" width="${w*0.26}" height="${h*0.16}" fill="#f0ddb0" rx="2"/>
    <rect x="${w*0.46}" y="${h*0.44}" width="${w*0.04}" height="${h*0.16}" fill="${Au}" opacity="0.6"/>
    <!-- Text lines on manuscript -->
    ${Array.from({length: 5}, (_, i) =>
      `<line x1="${w*0.25}" y1="${h*(0.48+i*0.025)}" x2="${w*0.45}" y2="${h*(0.48+i*0.025)}" stroke="${D}" stroke-width="1" opacity="0.4"/>
       <line x1="${w*0.51}" y1="${h*(0.48+i*0.025)}" x2="${w*0.71}" y2="${h*(0.48+i*0.025)}" stroke="${D}" stroke-width="1" opacity="0.4"/>`
    ).join('')}
    <!-- Glass case with scrolls -->
    <rect x="${w*0.62}" y="${h*0.20}" width="${w*0.22}" height="${h*0.22}" fill="${Au}" opacity="0.1" rx="3" stroke="${Au}" stroke-width="1"/>
    ${[0,1,2].map(i =>
      `<rect x="${w*0.65}" y="${h*(0.24+i*0.06)}" width="${w*0.16}" height="${h*0.04}" fill="${Au}" opacity="0.4" rx="2"/>`
    ).join('')}
    ${border(w, h, Au)}
    ${caption(w, h, 'Salle des manuscrits', 'Daara Kaamil · Touba')}
  `);
}

function dkMausolee3eKhalife(w, h) {
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${D}"/>
    <rect width="${w}" height="${h*0.65}" fill="#12221a"/>
    ${bgStars(w, h, 8, 14, Au, 0.14)}
    <rect x="0" y="${h*0.72}" width="${w}" height="${h*0.28}" fill="${D}"/>
    <!-- Main dome (3e Khalife) -->
    ${dome(w/2, h*0.43, w*0.16, h*0.18, G)}
    ${dome(w/2, h*0.45, w*0.09, h*0.09, Au)}
    <!-- Crescent -->
    <circle cx="${w/2}" cy="${h*0.22}" r="17" fill="${Au}"/>
    <circle cx="${w/2+12}" cy="${h*0.22}" r="13" fill="${D}"/>
    <!-- Walls -->
    <rect x="${w*0.30}" y="${h*0.43}" width="${w*0.40}" height="${h*0.30}" fill="${G}"/>
    <!-- Arch door -->
    <path d="M ${w*0.44} ${h*0.73} L ${w*0.44} ${h*0.56} A ${w*0.06} ${w*0.06} 0 0 1 ${w*0.56} ${h*0.56} L ${w*0.56} ${h*0.73} Z" fill="${D}"/>
    ${star8(w/2, h*0.60, 18, 7, Au, 0.55)}
    <text x="${w/2}" y="${h*0.83}" text-anchor="middle" fill="${Au}" font-size="13" font-weight="bold">Serigne Abdoul Ahad Mbacké</text>
    ${border(w, h)}
    ${caption(w, h, 'Mausolée du 3e Khalife', 'Serigne Abdoul Ahad Mbacké · Daara Kaamil')}
  `);
}

function dkVueEnsemble(w, h) {
  const gy = h*0.68;
  return wrap(w, h, `
    <rect width="${w}" height="${h}" fill="${G}"/>
    ${bgStars(w, h, 7, 13, Au, 0.11)}
    <rect x="0" y="${gy}" width="${w}" height="${h-gy}" fill="${D}"/>
    <!-- Main daara building -->
    <rect x="${w*0.10}" y="${h*0.30}" width="${w*0.80}" height="${gy-h*0.30}" fill="${S}"/>
    <!-- Central dome (mausolée) -->
    ${dome(w/2, h*0.30, w*0.09, h*0.10, G)}
    <!-- 4 rooms division -->
    ${[w*0.28, w*0.46, w*0.62].map(x =>
      `<line x1="${x}" y1="${h*0.30}" x2="${x}" y2="${gy}" stroke="${Au}" stroke-width="2" opacity="0.3"/>`
    ).join('')}
    <!-- Book symbol in each room -->
    ${[w*0.19, w*0.37, w*0.54, w*0.71].map(cx =>
      `<rect x="${cx-20}" y="${h*0.46}" width="40" height="30" fill="${Au}" opacity="0.25" rx="2"/>
       <line x1="${cx-14}" y1="${h*0.51}" x2="${cx+14}" y2="${h*0.51}" stroke="${D}" stroke-width="1.5" opacity="0.5"/>
       <line x1="${cx-14}" y1="${h*0.56}" x2="${cx+10}" y2="${h*0.56}" stroke="${D}" stroke-width="1.5" opacity="0.4"/>`
    ).join('')}
    <!-- Sign -->
    <rect x="${w*0.10}" y="${h*0.28}" width="${w*0.80}" height="${h*0.05}" fill="${Au}"/>
    <text x="${w/2}" y="${h*0.313}" text-anchor="middle" fill="${D}" font-size="12" font-weight="bold">DAARA KAAMIL · FONDÉ 1977</text>
    ${border(w, h)}
    ${caption(w, h, 'Vue d\'ensemble', 'Daara Kaamil · Entre la mosquée et le cimetière')}
  `);
}

// ── Thumbnail wrapper (square crop of center) ─────────────────────────────────

function thumb(svgContent) {
  // Center-bottom square crop: x:200-600, y:100-500 → skip top sky, focus on buildings
  return svgContent.replace(/viewBox="0 0 800 500"/, 'viewBox="200 100 400 400"')
                   .replace(/width="800"/, 'width="400"')
                   .replace(/height="500"/, 'height="400"');
}

// ── Generate all files ────────────────────────────────────────────────────────

const SITES = [
  ['sites/grande-mosquee-touba.svg', siteMosquee(800, 500)],
  ['sites/musee-fathul-fatah.svg',   siteMusee(800, 500)],
  ['sites/daara-kaamil.svg',         siteDaara(800, 500)],
];

const OBJECTS = [
  ['objects/gmt-vue-ensemble.svg',       gmtVueEnsemble(800, 500)],
  ['objects/gmt-minaret-lamp-fall.svg',  gmtMinaretLampFall(800, 500)],
  ['objects/gmt-minarets-angles.svg',    gmtMinaretsAngles(800, 500)],
  ['objects/gmt-mausolee-cab.svg',       gmtMausoleeCAB(800, 500)],
  ['objects/gmt-mausolee-fallou.svg',    gmtMausoleeFollou(800, 500)],
  ['objects/gmt-interieur.svg',          gmtInterieur(800, 500)],
  ['objects/gmt-cour.svg',               gmtCour(800, 500)],
  ['objects/gmt-esplanade.svg',          gmtEsplanade(800, 500)],
  ['objects/kxy-manuscrits.svg',         kxyManuscrits(800, 500)],
  ['objects/kxy-premiers-ecrits.svg',    kxyPremiersEcrits(800, 500)],
  ['objects/kxy-objets-quotidien.svg',   kxyObjetsQuotidien(800, 500)],
  ['objects/kxy-vue-ensemble.svg',       kxyVueEnsemble(800, 500)],
  ['objects/dk-bibliotheque.svg',        dkBibliotheque(800, 500)],
  ['objects/dk-salle-manuscrits.svg',    dkSalleManuscrits(800, 500)],
  ['objects/dk-mausolee-3e-khalife.svg', dkMausolee3eKhalife(800, 500)],
  ['objects/dk-vue-ensemble.svg',        dkVueEnsemble(800, 500)],
];

console.log('\nGenerating heritage SVG placeholders...\n');

console.log('Sites (covers):');
for (const [path, svg] of SITES) {
  write(path, svg);
}

console.log('\nSites (thumbnails):');
for (const [path, svg] of SITES) {
  const thumbPath = path.replace('sites/', 'sites/thumbnails/');
  write(thumbPath, thumb(svg));
}

console.log('\nObjects (full):');
for (const [path, svg] of OBJECTS) {
  write(path, svg);
}

console.log('\nObjects (thumbnails):');
for (const [path, svg] of OBJECTS) {
  const thumbPath = path.replace('objects/', 'objects/thumbnails/');
  write(thumbPath, thumb(svg));
}

const total = (SITES.length + OBJECTS.length) * 2;
console.log(`\nDone. ${total} SVG files generated in public/images/\n`);
