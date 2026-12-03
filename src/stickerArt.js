// Custom cyber-gaming SVG stickers (self-contained so they can also be rasterised to PNG)
const DEFS = `<defs>
<linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3E8FF"/><stop offset=".45" stop-color="#A855F7"/><stop offset="1" stop-color="#5B21B6"/></linearGradient>
<linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0ABFC"/><stop offset="1" stop-color="#D946EF"/></linearGradient>
<linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B0F7A"/><stop offset="1" stop-color="#0F0722"/></linearGradient>
<radialGradient id="h"><stop offset="0" stop-color="#A855F7" stop-opacity=".5"/><stop offset="1" stop-color="#A855F7" stop-opacity="0"/></radialGradient>
<filter id="g" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>`
const svg = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 200 200">${DEFS}<circle cx="100" cy="100" r="98" fill="url(#h)"/>${inner}</svg>`
export const uri = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s)

const FONT = 'font-family="Arial Black, Impact, sans-serif" font-weight="900" text-anchor="middle"'
const flame = (x, y, s, f = 'url(#m)') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-18-8-20-30-6-46-4-34 4-34 4-44 16-30 22-10 0 0Z" fill="${f}" filter="url(#g)"/>`
const star = (x, y, r) => `<path d="M${x} ${y - r}L${x + r * .25} ${y - r * .25}L${x + r} ${y}L${x + r * .25} ${y + r * .25}L${x} ${y + r}L${x - r * .25} ${y + r * .25}L${x - r} ${y}L${x - r * .25} ${y - r * .25}Z" fill="#FAE8FF" filter="url(#g)"/>`
const BOLT = (t = '') => `<path ${t} d="M112 46 68 108h28l-10 46 46-68H104l8-40Z" fill="url(#p)" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" filter="url(#g)"/>`

const boltBadge = svg(`
<polygon points="100,16 172,58 172,142 100,184 28,142 28,58" fill="url(#d)" stroke="url(#m)" stroke-width="5" filter="url(#g)"/>
<polygon points="100,30 160,65 160,135 100,170 40,135 40,65" fill="none" stroke="#A855F7" stroke-width="1.5" opacity=".7"/>
${BOLT()}${star(48, 52, 9)}${star(158, 150, 7)}`)

const crown = svg(`
${flame(58, 84, .9)}${flame(100, 74, 1.3)}${flame(142, 84, .9)}
<path d="M46 130 L54 78 L80 104 L100 68 L120 104 L146 78 L154 130Z" fill="url(#p)" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" filter="url(#g)"/>
<rect x="46" y="130" width="108" height="24" rx="7" fill="url(#d)" stroke="url(#m)" stroke-width="3.5"/>
<text x="100" y="147" font-size="15" fill="#F0ABFC" ${FONT}>FC</text>
<circle cx="54" cy="78" r="5.5" fill="#FAE8FF" filter="url(#g)"/><circle cx="100" cy="68" r="7" fill="#FAE8FF" filter="url(#g)"/><circle cx="146" cy="78" r="5.5" fill="#FAE8FF" filter="url(#g)"/>
${star(34, 60, 8)}${star(168, 56, 6)}`)

const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; return `<line x1="${100 + Math.sin(a) * 40}" y1="${118 - Math.cos(a) * 40}" x2="${100 + Math.sin(a) * 47}" y2="${118 - Math.cos(a) * 47}" stroke="#D946EF" stroke-width="3" stroke-linecap="round"/>` }).join('')
const hours = svg(`
${flame(60, 108, 1.3, 'url(#p)')}${flame(140, 108, 1.3, 'url(#p)')}${flame(100, 96, 2)}
<circle cx="100" cy="120" r="58" fill="url(#d)" stroke="url(#m)" stroke-width="5" filter="url(#g)"/>
${ticks.replace(/118/g, '120')}
<text x="100" y="132" font-size="31" fill="#fff" ${FONT}>200H</text>
<text x="100" y="151" font-size="10" letter-spacing="3" fill="#F0ABFC" ${FONT}>STREAM</text>`)

