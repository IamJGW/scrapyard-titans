// Scrapyard Titans: the phone screens. Rules live in game.js; this file draws them and handles taps.
import * as G from './game.js';
import { TYPE_ICON, FINISH } from './art.js';
import { titanPic, bossPic, icons, flatFallback } from './art3d.js';
import { FX } from './fx.js';

const C = G.C, S = C.settings, T = G.TITAN;
const KEY = 'scrapyard.v1';
const $ = sel => document.querySelector(sel);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = n => (n >= 100000 ? Math.round(n / 1000) + 'k' : n >= 10000 ? (n / 1000).toFixed(1) + 'k' : String(Math.round(n)));
const now = () => Date.now() + (window.__skew || 0);

let st = load();
let ui = { tab: 'home', area: null, titansTab: 'decks', deckKind: 'attack', sort: 'power', filter: 'all', base: null, fodder: [], picking: null };

// ------------------------------------------------------------------------------------------------------------- save
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s && s.v === G.SAVE_VERSION) return G.migrate(s); }
  } catch (e) { /* private mode or a broken save: start fresh */ }
  return null;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage full or blocked */ } }

// ------------------------------------------------------------------------------------------------------------ pieces
function timeLeft(ms) {
  const s = Math.ceil(ms / 1000);
  if (s >= 3600) return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function cardHtml(c, opts = {}) {
  const t = T[c.id], s = G.stats(c);
  const cls = ['card', 'r-' + t.rarity, 't-' + t.type, c.mk2 ? 'mk2' : '', opts.sel ? 'sel' : '', opts.dim ? 'dim' : '', opts.small ? 'small' : ''].join(' ');
  const tag = opts.tag ? `<b class="tag">${esc(opts.tag)}</b>` : '';
  const pips = '<i></i>'.repeat(C.rarityOrder.indexOf(t.rarity) + 1);
  return `<div class="${cls}" ${opts.act ? `data-act="${opts.act}" data-uid="${c.uid}"` : ''}>
    <div class="art">${titanPic(t, { mk2: c.mk2, bg: true })}<span class="ty">${TYPE_ICON[t.type]}</span><span class="cost">¢${s.cost}</span></div>${tag}
    <div class="cname">${esc(t.name)}${c.mk2 ? ' <i>Mk II</i>' : ''}</div>
    <div class="pips">${pips}</div>
    <div class="cstats">${opts.only !== 'defense' ? `<span>⚔️${fmt(s.attack)}</span>` : ''}${opts.only !== 'attack' ? `<span>🛡️${fmt(s.defense)}</span>` : ''}</div>
    <div class="clv"><i style="width:${Math.round(100 * c.level / s.maxLevel)}%"></i><span>Lv ${c.level}/${s.maxLevel}${opts.only ? '' : ' · ' + t.rarity}</span></div>
  </div>`;
}

function rivalCard(id, level, mk2) { return cardHtml({ uid: 0, id, level, mk2 }, { small: true }); }

// The top bar is built once, then only its numbers change each second (so its pictures are never redrawn).
function bar() {
  const el = $('#bar');
  if (!st) { el.innerHTML = ''; return; }
  const t = now();
  const eNext = G.nextIn(st, 'energy', t), sNext = G.nextIn(st, 'stamina', t);
  const pct = (a, b) => Math.min(100, Math.round(100 * a / b)) + '%';
  const text = { lv: String(st.level), pts: st.points ? '+' + st.points : '', en: `${st.energy}/${st.energyMax}`, enT: eNext ? '+1 in ' + timeLeft(eNext) : 'full',
    sta: `${st.stamina}/${st.staminaMax}`, staT: sNext ? '+1 in ' + timeLeft(sNext) : 'full', coins: fmt(st.coins), scrap: String(st.scrap) };
  const wide = { xp: pct(st.xp, G.xpToNext(st.level)), enB: pct(st.energy, st.energyMax), staB: pct(st.stamina, st.staminaMax) };
  const find = k => (el.querySelector ? el.querySelector(`[data-b="${k}"]`) : null);
  if (!find('lv') || !!find('fast') !== !!st.fast) {
    el.innerHTML = icons(`
    <div class="lv" data-act="levelup"><b data-b="lv">${text.lv}</b><em data-b="pts">${text.pts}</em><small>Level</small><div class="xp"><i data-b="xp" style="width:${wide.xp}"></i></div></div>
    <div class="res en">🔋<div><b data-b="en">${text.en}</b><small data-b="enT">${text.enT}</small><div class="meter"><i data-b="enB" style="width:${wide.enB}"></i></div></div></div>
    <div class="res sta">💪<div><b data-b="sta">${text.sta}</b><small data-b="staT">${text.staT}</small><div class="meter"><i data-b="staB" style="width:${wide.staB}"></i></div></div></div>
    <div class="res money"><span>🪙<b data-b="coins">${text.coins}</b></span><span>🔩<b data-b="scrap">${text.scrap}</b></span></div>
    ${st.fast ? '<div class="fast" data-b="fast">FAST CLOCK</div>' : ''}`);
    return;
  }
  for (const k in text) { const n = find(k); if (n && n.textContent !== text[k]) n.textContent = text[k]; }
  for (const k in wide) { const n = find(k); if (n && n.style.width !== wide[k]) n.style.width = wide[k]; }
}

function toast(msg) {
  const el = $('#toast');
  el.innerHTML = icons(msg); el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 2200);
}

function modal(html, cls = '') {
  const m = $('#modal');
  m.innerHTML = `<div class="sheet ${cls}">${icons(html)}</div>`;
  m.hidden = false;
}
function closeModal() {
  $('#modal').hidden = true; $('#modal').innerHTML = ''; clashSkip = null;
  if (pendingUps.length) setTimeout(() => { if ($('#modal').hidden) showLevelUp(); }, 150);
}

