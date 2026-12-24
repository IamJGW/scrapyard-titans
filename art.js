// Scrapyard Titans: robots drawn in code from a parts library. A Titan is five part ids (head, torso, arms, legs,
// accent) from the cards workbook. Type sets the paint colour; rarity sets the metal finish; Mk II bolts on extras.
// Canvas: 120 x 140. Legs hang from y=100, the torso sits at 34..86 x 56..102, the head sits on y=56, arms hang off
// the shoulders at y=62 (drawn on the left and mirrored).

export const TYPE_PAINT = { Brute: '#d4462c', Brain: '#3b7ddd', Bolt: '#f0b81e' };
export const TYPE_ICON = { Brute: '✊', Brain: '⚙️', Bolt: '⚡' };

// metal stops (light, mid, dark) and how the paint is treated
export const FINISH = {
  Rust: { stops: ['#b0714a', '#7d4426', '#4f2a17'], paintMix: 0.5, paintTo: '#8a4520', label: 'Rust', frame: '#8a5233' },
  Iron: { stops: ['#8d9298', '#62676e', '#3d4045'], paintMix: 0.2, label: 'Iron', frame: '#5c6168' },
  Steel: { stops: ['#dde3e8', '#a4adb6', '#6c757e'], paintMix: 0.05, label: 'Steel', frame: '#9aa5b0' },
  Chrome: { stops: ['#ffffff', '#b9c4cd', '#5f6b75'], paintMix: 0, label: 'Chrome', frame: '#d7e1ea' },
  Gold: { stops: ['#fff3b0', '#e0ac1f', '#8c6206'], paintMix: 0, label: 'Gold', frame: '#e3b23c' },
  Prism: { stops: ['#ff8ad8', '#8affef', '#ffe66b'], paintMix: 0, label: 'Prism', frame: '#c58cff' },
};

function mix(hex, toward, t) {
  const a = parseInt(hex.slice(1), 16), b = parseInt(toward.slice(1), 16);
  const ch = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
  return '#' + [16, 8, 0].map(s => ch(s).toString(16).padStart(2, '0')).join('');
}

let uid = 0;