const lead = svg(`
<path d="M100 164C38 120 46 68 78 68c14 0 22 12 22 16 0-4 8-16 22-16 32 0 40 52-22 96Z" fill="url(#p)" stroke="url(#m)" stroke-width="5" stroke-linejoin="round" filter="url(#g)"/>
<path d="M106 84 82 120h18l-6 30 30-44h-18l4-22Z" fill="#0F0722" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
<path d="M76 62 80 34 91 47 100 28 109 47 120 34 124 62Z" fill="url(#m)" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" filter="url(#g)"/>
${star(40, 90, 8)}${star(162, 108, 6)}`)

const pad = svg(`
<rect x="54" y="62" width="30" height="11" rx="5" fill="url(#p)"/><rect x="116" y="62" width="30" height="11" rx="5" fill="url(#p)"/>
<path d="M62 74C42 74 28 116 26 144c-1 16 18 20 29 8l17-20h56l17 20c11 12 30 8 29-8-2-28-16-70-36-70Z" fill="url(#d)" stroke="url(#m)" stroke-width="4" stroke-linejoin="round" filter="url(#g)"/>
<path transform="translate(-6 0)" d="M54 96h8v-8h8v8h8v8h-8v8h-8v-8h-8Z" fill="url(#p)"/>
<circle cx="134" cy="102" r="6" fill="url(#m)"/><circle cx="146" cy="90" r="6" fill="url(#p)"/><circle cx="158" cy="102" r="6" fill="url(#m)"/><circle cx="146" cy="114" r="6" fill="url(#p)"/>
<circle cx="80" cy="122" r="9" fill="#0F0722" stroke="#A855F7" stroke-width="2.5"/><circle cx="120" cy="122" r="9" fill="#0F0722" stroke="#A855F7" stroke-width="2.5"/>
<text x="100" y="96.8" font-size="12.5" letter-spacing="1.5" fill="#C084FC" opacity=".55" ${FONT}>BOLTX</text>
<text x="100" y="95.5" font-size="12.5" letter-spacing="1.5" fill="#0F0722" ${FONT}>BOLTX</text>
${star(36, 56, 8)}${star(166, 54, 7)}`)

const trophy = svg(`
<path d="M60 62H40c0 30 12 38 28 40M140 62h20c0 30-12 38-28 40" fill="none" stroke="url(#m)" stroke-width="7" stroke-linecap="round" filter="url(#g)"/>
<path d="M58 40h84v50c0 28-18 44-42 44S58 118 58 90Z" fill="url(#p)" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" filter="url(#g)"/>
<rect x="91" y="134" width="18" height="20" fill="url(#d)" stroke="url(#m)" stroke-width="2"/>
<rect x="66" y="154" width="68" height="16" rx="5" fill="url(#d)" stroke="url(#m)" stroke-width="3.5"/>
<path d="M108 52 82 96h17l-7 30 28-46h-17l5-28Z" fill="#FAE8FF" stroke="#D946EF" stroke-width="2" stroke-linejoin="round" filter="url(#g)"/>
${star(34, 44, 9)}${star(168, 40, 7)}${star(162, 140, 6)}`)

// [key, Arabic text, burst emoji, sound, art]
export const STICKERS = [
  { key: 'bolt', t: 'بولتكساية', e: '⚡', sfx: 'laser', art: boltBadge },
  { key: 'fc', t: 'ملك الـ FC', e: '👑', sfx: 'coin', art: crown },
  { key: 'hours', t: 'تحدي الـ 200 ساعة ستريم', e: '🔥', sfx: 'drop', art: hours },
  { key: 'lead', t: 'القيادة', e: '💜', sfx: 'powerup', art: lead },
  { key: 'gg', t: 'GG يا وحش', e: '🎮', sfx: 'pop', art: pad },
  { key: 'gold', t: 'الطريق للكرة الذهبية', e: '🏆', sfx: 'fanfare', art: trophy },
]