// A level-up note waits for any card reveal or battle result that is on screen, so it never covers them.
let pendingUps = [];
function levelUpNote(ups) {
  if (!ups || !ups.length) return;
  pendingUps = pendingUps.concat(ups);
  setTimeout(() => { if ($('#modal').hidden) showLevelUp(); }, 400);
}
function showLevelUp() {
  const ups = pendingUps; pendingUps = [];
  if (!ups.length || !st) return;
  modal(`<h2>Level ${st.level}!</h2><p>Energy and stamina are full again, and you got ${S.scrap_per_level * ups.length} scrap tokens.</p>
    <p>Your deck cost cap is now <b>${G.costCap(st)}</b>.</p>${pointsHtml()}<button class="big" data-act="close">Back to work</button>`, 'levelup');
  setTimeout(() => FX.levelUp(document.querySelector('.sheet.levelup h2')), 150);
}
function pointsHtml() {
  if (!st.points) return '';
  return `<div class="points"><p>You have <b>${st.points}</b> point${st.points > 1 ? 's' : ''} to spend:</p>
    <button data-act="point" data-what="energy">+1 max energy 🔋 (${st.energyMax})</button>
    <button data-act="point" data-what="stamina">+1 max stamina 💪 (${st.staminaMax})</button></div>`;
}

function revealCard(c, isNew, title) {
  const t = T[c.id];
  modal(`<div class="reveal r-${t.rarity}"><p class="kicker">${esc(title)}</p>${cardHtml(c)}
    <p class="line">“${esc(t.line)}”</p>${isNew ? '<p class="new">New Titan for your collection!</p>' : ''}
    <button class="big" data-act="close">Nice</button></div>`, 'pop');
  setTimeout(() => FX.reveal(document.querySelector('.reveal .card'), t.rarity), 260); // as the card flip lands
}

// ------------------------------------------------------------------------------------------------------------ screens
const screens = {};

screens.home = () => {
  const lead = G.card(st, st.attackDeck[0]);
  const t = now();
  const L = G.nextLogin(st), ready = G.loginReady(st, t);
  const track = C.login.map((d, i) => {
    const idx = st.login.count % C.login.length;
    const done = i < idx || (!ready && i === idx - 1);
    const cls = i < idx ? 'done' : i === idx && ready ? 'today' : '';
    const icon = d.reward === 'coins' ? '🪙' : d.reward === 'scrap' ? '🔩' : (T[d.titan] ? FINISH[T[d.titan].rarity].label : '?');
    return `<div class="day ${cls}"><small>Day ${d.day}</small><b>${d.reward === 'titan' ? '🤖' : icon}</b><small>${d.reward === 'titan' ? icon : fmt(d.amount)}</small></div>`;
  }).join('');
  const unseen = st.defense.log.filter(e => !e.seen);
  const ready2 = G.mk2Ready(st);
  const area = C.areas.filter(a => st.areas[a.id].open).pop();
  return `<section class="home">
    <div class="hero">${lead ? `<div class="leadart">${titanPic(T[lead.id], { mk2: lead.mk2, bg: true })}</div>
      <div class="herotext"><p class="kicker">Your lead Titan</p><h2>${esc(T[lead.id].name)}${lead.mk2 ? ' Mk II' : ''}</h2><p class="line">“${esc(T[lead.id].line)}”</p></div>` : '<p>No Titans in your attack deck.</p>'}
    </div>
    <div class="tiles"><div><b>${st.rank}</b><small>Rank points</small></div><div><b>${st.cards.length}</b><small>Titans</small></div><div><b>${Object.keys(st.seen).length}/${C.titans.length}</b><small>Seen</small></div></div>
    ${st.points ? `<div class="panel hot" data-act="levelup">You have <b>${st.points}</b> level-up point${st.points > 1 ? 's' : ''} to spend. Tap here.</div>` : ''}
    ${ready2.length ? `<div class="panel hot" data-act="goto" data-tab="titans" data-sub="bolt">⭐ A Mk II is ready to bolt together! Tap here.</div>` : ''}
    <div class="panel"><h3>Daily scrap run</h3><div class="track">${track}</div>
      ${ready ? `<button class="big" data-act="login">Collect day ${(st.login.count % C.login.length) + 1}: ${esc(L.text)}</button>` : '<p class="muted">Collected today. Come back tomorrow.</p>'}</div>
    <div class="panel"><h3>Next job</h3><p>${esc(area.name)}: ${esc(area.blurb)}</p><button data-act="goto" data-tab="missions">Go to missions ⛏</button></div>
    <div class="panel"><h3>While you were away</h3>${st.defense.log.length ? `<ul class="log">${st.defense.log.slice(0, 5).map(e =>
      `<li class="${e.held ? 'win' : 'loss'}${e.seen ? '' : ' fresh'}">${esc(e.member)} of ${esc(e.gang)} raided your yard: ${e.held ? `your defense held (+${e.coins}🪙 +${e.scrap}🔩)` : 'they got past your defense deck'}</li>`).join('')}</ul>` : '<p class="muted">Quiet so far. Rival gangs test your defense deck while you are away.</p>'}
      ${unseen.length ? '' : ''}</div>
    <p class="center"><button class="ghost" data-act="settings">🔧 Settings and save code</button></p>
  </section>`;
};