// p: { M (metal fill url), D (dark line), P (paint), L (light), E (eye colour) }
const HEADS = {
  h01: p => `<path d="M42 56 L46 24 H74 L78 56 Z" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="44" y="20" width="32" height="6" rx="2" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><rect x="49" y="36" width="22" height="7" rx="3" fill="${p.D}"/><circle cx="54" cy="39.5" r="2.5" fill="${p.E}"/><circle cx="66" cy="39.5" r="2.5" fill="${p.E}"/>`,
  h02: p => `<path d="M40 56 Q40 22 60 22 Q80 22 80 56 Z" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M46 44 H74" stroke="${p.D}" stroke-width="7" stroke-linecap="round"/><path d="M48 44 H72" stroke="${p.E}" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="20" r="3" fill="${p.M}" stroke="${p.D}" stroke-width="1.5"/>`,
  h03: p => `<rect x="40" y="24" width="40" height="32" rx="3" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="45" y="29" width="12" height="9" fill="${p.D}"/><rect x="63" y="29" width="12" height="9" fill="${p.D}"/><rect x="48" y="31" width="6" height="5" fill="${p.E}"/><rect x="66" y="31" width="6" height="5" fill="${p.E}"/><path d="M46 44 V52 M51 44 V52 M56 44 V52 M61 44 V52 M66 44 V52 M71 44 V52" stroke="${p.D}" stroke-width="2"/><rect x="40" y="24" width="40" height="5" fill="${p.P}"/>`,
  h04: p => `<rect x="56" y="34" width="8" height="22" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><circle cx="60" cy="28" r="13" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><circle cx="60" cy="28" r="7" fill="${p.D}"/><circle cx="60" cy="28" r="4" fill="${p.E}"/><circle cx="58" cy="26" r="1.5" fill="#fff"/>`,
  h05: p => `<rect x="42" y="30" width="36" height="26" rx="8" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><circle cx="51" cy="42" r="7" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><circle cx="69" cy="42" r="7" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><circle cx="51" cy="42" r="4" fill="${p.E}"/><circle cx="69" cy="42" r="4" fill="${p.E}"/><path d="M44 34 L38 28 M76 34 L82 28" stroke="${p.D}" stroke-width="2"/>`,
  h06: p => `<rect x="41" y="30" width="38" height="26" rx="4" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><circle cx="52" cy="43" r="6" fill="${p.D}"/><circle cx="52" cy="43" r="3" fill="${p.E}"/><path d="M62 38 H74 M62 43 H74 M62 48 H74" stroke="${p.D}" stroke-width="2"/><path d="M48 30 L40 12 M72 30 L82 14" stroke="${p.D}" stroke-width="2"/><circle cx="40" cy="12" r="3" fill="${p.P}"/><circle cx="82" cy="14" r="3" fill="${p.P}"/>`,
  h07: p => `<path d="M40 56 V30 Q40 22 50 22 H70 Q80 22 80 30 V56 Z" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><rect x="44" y="34" width="32" height="10" rx="2" fill="${p.D}"/><rect x="47" y="37" width="26" height="4" fill="${p.E}" opacity="0.9"/><path d="M44 48 H76" stroke="${p.D}" stroke-width="2"/><circle cx="40" cy="40" r="3" fill="${p.M}" stroke="${p.D}"/><circle cx="80" cy="40" r="3" fill="${p.M}" stroke="${p.D}"/>`,
  h08: p => `<rect x="46" y="48" width="28" height="8" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><circle cx="60" cy="34" r="17" fill="#cfefff" fill-opacity="0.35" stroke="${p.D}" stroke-width="2"/><path d="M50 36 Q52 26 60 28 Q68 24 70 34 Q72 42 62 42 Q52 44 50 36 Z" fill="${p.P}" opacity="0.85"/><path d="M54 34 Q58 31 60 35 Q63 31 66 34" stroke="${p.D}" fill="none" stroke-width="1.5"/><path d="M50 24 Q54 20 58 21" stroke="#fff" stroke-width="2" fill="none" opacity="0.8"/>`,
  h09: p => `<path d="M42 56 V34 Q60 20 78 34 V56 Z" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><path d="M46 31 L44 18 L52 27 M56 25 L60 12 L64 25 M68 27 L76 18 L74 31" fill="${p.P}" stroke="${p.D}" stroke-width="2" stroke-linejoin="round"/><path d="M46 42 L56 46 M74 42 L64 46" stroke="${p.D}" stroke-width="4" stroke-linecap="round"/><circle cx="53" cy="46" r="2.5" fill="${p.E}"/><circle cx="67" cy="46" r="2.5" fill="${p.E}"/>`,
  h10: p => `<rect x="54" y="42" width="12" height="14" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><path d="M38 26 Q60 54 82 26 Z" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M60 38 L60 18" stroke="${p.D}" stroke-width="2"/><circle cx="60" cy="16" r="3" fill="${p.E}"/><circle cx="60" cy="46" r="3" fill="${p.E}"/>`,
};

