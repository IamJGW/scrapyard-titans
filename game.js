// Scrapyard Titans: the rules. No drawing and no page code here, so the tests and the robot player can run it with jsc.
// Every action takes the save (state) and the time (ms) and changes the save. Numbers come from content.js (built
// from the workbooks).
import { CONTENT } from './content.js';

export const C = CONTENT;
const S = C.settings;
const R = C.rarities;
export const TITAN = Object.fromEntries(C.titans.map(t => [t.id, t]));
export const AREA = Object.fromEntries(C.areas.map(a => [a.id, a]));
export const GANG = Object.fromEntries(C.gangs.map(g => [g.id, g]));
const BEATS = { Brute: 'Brain', Brain: 'Bolt', Bolt: 'Brute' };
export const SAVE_VERSION = 1;
const MIN = 60000;
const DAY = 86400000;

export function beats(a, b) { return BEATS[a] === b; }

// ------------------------------------------------------------------------------------------------------------ random
export function rand(st) {
  // mulberry32, kept in the save so a game replays the same way
  let t = (st.rng = (st.rng + 0x6D2B79F5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function chance(st, pct) { return rand(st) * 100 < pct; }
function pick(st, list) { return list[Math.floor(rand(st) * list.length)]; }

// ------------------------------------------------------------------------------------------------------------- setup
export const STARTERS = ['gramps', 'toaster', 'sparky', 'crank', 'ziptie'];

export function newGame(seed, now) {
  const st = {
    v: SAVE_VERSION, rng: seed >>> 0, created: now, fast: false,
    level: 1, xp: 0, points: 0,
    energy: S.energy_start, energyMax: S.energy_start, energyAt: now,
    stamina: S.stamina_start, staminaMax: S.stamina_start, staminaAt: now,
    coins: S.start_coins, scrap: S.start_scrap, rank: 0,
    cards: [], nextUid: 1, attackDeck: [], defenseDeck: [], seen: {},
    areas: {}, rivals: {},
    login: { count: 0, lastDay: null },
    defense: { lastAt: now, log: [] },
    stats: { taps: 0, battles: 0, wins: 0, crates: 0, boltOns: 0, mk2s: 0, firstMk2At: null, firstGoldAt: null },
  };
  for (const a of C.areas) {
    st.areas[a.id] = { open: a === C.areas[0], boss: 0, rank: 0, jobs: Object.fromEntries(a.jobs.map(j => [j.id, { p: 0, rank: 0 }])) };
  }
  for (const id of STARTERS) addCard(st, id, now);
  st.attackDeck = bestDeck(st, 'attack');
  st.defenseDeck = bestDeck(st, 'defense');
  return st;
}

export function addCard(st, id, now) {
  const t = TITAN[id];
  if (!t) throw new Error('No Titan ' + id);
  const card = { uid: st.nextUid++, id, level: 1, xp: 0, mk2: false };
  st.cards.push(card);
  const isNew = !st.seen[id];
  st.seen[id] = true;
  if ((t.rarity === 'Gold' || t.rarity === 'Prism') && st.stats.firstGoldAt == null) st.stats.firstGoldAt = now ?? null;
  return { card, isNew };
}

export function card(st, uid) { return st.cards.find(c => c.uid === uid); }

// ------------------------------------------------------------------------------------------------------------- clock
export function speed(st) { return st.fast ? S.fast_clock : 1; }
export function energyEvery(st) { return S.energy_regen_min * MIN / speed(st); }
export function staminaEvery(st) { return S.stamina_regen_min * MIN / speed(st); }

function regen(st, now, key, every) {
  const max = st[key + 'Max'];
  const atKey = key + 'At';
  if (st[key] >= max) { st[atKey] = now; return; }
  const n = Math.floor((now - st[atKey]) / every);
  if (n <= 0) return;
  st[key] = Math.min(max, st[key] + n);
  st[atKey] = st[key] >= max ? now : st[atKey] + n * every;
}

// Bring the save up to the time `now`: refill timers, rival attacks on the defense deck.
export function tick(st, now) {
  regen(st, now, 'energy', energyEvery(st));
  regen(st, now, 'stamina', staminaEvery(st));
  return defenseTick(st, now);
}

// Milliseconds until the next point of energy or stamina (0 when full).
export function nextIn(st, key, now) {
  if (st[key] >= st[key + 'Max']) return 0;
  const every = key === 'energy' ? energyEvery(st) : staminaEvery(st);
  return Math.max(0, st[key + 'At'] + every - now);
}

export function dayNumber(st, now) {
  const off = new Date(now).getTimezoneOffset() * MIN;
  return Math.floor((now - off) / (DAY / speed(st)));
}

export function setFast(st, on, now) {
  tick(st, now);
  st.fast = !!on;
  st.energyAt = now; st.staminaAt = now; st.defense.lastAt = now;
  st.login.lastDay = st.login.lastDay == null ? null : dayNumber(st, now) - 1; // today's reward stays claimable
}

// ------------------------------------------------------------------------------------------------------------ levels
export function xpToNext(level) { return Math.round(S.xp_base + S.xp_growth * Math.pow(level - 1, S.xp_power)); }
export function costCap(st) { return S.cost_cap_start + S.cost_cap_per_level * (st.level - 1); }

export function addXp(st, n) {
  const ups = [];
  st.xp += n;
  while (st.level < S.level_cap && st.xp >= xpToNext(st.level)) {
    st.xp -= xpToNext(st.level);
    st.level++;
    st.points += S.points_per_level;
    st.energy = Math.max(st.energy, st.energyMax);
    st.stamina = Math.max(st.stamina, st.staminaMax);
    st.scrap += S.scrap_per_level;
    ups.push(st.level);
  }
  return ups;
}

export function spendPoint(st, what, now) {
  if (st.points <= 0) return { ok: false, why: 'No points to spend.' };
  tick(st, now);
  st.points--;
  if (what === 'energy') { st.energyMax += S.energy_per_point; st.energy += S.energy_per_point; }
  else if (what === 'stamina') { st.staminaMax += S.stamina_per_point; st.stamina += S.stamina_per_point; }
  else { st.points++; return { ok: false, why: 'Pick energy or stamina.' }; }
  return { ok: true };
}

// ------------------------------------------------------------------------------------------------------------- cards
export function maxLevel(c) { return R[TITAN[c.id].rarity].max_level + (c.mk2 ? S.mk2_extra_levels : 0); }
export function cardXpToNext(c) { return R[TITAN[c.id].rarity].card_xp_per_level; }

export function stats(c) {
  const t = TITAN[c.id];
  const r = R[t.rarity];
  const lvl = Math.min(c.level, maxLevel(c));
  // A Mk II starts at mk2_stat_pct of the normal Titan's max-level stats and keeps growing from there.
  const g = r.growth_pct / 100;
  const m = c.mk2 ? (S.mk2_stat_pct / 100) * (1 + g * (r.max_level - 1)) * (1 + g * (lvl - 1)) : 1 + g * (lvl - 1);
  return { attack: Math.round(t.attack * m), defense: Math.round(t.defense * m),
           cost: t.cost + (c.mk2 ? S.mk2_cost_add : 0), maxLevel: maxLevel(c) };
}

export function fodderXp(base, f) {
  const r = R[TITAN[f.id].rarity];
  return Math.round(r.fodder_xp * (f.id === base.id ? S.same_name_mult : 1) * (f.mk2 ? 2 : 1));
}

export function inDeck(st, uid) { return st.attackDeck.includes(uid) || st.defenseDeck.includes(uid); }

export function boltOnPreview(st, baseUid, fodderUids) {
  const base = card(st, baseUid);
  if (!base) return { ok: false, why: 'Pick a Titan to bolt onto.' };
  const fod = [...new Set(fodderUids)].map(u => card(st, u));
  if (!fod.length) return { ok: false, why: 'Pick spare Titans to bolt on.' };
  if (fod.some(f => !f)) return { ok: false, why: 'A spare Titan is missing.' };
  if (fod.some(f => f.uid === base.uid)) return { ok: false, why: "A Titan can't be bolted onto itself." };
  if (fod.some(f => inDeck(st, f.uid))) return { ok: false, why: 'Take a Titan out of your decks before bolting it on.' };
  if (base.level >= maxLevel(base)) return { ok: false, why: 'Already at max level.' };
  const coins = fod.length * R[TITAN[base.id].rarity].bolt_coins;
  const xp = fod.reduce((s, f) => s + fodderXp(base, f), 0);
  // where it ends up
  let level = base.level, cx = base.xp + xp;
  while (level < maxLevel(base) && cx >= cardXpToNext(base)) { cx -= cardXpToNext(base); level++; }
  if (level >= maxLevel(base)) cx = 0;
  return { ok: st.coins >= coins, why: st.coins >= coins ? '' : `Needs ${coins} coins.`, coins, xp, level, cardXp: cx };
}

export function boltOn(st, baseUid, fodderUids) {
  const p = boltOnPreview(st, baseUid, fodderUids);
  if (!p.ok) return p;
  const base = card(st, baseUid);
  st.coins -= p.coins;
  st.cards = st.cards.filter(c => !fodderUids.includes(c.uid));
  base.level = p.level; base.xp = p.cardXp;
  st.stats.boltOns++;
  return { ...p, card: base };
}

export function canMk2(st, uidA, uidB) {
  const a = card(st, uidA), b = card(st, uidB);
  if (!a || !b || a === b) return { ok: false, why: 'Pick two copies of the same Titan.' };
  if (a.id !== b.id) return { ok: false, why: 'Both must be the same Titan.' };
  if (a.mk2 || b.mk2) return { ok: false, why: 'Already a Mk II.' };
  if (a.level < maxLevel(a) || b.level < maxLevel(b)) return { ok: false, why: `Both copies must be max level (${maxLevel(a)}).` };
  const coins = R[TITAN[a.id].rarity].mk2_coins;
  if (st.coins < coins) return { ok: false, why: `Needs ${coins} coins.`, coins };
  return { ok: true, coins };
}

export function makeMk2(st, uidA, uidB, now) {
  const chk = canMk2(st, uidA, uidB);
  if (!chk.ok) return chk;
  const a = card(st, uidA);
  st.coins -= chk.coins;
  st.cards = st.cards.filter(c => c.uid !== uidB);
  st.attackDeck = st.attackDeck.filter(u => u !== uidB);
  st.defenseDeck = st.defenseDeck.filter(u => u !== uidB);
  a.mk2 = true; a.level = 1; a.xp = 0;
  st.stats.mk2s++;
  if (st.stats.firstMk2At == null) st.stats.firstMk2At = now ?? null;
  return { ok: true, card: a, coins: chk.coins };
}

// Pairs ready to become a Mk II.
export function mk2Ready(st) {
  const out = [];
  const byId = {};
  for (const c of st.cards) if (!c.mk2 && c.level >= maxLevel(c)) (byId[c.id] ||= []).push(c);
  for (const id in byId) if (byId[id].length >= 2) out.push([byId[id][0].uid, byId[id][1].uid]);
  return out;
}

export function sellValue(c) { return Math.round(R[TITAN[c.id].rarity].bolt_coins / 2) * (c.mk2 ? 3 : 1); }

export function sell(st, uids) {
  const list = uids.map(u => card(st, u));
  if (list.some(c => !c)) return { ok: false, why: 'Missing Titan.' };
  if (list.some(c => inDeck(st, c.uid))) return { ok: false, why: 'Take a Titan out of your decks before selling it.' };
  const coins = list.reduce((s, c) => s + sellValue(c), 0);
  st.coins += coins;
  st.cards = st.cards.filter(c => !uids.includes(c.uid));
  return { ok: true, coins };
}

// ------------------------------------------------------------------------------------------------------------- decks
export function deckCost(st, uids) { return uids.reduce((s, u) => s + (card(st, u) ? stats(card(st, u)).cost : 0), 0); }

export function setDeck(st, kind, uids) {
  const list = [...new Set(uids)].filter(u => card(st, u));
  if (list.length > S.deck_size) return { ok: false, why: `A deck holds ${S.deck_size} Titans.` };
  if (deckCost(st, list) > costCap(st)) return { ok: false, why: `Over the cost cap (${costCap(st)}).` };
  st[kind + 'Deck'] = list;
  return { ok: true };
}

// The strongest deck within the cost cap (a small knapsack over cost and count).
export function bestDeck(st, kind) {
  const cap = costCap(st), n = S.deck_size;
  const items = st.cards.map(c => { const s = stats(c); return { uid: c.uid, cost: s.cost, v: kind === 'attack' ? s.attack : s.defense }; })
    .sort((a, b) => b.v - a.v).slice(0, 60);
  // best[k][w] = { v, picks }
  let best = Array.from({ length: n + 1 }, () => new Array(cap + 1).fill(null));
  best[0][0] = { v: 0, picks: [] };
  for (const it of items) {
    for (let k = n - 1; k >= 0; k--) for (let w = cap - it.cost; w >= 0; w--) {
      const cur = best[k][w];
      if (!cur) continue;
      const nv = cur.v + it.v, slot = best[k + 1][w + it.cost];
      if (!slot || slot.v < nv) best[k + 1][w + it.cost] = { v: nv, picks: [...cur.picks, it.uid] };
    }
  }
  let top = { v: 0, picks: [] };
  for (const row of best) for (const b of row) if (b && b.v > top.v) top = b;
  return top.picks;
}

// ------------------------------------------------------------------------------------------------------------ battle
// side: list of { id, type, value, ability? } where value is the stat that counts for this side.
function rollAbilities(st, list, side) {
  return list.map(c => {
    const a = TITAN[c.id].ability;
    return a.side === side && chance(st, R[TITAN[c.id].rarity].ability_pct);
  });
}

function applyBoosts(list, fired) {
  const mult = list.map(() => 1);
  list.forEach((c, i) => {
    if (!fired[i]) return;
    const a = TITAN[c.id].ability;
    if (a.effect !== 'boost') return;
    list.forEach((d, j) => {
      if (a.target === 'all' || (a.target === 'self' && i === j) || a.target === d.type) mult[j] += a.pct / 100;
    });
  });
  return mult;
}

function weaken(list, fired) {
  let w = 0;
  list.forEach((c, i) => { const a = TITAN[c.id].ability; if (fired[i] && a.effect === 'weaken') w += a.pct; });
  return Math.min(50, w) / 100;
}

// How one side's total is reached, as steps that add up exactly to it (the battle screen plays them in order):
//   base    one per Titan: its Attack or Defense
//   type    the type bonus, with what each Titan gained (attackers only)
//   boost   one per boost ability that fired, with what each Titan it reaches gained
// (weaken steps are added by resolve, because they come from the other side). Rounding stays per Titan, as before.
function sideSteps(list, typeMult, mult, fired) {
  const steps = list.map((c, i) => ({ k: 'base', i, add: c.value }));
  const typed = list.map((c, i) => Math.round(c.value * typeMult[i]));
  const totals = list.map((c, i) => Math.round(c.value * typeMult[i] * mult[i]));
  const tp = list.map((c, i) => [i, typed[i] - c.value]).filter(x => x[1]);
  if (tp.length) steps.push({ k: 'type', pct: S.type_bonus_pct, add: tp.reduce((s, x) => s + x[1], 0), per: tp });
  const boosters = list.map((c, i) => i).filter(i => fired[i] && TITAN[list[i].id].ability.effect === 'boost');
  const per = boosters.map(() => []);
  list.forEach((d, j) => {
    const reach = boosters.filter(i => { const a = TITAN[list[i].id].ability; return a.target === 'all' || (a.target === 'self' && i === j) || a.target === d.type; });
    if (!reach.length) return;
    const gain = totals[j] - typed[j], pctSum = reach.reduce((s, i) => s + TITAN[list[i].id].ability.pct, 0);
    let left = gain;
    reach.forEach((i, n) => {   // a Titan lifted by two abilities: split its gain by their sizes, the last takes the rounding
      const part = n === reach.length - 1 ? left : Math.round(gain * TITAN[list[i].id].ability.pct / pctSum);
      left -= part;
      per[boosters.indexOf(i)].push([j, part]);
    });
  });
  boosters.forEach((i, n) => {
    const a = TITAN[list[i].id].ability;
    steps.push({ k: 'boost', i, name: a.name, pct: a.pct, add: per[n].reduce((s, x) => s + x[1], 0), per: per[n] });
  });
  return { steps, totals };
}

// The other side's weaken abilities take `loss` off a total: one step each, split by their sizes.
function weakenSteps(steps, loss, others, fired) {
  const ws = others.map((c, i) => i).filter(i => fired[i] && TITAN[others[i].id].ability.effect === 'weaken');
  const pctSum = ws.reduce((s, i) => s + TITAN[others[i].id].ability.pct, 0);
  let left = loss;
  ws.forEach((i, n) => {
    const a = TITAN[others[i].id].ability;
    const part = n === ws.length - 1 ? left : Math.round(loss * a.pct / pctSum);
    left -= part;
    steps.push({ k: 'weaken', from: i, name: a.name, pct: a.pct, add: -part });
  });
}

// Attackers' Attack against defenders' Defense. `leadType` is the defending lead Titan's type.
// steps.attack and steps.defense list how each total is built; each list adds up to its total.
export function resolve(st, atk, def, opts = {}) {
  const leadType = opts.leadType ?? (def[0] && def[0].type);
  const firedA = rollAbilities(st, atk, 'attack');
  const firedD = rollAbilities(st, def, 'defense');
  const mA = applyBoosts(atk, firedA), mD = applyBoosts(def, firedD);
  const typeMult = atk.map(c => (beats(c.type, leadType) ? 1 + S.type_bonus_pct / 100 : 1));
  const sA = sideSteps(atk, typeMult, mA, firedA), sD = sideSteps(def, def.map(() => 1), mD, firedD);
  const atkCards = atk.map((c, i) => ({ ...c, bonus: typeMult[i] > 1, fired: firedA[i], total: sA.totals[i] }));
  const defCards = def.map((c, i) => ({ ...c, fired: firedD[i], total: sD.totals[i] }));
  const wA = weaken(atk, firedA), wD = weaken(def, firedD);
  const sumA = sA.totals.reduce((s, v) => s + v, 0), sumD = sD.totals.reduce((s, v) => s + v, 0);
  const attack = Math.round(sumA * (1 - wD));
  const defense = Math.round(sumD * (1 - wA));
  weakenSteps(sA.steps, sumA - attack, def, firedD);
  weakenSteps(sD.steps, sumD - defense, atk, firedA);
  return { win: attack > defense, attack, defense, atkCards, defCards, weakenA: wA, weakenD: wD, leadType, steps: { attack: sA.steps, defense: sD.steps } };
}

export function deckSide(st, uids, stat) {
  return uids.map(u => card(st, u)).filter(Boolean).map(c => ({ uid: c.uid, id: c.id, type: TITAN[c.id].type, mk2: c.mk2, level: c.level, value: stats(c)[stat] }));
}

export function memberSide(m, stat) {
  return m.deck.map(id => {
    const c = { id, level: m.level, mk2: m.mk2 };
    c.level = Math.min(c.level, maxLevel(c));
    return { id, type: TITAN[id].type, mk2: m.mk2, level: c.level, value: stats(c)[stat] };
  });
}

// Totals without abilities, for showing how strong a rival looks.
export function sidePower(side) { return side.reduce((s, c) => s + c.value, 0); }

export function attackRival(st, gangId, memberIdx, now) {
  tick(st, now);
  const g = GANG[gangId];
  const m = g && g.members[memberIdx];
  if (!m) return { ok: false, why: 'No such rival.' };
  if (!st.attackDeck.length) return { ok: false, why: 'Your attack deck is empty.' };
  if (st.stamina < S.battle_stamina) return { ok: false, why: 'Not enough stamina.' };
  if (st.stamina >= st.staminaMax) st.staminaAt = now;
  st.stamina -= S.battle_stamina;
  const r = resolve(st, deckSide(st, st.attackDeck, 'attack'), memberSide(m, 'defense'));
  const key = gangId + ':' + memberIdx;
  const rec = (st.rivals[key] ||= { w: 0, l: 0 });
  st.stats.battles++;
  if (r.win) {
    rec.w++; st.stats.wins++;
    r.coins = g.coins; r.scrap = g.scrap; r.rank = g.rank;
    st.coins += g.coins; st.scrap += g.scrap; st.rank += g.rank;
  } else {
    rec.l++;
    r.coins = Math.round(g.coins * S.lose_coins_pct / 100); r.scrap = 0; r.rank = 0;
    st.coins += r.coins;
  }
  r.ok = true; r.gang = g; r.member = m;
  return r;
}

// Rival gangs try your defense deck while you are away.
function defenseTick(st, now) {
  const every = DAY / S.defense_attacks_per_day / speed(st);
  const n = Math.floor((now - st.defense.lastAt) / every);
  if (n <= 0) return [];
  st.defense.lastAt += n * every;
  const out = [];
  const tier = Math.max(1, Math.min(C.gangs.length, 1 + Math.floor((st.level - 1) / 6)));
  for (let i = 0; i < Math.min(n, 4); i++) {
    const g = C.gangs[tier - 1];
    const mi = Math.floor(rand(st) * g.members.length);
    const m = g.members[mi];
    const mine = deckSide(st, st.defenseDeck, 'defense');
    const r = resolve(st, memberSide(m, 'attack'), mine, { leadType: mine[0] && mine[0].type });
    const held = mine.length > 0 && !r.win;
    const e = { at: now, gang: g.name, member: m.name, held, coins: held ? S.defense_win_coins : 0, scrap: held ? S.defense_win_scrap : 0, seen: false };
    st.coins += e.coins; st.scrap += e.scrap;
    st.defense.log.unshift(e);
    out.push(e);
  }
  st.defense.log = st.defense.log.slice(0, 12);
  return out;
}

// ---------------------------------------------------------------------------------------------------------- missions
export function jobUnlocked(st, areaId) { return !!(st.areas[areaId] && st.areas[areaId].open); }
export function bossOpen(st, areaId) {
  const a = AREA[areaId], s = st.areas[areaId];
  return s.open && a.jobs.every(j => s.jobs[j.id].rank >= 1);
}

function spendEnergy(st, n, now) {
  if (st.energy >= st.energyMax) st.energyAt = now;
  st.energy -= n;
}

export function doJob(st, areaId, jobId, now) {
  tick(st, now);
  const a = AREA[areaId];
  const s = st.areas[areaId];
  const j = a && a.jobs.find(x => x.id === jobId);
  if (!j || !s || !s.open) return { ok: false, why: 'That area is still locked.' };
  if (st.energy < j.energy) return { ok: false, why: 'Not enough energy.' };
  spendEnergy(st, j.energy, now);
  st.stats.taps++;
  const js = s.jobs[j.id];
  const out = { ok: true, xp: j.energy * S.xp_per_energy, coins: j.coins, scrap: 0, card: null, isNew: false, jobDone: false, areaRank: false };
  st.coins += j.coins;
  if (js.rank < S.job_ranks) {
    js.p = Math.min(100, js.p + j.progress);
    if (js.p >= 100) {
      js.rank++; out.jobDone = js.rank; st.scrap += S.job_rank_scrap; out.scrap += S.job_rank_scrap;
      js.p = js.rank < S.job_ranks ? 0 : 100;
      const lowest = Math.min(...a.jobs.map(x => s.jobs[x.id].rank));
      if (lowest > s.rank) { s.rank = lowest; st.scrap += S.area_rank_scrap; out.scrap += S.area_rank_scrap; out.areaRank = lowest; }
    }
  }
  if (chance(st, j.dropPct)) { const r = addCard(st, j.drop, now); out.card = r.card; out.isNew = r.isNew; }
  if (chance(st, j.scrapPct)) { st.scrap += S.mission_scrap; out.scrap += S.mission_scrap; }
  out.levelUps = addXp(st, out.xp);
  return out;
}

export function fightBoss(st, areaId, now) {
  tick(st, now);
  const a = AREA[areaId], s = st.areas[areaId];
  if (!a || !bossOpen(st, areaId)) return { ok: false, why: 'Finish every job here first.' };
  if (!st.attackDeck.length) return { ok: false, why: 'Your attack deck is empty.' };
  if (st.energy < a.bossEnergy) return { ok: false, why: 'Not enough energy.' };
  spendEnergy(st, a.bossEnergy, now);
  const boss = [{ id: a.bossTitan, type: a.bossType, value: a.bossDefense, boss: true }];
  // the boss has no ability; resolve() would roll the boss Titan's, so build it by hand
  const r = resolve(st, deckSide(st, st.attackDeck, 'attack'), [], { leadType: a.bossType });
  r.defense = a.bossDefense; r.defCards = boss; r.win = r.attack > r.defense;
  r.steps.defense = [{ k: 'base', i: 0, add: a.bossDefense }];
  r.ok = true; r.xp = a.bossEnergy * S.xp_per_energy; r.coins = 0; r.scrap = 0; r.card = null; r.unlocked = null;
  if (r.win) {
    if (!s.boss) {
      const c = addCard(st, a.bossTitan, now); r.card = c.card; r.isNew = c.isNew;
      r.scrap = S.boss_scrap; st.scrap += r.scrap;
      const next = C.areas[C.areas.indexOf(a) + 1];
      s.clearedAt = now;
      if (next) { st.areas[next.id].open = true; r.unlocked = next; }
    } else if (chance(st, S.boss_redrop_pct)) {
      const c = addCard(st, a.bossTitan, now); r.card = c.card; r.isNew = c.isNew;
    }
    s.boss++;
    r.coins = a.bossEnergy * 40; st.coins += r.coins;
  }
  r.levelUps = addXp(st, r.xp);
  return r;
}

// -------------------------------------------------------------------------------------------------------------- crates
export function openCrate(st, now) {
  if (st.scrap < S.crate_cost) return { ok: false, why: `A Junk Crate costs ${S.crate_cost} scrap tokens.` };
  st.scrap -= S.crate_cost;
  st.stats.crates++;
  let roll = rand(st) * 100, rarity = C.rarityOrder[0];
  for (const r of C.rarityOrder) { if (roll < R[r].crate_pct) { rarity = r; break; } roll -= R[r].crate_pct; }
  const pool = C.titans.filter(t => t.rarity === rarity);
  const res = addCard(st, pick(st, pool).id, now);
  return { ok: true, card: res.card, isNew: res.isNew, rarity };
}

// --------------------------------------------------------------------------------------------------------------- login
export function loginReady(st, now) { return st.login.lastDay !== dayNumber(st, now); }
export function nextLogin(st) { return C.login[st.login.count % C.login.length]; }

export function claimLogin(st, now) {
  if (!loginReady(st, now)) return { ok: false, why: 'Come back tomorrow.' };
  const L = nextLogin(st);
  st.login.lastDay = dayNumber(st, now);
  st.login.count++;
  const out = { ok: true, reward: L, day: ((st.login.count - 1) % C.login.length) + 1 };
  if (L.reward === 'coins') st.coins += L.amount;
  else if (L.reward === 'scrap') st.scrap += L.amount;
  else if (L.reward === 'titan') { const r = addCard(st, L.titan, now); out.card = r.card; out.isNew = r.isNew; }
  return out;
}

// ---------------------------------------------------------------------------------------------------------- save code
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function utf8(s) { const out = []; for (const ch of unescape(encodeURIComponent(s))) out.push(ch.charCodeAt(0)); return out; }
function b64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0);
    s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < bytes.length ? B64[(n >> 6) & 63] : '') + (i + 2 < bytes.length ? B64[n & 63] : '');
  }
  return s;
}
function unb64(s) {
  const bytes = [];
  for (let i = 0; i < s.length; i += 4) {
    const v = [0, 1, 2, 3].map(k => (i + k < s.length ? B64.indexOf(s[i + k]) : 0));
    if (v.some(x => x < 0)) throw new Error('bad character');
    const n = (v[0] << 18) | (v[1] << 12) | (v[2] << 6) | v[3];
    bytes.push((n >> 16) & 255);
    if (i + 2 < s.length) bytes.push((n >> 8) & 255);
    if (i + 3 < s.length) bytes.push(n & 255);
  }
  return decodeURIComponent(escape(String.fromCharCode(...bytes)));
}
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }

export function exportSave(st) { const body = b64(utf8(JSON.stringify(st))); return `ST${SAVE_VERSION}.${body}.${hash(body)}`; }

export function importSave(code) {
  const m = /^ST(\d+)\.([A-Za-z0-9_-]+)\.([0-9a-z]+)$/.exec(String(code).replace(/\s+/g, ''));
  if (!m) return { ok: false, why: "That doesn't look like a Scrapyard Titans save code." };
  if (hash(m[2]) !== m[3]) return { ok: false, why: 'The code is incomplete or has a typo (the check doesn\'t match).' };
  let st;
  try { st = JSON.parse(unb64(m[2])); } catch (e) { return { ok: false, why: 'The code could not be read.' }; }
  if (!st || st.v !== SAVE_VERSION || !Array.isArray(st.cards)) return { ok: false, why: 'That save is from a different version.' };
  return { ok: true, state: st };
}

// A save made before new areas or jobs were added to the workbook gets them (locked ones stay locked).
export function migrate(st) {
  C.areas.forEach((a, i) => {
    const s = (st.areas[a.id] ||= { open: false, boss: 0, rank: 0, jobs: {} });
    for (const j of a.jobs) s.jobs[j.id] ||= { p: 0, rank: 0 };
    if (i > 0 && st.areas[C.areas[i - 1].id].boss > 0) s.open = true;
  });
  st.cards = st.cards.filter(c => TITAN[c.id]);
  st.attackDeck = st.attackDeck.filter(u => card(st, u));
  st.defenseDeck = st.defenseDeck.filter(u => card(st, u));
  return st;
}