screens.missions = () => {
  const open = C.areas.filter(a => st.areas[a.id].open);
  const area = G.AREA[ui.area] && st.areas[ui.area].open ? G.AREA[ui.area] : open[open.length - 1];
  ui.area = area.id;
  const s = st.areas[area.id];
  const tabs = C.areas.map(a => `<button class="${a.id === area.id ? 'on' : ''}" ${st.areas[a.id].open ? `data-act="area" data-area="${a.id}"` : 'disabled'}>${st.areas[a.id].open ? '' : '🔒 '}${esc(a.name)}</button>`).join('');
  const ranks = ['', 'Bronze', 'Silver', 'Gold'];
  const jobs = area.jobs.map(j => {
    const js = s.jobs[j.id];
    const maxed = js.rank >= S.job_ranks;
    const stars = Array.from({ length: S.job_ranks }, (_, i) => `<i class="${i < js.rank ? 'on' : ''}">★</i>`).join('');
    const can = st.energy >= j.energy;
    return `<div class="job" id="job-${j.id}">
      <div class="jinfo"><b>${esc(j.name)}</b><span class="stars" title="${ranks[js.rank] || 'Not done yet'}">${stars}</span>
        <div class="jbar"><i style="width:${js.p}%"></i></div>
        <small>🔋${j.energy} · +${j.energy * S.xp_per_energy} XP · +${j.coins}🪙 · may find <span class="drop">${esc(T[j.drop].name)}</span></small></div>
      <button class="go ${can ? '' : 'off'}" data-act="job" data-job="${j.id}">${maxed ? 'Again' : 'Go'}<small>🔋${j.energy}</small></button></div>`;
  }).join('');
  const bossOpen = G.bossOpen(st, area.id);
  return `<section class="missions"><div class="areatabs">${tabs}</div>
    <p class="muted">${esc(area.blurb)}</p>${jobs}
    <div class="boss ${bossOpen ? '' : 'locked'}"><div class="bossart">${bossPic(area.boss, area.bossType)}</div>
      <div><p class="kicker">Area boss ${TYPE_ICON[area.bossType]} ${area.bossType}</p><h3>${esc(area.boss)}</h3>
      <p>Defense <b>${fmt(area.bossDefense)}</b>. ${s.boss ? `Beaten ${s.boss}×. Fight again for a ${S.boss_redrop_pct}% chance of another ${esc(T[area.bossTitan].name)}.` : `Beat it to win <b>${esc(T[area.bossTitan].name)}</b> (${T[area.bossTitan].rarity}) and open the next area.`}</p>
      ${bossOpen ? `<button class="big" data-act="boss">Fight 🔋${area.bossEnergy}</button>` : '<p class="muted">Finish all four jobs once to face the boss.</p>'}</div></div>
  </section>`;
};

screens.battle = () => {
  const mine = G.deckSide(st, st.attackDeck, 'attack');
  const power = G.sidePower(mine);
  const gangs = C.gangs.map(g => `<div class="gang"><h3>${esc(g.name)} <small>tier ${g.tier}</small></h3><p class="muted">${esc(g.motto)} Win: +${g.coins}🪙 +${g.scrap}🔩 +${g.rank} rank</p>
    ${g.members.map((m, i) => {
      const side = G.memberSide(m, 'defense');
      const p = G.sidePower(side);
      const rec = st.rivals[g.id + ':' + i] || { w: 0, l: 0 };
      const lead = side[0];
      const est = mine.reduce((s, c) => s + c.value * (G.beats(c.type, lead.type) ? 1 + S.type_bonus_pct / 100 : 1), 0);
      const odds = est > p * 1.15 ? 'easy' : est > p * 0.95 ? 'close' : 'tough';
      return `<div class="rival"><div class="rlead">${titanPic(T[lead.id], {})}</div><div class="rinfo"><b>${esc(m.name)}</b>
        <small>Lead: ${TYPE_ICON[lead.type]} ${lead.type} · ${side.length} Titans · 🛡️ ${fmt(p)}</small><small>Won ${rec.w} · Lost ${rec.l} · <span class="odds ${odds}">${odds}</span></small></div>
        <button class="go ${st.stamina >= S.battle_stamina ? '' : 'off'}" data-act="fight" data-gang="${g.id}" data-m="${i}">Fight<small>💪${S.battle_stamina}</small></button></div>`;
    }).join('')}</div>`).join('');
  return `<section class="battle"><div class="panel"><p>Your attack deck: <b>⚔️ ${fmt(power)}</b> (${mine.length} Titans). Titans get <b>+${S.type_bonus_pct}%</b> when their type beats the rival's lead: ✊ Brute beats ⚙️ Brain, ⚙️ Brain beats ⚡ Bolt, ⚡ Bolt beats ✊ Brute.</p>
    <button data-act="goto" data-tab="titans" data-sub="decks">Edit decks</button></div>${gangs}</section>`;
};

function sortedCards(list) {
  const key = ui.sort;
  const r = id => C.rarityOrder.indexOf(T[id].rarity);
  return [...list].sort((a, b) => key === 'rarity' ? r(b.id) - r(a.id) || b.level - a.level
    : key === 'name' ? T[a.id].name.localeCompare(T[b.id].name)
    : (G.stats(b).attack + G.stats(b).defense) - (G.stats(a).attack + G.stats(a).defense));
}
function filtered() { return st.cards.filter(c => ui.filter === 'all' || T[c.id].type === ui.filter); }
function sortBar() {
  return `<div class="sortbar"><select data-act="sort">${['power', 'rarity', 'name'].map(k => `<option ${ui.sort === k ? 'selected' : ''} value="${k}">Sort: ${k}</option>`).join('')}</select>
    <select data-act="filter">${['all', ...C.types].map(k => `<option ${ui.filter === k ? 'selected' : ''} value="${k}">${k === 'all' ? 'All types' : k}</option>`).join('')}</select></div>`;
}

screens.titans = () => {
  const sub = ui.titansTab;
  const tabs = [['decks', 'Decks'], ['all', 'Collection'], ['bolt', 'Bolt-on']].map(([k, l]) => `<button class="${sub === k ? 'on' : ''}" data-act="sub" data-sub="${k}">${l}</button>`).join('');
  let body = '';
  if (sub === 'decks') {
    const kind = ui.deckKind;
    const deck = st[kind + 'Deck'];
    const stat = kind === 'attack' ? 'attack' : 'defense';
    const cost = G.deckCost(st, deck), cap = G.costCap(st);
    const slots = Array.from({ length: S.deck_size }, (_, i) => {
      const c = G.card(st, deck[i]);
      return c ? cardHtml(c, { act: 'unslot', small: true, only: stat, tag: i === 0 ? 'Lead' : '' }) : `<div class="card empty small" data-act="pickslot">+ Add</div>`;
    }).join('');
    body = `<div class="kindtabs"><button class="${kind === 'attack' ? 'on' : ''}" data-act="kind" data-kind="attack">⚔️ Attack deck</button><button class="${kind === 'defense' ? 'on' : ''}" data-act="kind" data-kind="defense">🛡️ Defense deck</button></div>
      <p class="muted">${kind === 'attack' ? 'Used when you fight rivals and bosses: Attack counts.' : 'Guards your yard while you are away: Defense counts. The first Titan is the lead.'}</p>
      <div class="deckhead"><span>Cost <b class="${cost > cap ? 'bad' : ''}">${cost}/${cap}</b></span><span>Total ${stat === 'attack' ? '⚔️' : '🛡️'} <b>${fmt(G.sidePower(G.deckSide(st, deck, stat)))}</b></span><button data-act="bestdeck">Best deck</button></div>
      <div class="grid deck">${slots}</div>
      ${ui.picking ? pickList(kind) : '<p class="muted">Tap a Titan to take it out, or + Add to put one in.</p>'}`;
  } else if (sub === 'all') {
    body = sortBar() + `<div class="grid">${sortedCards(filtered()).map(c => cardHtml(c, { act: 'detail', small: true, tag: G.inDeck(st, c.uid) ? 'Deck' : '' })).join('')}</div>`;
  } else {
    body = boltScreen();
  }
  return `<section class="titans"><div class="subtabs">${tabs}</div>${body}</section>`;
};