const TORSOS = {
  t01: p => `<rect x="36" y="56" width="48" height="46" rx="6" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M36 66 H84 M36 92 H84" stroke="${p.M}" stroke-width="5"/><path d="M36 66 H84 M36 92 H84" stroke="${p.D}" stroke-width="1" opacity="0.6"/>`,
  t02: p => `<rect x="36" y="54" width="48" height="50" rx="5" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="40" y="58" width="40" height="15" rx="2" fill="${p.P}"/><rect x="40" y="76" width="40" height="24" rx="2" fill="${p.P}"/><rect x="74" y="62" width="3" height="8" fill="${p.D}"/><rect x="74" y="80" width="3" height="12" fill="${p.D}"/>`,
  t03: p => `<ellipse cx="60" cy="79" rx="25" ry="24" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><circle cx="60" cy="80" r="10" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><path d="M60 72 V80 L66 84" stroke="${p.D}" stroke-width="2" fill="none"/><circle cx="42" cy="70" r="2" fill="${p.D}"/><circle cx="78" cy="70" r="2" fill="${p.D}"/><circle cx="42" cy="90" r="2" fill="${p.D}"/><circle cx="78" cy="90" r="2" fill="${p.D}"/>`,
  t04: p => `<rect x="34" y="56" width="52" height="44" rx="6" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><rect x="39" y="61" width="32" height="26" rx="5" fill="${p.D}"/><rect x="42" y="64" width="26" height="20" rx="4" fill="${p.E}" opacity="0.35"/><path d="M45 74 L50 69 L55 77 L60 70 L65 75" stroke="${p.E}" stroke-width="2" fill="none"/><circle cx="78" cy="66" r="3" fill="${p.M}" stroke="${p.D}"/><circle cx="78" cy="76" r="3" fill="${p.M}" stroke="${p.D}"/><rect x="40" y="90" width="40" height="4" fill="${p.M}"/>`,
  t05: p => `<rect x="35" y="55" width="50" height="48" rx="4" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="35" y="55" width="50" height="10" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><circle cx="60" cy="84" r="14" fill="${p.D}"/><circle cx="60" cy="84" r="10" fill="${p.E}" opacity="0.4"/><path d="M52 86 Q60 78 68 86" stroke="#fff" stroke-width="2" fill="none" opacity="0.6"/><circle cx="42" cy="60" r="2" fill="${p.D}"/>`,
  t06: p => `<rect x="38" y="58" width="44" height="44" rx="3" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><rect x="50" y="52" width="8" height="6" fill="${p.M}" stroke="${p.D}"/><rect x="62" y="52" width="8" height="6" fill="${p.M}" stroke="${p.D}"/><rect x="38" y="70" width="44" height="18" fill="${p.M}"/><path d="M56 74 H64 M60 70 V78" stroke="${p.D}" stroke-width="3"/><path d="M56 84 H64" stroke="${p.D}" stroke-width="3"/>`,
  t07: p => `<path d="M34 60 H86 V96 L78 104 H42 L34 96 Z" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="40" y="64" width="40" height="12" fill="${p.P}"/><circle cx="46" cy="88" r="5" fill="${p.D}"/><circle cx="60" cy="88" r="5" fill="${p.D}"/><circle cx="74" cy="88" r="5" fill="${p.D}"/><path d="M40 70 H80" stroke="${p.D}" stroke-width="1.5"/>`,
  t08: p => `<path d="M38 102 V70 Q38 54 60 54 Q82 54 82 70 V102 Z" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><rect x="48" y="72" width="24" height="4" rx="2" fill="${p.D}"/><path d="M82 66 H90 V58 H96" stroke="${p.D}" stroke-width="2" fill="none"/><rect x="90" y="54" width="8" height="6" fill="${p.E}"/><rect x="40" y="92" width="40" height="5" fill="${p.M}"/>`,
  t09: p => `<path d="M38 102 V60 L44 54 H76 L82 60 V102 Z" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><rect x="43" y="59" width="34" height="22" rx="2" fill="${p.D}"/><rect x="46" y="62" width="28" height="16" fill="${p.E}" opacity="0.5"/><circle cx="52" cy="90" r="4" fill="${p.M}" stroke="${p.D}"/><circle cx="66" cy="88" r="3" fill="#e64"/><circle cx="72" cy="92" r="3" fill="#4be"/>`,
  t10: p => `<rect x="35" y="56" width="50" height="46" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M35 56 L85 102 M85 56 L35 102" stroke="${p.M}" stroke-width="5"/><rect x="35" y="56" width="50" height="46" fill="none" stroke="${p.M}" stroke-width="4"/><circle cx="39" cy="60" r="2" fill="${p.D}"/><circle cx="81" cy="60" r="2" fill="${p.D}"/><circle cx="39" cy="98" r="2" fill="${p.D}"/><circle cx="81" cy="98" r="2" fill="${p.D}"/>`,
};

