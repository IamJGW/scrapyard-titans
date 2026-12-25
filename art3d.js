// Scrapyard Titans: the 3D pictures in art3d/, which Blender renders (tools/make_art.sh). art3d/list.js names the
// pictures that exist. A Titan with no picture, or one that fails to load, is drawn flat by art.js instead; an icon
// that is missing shows its emoji. So the game still runs with the art3d/ folder empty.
import { ART } from './art3d/list.js';
import { titanSvg, bossSvg } from './art.js';

const HAVE = new Set(ART);
export const hasPic = name => HAVE.has(name);
const url = name => `art3d/${name}.webp`;
const slug = s => s.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/^-+|-+$/g, '');

// A Titan. t: { id, type, rarity, parts }; opts: { mk2, bg } as for titanSvg.
export function titanPic(t, opts = {}) {
  const name = `t-${t.id}${opts.mk2 ? '-mk2' : ''}`;
  if (!HAVE.has(name)) return titanSvg(t, opts);
  return `<img class="robot p3" src="${url(name)}" alt="" draggable="false" data-fb="t" data-id="${t.id}"${opts.mk2 ? ' data-mk2="1"' : ''}${opts.bg ? ' data-bg="1"' : ''}>`;
}
export function bossPic(name, type) {
  const file = 'boss-' + slug(name);
  if (!HAVE.has(file)) return bossSvg(name, type);
  return `<img class="robot p3" src="${url(file)}" alt="" draggable="false" data-fb="b" data-name="${name.replace(/"/g, '&quot;')}" data-type="${type}">`;
}
// What to put in place of a Titan picture that failed to load (ui.js calls this from one page-wide error listener).
export function flatFallback(img, titans) {
  const d = img.dataset || {};
  if (d.fb === 't' && titans[d.id]) return titanSvg(titans[d.id], { mk2: !!d.mk2, bg: !!d.bg });
  if (d.fb === 'b') return bossSvg(d.name, d.type);
  return '';
}

// Emoji the game writes in its text, and the icon each becomes.
const ICONS = [['🔋', 'energy'], ['💪', 'stamina'], ['🪙', 'coin'], ['🔩', 'scrap'], ['✊', 'brute'], ['⚙️', 'brain'], ['⚡', 'bolt'],
  ['⚔️', 'attack'], ['🛡️', 'defense'], ['📦', 'crate'], ['🏠', 'yard'], ['⛏', 'missions'], ['🤖', 'titans']];
const bare = e => e.replace(/\uFE0F/g, '');
const BY = Object.fromEntries(ICONS.filter(([, n]) => HAVE.has('i-' + n)).map(([e, n]) => [bare(e), n]));
const RE = new RegExp(Object.keys(BY).map(e => e + '\\uFE0F?').join('|') || '$^', 'gu');
export const iconUrl = name => url('i-' + name);
// Swap those emoji for their pictures in a piece of HTML. Call it once, on the finished HTML, never on its own output.
export function icons(html) {
  return String(html).replace(RE, m => `<img class="ic ic-${BY[bare(m)]}" src="${url('i-' + BY[bare(m)])}" alt="${m}" draggable="false" onerror="this.replaceWith(this.alt)">`);
}
export const BG_YARD = HAVE.has('bg-yard') ? url('bg-yard') : '';