function pickList(kind) {
  const deck = st[kind + 'Deck'];
  const room = G.costCap(st) - G.deckCost(st, deck);
  const list = sortedCards(filtered().filter(c => !deck.includes(c.uid)));
  return `<h3>Pick a Titan <small>(${room} cost left)</small> <button class="ghost" data-act="pickslot">Cancel</button></h3>${sortBar()}
    <div class="grid">${list.map(c => cardHtml(c, { act: 'slot', small: true, dim: G.stats(c).cost > room })).join('')}</div>`;
}

function boltScreen() {
  const pairs = G.mk2Ready(st);
  const mk = pairs.map(([a, b]) => {
    const c = G.card(st, a), chk = G.canMk2(st, a, b);
    return `<div class="panel hot mk"><div class="mkart">${titanPic(T[c.id], { mk2: true, bg: true })}</div><div><b>${esc(T[c.id].name)} Mk II</b><p class="muted">Two max-level copies bolt into one Mk II: ${S.mk2_stat_pct}% stats at level 1 and ${S.mk2_extra_levels} more levels to grow. Costs ${fmt(G.C.rarities[T[c.id].rarity].mk2_coins)}🪙.</p>
      <button class="big ${chk.ok ? '' : 'off'}" data-act="mk2" data-a="${a}" data-b="${b}">Make Mk II</button>${chk.ok ? '' : `<small class="bad">${esc(chk.why)}</small>`}</div></div>`;
  }).join('');
  const base = G.card(st, ui.base);
  if (!base) {
    ui.fodder = [];
    return mk + `<p class="muted">Bolt spare Titans onto one to level it up. Same-Titan spares count ${S.same_name_mult}×. Two copies of a Titan at max level bolt together into its <b>Mk II</b>.</p>
      <h3>1. Pick the Titan to level up</h3>${sortBar()}<div class="grid">${sortedCards(filtered()).filter(c => c.level < G.maxLevel(c)).map(c => cardHtml(c, { act: 'base', small: true, tag: pairTag(c) })).join('')}</div>`;
  }
  ui.fodder = ui.fodder.filter(u => G.card(st, u));
  const pv = ui.fodder.length ? G.boltOnPreview(st, base.uid, ui.fodder) : null;
  const spares = sortedCards(st.cards.filter(c => c.uid !== base.uid && !G.inDeck(st, c.uid))).sort((a, b) => (b.id === base.id) - (a.id === base.id));
  return mk + `<div class="boltbase">${cardHtml(base, { small: true })}<div><h3>Leveling ${esc(T[base.id].name)}</h3>
      <p>Lv ${base.level}/${G.maxLevel(base)} · XP ${base.xp}/${G.cardXpToNext(base)}</p>
      ${pv ? `<p>+${pv.xp} XP → <b>Lv ${pv.level}</b> for ${fmt(pv.coins)}🪙</p>` : '<p class="muted">Now tap spare Titans below.</p>'}
      <button class="big ${pv && pv.ok ? '' : 'off'}" data-act="bolt">Bolt on${ui.fodder.length ? ` ${ui.fodder.length}` : ''}</button> <button class="ghost" data-act="base" data-uid="0">Change</button>
      ${pv && !pv.ok ? `<small class="bad">${esc(pv.why)}</small>` : ''}</div></div>
    <h3>2. Pick spares <button class="ghost" data-act="autospare">Auto-pick</button></h3><p class="muted">Deck Titans are not shown. Bolted-on spares are used up.</p>
    <div class="grid">${spares.map(c => cardHtml(c, { act: 'fodder', small: true, sel: ui.fodder.includes(c.uid), tag: c.id === base.id ? '2× XP' : '' })).join('') || '<p class="muted">No spare Titans yet. Missions and crates find more.</p>'}</div>`;
}
function pairTag(c) { return st.cards.filter(x => x.id === c.id && !x.mk2).length >= 2 && !c.mk2 ? 'Pair' : ''; }

screens.crates = () => {
  const odds = C.rarityOrder.map(r => `<li class="r-${r}"><span>${r}</span><b>${C.rarities[r].crate_pct}%</b></li>`).join('');
  const n = Math.floor(st.scrap / S.crate_cost);
  return `<section class="crates"><div class="crate ${n ? 'ready' : ''}">📦</div><h2>Junk Crate</h2>
    <p>${S.crate_cost} scrap tokens 🔩 each. You have <b>${st.scrap}</b> (${n} crate${n === 1 ? '' : 's'}).</p>
    <button class="big ${n ? '' : 'off'}" data-act="crate">Open a crate</button>
    <p class="muted">Scrap tokens come from winning battles, leveling up, finishing job bars, the daily scrap run, and sometimes from missions.</p>
    <div class="panel"><h3>What's inside</h3><ul class="odds">${odds}</ul><p class="muted">Gold Crates (better odds) arrive with the first Rustborn raid.</p></div></section>`;
};