// Arms: draw the left one (x 12..38); it is mirrored for the right.
const ARMS = {
  a01: p => `<path d="M36 64 H26 V92" stroke="${p.M}" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M36 64 H26 V92" stroke="${p.D}" stroke-width="1.5" fill="none" opacity="0.5"/><rect x="20" y="90" width="12" height="10" rx="2" fill="${p.P}" stroke="${p.D}" stroke-width="2"/>`,
  a02: p => `<rect x="18" y="60" width="18" height="10" rx="3" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M24 70 V90" stroke="${p.M}" stroke-width="6"/><path d="M24 90 Q14 96 22 104 M24 90 Q34 96 26 104" stroke="${p.D}" stroke-width="3" fill="none"/>`,
  a03: p => `<rect x="22" y="60" width="14" height="22" rx="5" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="14" y="82" width="22" height="20" rx="6" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M18 88 H32 M18 94 H32" stroke="${p.D}" stroke-width="1.5"/>`,
  a04: p => `<path d="M36 64 L30 66 L36 70 L28 73 L36 77 L27 80 L34 84 L26 88" stroke="${p.M}" stroke-width="3" fill="none"/><circle cx="25" cy="92" r="6" fill="${p.P}" stroke="${p.D}" stroke-width="2"/>`,
  a05: p => `<rect x="26" y="60" width="10" height="28" rx="3" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M31 88 V98" stroke="${p.M}" stroke-width="5"/><path d="M24 104 A7 7 0 1 1 38 104 L34 100 H28 Z" fill="${p.M}" stroke="${p.D}" stroke-width="2"/>`,
  a06: p => `<path d="M36 64 Q20 70 30 78 Q40 86 24 92" stroke="${p.P}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M36 64 Q20 70 30 78 Q40 86 24 92" stroke="${p.D}" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/><path d="M24 92 L18 98 L23 99 L17 106" stroke="${p.E}" stroke-width="2" fill="none"/>`,
  a07: p => `<rect x="24" y="60" width="12" height="20" rx="3" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><path d="M24 80 H36 L30 104 Z" fill="${p.P}" stroke="${p.D}" stroke-width="2"/><path d="M26 86 L34 88 M27 92 L33 94 M28 98 L32 99" stroke="${p.D}" stroke-width="1.5"/>`,
  a08: p => `<path d="M36 64 C18 64 30 90 18 96" stroke="${p.D}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M36 64 C18 64 30 90 18 96" stroke="${p.P}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="12" y="94" width="12" height="8" rx="2" fill="${p.M}" stroke="${p.D}" stroke-width="1.5"/>`,
};