function settingsHtml() {
  return `<h2>Settings</h2>
    <div class="panel"><h3>Save code</h3><p class="muted">Your game saves on this phone. Copy this code somewhere safe (a note or a text to yourself) so a cleared browser can't lose it.</p>
      <textarea id="code" readonly rows="4">${G.exportSave(st)}</textarea><button data-act="copycode">Copy code</button></div>
    <div class="panel"><h3>Load a save code</h3><textarea id="incode" rows="3" placeholder="Paste a code that starts ST1."></textarea><button data-act="importcode">Load this save</button></div>
    <div class="panel"><h3>How it works</h3><ul class="how">
      <li>⛏ <b>Missions</b> spend energy for XP, coins and Titans. Finish all four jobs to face the boss.</li>
      <li>⚔️ <b>Battles</b> spend stamina: your attack deck's Attack against a rival's defense deck.</li>
      <li>✊ beats ⚙️, ⚙️ beats ⚡, ⚡ beats ✊: +${S.type_bonus_pct}% against the rival's lead.</li>
      <li>🔧 <b>Bolt-on</b> spare Titans to level one up. Two max-level copies make a <b>Mk II</b>.</li>
      <li>🔋💪 refill on their own; a level-up fills both. Check in every hour or two.</li></ul></div>
    <div class="panel"><label class="switch ${ui.showFast || st.fast ? '' : 'hidden'}"><input type="checkbox" data-act="fast" ${st.fast ? 'checked' : ''}> Fast clock (timers ${S.fast_clock}× faster, for testing)</label>
      <button class="ghost danger" data-act="reset">Start over</button></div>
    <p class="muted center" data-act="ver">Scrapyard Titans · Milestone 1 · no real money, ever</p>
    <button class="big" data-act="close">Done</button>`;
}