const LEGS = {
  l01: p => `<rect x="34" y="104" width="52" height="24" rx="12" fill="${p.D}"/><rect x="37" y="107" width="46" height="18" rx="9" fill="${p.M}"/><circle cx="46" cy="116" r="5" fill="${p.D}"/><circle cx="60" cy="116" r="5" fill="${p.D}"/><circle cx="74" cy="116" r="5" fill="${p.D}"/>`,
  l02: p => `<path d="M48 100 V130 M72 100 V130" stroke="${p.M}" stroke-width="7"/><path d="M48 100 V130 M72 100 V130" stroke="${p.D}" stroke-width="1.5" opacity="0.5"/><rect x="40" y="128" width="16" height="6" rx="2" fill="${p.P}" stroke="${p.D}" stroke-width="1.5"/><rect x="64" y="128" width="16" height="6" rx="2" fill="${p.P}" stroke="${p.D}" stroke-width="1.5"/>`,
  l03: p => `<path d="M56 100 V112 M64 100 V112" stroke="${p.M}" stroke-width="4"/><circle cx="60" cy="122" r="13" fill="${p.D}"/><circle cx="60" cy="122" r="7" fill="${p.M}"/><circle cx="60" cy="122" r="2" fill="${p.D}"/>`,
  l04: p => `<path d="M48 100 L42 104 L52 108 L42 112 L52 116 L42 120 L50 124 M72 100 L78 104 L68 108 L78 112 L68 116 L78 120 L70 124" stroke="${p.M}" stroke-width="3" fill="none"/><ellipse cx="46" cy="128" rx="10" ry="4" fill="${p.P}" stroke="${p.D}" stroke-width="1.5"/><ellipse cx="74" cy="128" rx="10" ry="4" fill="${p.P}" stroke="${p.D}" stroke-width="1.5"/>`,
  l05: p => `<rect x="36" y="102" width="48" height="10" fill="${p.M}" stroke="${p.D}" stroke-width="1.5"/><path d="M42 112 V122 M78 112 V122" stroke="${p.M}" stroke-width="3"/><circle cx="42" cy="126" r="6" fill="${p.D}"/><circle cx="78" cy="126" r="6" fill="${p.D}"/><circle cx="42" cy="126" r="2" fill="${p.P}"/><circle cx="78" cy="126" r="2" fill="${p.P}"/>`,
  l06: p => `<rect x="40" y="100" width="14" height="20" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="66" y="100" width="14" height="20" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><path d="M36 134 V122 Q36 118 42 118 H56 V134 Z M64 134 V118 H78 Q84 118 84 122 V134 Z" fill="${p.P}" stroke="${p.D}" stroke-width="2"/>`,
  l07: p => `<path d="M44 102 L28 112 L22 132 M50 104 L40 118 L38 134 M70 104 L80 118 L82 134 M76 102 L92 112 L98 132" stroke="${p.M}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M44 102 L28 112 M76 102 L92 112" stroke="${p.P}" stroke-width="2"/>`,
  l08: p => `<path d="M42 100 H78 L72 112 H48 Z" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><path d="M50 112 Q54 126 48 136 M60 112 Q64 128 60 138 M70 112 Q74 126 72 136" stroke="${p.E}" stroke-width="3" fill="none" opacity="0.8"/><path d="M52 112 L60 130 L68 112" fill="${p.E}" opacity="0.35"/>`,
};

const ACCENTS = {
  x01: p => `<rect x="80" y="38" width="8" height="22" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><circle cx="84" cy="32" r="4" fill="#9aa" opacity="0.6"/><circle cx="88" cy="24" r="5" fill="#bcc" opacity="0.45"/>`,
  x02: p => `<path d="M64 62 L54 80 H62 L56 96 L70 74 H62 L68 62 Z" fill="${p.E}" stroke="${p.D}" stroke-width="1.5"/>`,
  x03: p => `<circle cx="72" cy="90" r="7" fill="none" stroke="${p.D}" stroke-width="3" stroke-dasharray="3 2"/><circle cx="72" cy="90" r="3" fill="${p.M}"/><circle cx="48" cy="66" r="5" fill="none" stroke="${p.D}" stroke-width="2.5" stroke-dasharray="2 2"/>`,
  x04: p => `<path d="M44 66 L56 80 M46 70 L42 72 M50 74 L46 76 M54 78 L50 80" stroke="${p.D}" stroke-width="2"/>`,
  x05: p => `<path d="M38 94 L44 100 M44 94 L50 100 M50 94 L56 100 M56 94 L62 100 M62 94 L68 100 M68 94 L74 100 M74 94 L80 100" stroke="#111" stroke-width="3"/><rect x="38" y="94" width="44" height="6" fill="#f5c400" opacity="0.55"/>`,
  x06: p => `<path d="M60 22 V12" stroke="${p.D}" stroke-width="2"/><circle cx="60" cy="8" r="6" fill="#fff6a0" stroke="${p.D}" stroke-width="1.5"/><path d="M52 2 L49 -1 M68 2 L71 -1 M60 0 V-3" stroke="#fff6a0" stroke-width="2"/>`,
  x07: p => `<rect x="70" y="84" width="8" height="12" fill="#eee" stroke="${p.D}" stroke-width="1.5"/><rect x="71" y="78" width="6" height="6" fill="${p.M}" stroke="${p.D}"/><path d="M74 96 V100" stroke="${p.D}" stroke-width="2"/>`,
  x08: p => `<path d="M40 60 Q60 74 80 60" stroke="${p.M}" stroke-width="3" fill="none" stroke-dasharray="5 2"/><path d="M40 60 Q60 74 80 60" stroke="${p.D}" stroke-width="1" fill="none" stroke-dasharray="5 2"/>`,
  x09: p => `<path d="M40 34 Q30 30 28 20 Q36 26 42 28 Z M80 34 Q90 30 92 20 Q84 26 78 28 Z" fill="#eee" stroke="${p.D}" stroke-width="1.5"/>`,
  x10: p => `<path d="M84 102 V44" stroke="${p.D}" stroke-width="2"/><path d="M84 44 H100 L96 50 L100 56 H84 Z" fill="${p.P}" stroke="${p.D}" stroke-width="1.5"/>`,
};

export const PART_DRAWINGS = { head: HEADS, torso: TORSOS, arms: ARMS, legs: LEGS, accent: ACCENTS };

function hashStr(s) { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }

// Rust patches and dents, placed on the body by a hash of the Titan id so each Rust Titan rusts its own way.
function rustOverlay(id, D) {
  const spots = [[48, 70], [72, 92], [56, 38], [44, 112], [74, 64], [66, 120]];
  let h = hashStr(id), out = '';
  for (let i = 0; i < 5; i++) {
    const [x, y] = spots[(h + i * 3) % spots.length];
    const r = 3 + (h >> (i * 3)) % 4;
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#a0521d" opacity="0.75"/><circle cx="${x + 2}" cy="${y - 1}" r="${r / 2}" fill="#6b3410" opacity="0.7"/>`;
  }
  out += `<path d="M66 70 q3 2 6 0 M44 88 q3 -2 6 0" stroke="${D}" stroke-width="1.5" fill="none" opacity="0.7"/>`;
  return out;
}

// Mk II: shoulder armour, a second exhaust, a chevron badge and a glow. Drawn on top so it reads at a glance.
function mk2Extras(p) {
  return `<path d="M30 56 Q36 48 46 54 L42 66 L28 64 Z" fill="${p.M}" stroke="${p.D}" stroke-width="2"/>` +
    `<path d="M90 56 Q84 48 74 54 L78 66 L92 64 Z" fill="${p.M}" stroke="${p.D}" stroke-width="2"/>` +
    `<path d="M33 58 L42 58 M78 58 L87 58" stroke="${p.P}" stroke-width="2"/>` +
    `<path d="M50 96 L60 90 L70 96 M50 101 L60 95 L70 101" stroke="#fff" stroke-width="2.5" fill="none" stroke-linejoin="round"/>` +
    `<path d="M50 96 L60 90 L70 96 M50 101 L60 95 L70 101" stroke="${p.D}" stroke-width="0.8" fill="none"/>`;
}
function mk2Back(p) {
  return `<rect x="30" y="34" width="7" height="24" fill="${p.M}" stroke="${p.D}" stroke-width="2"/><rect x="83" y="34" width="7" height="24" fill="${p.M}" stroke="${p.D}" stroke-width="2"/>` +
    `<circle cx="33" cy="28" r="4" fill="#ffb347" opacity="0.8"/><circle cx="86" cy="28" r="4" fill="#ffb347" opacity="0.8"/>`;
}