// --------------------------------------------------------------------------------------------------------- battle show
// The fight is played out step by step from r.steps (game.js): the rival's Titans line up, yours join one at a
// time and each adds its Attack to your total, then every bonus is shown and added (type bonus, abilities that fired,
// anything the other side took away), and only then the result is stamped. A tap anywhere skips to the result.
// The result itself was decided before any of this is shown; closing the sheet early changes nothing.
let clashSkip = null;
function clash(r, title, rewards) {
  const isBoss = r.defCards.some(x => x.boss);
  const nameOf = c => (c.boss ? title : T[c.id].name + (c.mk2 ? ' Mk II' : ''));
  const mini = (c, side, i) => `<div class="mini wait" data-side="${side}" data-i="${i}">${c.boss ? bossPic(title, c.type) : titanPic(T[c.id], { mk2: c.mk2 })}<small>${fmt(c.value)}</small></div>`;
  modal(`<div class="clash" data-act="skipclash"${isBoss ? ' data-boss="1"' : ''}><p class="kicker">${esc(title)}</p>
    <div class="cl them">${r.defCards.map((c, i) => mini(c, 'd', i)).join('')}</div>
    <div class="totals"><div class="tot a"><small>Your attack</small><span>⚔️<b data-total="a">0</b></span></div><em>VS</em>
      <div class="tot d"><small>${isBoss ? 'Boss' : 'Rival'} defense</small><span><b data-total="d">0</b>🛡️</span></div>
      <div class="tug"><i></i></div></div>
    <div class="cl us">${r.atkCards.map((c, i) => mini(c, 'a', i)).join('')}</div>
    <p class="note">&nbsp;</p>
    <div class="stamp ${r.win ? 'win' : 'loss'}">${r.win ? 'WIN!' : 'LOST'}</div>
    <p class="rewards">${rewards}</p><button class="big" data-act="close">OK</button><p class="skip">Tap to skip</p></div>`, 'battle');
  const box = document.querySelector('.clash');
  if (!box || !box.querySelector) return;
  const totEl = { a: box.querySelector('[data-total=a]'), d: box.querySelector('[data-total=d]') };
  const note = box.querySelector('.note'), tug = box.querySelector('.tug i');
  const minis = { a: [...box.querySelectorAll('.mini[data-side=a]')], d: [...box.querySelectorAll('.mini[data-side=d]')] };
  const cards = { a: r.atkCards, d: r.defCards }, tot = { a: 0, d: 0 }, per = { a: r.atkCards.map(() => 0), d: r.defCards.map(() => 0) };
  const sign = { a: '⚔️', d: '🛡️' };
  let at = 0, ended = false, timer = 0;
  const live = () => !ended && document.querySelector('.clash') === box;
  const say = html => { note.innerHTML = icons(html); };
  const label = (side, i) => { const s = minis[side][i] && minis[side][i].querySelector('small'); if (s) s.textContent = fmt(per[side][i]); };
  const badge = (el, text, cls) => { if (el && !el.querySelector('.' + cls)) el.insertAdjacentHTML('beforeend', `<u class="${cls}">${esc(text)}</u>`); };
  const again = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };   // restart a CSS animation
  const tween = {};
  const show = (side, from, anim) => {
    const sum = tot.a + tot.d;
    tug.style.width = (sum ? 100 * tot.a / sum : 50) + '%';
    box.classList.toggle('ahead', tot.a > tot.d);
    const el = totEl[side], to = tot[side], id = (tween[side] = (tween[side] || 0) + 1);
    if (!anim) { el.textContent = fmt(to); return; }
    again(el.parentNode, 'bump');
    const t0 = performance.now();
    const step = t => {
      if (!live() || tween[side] !== id) return;
      const k = Math.min(1, (t - t0) / 300);
      el.textContent = fmt(Math.round(from + (to - from) * k));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(() => { if (live() && tween[side] === id) el.textContent = fmt(to); }, 340);   // if animation frames are paused
  };
  // a number that lifts off a Titan and flies into a total
  const fly = (from, to, text, cls) => {
    if (!from || !from.animate) return;
    // where the Titan sits in the sheet (its layout place: it may be mid-jump), and where the total is
    const b = box.getBoundingClientRect(), t = to.getBoundingClientRect();
    const x = from.offsetLeft + from.offsetWidth / 2, y = from.offsetTop + from.offsetHeight * 0.4;
    const c = document.createElement('div');
    c.className = 'chip ' + cls; c.textContent = text;
    c.style.left = x + 'px'; c.style.top = y + 'px';
    box.appendChild(c);
    const dx = t.left + t.width / 2 - b.left - x, dy = t.top + t.height / 2 - b.top - y;
    c.animate([{ transform: 'translate(-50%, -50%) scale(.5)', opacity: 0 }, { transform: 'translate(-50%, -110%) scale(1.2)', opacity: 1, offset: 0.22 },
      { transform: 'translate(-50%, -110%) scale(1.1)', opacity: 1, offset: 0.5 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.6)`, opacity: 0.85 }],
      { duration: 620, easing: 'ease-in-out' });
    setTimeout(() => c.remove(), 600);
  };
  const play = (side, s, anim) => {
    const other = side === 'a' ? 'd' : 'a', from = tot[side], cut = side === 'a' ? 'hurt' : 'good', gain = side === 'a' ? 'good' : 'hurt';
    if (s.k === 'base') {
      const el = minis[side][s.i];
      el.classList.remove('wait'); per[side][s.i] = s.add; label(side, s.i);
      if (anim) { el.classList.add('enter'); fly(el, totEl[side], '+' + fmt(s.add), side === 'a' ? 'us' : 'them'); FX.land(el, isBoss && side === 'd'); }
      say(side === 'a' ? `<b>${esc(nameOf(cards.a[s.i]))}</b> joins the fight: ⚔️ <b>+${fmt(s.add)}</b>`
        : `<b>${esc(nameOf(cards.d[s.i]))}</b> ${isBoss ? 'blocks the way' : 'lines up'}: 🛡️ <b>+${fmt(s.add)}</b>`);
    } else if (s.k === 'type') {
      s.per.forEach(([i, add], n) => {
        const el = minis[side][i];
        el.classList.add('bonus'); badge(el, `+${s.pct}%`, 'type'); per[side][i] += add; label(side, i);
        if (anim) { again(el, 'pulse'); setTimeout(() => { if (live()) fly(el, totEl[side], '+' + fmt(add), 'good'); }, n * 110); }
      });
      const mine = cards[side][s.per[0][0]].type;
      say(`Type bonus: ${TYPE_ICON[mine]} ${mine} beats ${TYPE_ICON[r.leadType]} ${r.leadType}, <b>+${s.pct}%</b>: ⚔️ <b class="good">+${fmt(s.add)}</b>`);
    } else if (s.k === 'boost') {
      const src = minis[side][s.i];
      src.classList.add('fired'); badge(src, s.name + '!', 'abil');
      s.per.forEach(([j, add], n) => {
        const el = minis[side][j];
        per[side][j] += add; label(side, j);
        if (anim) { again(el, 'pulse'); setTimeout(() => { if (live()) fly(el, totEl[side], '+' + fmt(add), gain); }, n * 110); }
      });
      say(`<b>${esc(nameOf(cards[side][s.i]))}</b> fires <b>${esc(s.name)}</b>, +${s.pct}%: ${sign[side]} <b class="${gain}">+${fmt(s.add)}</b>`);
    } else if (s.k === 'weaken') {
      const src = minis[other][s.from];
      if (src) { src.classList.add('fired'); badge(src, s.name + '!', 'abil'); if (anim) fly(src, totEl[side], '−' + fmt(-s.add), cut); }
      say(`<b>${esc(nameOf(cards[other][s.from]))}</b> fires <b>${esc(s.name)}</b>, −${s.pct}% ${side === 'a' ? 'to your attack' : 'to their defense'}: ${sign[side]} <b class="${cut}">−${fmt(-s.add)}</b>`);
    }
    tot[side] += s.add;
    show(side, from, anim);
  };
  // the order things are shown in, and how long each stays up before the next
  const queue = [];
  const add = (side, kind, wait) => r.steps[side === 'a' ? 'attack' : 'defense'].filter(s => s.k === kind).forEach(s => queue.push({ side, s, wait }));
  add('d', 'base', isBoss ? 800 : 190); add('a', 'base', 500); add('a', 'type', 1100); add('a', 'boost', 1100); add('d', 'boost', 1100);
  add('a', 'weaken', 1100); add('d', 'weaken', 1100);
  const finish = () => {
    if (!live()) return;
    clearTimeout(timer);
    while (at < queue.length) { const x = queue[at++]; play(x.side, x.s, false); }
    ended = true;   // stops any number still counting
    totEl.a.textContent = fmt(r.attack); totEl.d.textContent = fmt(r.defense);
    say(`⚔️ <b>${fmt(r.attack)}</b> ${r.win ? 'beats' : 'does not beat'} 🛡️ <b>${fmt(r.defense)}</b>`);
    box.classList.add('done');
    FX.impact(r.win, isBoss);
  };
  const next = () => {
    if (!live()) return;
    if (at >= queue.length) { timer = setTimeout(finish, 650); return; }
    const x = queue[at++];
    play(x.side, x.s, true);
    timer = setTimeout(next, x.wait);
  };
  clashSkip = finish;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish(); else timer = setTimeout(next, 380);
}

// ------------------------------------------------------------------------------------------------------------- actions
function render() {
  $('#tabs').hidden = !st;
  if (!st) { welcome(); return; }
  bar();
  $('#screen').innerHTML = icons(screens[ui.tab]());
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === ui.tab));
}

function welcome() {
  $('#bar').innerHTML = '';
  $('#screen').innerHTML = `<section class="welcome"><div class="leadart">${titanPic(T.gramps, { bg: true })}</div>
    <h1>Scrapyard Titans</h1><p>The Heap is a junkyard the size of a continent. Scrappers build fighting robots, called <b>Titans</b>, out of salvage.</p>
    <p>You have a yard, five rusty Titans and a crate of scrap. Run salvage missions, beat rival gangs, bolt your Titans into something better.</p>
    <button class="big" data-act="start">Start my yard</button>
    <p class="muted">Already playing on another phone? <button class="ghost" data-act="welcomeimport">Load a save code</button></p></section>`;
}

const act = {
  start() { st = G.newGame((Math.random() * 2 ** 32) >>> 0, now()); save(); ui.tab = 'home'; render(); },
  welcomeimport() { modal(`<h2>Load a save code</h2><textarea id="incode" rows="4" placeholder="Paste a code that starts ST1."></textarea><button class="big" data-act="importcode">Load</button><button class="ghost" data-act="close">Cancel</button>`); },
  close() { closeModal(); render(); },
  goto(d) { ui.tab = d.tab; if (d.sub) ui.titansTab = d.sub; render(); window.scrollTo(0, 0); },
  login() {
    closeModal();
    const r = G.claimLogin(st, now()); save(); render();
    if (!r.ok) return toast(r.why);
    if (r.card) revealCard(r.card, r.isNew, `Day ${r.day} reward`);
    else { toast(`Day ${r.day}: +${r.reward.amount} ${r.reward.reward === 'coins' ? '🪙' : '🔩 scrap'}`); FX.coins(document.querySelector('.track')); }
  },
  levelup() { modal(`<h2>Level ${st.level}</h2><p>XP ${st.xp}/${G.xpToNext(st.level)} to level ${st.level + 1}. Deck cost cap ${G.costCap(st)}.</p>${pointsHtml() || '<p class="muted">Each level-up gives points to raise max energy or stamina.</p>'}<button class="big" data-act="close">OK</button>`); },
  point(d) { G.spendPoint(st, d.what, now()); save(); bar(); if (st.points) act.levelup(); else act.close(); },
  area(d) { ui.area = d.area; render(); },
  job(d) {
    const r = G.doJob(st, ui.area, d.job, now()); save();
    if (!r.ok) { toast(r.why); return; }
    render();
    const el = document.getElementById('job-' + d.job);
    if (el) { el.classList.add('hit'); floaty(el, `+${r.xp} XP  +${r.coins}🪙${r.scrap ? `  +${r.scrap}🔩` : ''}`); FX.salvage(el); }
    if (r.jobDone) toast(`Job bar done: ${['', 'Bronze', 'Silver', 'Gold'][r.jobDone]} ★ +${S.job_rank_scrap}🔩${r.areaRank ? ` · Whole area at ${['', 'Bronze', 'Silver', 'Gold'][r.areaRank]}! +${S.area_rank_scrap}🔩` : ''}`);
    if (r.card) revealCard(r.card, r.isNew, 'Found in the junk!');
    levelUpNote(r.levelUps);
  },
  boss() {
    const a = G.AREA[ui.area];
    const r = G.fightBoss(st, a.id, now()); save();
    if (!r.ok) { toast(r.why); return; }
    render();
    const rew = r.win ? `+${r.coins}🪙${r.scrap ? ` +${r.scrap}🔩` : ''}${r.card ? ` · ${esc(T[r.card.id].name)} joins you!` : ''}${r.unlocked ? `<br>🗺 ${esc(r.unlocked.name)} is open!` : ''}` : `Your attack deck needs about ${fmt(r.defense - r.attack + 1)} more Attack. Level and bolt on your Titans.`;
    clash(r, a.boss, rew + ` · +${r.xp} XP`);
    if (r.card) { const c = r.card, n = r.isNew; document.querySelector('.clash [data-act=close]').dataset.act = 'bossreveal'; act._boss = () => revealCard(c, n, 'Boss reward'); }
    levelUpNote(r.levelUps);
  },
  bossreveal() { act._boss(); },
  skipclash() { if (clashSkip) clashSkip(); },
  fight(d) {
    const r = G.attackRival(st, d.gang, +d.m, now()); save();
    if (!r.ok) { toast(r.why); return; }
    render();
    clash(r, `${r.member.name} · ${r.gang.name}`, r.win ? `+${r.coins}🪙 +${r.scrap}🔩 +${r.rank} rank` : `+${r.coins}🪙 for trying. Try a weaker rival or a better type match.`);
  },
  sub(d) { ui.titansTab = d.sub; ui.picking = null; render(); },
  kind(d) { ui.deckKind = d.kind; ui.picking = null; render(); },
  bestdeck() { st[ui.deckKind + 'Deck'] = G.bestDeck(st, ui.deckKind); save(); render(); toast('Strongest deck that fits the cost cap.'); },
  unslot(d) { st[ui.deckKind + 'Deck'] = st[ui.deckKind + 'Deck'].filter(u => u !== +d.uid); save(); render(); },
  pickslot() { ui.picking = !ui.picking; render(); },
  slot(d) {
    const r = G.setDeck(st, ui.deckKind, [...st[ui.deckKind + 'Deck'], +d.uid]);
    if (!r.ok) return toast(r.why);
    save(); if (st[ui.deckKind + 'Deck'].length >= S.deck_size) ui.picking = null; render();
  },
  sort(d, el) { ui.sort = el.value; render(); },
  filter(d, el) { ui.filter = el.value; render(); },
  detail(d) {
    const c = G.card(st, +d.uid), t = T[c.id], a = t.ability;
    const who = a.target === 'self' ? 'itself' : a.target === 'all' ? 'every Titan in the deck' : a.target === 'enemy' ? 'the rival total' : `every ${a.target} Titan in the deck`;
    modal(`<div class="detail">${cardHtml(c)}<p class="line">“${esc(t.line)}”</p>
      <div class="panel"><b>${esc(a.name)}</b> <small>(${C.rarities[t.rarity].ability_pct}% chance, on ${a.side})</small><p>${a.effect === 'boost' ? '+' : '−'}${a.pct}% ${a.side === 'attack' && a.effect === 'boost' ? 'Attack' : a.effect === 'boost' ? 'Defense' : ''} to ${who}.</p></div>
      <p class="muted">Card XP ${c.xp}/${G.cardXpToNext(c)} · sells for ${G.sellValue(c)}🪙</p>
      ${c.level < G.maxLevel(c) ? `<button data-act="boltthis" data-uid="${c.uid}">Level up with bolt-on</button>` : ''}
      ${G.inDeck(st, c.uid) ? '<p class="muted">In a deck.</p>' : `<button class="ghost danger" data-act="sell" data-uid="${c.uid}">Sell for ${G.sellValue(c)}🪙</button>`}
      <button class="big" data-act="close">Close</button></div>`);
  },
  boltthis(d) { ui.base = +d.uid; ui.fodder = []; ui.titansTab = 'bolt'; ui.tab = 'titans'; closeModal(); render(); },
  sell(d) { const r = G.sell(st, [+d.uid]); save(); closeModal(); render(); toast(r.ok ? `Sold for ${r.coins}🪙` : r.why); },
  base(d) { ui.base = +d.uid || null; ui.fodder = []; render(); },
  fodder(d) { const u = +d.uid; ui.fodder = ui.fodder.includes(u) ? ui.fodder.filter(x => x !== u) : [...ui.fodder, u]; render(); },
  autospare() {
    // Spares: Rust or Iron, not in a deck, not a Mk II, and only copies beyond the two kept of each Titan
    // (the Titan being leveled counts as one of its own two). Same-Titan copies first: they give 2x XP.
    const base = G.card(st, ui.base);
    const left = {};
    st.cards.forEach(c => { if (!c.mk2) left[c.id] = (left[c.id] || 0) + 1; });
    const pool = st.cards.filter(c => c.uid !== base.uid && !G.inDeck(st, c.uid) && !c.mk2 && ['Rust', 'Iron'].includes(T[c.id].rarity))
      .sort((a, b) => (b.id === base.id) - (a.id === base.id) || a.level - b.level);
    const pick = [];
    const need = (G.maxLevel(base) - base.level) * G.cardXpToNext(base) - base.xp;
    let xp = 0;
    for (const c of pool) {
      if (xp >= need) break;
      if (left[c.id] <= 2) continue;
      pick.push(c.uid); xp += G.fodderXp(base, c); left[c.id]--;
    }
    ui.fodder = pick; render();
    toast(pick.length ? `Picked ${pick.length} spare${pick.length > 1 ? 's' : ''}. Two of each Titan are kept for a Mk II.` : 'No spare copies yet (two of each Titan are kept for a Mk II). Pick by hand if you like.');
  },
  bolt() {
    const r = G.boltOn(st, ui.base, ui.fodder);
    if (!r.ok) return toast(r.why);
    ui.fodder = []; save(); render();
    FX.weld(document.querySelector('.boltbase'));
    toast(`${T[r.card.id].name} is now level ${r.card.level}!`);
    if (r.card.level >= G.maxLevel(r.card)) ui.base = null;
  },
  mk2(d) {
    const r = G.makeMk2(st, +d.a, +d.b, now());
    if (!r.ok) return toast(r.why);
    save(); ui.base = null; render(); revealCard(r.card, false, 'Bolted together: Mk II!');
  },
  crate() {
    const r = G.openCrate(st, now()); save();
    if (!r.ok) return toast(r.why);
    render();
    modal(`<div class="opening"><div class="crate shake">📦</div></div>`, 'pop');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) FX.crate(document.querySelector('.opening .crate'));
    setTimeout(() => revealCard(r.card, r.isNew, `Junk Crate: ${r.rarity}!`), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700);
  },
  settings() { modal(settingsHtml(), 'settings'); },
  ver() { ui.taps = (ui.taps || 0) + 1; if (ui.taps >= 5) { ui.showFast = true; act.settings(); } },
  fast(d, el) { G.setFast(st, el.checked, now()); save(); bar(); toast(el.checked ? 'Fast clock on: timers run ' + S.fast_clock + '× faster.' : 'Fast clock off.'); },
  copycode() {
    const ta = $('#code'); ta.select();
    (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(() => toast('Copied. Paste it somewhere safe.'), () => { document.execCommand('copy'); toast('Copied.'); });
  },
  importcode() {
    const r = G.importSave($('#incode').value);
    if (!r.ok) return toast(r.why);
    st = G.migrate(r.state); save(); closeModal(); ui.tab = 'home'; render(); toast('Save loaded.');
  },
  reset() {
    if (!confirm('Start over? This deletes the save on this phone. Copy your save code first if you might want it back.')) return;
    st = null; pendingUps = []; try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } closeModal(); render();
  },
};

function floaty(el, text) {
  const f = document.createElement('div');
  f.className = 'floaty'; f.innerHTML = icons(text);
  el.appendChild(f);
  setTimeout(() => f.remove(), 1200);
}

document.addEventListener('click', e => {
  const tab = e.target.closest('#tabs button');
  if (tab) { ui.tab = tab.dataset.tab; ui.picking = null; render(); window.scrollTo(0, 0); return; }
  const el = e.target.closest('[data-act]');
  if (!el || el.tagName === 'SELECT' || (el.tagName === 'INPUT')) {
    if (e.target.id === 'modal') act.close();
    return;
  }
  const f = act[el.dataset.act];
  if (f) f(el.dataset, el);
});
document.addEventListener('change', e => {
  const el = e.target.closest('[data-act]');
  if (el && act[el.dataset.act]) act[el.dataset.act](el.dataset, el);
});

// Keep the clock going: timers in the bar every second; rival raids and refills land on the next tick.
setInterval(() => {
  if (!st) return;
  const log = G.tick(st, now());
  if (log.length) { save(); if (ui.tab === 'home' && $('#modal').hidden) render(); toast(`${log.length} rival raid${log.length > 1 ? 's' : ''} on your yard. See the Yard.`); }
  bar();
}, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && st) { G.tick(st, now()); save(); render(); } });
window.addEventListener('pagehide', save);

// a 3D picture that fails to load is swapped for the flat drawing of the same Titan
document.addEventListener('error', e => {
  const el = e.target;
  if (el && el.tagName === 'IMG' && el.dataset && el.dataset.fb) { const flat = flatFallback(el, T); if (flat) el.outerHTML = flat; }
}, true);
document.querySelectorAll('#tabs button span').forEach(sp => { sp.innerHTML = icons(sp.textContent); });

FX.background();
if (st) {
  G.tick(st, now());
  if (st.defense.log.some(e => !e.seen)) setTimeout(() => { st.defense.log.forEach(e => { e.seen = true; }); save(); }, 4000);
  save();
}
render();
if (st && G.loginReady(st, now())) setTimeout(() => { if ($('#modal').hidden) modal(`<h2>Daily scrap run</h2><p>Day ${(st.login.count % C.login.length) + 1}: ${esc(G.nextLogin(st).text)}</p><button class="big" data-act="login">Collect</button><button class="ghost" data-act="close">Later</button>`, 'pop'); }, 300);

// For testing in the browser: window.__sy.st is the live save; __sy.skew(ms) moves the clock forward.
window.__sy = { G, fx: FX, get st() { return st; }, set st(v) { st = v; save(); render(); }, render, save, skew(ms) { window.__skew = (window.__skew || 0) + ms; G.tick(st, now()); save(); render(); }, ui };