// Draw a robot. t: { id, type, rarity, parts }.  opts: { mk2, bg (true for a card background), title }
export function titanSvg(t, opts = {}) {
  const n = ++uid;
  const f = FINISH[t.rarity] || FINISH.Iron;
  const paint = mix(TYPE_PAINT[t.type] || '#888888', f.paintTo || '#6b5a4a', f.paintMix);
  const gid = `m${n}`;
  const D = t.rarity === 'Gold' ? '#5a3d00' : '#1d1f22';
  const p = { M: `url(#${gid})`, D, P: paint, E: opts.mk2 ? '#7dfcff' : (t.type === 'Bolt' ? '#fff27a' : t.type === 'Brain' ? '#8ff0ff' : '#ffd36b') };
  const parts = t.parts || {};
  const get = (slot) => (PART_DRAWINGS[slot][parts[slot]] || Object.values(PART_DRAWINGS[slot])[0])(p);
  const prism = t.rarity === 'Prism';
  let defs = `<linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">` +
    f.stops.map((c, i) => `<stop offset="${i / (f.stops.length - 1)}" stop-color="${c}"/>`).join('') +
    (prism ? `<animateTransform attributeName="gradientTransform" type="rotate" from="0 .5 .5" to="360 .5 .5" dur="6s" repeatCount="indefinite"/>` : '') +
    `</linearGradient>`;
  if (t.rarity === 'Steel') defs += `<pattern id="b${n}" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1 H4" stroke="#fff" stroke-width="0.6" opacity="0.35"/></pattern>`;
  let bg = '';
  if (opts.bg) {
    const glow = opts.mk2 ? '#7dfcff' : f.stops[1];
    defs += `<radialGradient id="g${n}" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${glow}" stop-opacity="${opts.mk2 ? 0.55 : 0.35}"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>`;
    bg = `<rect x="-10" y="-10" width="140" height="160" fill="url(#g${n})"/>`;
  }
  const arm = get('arms');
  let body = (opts.mk2 ? mk2Back(p) : '') + get('legs') + arm + `<g transform="translate(120 0) scale(-1 1)">${arm}</g>` + get('torso') + get('head') + get('accent');
  if (t.rarity === 'Rust') body += rustOverlay(t.id || '', D);
  if (t.rarity === 'Steel') body += `<rect x="34" y="54" width="52" height="50" fill="url(#b${n})" pointer-events="none"/>`;
  if (t.rarity === 'Chrome' || t.rarity === 'Gold' || prism) body += `<path d="M40 60 L52 60 L40 84 Z" fill="#fff" opacity="0.45"/><path d="M46 26 L54 26 L46 40 Z" fill="#fff" opacity="0.5"/>`;
  if (prism) body += `<g fill="#fff"><path d="M24 30 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 Z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" repeatCount="indefinite"/></path><path d="M94 80 l1.5 -4 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 Z"><animate attributeName="opacity" values="1;0;1" dur="2.2s" repeatCount="indefinite"/></path></g>`;
  if (opts.mk2) body += mk2Extras(p);
  const title = opts.title ? `<title>${opts.title}</title>` : '';
  return `<svg viewBox="0 -6 120 146" xmlns="http://www.w3.org/2000/svg" role="img" class="robot">${title}<defs>${defs}</defs>${bg}${body}</svg>`;
}

// A boss: a big rusted machine, its parts picked from its name.
export function bossSvg(name, type) {
  const h = hashStr(name);
  const pickFrom = o => Object.keys(o)[h % Object.keys(o).length];
  const parts = { head: pickFrom(HEADS), torso: pickFrom(TORSOS), arms: Object.keys(ARMS)[(h >> 3) % 8], legs: Object.keys(LEGS)[(h >> 5) % 8], accent: 'x09' };
  return titanSvg({ id: name, type, rarity: 'Rust', parts }, { mk2: true, bg: true, title: name });
}
