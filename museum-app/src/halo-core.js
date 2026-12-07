/**
 * src/halo-core.js
 * Canonical HALO ALIQUID NIHIL Rules Engine, Cards (159+), Ring Kits, Counters,
 * Faulty Tolerance Decks, Combos, Traps, Commanders, 7 Ways to Win, Picks & Bots.
 *
 * Extracted directly from sfdimarco.github.io/public/halo/play/index.html so the
 * museum's live HALO matches run 100% identical canonical rules to sfdimarco.github.io/#/halo.
 */

const __haloCore = (() => {
const __defs = {}, __mods = {};
function require(n) { if (!__mods[n]) { const m = { exports: {} }; __mods[n] = m; __defs[n](m, m.exports, require); } return __mods[n].exports; }
__defs['./cards.js'] = function (module, exports, require) {
// HALO ALIQUID NIHIL · card data for the rules engine (v0, 2026-11-16)
// src: 'book' = Mook's book / C Mook · 'mook' = his drawing or his words · 'draft' = his rulebook draft
//      'show'  = Claude's, already on screen in an episode (in SHOW-BIBLE/10-CARDS.md)
// inv: a list of the fields on this card that Claude INVENTED for this engine (placeholders, his to change).
'use strict';

const RINGS = ['economy', 'industry', 'science', 'food', 'population', 'religion', 'politics']; // book

// type: unit (fights) · structure (blocks, A 0) · action (resolves, leaves) · commander
const C = {
  // ───────── Barbarossa's pirates (Mook)
  barbarossa: { name: 'Barbarossa', type: 'commander', A: 4, D: 5, big: 'broadside', tags: [], src: 'book', inv: ['A', 'D'] },
  frigate:    { name: 'The Beat-Up Frigate', type: 'unit', A: 3, D: 4, econ: 2, dev: 1, tags: ['ship'], src: 'show', inv: [] },
  kickflip:   { name: 'KICKFLIP', type: 'unit', A: 2, D: 1, econ: 1, dev: 0, tags: ['ship'], src: 'show', inv: [] },
  crew:       { name: "Barbarossa's Crew", type: 'unit', A: 3, D: 2, econ: 2, dev: 1, tags: [], src: 'show', inv: ['econ', 'dev'] },
  tether:     { name: 'The Tether', type: 'structure', A: 0, D: 5, econ: 3, dev: 3, tags: [], src: 'show', inv: [] },
  pirateship: { name: 'Pirate Ship', type: 'unit', A: 7, D: 3, econ: 4, dev: 0, tags: ['ship'], src: 'show', inv: ['D', 'econ', 'dev'] },
  barrage:    { name: 'Cannon Barrage', type: 'action', econ: 1, fx: 'barrage', tags: [], src: 'draft', inv: ['fx: knocks out one enemy front card with D 3 or less (his draft: 3 damage, adjacent planet)'] },

  // ───────── Queen Bloom's mushrooms (Mush)
  bloom:      { name: 'Queen Bloom', type: 'commander', A: 2, D: 6, big: 'canopy', tags: [], src: 'book', inv: ['A', 'D', 'big move CANOPY (no big move in the bible)'] },
  toadstool:  { name: 'Toadstool Guard', type: 'unit', A: 2, D: 4, econ: 2, dev: 1, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  fighters:   { name: 'Mushroom Fighters', type: 'unit', A: 3, D: 1, econ: 1, dev: 0, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  turrets:    { name: 'Two-Nosed Turrets', type: 'structure', A: 0, D: 3, econ: 2, dev: 2, tags: [], src: 'book', inv: ['D', 'econ', 'dev', 'type'] },
  slugs:      { name: 'Silk Slugs', type: 'structure', A: 0, D: 2, econ: 2, dev: 4, tags: [], src: 'book', inv: ['D', 'econ', 'dev'] },
  pyramid:    { name: 'Pirámide del Adivino', type: 'structure', A: 0, D: 4, econ: 4, dev: 5, tags: [], src: 'book', inv: ['D', 'econ', 'dev', "the book's 3x / 15 % text is not in the engine"] },
  warship:    { name: "Bloom's Warship", type: 'unit', A: 5, D: 5, econ: 5, dev: 0, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  lichen:     { name: 'Spreading Lichen', type: 'action', econ: 2, fx: 'relight', tags: [], src: 'book', inv: ['fx: relights one dark ring, yours or a team-mate\'s (can bring an out team-mate back)', 'econ'] },

  // ───────── Joanna Arch's auditors (Finley)
  arch:       { name: 'Joanna Arch', type: 'commander', A: 3, D: 4, big: 'audit', tags: [], src: 'book', inv: ['A', 'D'] },
  protectors: { name: 'Pocket Protectors', type: 'unit', A: 2, D: 1, econ: 1, dev: 1, tags: [], src: 'show', inv: [] },
  auditors:   { name: 'Army of Auditors', type: 'unit', A: 1, D: 3, econ: 2, dev: 2, tags: ['auditor'], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  station:    { name: "Arch's Battle Station", type: 'unit', A: 4, D: 6, econ: 5, dev: 1, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  takeover:   { name: 'Hostile Takeover', type: 'action', econ: 4, fx: 'takeover', tags: [], src: 'show', inv: ['fx: puts out the ECONOMY ring of one enemy, past the grid ("Economy dies")'] },
  slipper:    { name: 'The Sapphire Slipper', type: 'structure', A: 0, D: 2, econ: 2, dev: 4, tags: [], src: 'book', inv: ['D', 'econ', 'dev', 'type'] },

  // ───────── The Holy Order (Bronconius)
  doria:      { name: 'Giovanni Andrea Doria', type: 'commander', A: 3, D: 5, big: 'holyleague', tags: [], src: 'book', inv: ['A', 'D', 'big move HOLY LEAGUE (no big move in the bible)'] },
  fleet:      { name: "Doria's Fleet", type: 'unit', A: 4, D: 9, econ: 5, dev: 0, tags: [], src: 'show', inv: ['econ', 'dev'] },
  pius:       { name: 'Pope Pius V', type: 'unit', A: 0, D: 4, econ: 4, dev: 1, move: 'smite', tags: [], src: 'show', inv: ['D', 'econ', 'dev'] },
  pfrigate:   { name: "Pius V's Space Frigate", type: 'unit', A: 3, D: 3, econ: 2, dev: 1, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  firstmate:  { name: "Doria's First Mate", type: 'unit', A: 2, D: 2, econ: 1, dev: 0, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  pollen:     { name: 'The Pollen', type: 'action', econ: 5, fx: 'pollen', tags: [], src: 'book', inv: ['fx: puts out one ring of one enemy, past the grid', 'econ'] },
  tithe:      { name: 'Tithe', type: 'action', econ: 0, fx: 'gain3', tags: [], src: 'book', inv: ['fx: +3 ECON this turn'] },
  gold:       { name: 'Smugglers Gold', type: 'action', econ: 0, fx: 'gain2', tags: [], src: 'book', inv: ['fx: +2 ECON this turn'] },

  // ───────── Titania's lizards (Rose)
  titania:    { name: 'Titania', type: 'commander', A: 4, D: 3, big: 'moodpink', tags: [], src: 'book', inv: ['A', 'D', 'big move MOOD: PINK (no big move in the bible)'] },
  geconian:   { name: 'Geconian Fleet', type: 'unit', A: 3, D: 2, econ: 2, dev: 1, tags: ['science'], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  speedster:  { name: 'Fuchsia Speedster', type: 'unit', A: 5, D: 1, econ: 3, dev: 0, tags: ['science'], src: 'book', inv: ['as a card (it is her ship in the book)', 'A', 'D', 'econ', 'dev'] },
  balistrai:  { name: 'Balistrai Corporation', type: 'structure', A: 0, D: 3, econ: 3, dev: 5, income: 1, tags: ['science'], src: 'book', inv: ['D', 'econ', 'dev', 'v1: +1 ECON a turn (the pattern of his draft\'s Rum Distillery)'] },

  // ───────── Flip Capone's rats (Gil)
  capone:     { name: 'Flip Capone', type: 'commander', A: 3, D: 4, big: 'parlay', tags: [], src: 'book', inv: ['A', 'D', 'big move PARLAY (he opens parlay in the book; no big move in the bible)'] },
  cruisers:   { name: 'Rat Cruisers', type: 'unit', A: 2, D: 2, econ: 1, dev: 0, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },
  ratking:    { name: 'The Rat King', type: 'unit', A: 5, D: 7, econ: 6, dev: 1, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev', 'as a unit (open question 7)'] },
  reinforce:  { name: "Gil's reinforcements", type: 'unit', A: 3, D: 3, econ: 2, dev: 1, tags: [], src: 'book', inv: ['A', 'D', 'econ', 'dev'] },

  // ───────── The library's cards (nobody's deck) and their combo
  lucy:       { name: 'LUCY', type: 'structure', A: 0, D: 3, econ: 2, dev: 1, tags: ['grav'], src: 'show', inv: ['D', 'econ', 'dev', 'type'] },
  ikaros:     { name: 'IKAROS', type: 'structure', A: 0, D: 1, econ: 2, dev: 1, tags: ['grav'], src: 'show', inv: ['D', 'econ', 'dev', 'type'] },
  gw150914:   { name: 'GW150914', type: 'structure', A: 0, D: 2, econ: 2, dev: 1, tags: ['grav'], src: 'show', inv: ['D', 'econ', 'dev', 'type'] },
  gravdrive:  { name: 'THE GRAV DRIVE', type: 'unit', A: 7, D: 7, econ: 0, dev: 0, tags: ['anylane'], src: 'show', inv: ['A', 'D', 'it may attack any lane of any enemy'] },

  // ───────── v1 (2026-11-16, interview 2). Traps: his tick "on a square, pay now" + "each trap says its own" (trig).
  burrow:     { name: 'BURROW', type: 'trap', trig: 'attacked', econ: 2, tags: [], src: 'show', inv: ['econ', 'in these six decks (in the show it is the Fhat\'s)'] },
  brumation:  { name: 'Brumation', type: 'trap', trig: 'ringdark', econ: 3, tags: [], src: 'show', inv: ['econ', 'in these six decks (in the show it is Tortimer\'s)', 'Spring is cut down to: the ring that was hit stays lit'] },
  pasttrap:   { name: 'THE HARBOUR BOOM', type: 'trap', trig: 'pastgrid', econ: 2, tags: [], src: 'claude', inv: ['the whole card: it stops one move that goes past the grid'] },
  siege:      { name: 'WARWOLF', type: 'action', econ: 3, fx: 'siege', tags: [], src: 'claude', inv: ['the whole card: knocks out one enemy front card with D 6 or more'] },
  part:       { name: 'The Writer', type: 'structure', A: 0, D: 2, econ: 2, dev: 1, tags: ['part', 'science'], src: 'claude', inv: ['the whole card'] },
  core:       { name: 'Antikythera', type: 'structure', A: 0, D: 4, econ: 4, dev: 1, tags: ['core', 'science'], src: 'claude', inv: ['the whole card'] },

  // ───────── the library (2026-11-22, his ask: more variety, three test players). Every card here has lib: true.
  // None of them is in a deck unless a seat uses a test deck, or the dial `lib` is on. So v0 and v1 matches replay unchanged.
  // The three test players' own cards are from SHOW-BIBLE/10-CARDS.md; every NUMBER on them is Claude's unless inv says otherwise.
  // 🎩 the Fhat
  rabbit:      { name: 'Rabbit', type: 'commander', A: 2, D: 4, big: 'multiply', tags: [], lib: true, src: 'show', inv: ['A', 'D', 'MULTIPLY as coded: one of your cards becomes one in every empty square OF ITS ROW (the show had one row of four slots); the copies cannot attack that turn'] },
  jackrabbit:  { name: 'Jackrabbit', type: 'unit', A: 2, D: 1, econ: 2, dev: 0, tags: ['runner'], lib: true, src: 'show', inv: ['A', 'econ', 'dev', 'runner as coded: it may attack any EMPTY enemy lane (show: "sprints through empty slots and hits rings")'] },
  hatunit:     { name: 'Gibus', type: 'unit', A: 2, D: 3, econ: 2, dev: 1, tags: [], lib: true, src: 'claude', inv: ['the whole card: the bible gives the Fhat only the Rabbit, BURROW and Jackrabbit'] },
  // 🐢 Tortimer
  librarycard: { name: 'The library card', type: 'commander', A: 0, D: 6, big: 'none', tags: [], lib: true, src: 'show', inv: ['A', 'D'] },   // show: "It does nothing, and he still wins."
  shell:       { name: 'Shell', type: 'unit', A: 2, D: 9, econ: 4, dev: 0, tags: [], lib: true, src: 'show', inv: ['A', 'econ', 'dev'] },
  tortunit:    { name: 'Harriet', type: 'unit', A: 4, D: 4, econ: 3, dev: 1, tags: [], lib: true, src: 'claude', inv: ['the whole card: the bible gives Tortimer only Shell, Brumation and the library card'] },
  spring:      { name: 'Spring', type: 'action', econ: 2, fx: 'spring', tags: [], lib: true, src: 'show', inv: ['as its own card (in the show Spring is the second half of Brumation)', 'fx: up to two of your own dark rings relight', 'econ'] },
  tortB:       { name: "Tu'i Malila", type: 'unit', A: 2, D: 4, econ: 2, dev: 1, tags: [], lib: true, src: 'claude', inv: ['the whole card: a cheap body for his free-for-all list'] },
  // 🐦 Leo
  leocmd:      { name: "Leo's commander (face down)", type: 'commander', A: 3, D: 4, big: 'none', tags: [], lib: true, src: 'show', inv: ['A', 'D', 'no big move: who it is has not been said'] },
  absorb:      { name: 'ABSORB', type: 'action', econ: 3, fx: 'absorb', tags: [], lib: true, src: 'mook', inv: ['fx: your rings cannot go dark until your next turn', 'econ'] },
  snooze:      { name: 'SNOOZE +5', type: 'action', econ: 5, fx: 'snooze', tags: [], lib: true, src: 'mook', inv: ['fx as a rule: up to five of your own dark rings relight', 'econ'] },
  smash:       { name: 'SMASH', type: 'action', econ: 5, fx: 'smash', tags: [], lib: true, src: 'mook', inv: ['fx cut down: two rings of one enemy go dark, past the grid (EP6: every ring the other team has left)', 'econ'] },
  leoA:        { name: 'One Eye Open', type: 'unit', A: 4, D: 4, econ: 3, dev: 0, tags: [], lib: true, src: 'claude', inv: ['the whole card: the bible gives Leo only ABSORB, SNOOZE +5 and SMASH'] },
  leoB:        { name: 'Pfeilstorch', type: 'unit', A: 3, D: 4, econ: 2, dev: 1, tags: [], lib: true, src: 'claude', inv: ['the whole card'] },
  // ───── 11-22 the four ways to win, each with its own cards. Fused cards cost nothing: they are MADE by three cards in a line (COMBOS).
  portroyal:   { name: 'Port Royal', type: 'structure', A: 0, D: 7, econ: 0, dev: 2, income: 3, tags: ['fused'], lib: true, src: 'draft', inv: ['made by a combo: Pirate Cruiser + Rum Distillery + The Tether in a line (his draft: a City; its mission needs a Pirate Cruiser and pays Economy points)', 'D', 'dev', '+3 ECON a turn'] },
  archcity:    { name: 'Arcosanti', type: 'structure', A: 0, D: 8, econ: 0, dev: 3, income: 4, tags: ['fused', 'auditor'], lib: true, src: 'book', inv: ['made by a combo: Army of Auditors + The Sapphire Slipper + Arch\'s Battle Station in a line', 'D', 'dev', '+4 ECON a turn', 'it counts as an Army of Auditors for AUDIT'] },
  lab:         { name: 'Biosphere 2', type: 'structure', A: 0, D: 5, econ: 0, dev: 2, tags: ['fused', 'science', 'lab'], lib: true, src: 'claude', inv: ['the whole card. Made by a combo: Balistrai Corporation + Geconian Fleet + Fuchsia Speedster in a line. You draw one more card a turn'] },
  envoy:       { name: "Twelve Years' Truce", type: 'action', econ: 1, fx: 'envoy', tags: [], lib: true, src: 'claude', inv: ['the whole card: the Politics road (a treaty with one rival). In the deck of Finley: Joanna Arch is the politician (🗣 11-22 night)'] },
  sigil:       { name: 'The Sigil of the Holy Order', type: 'action', econ: 3, fx: 'sigil', tags: [], lib: true, src: 'book', inv: ['fx: puts out the RELIGION ring of one enemy, past the grid (book: five golden hexagons that call the Pollen)', 'econ'] },
  // 📄 from his rulebook draft and his binder, into Mook's deck when the dial `lib` is on
  cruiser:     { name: 'Pirate Cruiser', type: 'unit', A: 3, D: 2, econ: 3, dev: 0, tags: ['ship', 'anylane'], lib: true, src: 'draft', inv: ['D', 'econ', 'dev', 'reach: any lane of any enemy (his draft: power 3, "can move to adjacent planets")'] },
  distillery:  { name: 'Rum Distillery', type: 'structure', A: 0, D: 3, econ: 3, dev: 1, income: 1, tags: [], lib: true, src: 'draft', inv: ['D', 'dev', '+1 ECON at the START of your turn (his draft: at the end; cost 3 Economy + 1 Resource)'] },
  marvin:      { name: "Marvin's Inquisition", type: 'unit', A: 3, D: 3, econ: 2, dev: 1, tags: [], lib: true, src: 'book', inv: ['A', 'D', 'econ', 'dev', 'in Mook\'s deck (it is in his binder in the book)'] },
  // ───── 11-23 MIXED-DECK COMBOS (dial `mix`). 🆕 ALL Claude's, for Mook's tick. His ask: "add more cards to give more combo opportunities ...
  // add cards rather than nerfing". A mixed (Draft Night) deck fused a combo in 0 % of games: every combo needed three cards from ONE show deck.
  // Each new combo = two cards from two DIFFERENT show decks + one free basic. No show deck holds two parts of one, so show-deck games do not change.
  mycelium:    { name: 'Armillaria', type: 'structure', A: 0, D: 2, econ: 1, dev: 1, tags: ['wild'], lib: true, src: 'claude', inv: ['the whole card: Mush\'s honey fungus. In a combo line it stands in for any ONE missing card (Wikipedia: Armillaria ostoyae, the largest living thing)'] },
  misadventure: { name: 'The Misadventure', type: 'unit', A: 6, D: 6, econ: 0, dev: 1, tags: ['fused', 'ship', 'anylane'], lib: true, src: 'claude', inv: ['the whole card: Mook + Mush. Made by The Beat-Up Frigate + Toadstool Guard + a Soldier in a line'] },
  libertalia:  { name: 'Libertalia', type: 'structure', A: 0, D: 7, econ: 0, dev: 2, income: 2, tags: ['fused'], lib: true, src: 'claude', inv: ['the whole card: Mook + Gil, the pirate republic. Made by Barbarossa\'s Crew + Rat Cruisers + a Wall in a line'] },
  dilmun:      { name: 'Dilmun', type: 'structure', A: 0, D: 7, econ: 0, dev: 6, tags: ['fused'], lib: true, src: 'claude', inv: ['the whole card: Mush + Tortimer, the garden at the start of the world. Made by Two-Nosed Turrets + Harriet + a Wall in a line'] },
  uraniborg:   { name: 'Uraniborg', type: 'structure', A: 0, D: 5, econ: 0, dev: 2, tags: ['fused', 'science', 'lab'], lib: true, src: 'claude', inv: ['the whole card: Rose + Leo, Tycho\'s island observatory. Made by Geconian Fleet + Pfeilstorch + a Grunt in a line. You draw one more card a turn'] },
  palais:      { name: 'Palais des Papes', type: 'structure', A: 0, D: 7, econ: 0, dev: 1, move: 'smite', tags: ['fused'], lib: true, src: 'claude', inv: ['the whole card: Bronconius + Finley (the auditors move into the papal palace). Made by Pius V\'s Space Frigate + Army of Auditors + a Wall in a line. PAPAL SMITE'] },
  // ───── 11-23 night, v3 PLAYER CARDS (dial `v3`). 🆕 ALL Claude's, for Mook's tick. His notes: "not enough support cards", "more chess to where they can hit",
  // "DEV and ECO cards need to build not just be sitting defence blocks", the roads as their own systems. Names: obscure Wikipedia articles (his rule).
  // REACH
  caracole:    { name: 'Caracole', type: 'unit', A: 3, D: 3, econ: 2, dev: 0, tags: ['flank'], lib: true, road: 'industry', src: 'claude', inv: ['the whole card: FLANK, it may attack the lane next to its own (the cavalry wheel)'] },
  hwacha:      { name: 'Hwacha', type: 'unit', A: 3, D: 2, econ: 3, dev: 0, tags: ['volley'], lib: true, road: 'industry', src: 'claude', inv: ['the whole card: VOLLEY, it fires from any row of its lane (the Korean rocket cart)'] },
  corvus:      { name: 'Corvus', type: 'unit', A: 4, D: 3, econ: 3, dev: 0, tags: ['pierce', 'ship'], lib: true, road: 'industry', src: 'claude', inv: ['the whole card: PIERCE, it may hit the card BEHIND the front one (the Roman boarding bridge)'] },
  // SUPPORT (you, or a team-mate)
  vittles:     { name: 'Operation Vittles', type: 'action', econ: 1, fx: 'supply', tags: [], lib: true, road: 'economy', src: 'claude', inv: ['the whole card: +3 ECON for you or a team-mate (the Berlin airlift)'] },
  testudo:     { name: 'Testudo', type: 'action', econ: 2, fx: 'testudo', tags: [], lib: true, road: 'food', src: 'claude', inv: ["the whole card: you or a team-mate, rings cannot go dark until that planet's next turn (the shield tortoise)"] },
  varangian:   { name: 'Varangian Guard', type: 'unit', A: 4, D: 4, econ: 3, dev: 1, tags: ['ally'], lib: true, road: 'politics', src: 'claude', inv: ["the whole card: ALLY, it may be played on a team-mate's empty square and fight for them"] },
  carroccio:   { name: 'Carroccio', type: 'structure', A: 0, D: 4, econ: 2, dev: 1, tags: ['banner'], lib: true, road: 'industry', src: 'claude', inv: ["the whole card: BANNER, your units AND your team-mates' units in this lane get +1 A (two banners: +2)"] },
  // BUILDERS (DEV and ECO that build)
  arsenale:    { name: 'Arsenale', type: 'structure', A: 0, D: 3, econ: 3, dev: 2, tags: ['forge'], spawns: 'arsenalotto', lib: true, road: 'industry', src: 'claude', inv: ['the whole card: FORGE, at the start of your turn it puts an Arsenalotto (A 2 D 2) on an empty square next to it'] },
  arsenalotto: { name: 'Arsenalotto', type: 'unit', A: 2, D: 2, econ: 0, dev: 0, tags: ['token'], lib: true, src: 'claude', inv: ['a token: made by the Arsenale, never in a deck'] },
  palaestra:   { name: 'Palaestra', type: 'structure', A: 0, D: 3, econ: 2, dev: 2, tags: ['nurture'], lib: true, road: 'science', src: 'claude', inv: ['the whole card: TRAIN, at the start of your turn one unit next to it gets +1 A and +1 D (up to +3)'] },
  fondaco:     { name: 'Fondaco', type: 'structure', A: 0, D: 3, econ: 2, dev: 1, income: 1, ramp: 1, tags: [], lib: true, road: 'economy', src: 'claude', inv: ['the whole card: pays +1 ECON a turn, +2 from its second turn on (ramp 1: at ramp 2 the Economy starter won 69-71 %)'] },
  kontor:      { name: 'Kontor', type: 'structure', A: 0, D: 3, econ: 3, dev: 1, tags: ['kontor'], lib: true, road: 'economy', src: 'claude', inv: ['the whole card: while it stands, your units cost 1 less (never below 1)'] },
  // SCIENCE that builds itself: a machine Part that makes more Parts
  replicator:  { name: 'Clanking Replicator', type: 'structure', A: 0, D: 4, econ: 3, dev: 2, tags: ['part', 'science', 'forge'], spawns: 'cog', lib: true, road: 'science', src: 'claude', inv: ['the whole card: a machine Part; start of your turn, a Cog (a Part, D 2) on an empty square next to it (Wikipedia: Clanking replicator)'] },
  cog:         { name: 'Cog', type: 'structure', A: 0, D: 3, econ: 0, dev: 0, tags: ['part', 'science', 'token'], lib: true, src: 'claude', inv: ['a token Part: made by the Clanking Replicator, never in a deck'] },
  // THE CROWD, reworked: it is BUILT. A Burgage grows a Cottar a turn while Population is lit, and counts in the crowd itself
  burgage:     { name: 'Burgage', type: 'structure', A: 0, D: 4, econ: 2, dev: 1, tags: ['forge', 'crowd'], spawns: 'cottar', needRing: 4, lib: true, road: 'pop', src: 'claude', inv: ['the whole card: a village plot. Start of your turn, Population lit: a Cottar (A 1 D 2) on an empty square next to it. Counts in the crowd'] },
  cottar:      { name: 'Cottar', type: 'unit', A: 1, D: 3, econ: 0, dev: 0, tags: ['token', 'crowd'], lib: true, src: 'claude', inv: ['a token: made by a Burgage, never in a deck'] },
  // RELIGION, reworked: CONVERSION. Take their units; hold enough converts and the table is yours
  damascus:    { name: 'Road to Damascus', type: 'action', econ: 3, fx: 'convert', tags: [], lib: true, road: 'religion', src: 'claude', inv: ['the whole card: CONVERT an enemy front unit with D up to your FAITH (3, +1 per faith card, up to 6) onto your grid'] },
  reliquary:   { name: 'Reliquary', type: 'structure', A: 0, D: 4, econ: 2, dev: 1, tags: ['faith'], lib: true, road: 'religion', src: 'claude', inv: ['the whole card: FAITH +1 (converts bigger units)'] },
  hamelin:     { name: 'Hamelin', type: 'unit', A: 5, D: 4, econ: 0, dev: 0, tags: ['fused', 'runner'], lib: true, src: 'claude', inv: ['the whole card: The Fhat + Gil, the piper\'s town. Made by Gibus + Gil\'s reinforcements + a Grunt in a line. Runner'] },
};
// ───────── the 11-22 rebalance (dial `bal`), after the three-table sweep. A changed card is a NEW entry (id + "_b"),
// so every match recorded with the old numbers still replays. Every number changed here was Claude's to begin with.
const REBAL = {};
const rebal = (id, change, was) => { C[id + '_b'] = Object.assign({}, C[id], change, { bal: was, v2: true }); REBAL[id] = id + '_b'; };
rebal('auditors',  { A: 2, D: 4 }, 'was A 1 · D 3');      // Finley won 25 % of team games and 0 % of free-for-alls
rebal('station',   { A: 5, D: 7 }, 'was A 4 · D 6');
rebal('takeover',  { econ: 3 },    'was cost 4');
rebal('geconian',  { D: 3 },       'was D 2');            // Rose: 13 % one on one
rebal('speedster', { D: 2 },       'was D 1');
rebal('toadstool', { A: 3 },       'was A 2');            // Mush: 20 % one on one
rebal('fighters',  { D: 2 },       'was D 1');
rebal('warship',   { econ: 4 },    'was cost 5');
rebal('part',      { D: 3, econ: 1 }, 'was D 2 · cost 2');   // the science road: the machine won 0 to 2 % of games
rebal('core',      { D: 5, econ: 4 }, 'was D 4 · cost 4');
rebal('distillery', { econ: 2 },   'was cost 3');         // 11-22 evening: the ECON road's own card read 16 points weak; +1 ECON a turn pays back too slowly at 3
for (const k in C) C[k].id = k;

// three cards in a line (row, column or diagonal) fuse into one (his tick: "Three slots in a row")
const COMBOS = [{ parts: ['lucy', 'ikaros', 'gw150914'], makes: 'gravdrive' },
  // 11-22 (dial `lib`): one combo for the ECON road in two decks, one for the science road
  { parts: ['cruiser', 'distillery', 'tether'], makes: 'portroyal', lib: true },
  { parts: ['auditors', 'slipper', 'station'], makes: 'archcity', lib: true },
  { parts: ['balistrai', 'geconian', 'speedster'], makes: 'lab', lib: true }];
// 11-23 (dial `mix`): the mixed-deck combos. kInd_* are the four basics every Draft Night deck may take freely. Pushed after kits.js has made them.
const MIX_COMBOS = [
  { parts: ['frigate', 'toadstool', 'kInd_soldier'], makes: 'misadventure', mix: true },   // Mook + Mush
  { parts: ['crew', 'cruisers', 'kInd_wall'], makes: 'libertalia', mix: true },           // Mook + Gil
  { parts: ['turrets', 'tortunit', 'kInd_wall'], makes: 'dilmun', mix: true },            // Mush + Tortimer
  { parts: ['geconian', 'leoB', 'kInd_grunt'], makes: 'uraniborg', mix: true },          // Rose + Leo
  { parts: ['pfrigate', 'auditors', 'kInd_wall'], makes: 'palais', mix: true },           // Bronconius + Finley
  { parts: ['hatunit', 'reinforce', 'kInd_grunt'], makes: 'hamelin', mix: true },         // The Fhat + Gil
];

const n = (id, k) => Array(k).fill(id);
// deck sizes (20) and the number of copies are ALL Claude's.
const DECKS = {
  mook:       { who: 'Mook',       commander: 'barbarossa', cards: [...n('frigate', 4), ...n('kickflip', 4), ...n('crew', 4), ...n('tether', 3), ...n('pirateship', 3), ...n('barrage', 2)] },
  mush:       { who: 'Mush',       commander: 'bloom',      cards: [...n('toadstool', 4), ...n('fighters', 4), ...n('turrets', 3), ...n('slugs', 3), ...n('pyramid', 2), ...n('warship', 2), ...n('lichen', 2)] },
  finley:     { who: 'Finley',     commander: 'arch',       cards: [...n('protectors', 6), ...n('auditors', 5), ...n('station', 3), ...n('takeover', 3), ...n('slipper', 3)] },
  bronconius: { who: 'Bronconius', commander: 'doria',      cards: [...n('fleet', 4), ...n('pius', 2), ...n('pfrigate', 4), ...n('firstmate', 4), ...n('pollen', 2), ...n('tithe', 2), ...n('gold', 2)] },
  rose:       { who: 'Rose',       commander: 'titania',    cards: [...n('geconian', 10), ...n('speedster', 6), ...n('balistrai', 4)] },
  gil:        { who: 'Gil',        commander: 'capone',     cards: [...n('cruisers', 9), ...n('ratking', 4), ...n('reinforce', 7)] },
  // the three test players (2026-11-22). The lists and every count are Claude's.
  fhat:       { who: 'The Fhat',   commander: 'rabbit',      test: true, cards: [...n('jackrabbit', 9), ...n('hatunit', 8), ...n('burrow', 3)] },
  tortimer:   { who: 'Tortimer',   commander: 'librarycard', test: true, cards: [...n('shell', 8), ...n('tortunit', 7), ...n('brumation', 2), ...n('spring', 3)] },
  leo:        { who: 'Leo',        commander: 'leocmd',      test: true, cards: [...n('leoA', 7), ...n('leoB', 7), ...n('absorb', 2), ...n('snooze', 2), ...n('smash', 2)] },
};
// ───────── per-table lists (2026-11-22, dial `table`). The first lists above are TEAM decks: some carry a team and some are carried.
// Alone at a table that changes, so a deck may have its own 20-card list for 1 on 1 (duel) and for a free for all (ffa).
// Same cards, different counts. Every count is Claude's, found with  node _scratch/table-eval.js .
const L = (key, table, ...pairs) => { DECKS[key][table] = pairs.flatMap(([id, k]) => n(id, k)); };
TABLE_LISTS();
function TABLE_LISTS() {
  // 1 on 1: with the team lists Gil and Mook won 71 % and 64 %, Rose and Mush 19 % and 27 %. Only those four have a 1 on 1 list.
  L('gil',  'duel', ['cruisers', 7], ['ratking', 7], ['reinforce', 6]);   // 11-22 night, tune-duel.js: 62 % → 52 % (as the crowd, Gil swarmed one rival too well)
  L('mook', 'duel', ['frigate', 4], ['kickflip', 4], ['crew', 3], ['tether', 3], ['pirateship', 4], ['barrage', 2]);   // 11-22 night, _scratch/tune-duel.js (two passes): 68 % → 49 %
  L('mush', 'duel', ['toadstool', 5], ['fighters', 4], ['turrets', 3], ['slugs', 1], ['pyramid', 2], ['warship', 3], ['lichen', 2]);   // 11-22 night, tune-duel.js: 60 % → 48 %
  L('tortimer', 'duel', ['shell', 7], ['tortunit', 7], ['brumation', 3], ['spring', 3]);   // 11-22 night, tune-duel.js: 59 % → 52 %
  L('fhat', 'duel', ['jackrabbit', 10], ['hatunit', 8], ['burrow', 2]);   // 11-22 night, tune-duel.js
  L('rose', 'duel', ['geconian', 11], ['speedster', 6], ['balistrai', 3]);     // and only part of her machine (picks.js: roseMachine)
  // free for all: what wins is BODIES. With six rivals any empty lane is hit by somebody, so a deck of a few dear cards bleeds rings.
  // With the team lists Gil, Tortimer, Bronconius and Finley won 5 %, 2 %, 7 % and 9 % of seven-planet games (fair is 14 %).
  // Found by  node _scratch/tune-ffa.js  (a search that moves one card at a time between a deck's cheap body and its dear card).
  L('mook',     'ffa', ['frigate', 4], ['kickflip', 5], ['crew', 3], ['tether', 3], ['pirateship', 2], ['barrage', 3]);   // 11-22 night, _scratch/tune-ffa2.js: 30/22 % → 25/13 %
  L('finley',   'ffa', ['protectors', 5], ['auditors', 7], ['station', 2], ['takeover', 3], ['slipper', 3]);   // 11-22 night: the politician needs a front that holds a treaty
  L('bronconius', 'ffa', ['fleet', 3], ['pius', 1], ['pfrigate', 4], ['firstmate', 5], ['pollen', 2], ['tithe', 3], ['gold', 2]);   // 11-22 night, tune-ffa2.js with a fresh-game check, seats fair: 19/8 % -> 30/13 % on fresh games
  L('leo',      'ffa', ['leoA', 8], ['leoB', 7], ['absorb', 1], ['snooze', 1], ['smash', 3]);   // 11-22 night, _scratch/tune-ffa2.js: 27/29 % → 23/13 %
  L('rose',     'ffa', ['geconian', 11], ['speedster', 5], ['balistrai', 4]);   // 11-22 night, _scratch/tune-ffa2.js: 36/11 % → 35/16 %
  L('finley',   'duel', ['protectors', 5], ['auditors', 8], ['station', 1], ['takeover', 3], ['slipper', 3]);   // 11-22 night, tune-duel.js: 25 % → 51 %
  L('gil',      'ffa', ['cruisers', 11], ['ratking', 3], ['reinforce', 6]);   // 11-22 night, _scratch/tune-ffa2.js: 24/7 % → 24/15 %
  L('tortimer', 'ffa', ['shell', 7], ['tortunit', 5], ['tortB', 5], ['brumation', 1], ['spring', 2]);   // 11-22 night, tune-ffa2.js with a fresh-game check, seats fair: 32/14 % -> 23/13 %
  L('fhat', 'ffa', ['jackrabbit', 10], ['hatunit', 9], ['burrow', 1]);   // 11-22 night, tune-ffa2.js with a fresh-game check, seats fair: 13/14 % -> 23/14 %
  L('mush', 'ffa', ['toadstool', 3], ['fighters', 4], ['turrets', 4], ['slugs', 2], ['pyramid', 1], ['warship', 4], ['lichen', 2]);   // 11-22 night, tune-ffa2.js with a fresh-game check, seats fair: 20/9 % -> 25/13 %
}
// dial `v3` (11-23 night): the reworked roads' own cards join the show decks that walk them
const LIB3 = { bronconius: ['damascus', 'damascus', 'reliquary'], gil: ['burgage', 'burgage'], finley: ['varangian'] };
// dial `lib`: library cards that join an existing deck (they take the place of scaled cards, like the traps do)
const LIB = { mook: ['cruiser', 'cruiser', 'distillery', 'distillery', 'marvin', 'marvin'], bronconius: ['sigil', 'sigil', 'sigil'], finley: ['envoy', 'envoy', 'envoy'], rose: ['lucy', 'ikaros', 'gw150914'] };   // rose: a second copy of each grav card


// v1: deck size is a dial (his "30-60 … test it"). The 20-card list is scaled, copies in the same proportion (INV).
// Extras (traps, siege, Rose's science kit) take the place of scaled cards, so the deck is exactly deckSize.
function buildDeck(key, cfg) {
  const base = (cfg.table && DECKS[key][cfg.table]) || DECKS[key].cards, size = cfg.deckSize || base.length, extra = [];
  for (const id of ['burrow', 'brumation', 'pasttrap']) extra.push(...n(id, cfg.traps || 0));
  extra.push(...n('siege', cfg.siege || 0));
  if (cfg.lib && LIB[key]) extra.push(...LIB[key]);
  if (cfg.v3 && LIB3[key]) extra.push(...LIB3[key]);
  if (key === 'rose' && cfg.roseV1 && cfg.roseMachine !== 0) { const k = size / 20 * (cfg.roseMachine === undefined ? 1 : cfg.roseMachine); extra.push(...n('part', Math.round(5 * k)), ...n('core', Math.max(1, Math.round(k))), 'lucy', 'ikaros', 'gw150914'); }
  // 11-24 (Mook: players hated the 20-card list auto-filled): a Draft Night deck built at full size plays card for card.
  // 11-25 (Mook: "players need control of what goes in their deck no auto fill"): NOTHING is added. Traps and Sieges are
  // cards like any other: in the deck only if the player owns them and put them in. (DRAFT_TABLE_CARDS=1 in Node brings back
  // the 11-24 rule, the table's cards in place of basics, for a before/after in _scratch/leo-gaps.js.)
  if (DECKS[key].draft && base.length === size && !(typeof process !== 'undefined' && process.env && process.env.DRAFT_TABLE_CARDS)) return base.map(id => (cfg.bal && REBAL[id]) || id);
  if (DECKS[key].draft && base.length === size) {
    const out = base.slice();
    for (const x of extra) { let k = out.findIndex(id => /^kInd_/.test(id)); if (k < 0) k = out.length - 1; out.splice(k, 1); }
    return out.concat(extra).map(id => (cfg.bal && REBAL[id]) || id);
  }
  const cnt = {}; base.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  const ids = Object.keys(cnt), want = Math.max(ids.length, size - extra.length), out = []; let acc = 0, made = 0;
  ids.forEach((id, i) => { acc += cnt[id] * want / base.length; const m = i === ids.length - 1 ? want - made : Math.round(acc) - made; made += m; out.push(...n(id, m)); });
  return out.concat(extra).map(id => (cfg.bal && REBAL[id]) || id);
}
module.exports = { C, DECKS, RINGS, COMBOS, LIB, LIB3, REBAL, buildDeck };
require('./kits.js');   // 11-22 night: the ring kits add their characters to C and DECKS (kits.js)
COMBOS.push(...MIX_COMBOS);   // after kits.js: the basics (kInd_*) exist now
// guard: no deck that ships (show, test, kit) may hold all the named parts of a mix combo, or show-deck games would change
for (const co of MIX_COMBOS) for (const [k, d] of Object.entries(DECKS)) { const all = new Set([...d.cards, ...(d.duel || []), ...(d.ffa || []), ...(LIB[k] || [])]);
  if (co.parts.filter(x => all.has(x)).length >= 2) throw new Error(`mix combo ${co.makes}: deck ${k} holds two of its parts`); }
require('./counters.js');   // 11-24: ring-breakers (Claude's, not ticked)
require('./ft.js');
require('./answers.js');   // 11-25: answers to the bosses (Claude's, NOT ticked, not in the packs)   // 11-24: Faulty Tolerance, the other show's five decks (ft.js)

};
__defs['./kits.js'] = function (module, exports, require) {
// HALO · RING KITS (2026-11-22, night). The expansion system.  🆕 the whole file is Claude's, for Mook's tick.
//
// His ask: "a system so that we can add more names and art on a core working deck, so next season the game is easy
// to follow and character behaviours land in the 7 [rings] or a combo of those win condition starts."
//
// So a new character is NOT new numbers. It is:
//   1. a ROAD: the ring their behaviour lands on (one, or a main one + a second one)
//   2. NAMES (and later art) for the card ROLES that road uses
// Every number lives here, once, per role. Balance a role once and every character that uses it is balanced.
//
// A deck's 20-card list (scaled to the deck size like every deck):
//   CORE  11 cards every deck has: grunt ×4 · soldier ×4 · wall ×2 · heavy ×1
//   ROAD   9 cards from the main road   (or 6 from the main road + 3 from a second road)
'use strict';
const { C, DECKS, COMBOS } = require('./cards.js');

// ───── the roles. Prices sit on balance.js's fitted price line (fair = 0.39·A + 0.46·D + 0.38·DEV − 0.23 + keywords).
const ROLES = {
  // core: what every planet fields
  grunt:     { type: 'unit',      A: 2, D: 2, econ: 1, dev: 0, what: 'cheap body' },
  soldier:   { type: 'unit',      A: 3, D: 3, econ: 2, dev: 1, what: 'the line' },
  wall:      { type: 'structure', A: 0, D: 4, econ: 2, dev: 2, what: 'holds a lane, grows the planet' },
  heavy:     { type: 'unit',      A: 5, D: 5, econ: 4, dev: 0, tags: ['ship'], what: 'the big one' },
  // ⚔️ INDUSTRY · the table road: knock planets out
  brute:     { type: 'unit',      A: 4, D: 4, econ: 3, dev: 0, tags: ['ship'], what: 'hits hard' },
  runner:    { type: 'unit',      A: 2, D: 2, econ: 2, dev: 0, tags: ['runner'], what: 'runs through any empty lane' },
  barrage:   { type: 'action', econ: 2, fx: 'barrage', what: 'knocks out a low-D front card' },
  // 💰 ECONOMY · buy the win
  market:    { type: 'structure', A: 0, D: 3, econ: 2, dev: 1, income: 1, what: '+1 ECON a turn (and in a free for all, the win costs half while it stands)' },
  banker:    { type: 'unit',      A: 2, D: 4, econ: 2, dev: 1, what: 'guards the money' },
  // windfall (+3 ECON for 0) was tried and cut: two in a deck took the Economy kit from 55 % to 73 % one on one
  takeover:  { type: 'action', econ: 3, fx: 'takeover', what: "puts out a rival's Economy ring" },
  city:      { type: 'structure', A: 0, D: 8, econ: 0, dev: 3, income: 2, tags: ['fused'], what: 'MADE by market + banker + heavy in a line: +2 ECON a turn' },
  // 🔬 SCIENCE · the great machine
  part:      { type: 'structure', A: 0, D: 3, econ: 1, dev: 1, tags: ['part', 'science'], what: 'a machine piece (eight around the core)' },
  core:      { type: 'structure', A: 0, D: 5, econ: 4, dev: 1, tags: ['core', 'science'], what: 'the machine core (middle square)' },
  scientist: { type: 'unit',      A: 3, D: 2, econ: 2, dev: 1, tags: ['science'], what: 'grows +1 A/D a turn (to +3) while Science is lit' },
  // 🌾 FOOD · the harvest
  farm:      { type: 'structure', A: 0, D: 3, econ: 2, dev: 4, what: 'big growth: the planet grows back rings faster' },
  harvester: { type: 'unit',      A: 2, D: 3, econ: 2, dev: 2, what: 'fights and grows' },
  seed:      { type: 'action', econ: 1, fx: 'seed', what: 'your FOOD ring relights (only Food): a harvest, not a heal' },
  sprout:    { type: 'action', econ: 1, fx: 'sprout', what: 'one of your dark rings relights (Food first): one harvest, a small heal' },
  spring:    { type: 'action', econ: 2, fx: 'spring', what: 'up to two of your dark rings relight (Food first)' },
  // 👥 POPULATION · the crowd
  villager:  { type: 'unit',      A: 1, D: 2, econ: 1, dev: 0, tags: ['crowd'], what: 'one of the crowd: cheap, fills a square' },
  guard:     { type: 'unit',      A: 2, D: 3, econ: 2, dev: 0, tags: ['crowd'], what: 'keeps the crowd standing' },
  // 🏛️ POLITICS · the treaty
  envoy:     { type: 'action', econ: 1, fx: 'envoy', what: 'seals a treaty with one rival, until that rival aims a move at you' },
  diplomat:  { type: 'unit',      A: 2, D: 4, econ: 2, dev: 1, what: 'hard to attack: makes tearing up a treaty cost something' },
  // ⛪ RELIGION · convert the table
  sigil:     { type: 'action', econ: 3, fx: 'sigil', what: "puts out a rival's Religion ring" },
  preacher:  { type: 'unit',      A: 0, D: 4, econ: 4, dev: 1, move: 'smite', tags: ['faith'], what: 'after a turn on the grid: put out any one enemy ring' },
  acolyte:   { type: 'unit',      A: 2, D: 4, econ: 2, dev: 1, tags: ['faith'], what: 'holds the faithful' },
  revival:   { type: 'action', econ: 2, fx: 'relight', what: 'relights a dark ring (yours or a team-mate\'s)' },
};
// what each road puts in a deck: [role, copies in the 20-card list] · MAIN = 9 cards · SIX = the main road when there is a second one · SECOND = 3 cards
// tables: each road's list TUNED per table by _scratch/tune-kit.js (11-22 night), as role counts in the 20-card list. A one-road character uses them.
const ROADS = {
  // industry's big move was BROADSIDE: with a ship on every list it was worth 8 points one on one (the kit won 67 %). HOLY LEAGUE (11-22 night)
  industry: { ring: 1, label: 'INDUSTRY · knock them out', big: 'holyleague', main: [['brute', 5], ['runner', 3], ['barrage', 1]], six: [['brute', 3], ['runner', 2], ['barrage', 1]], second: [['brute', 2], ['barrage', 1]],
    tables: { team: [['grunt', 4], ['soldier', 4], ['wall', 1], ['heavy', 1], ['brute', 5], ['runner', 4], ['barrage', 1]], duel: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 2], ['brute', 1], ['runner', 6], ['barrage', 1]], ffa: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['brute', 4], ['runner', 4], ['barrage', 1]] } },
  economy:  { ring: 0, label: 'ECONOMY · buy the win',      big: 'canopy',    main: [['market', 2], ['banker', 5], ['takeover', 2]], six: [['market', 2], ['banker', 3], ['takeover', 1]], second: [['market', 2], ['banker', 1]],
    tables: { team: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 2], ['market', 1], ['banker', 5], ['takeover', 2]], duel: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['market', 2], ['banker', 5], ['takeover', 2]], ffa: [['grunt', 3], ['soldier', 4], ['wall', 2], ['heavy', 2], ['market', 2], ['banker', 5], ['takeover', 2]] } },
  science:  { ring: 2, label: 'SCIENCE · the great machine', big: 'moodpink', main: [['part', 6], ['core', 1], ['scientist', 2]], six: [['part', 5], ['core', 1]], second: [['scientist', 2], ['part', 1]],
    tables: { team: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 2], ['part', 5], ['core', 1], ['scientist', 2]], duel: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['part', 6], ['core', 1], ['scientist', 2]], ffa: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['part', 6], ['core', 1], ['scientist', 2]] } },
  food:     { ring: 3, label: 'FOOD · the harvest',          big: 'canopy',   main: [['farm', 5], ['harvester', 2], ['seed', 2]], six: [['farm', 3], ['harvester', 1], ['seed', 2]], second: [['seed', 2], ['farm', 1]],   // 🗣 11-22 night (pick B): Seeds, no Spring
    tables: { team: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['farm', 5], ['harvester', 2], ['seed', 2]], duel: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['farm', 4], ['harvester', 3], ['seed', 2]], ffa: [['grunt', 2], ['soldier', 4], ['wall', 2], ['heavy', 2], ['farm', 5], ['harvester', 2], ['seed', 3]] } },
  pop:      { ring: 4, label: 'POPULATION · the crowd',      big: 'multiply', main: [['villager', 6], ['guard', 3]], six: [['villager', 4], ['guard', 2]], second: [['villager', 3]],
    tables: { team: [['grunt', 4], ['soldier', 4], ['wall', 3], ['heavy', 1], ['villager', 5], ['guard', 3]], duel: [['grunt', 4], ['soldier', 3], ['wall', 2], ['heavy', 1], ['villager', 7], ['guard', 3]], ffa: [['grunt', 2], ['soldier', 4], ['wall', 2], ['heavy', 2], ['villager', 7], ['guard', 3]] } },
  politics: { ring: 6, label: 'POLITICS · the treaty',      big: 'canopy',     main: [['envoy', 3], ['diplomat', 5], ['brute', 1]], six: [['envoy', 2], ['diplomat', 4]], second: [['envoy', 2], ['diplomat', 1]],
    tables: { team: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['envoy', 3], ['diplomat', 5], ['brute', 1]], duel: [['grunt', 3], ['soldier', 4], ['wall', 3], ['heavy', 2], ['envoy', 3], ['diplomat', 4], ['brute', 1]], ffa: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 2], ['envoy', 4], ['diplomat', 3], ['brute', 1]] } },
  religion: { ring: 5, label: 'RELIGION · convert the table', big: 'holyleague', main: [['sigil', 3], ['preacher', 2], ['acolyte', 3], ['revival', 1]], six: [['sigil', 2], ['preacher', 2], ['acolyte', 1], ['revival', 1]], second: [['sigil', 2], ['preacher', 1]],
    tables: { team: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['sigil', 3], ['preacher', 2], ['acolyte', 3], ['revival', 1]], duel: [['grunt', 4], ['soldier', 6], ['wall', 1], ['heavy', 2], ['sigil', 2], ['preacher', 1], ['acolyte', 3], ['revival', 1]], ffa: [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1], ['sigil', 4], ['preacher', 2], ['acolyte', 2], ['revival', 1]] } },
};
const CORE = [['grunt', 4], ['soldier', 4], ['wall', 2], ['heavy', 1]];
const BOT_ROAD = { industry: 'table', economy: 'econ', science: 'science', religion: 'religion', food: 'food', pop: 'pop', politics: 'politics' };

// ───── make a character.  character('tst1', { who: 'Captain Test', main: 'economy', second: 'industry', commander: 'The Test Captain', names: { market: 'Toll Gate', ... } })
// Any role without a name gets a plain one ("Market (no name yet)"), so a new character plays on day one and the names come later.
// 11-23 (Mook: "some units are missing names ... make sure all that is filled in"): every role has a name, each from an obscure
// Wikipedia article (his rule, 10-CARDS.md). 🆕 Claude's, for his tick; sources in card-art/TICKS.md. A character's own names still win.
const ROLE_NAMES = { grunt: 'Kern', soldier: 'Gallowglass', wall: 'Hesco Bastion', heavy: 'Great Michael', brute: 'Carronade', runner: 'Chasqui', barrage: 'Congreve Rocket',
  market: 'Tianguis', banker: 'Hawaladar', takeover: 'Mississippi Bubble', city: 'Kilwa Kisiwani', part: 'Escapement', core: 'Strasbourg Clock', scientist: 'Ulugh Beg',
  farm: 'Chinampa', harvester: 'Gleaner', seed: 'Seed Ball', sprout: 'Sprout', spring: 'Spring', villager: 'Crofter', guard: 'Hayward', envoy: 'Missus Dominicus', diplomat: 'Dragoman',
  sigil: 'Sator Square', preacher: 'Boy Bishop', acolyte: 'Thurifer', revival: 'Tent Revival' };
function character(key, o) {
  const id = r => `${key}_${r}`, nm = r => (o.names && o.names[r]) || ROLE_NAMES[r] || `${r[0].toUpperCase() + r.slice(1)} (no name yet)`;
  const road = ROADS[o.main], two = o.second && ROADS[o.second];
  const list = [...CORE, ...(two ? road.six : road.main), ...(two ? two.second : [])];
  const roles = new Set(list.map(([r]) => r)); if (roles.has('market') && roles.has('banker')) roles.add('city');
  for (const r of roles) C[id(r)] = Object.assign({ tags: [] }, JSON.parse(JSON.stringify(ROLES[r])), { id: id(r), name: nm(r), role: r, lib: true, kit: key, src: 'kit', inv: ['the whole card: a kit role, numbers from kits.js'] });
  C[id('cmd')] = { id: id('cmd'), name: o.commander || `${o.who} (commander)`, type: 'commander', A: 3, D: 4, big: o.big || road.big, tags: [], lib: true, kit: key, src: 'kit', inv: ['the whole card'] };
  if (roles.has('city')) COMBOS.push({ parts: [id('market'), id('banker'), id('heavy')], makes: id('city'), lib: true });   // the heavy (one copy) makes the city rare: with the wall it formed in 81 of 100 games
  // the list as it stands has 20 cards (11 core + 9 road); a second road trades 3 main-road cards for 3 of its own
  const flat = l => l.flatMap(([r, k]) => Array(k).fill(id(r)));
  const T = (!two && road.tables) || {};   // 11-22 night: a one-road character takes its road's TUNED list for each table (_scratch/tune-kit.js); a two-road one, the plain recipe
  DECKS[key] = { who: o.who, commander: id('cmd'), cards: flat(T.team || list), kit: true, road: o.main, second: o.second || null, botRoad: BOT_ROAD[o.main] };
  if (T.duel) DECKS[key].duel = flat(T.duel);
  if (T.ffa) DECKS[key].ffa = flat(T.ffa);
  return DECKS[key];
}
// ───── four kit-only test characters: no art, no show lore, placeholder names. They exist to prove the kits, not to ship.
character('kInd', { who: 'Kit Industry', main: 'industry' });
character('kEco', { who: 'Kit Economy', main: 'economy' });
character('kSci', { who: 'Kit Science', main: 'science' });
character('kRel', { who: 'Kit Religion', main: 'religion' });
character('kFood', { who: 'Kit Food', main: 'food' });
character('kPop', { who: 'Kit Population', main: 'pop' });
character('kPol', { who: 'Kit Politics', main: 'politics' });
// show deck on the Population road (🆕, his tick): Gil (the rat swarm). The Fhat was tried and stays a fighter: as a crowd its bot fell to 18 % one on one
DECKS.gil.road = 'pop';
// 🗣 11-22 night: Joanna Arch (Finley) is the politician. Politics first, ECON second (the auditors and Arch's city stay)
DECKS.finley.road = 'politics'; DECKS.finley.second = 'economy';
// show decks whose behaviour lands on the Food road (🆕, his tick): Mush's mushrooms grow (Lichen, Silk Slugs, the Pyramid) · Tortimer sleeps and wakes (Brumation, Spring)
DECKS.mush.road = 'food'; DECKS.tortimer.road = 'food';
character('kEcoInd', { who: 'Kit Econ+Ind', main: 'economy', second: 'industry' });
module.exports = { ROLES, ROADS, CORE, character };

};
__defs['./counters.js'] = function (module, exports, require) {
// HALO · RING-BREAKERS (2026-11-24, 🆕 Claude's, not ticked yet).
// Why: the arena (ARENA-2026-11-24.md) found that a new player's deck almost never puts out the ring a rival's road
// hangs on. Losers put the ring out in 0 % of Politics wins, 5 % of Crowd, 12 % of Science, 17 % of Religion.
// Economy has Mississippi Bubble and Religion has Sator Square / The Sigil; these four fill the other rings.
// Effect `snuff`: put out ONE named ring of one enemy, past the grid (a face-down "past the grid" trap still stops it).
// Not in the peace round. The cards are in no show deck, so show games replay identically.
'use strict';
const { C } = require('./cards.js');
const RB = {
  brkSci:  { name: "Ned Ludd's Hammer", ring: 2, what: "puts out a rival's Science ring" },   // the machine breakers, 1811
  brkFood: { name: 'Locust Swarm',      ring: 3, what: "puts out a rival's Food ring" },
  brkPop:  { name: 'The Pied Piper',    ring: 4, what: "puts out a rival's Population ring" }, // he leads the crowd away
  brkPol:  { name: 'Gunpowder Plot',    ring: 6, what: "puts out a rival's Politics ring" },
};
// Economy's answer (11-24): putting out the Economy ring only pauses a bank (it relights); this drains the pile itself
C.runBank = { id: 'runBank', name: 'Run on the Bank', type: 'action', econ: 2, fx: 'drain', tags: [], lib: true, src: 'claude', what: 'a rival loses half their ECON', inv: ['the whole card (11-24 ring-breakers)'] };
for (const [id, c] of Object.entries(RB)) C[id] = Object.assign({ id, type: 'action', econ: 3, fx: 'snuff', tags: [], lib: true, src: 'claude', inv: ['the whole card (11-24 ring-breakers)'] }, c);
// ROAD INCOME (11-24, Mook: "Income for weak roads"): Economy's edge is income (Fondaco, Kontor, bankers), so the weak roads
// get a bank of their own, each paid through its OWN ring and its own plan (a rival's ring-breaker for that road shuts it).
// Guild Hall counts as crowd and Patent Office is a machine Part: a bank that stands on the grid must not block its own road (v1 did: Science 40 -> 36)
const PAY = {
  granary:   { name: 'Granary',       road: 'food', pay: 'harvest', what: '+1 ECON a turn, +1 per 2 harvests reaped (max 3), while your Food ring is lit' },
  guildhall: { name: 'Guild Hall',    road: 'pop', tags: ['crowd'], pay: 'crowd',   what: '+1 ECON a turn per 2 crowd on your grid (max 3), while your Population ring is lit' },
  patent:    { name: 'Patent Office', road: 'science', tags: ['part', 'science'], pay: 'machine', what: '+1 ECON a turn per 3 machine pieces on your grid (max 3), while your Science ring is lit' },
};
for (const [id, c] of Object.entries(PAY)) C[id] = Object.assign({ id, type: 'structure', A: 0, D: 3, econ: 2, dev: 1, tags: [], lib: true, src: 'claude', inv: ['the whole card (11-24 road income)'] }, c);
// the ring-breaker for each road's ring (Economy and Religion already had one)
const BREAKER = { economy: 'runBank', science: 'brkSci', food: 'brkFood', pop: 'brkPop', religion: 'kRel_sigil', politics: 'brkPol' };
const RARITY = { granary: 'uncommon', guildhall: 'uncommon', patent: 'uncommon', runBank: 'uncommon', brkSci: 'uncommon', brkFood: 'uncommon', brkPop: 'uncommon', brkPol: 'uncommon' };
module.exports = { RB, PAY, BREAKER, RARITY };

};
__defs['./ft.js'] = function (module, exports, require) {
// HALO · FAULTY TOLERANCE (2026-11-24). Mook: "im also making a show with chat gpt faulty tolerance and i thought it would be
// cool to have them play halo in that show too ... add them to the available cards in the library and add them into the game".
// Source: D:\Mook\Documents\ChatGPT\kipandlo\Faulty-Tolerance-Halo-Binder.html (31 cards and one print variant, five 20-card decks).
//
// src: 'ft'  = the card, its name, its deck and its count are from that binder (ChatGPT's, from the show's episodes).
// inv: what CLAUDE filled in. The binder gives numbers for 12 cards (Opening Night) and Silt Seed's cost; every other card
//      says "Gameplay values are still open". Those got the numbers of the kit ROLE that does the same job (kits.js), so they
//      sit on the price line every other card is balanced on. All of it is his to change.
// The cards are in no show deck and no starter, so show games replay identically (_scratch/replay-hash.js).
'use strict';
const { C, DECKS } = require('./cards.js');
const OPEN = role => [`A, D, cost and growth: open in the binder, so it plays as the kit role "${role}"`];
const FT = {
  // ───────── Bench Light (Kip) · SCIENCE · the great machine. Numbers from Opening Night.
  ft_foreman: { name: 'Bench Foreman', type: 'commander', A: 3, D: 4, big: 'none', inv: ['A, D (the kit commander)', 'no big move: "the episode gives the commander no ability"'] },
  ft_core:    { name: 'Lantern Core', type: 'structure', A: 0, D: 5, econ: 4, dev: 1, tags: ['core', 'science'], inv: [] },
  ft_hinge:   { name: 'Hinge Section', type: 'structure', A: 0, D: 3, econ: 1, dev: 1, tags: ['part', 'science'], inv: [] },
  ft_brace:   { name: 'Brace Section', type: 'structure', A: 0, D: 3, econ: 1, dev: 1, tags: ['part', 'science'], inv: [] },
  ft_weight:  { name: 'Counterweight Section', type: 'structure', A: 0, D: 3, econ: 1, dev: 1, tags: ['part', 'science'], inv: [] },
  ft_drum:    { name: 'Pinned Drum', type: 'structure', A: 0, D: 3, econ: 1, dev: 1, tags: ['part', 'science'], inv: [] },
  ft_runner:  { name: 'Bench Runner', type: 'unit', A: 3, D: 3, econ: 2, dev: 1, inv: [] },
  ft_hingeMis: { name: 'Hinge Section (misprint)', type: 'structure', A: 0, D: 3, econ: 1, dev: 1, tags: ['part', 'science'], variant: 'ft_hinge', inv: ['as its own card in the set (the binder: a print variant, same play as Hinge Section)'] },
  // ───────── Waymarks (Lo) · POLITICS · the treaty
  ft_keeper:  { name: 'Waykeeper', type: 'commander', A: 3, D: 4, big: 'none', inv: ['A, D (the kit commander)', 'no big move: "the episode gives the commander no ability"'] },
  ft_ink:     { name: 'Inkpot Envoy', type: 'action', econ: 1, fx: 'envoy', inv: [] },
  ft_tally:   { name: 'Split Tally Envoy', type: 'action', econ: 1, fx: 'envoy', inv: [] },
  ft_walker:  { name: 'Slate Walker', type: 'unit', A: 4, D: 4, econ: 3, dev: 0, inv: [] },
  ft_wall:    { name: 'Switchback Wall', type: 'structure', A: 0, D: 4, econ: 2, dev: 2, inv: [] },
  ft_marker:  { name: 'Marker Crew', type: 'unit', A: 2, D: 4, econ: 2, dev: 1, role: 'diplomat', inv: OPEN('diplomat') },
  ft_watch:   { name: 'Road Watch', type: 'unit', A: 3, D: 3, econ: 2, dev: 1, inv: OPEN('soldier') },
  // ───────── House Lights (Venn) · POPULATION · the crowd
  ft_caller:  { name: 'Stage Caller', type: 'commander', A: 3, D: 4, big: 'none', inv: ['A, D (the kit commander)', 'no big move: "a commander ability is still open"'] },
  ft_chorus:  { name: 'Balcony Chorus', type: 'unit', A: 1, D: 2, econ: 1, dev: 0, tags: ['crowd'], inv: OPEN('villager') },
  ft_foot:    { name: 'Footlight Crew', type: 'unit', A: 2, D: 2, econ: 1, dev: 0, tags: ['crowd'], inv: OPEN('grunt') },
  ft_usher:   { name: 'Quiet Usher', type: 'unit', A: 2, D: 3, econ: 2, dev: 0, tags: ['crowd'], inv: OPEN('guard') },
  ft_ladder:  { name: 'Ladder Hands', type: 'unit', A: 3, D: 3, econ: 2, dev: 1, tags: ['crowd'], inv: OPEN('soldier') },
  // ───────── Secondhand Row (Sill) · ECONOMY · buy the win
  ft_keep:    { name: 'Storekeeper', type: 'commander', A: 3, D: 4, big: 'none', inv: ['A, D (the kit commander)', 'no big move: "a commander ability is still open"'] },
  ft_stall:   { name: 'Secondhand Stall', type: 'structure', A: 0, D: 3, econ: 2, dev: 1, income: 1, inv: OPEN('market') },
  ft_cart:    { name: 'Yard Cart', type: 'unit', A: 2, D: 2, econ: 1, dev: 0, inv: OPEN('grunt') },
  ft_ledger:  { name: 'Ledger Hands', type: 'unit', A: 2, D: 4, econ: 2, dev: 1, inv: OPEN('banker') },
  ft_stock:   { name: 'Stockroom Wall', type: 'structure', A: 0, D: 4, econ: 2, dev: 2, inv: OPEN('wall') },
  ft_shift:   { name: 'End-of-Shift Crew', type: 'unit', A: 3, D: 3, econ: 2, dev: 1, inv: OPEN('soldier') },
  // ───────── Wet Beds (Pell) · FOOD · the harvest
  ft_bed:     { name: 'Bedkeeper', type: 'commander', A: 3, D: 4, big: 'none', inv: ['A, D (the kit commander)', 'no big move: "a commander ability is still open"'] },
  ft_reed:    { name: 'Reed Bed', type: 'structure', A: 0, D: 3, econ: 2, dev: 4, inv: OPEN('farm') },
  ft_silt:    { name: 'Silt Seed', type: 'action', econ: 1, fx: 'seed', inv: [] },
  ft_mud:     { name: 'Mudbank Crew', type: 'unit', A: 2, D: 3, econ: 2, dev: 2, inv: OPEN('harvester') },
  ft_shade:   { name: 'Shade Stakes', type: 'structure', A: 0, D: 4, econ: 2, dev: 2, inv: OPEN('wall') },
  ft_bank:    { name: 'Bank Walkers', type: 'unit', A: 3, D: 3, econ: 2, dev: 1, inv: OPEN('soldier') },
};
for (const [id, c] of Object.entries(FT)) C[id] = Object.assign({ id, tags: [], lib: true, src: 'ft', show: 'Faulty Tolerance' }, c);

// the five decks, counts as the binder lists them ("×N in the proposed deck"). ft: true marks them as the other show's players.
const n = (id, k) => Array(k).fill(id), L = (...pairs) => pairs.flatMap(([id, k]) => n(id, k));
const deck = (key, who, deckName, road, botRoad, commander, cards, tables) => { DECKS[key] = Object.assign({ who, deckName, commander, cards, ft: true, road, botRoad }, tables || {}); };
deck('ftKip', 'Kip', 'Bench Light', 'science', 'science', 'ft_foreman', L(['ft_core', 2], ['ft_hinge', 4], ['ft_brace', 3], ['ft_weight', 3], ['ft_drum', 2], ['ft_runner', 6]));
deck('ftLo', 'Lo', 'Waymarks', 'politics', 'politics', 'ft_keeper', L(['ft_ink', 2], ['ft_tally', 2], ['ft_walker', 4], ['ft_wall', 4], ['ft_marker', 4], ['ft_watch', 4]));
deck('ftVenn', 'Venn', 'House Lights', 'pop', 'pop', 'ft_caller', L(['ft_chorus', 5], ['ft_foot', 5], ['ft_usher', 5], ['ft_ladder', 5]));
deck('ftSill', 'Sill', 'Secondhand Row', 'economy', 'econ', 'ft_keep', L(['ft_stall', 4], ['ft_cart', 4], ['ft_ledger', 4], ['ft_stock', 4], ['ft_shift', 4]));
deck('ftPell', 'Pell', 'Wet Beds', 'food', 'food', 'ft_bed', L(['ft_reed', 4], ['ft_silt', 4], ['ft_mud', 4], ['ft_shade', 4], ['ft_bank', 4]));
// 1 on 1 lists (11-24, _scratch/ft-check.js, 40 games a pair against the nine show decks, kept only where fresh seeds agreed).
// As the binder lists them, one on one: Kip 88 % (the machine was whole in 5 rounds), Pell 18 %, Venn 64 %, Sill 63 %, Lo 49 %.
// Same cards, different counts (the house method: counts per table, never new numbers). Kip's and Pell's are 40-card lists.
DECKS.ftKip.duel = L(['ft_core', 2], ['ft_hinge', 4], ['ft_brace', 3], ['ft_weight', 3], ['ft_drum', 3], ['ft_runner', 25]);   // 88 % -> 60-63 %, 40 % of wins by the machine (one Part fewer: 56 % but the machine almost never finishes)
DECKS.ftPell.duel = L(['ft_reed', 2], ['ft_silt', 2], ['ft_mud', 7], ['ft_shade', 1], ['ft_bank', 8]);   // 18 % -> 51 % (more hands in the beds; the harvest itself stays rare one on one, as it is for the Food kit)
DECKS.ftVenn.duel = L(['ft_chorus', 7], ['ft_foot', 5], ['ft_usher', 5], ['ft_ladder', 3]);   // 64 % -> 55 %
DECKS.ftSill.duel = L(['ft_stall', 3], ['ft_cart', 4], ['ft_ledger', 5], ['ft_stock', 5], ['ft_shift', 3]);   // 63 % -> 54-56 %
// each card's road, for the site's road filter and the binder (the deck it ships in)
for (const d of ['ftKip', 'ftLo', 'ftVenn', 'ftSill', 'ftPell']) for (const id of new Set(DECKS[d].cards)) C[id].road = DECKS[d].road;
C.ft_hingeMis.road = 'science';
module.exports = { FT, KEYS: ['ftKip', 'ftLo', 'ftVenn', 'ftSill', 'ftPell'] };

};
__defs['./answers.js'] = function (module, exports, require) {
// HALO · ANSWERS (2026-11-25, 🆕 Claude's). Mook 11-25: "card approved", all five into the packs.
// late: true = numbered after every older card on the site, so no older card's number moves.
// Mook, 11-24: "I dont want you to nerf or make leo easier I want more options for a new player to discover that they can
// use to beat leo at the difficulty hes at."
// Why these: the 11-24 playtest report (nine runs, 0 wins in 1 on 1 against Leo) named three walls with no visible answer:
//   - face-down traps ate BROADSIDE and the one clean Economy hit            -> a card that springs a trap first
//   - "he grew them all back next turn. 7 of 7 again"                         -> a card that holds dark rings dark
//   - A 3 basics never trade with his D 4 fronts, and a poor player cannot afford a Heavy (4 ECON) -> a cheap hard hitter
// Measured with _scratch/leo-gaps.js. The cards are in no show deck and no starter, so show games replay identically.
'use strict';
const { C } = require('./cards.js');
const A = {
  canary:  { name: 'Pit Canary', type: 'action', econ: 1, fx: 'flip', what: "springs one enemy face-down card: it is turned over and lost" },   // the miners' bird: it goes in first
  frost:   { name: 'Hard Frost', type: 'action', econ: 2, fx: 'frost', what: "one enemy's dark rings stay dark until your next turn" },
  billman: { name: 'Billman', type: 'unit', A: 4, D: 2, econ: 2, dev: 0, what: 'a cheap hard hitter: A 4 ties a D 4 front, and both go' },        // the bill: a farm hook on a pole that pulled knights off horses
  // 11-25 "help weak roads": Population and Science starters are the two that only break even with Leo (leo-gaps.js)
  beadle:   { name: 'Beadle', type: 'unit', A: 2, D: 4, econ: 2, dev: 0, tags: ['crowd'], road: 'pop', what: 'a crowd member who holds the line: D 4 stops an A 3 alone, and ties an A 4' },   // the parish officer who kept order in a crowd
  flywheel: { name: 'Great Flywheel', type: 'structure', A: 0, D: 5, econ: 2, dev: 1, tags: ['part', 'science'], road: 'science', what: 'a machine Part that is also a wall: D 5 stops any single front card Leo has' },
};
for (const [id, c] of Object.entries(A)) C[id] = Object.assign({ id, tags: [], lib: true, late: true, src: 'claude', inv: ['the whole card (11-25 answers; Mook 11-25: approved for the packs; art, names and flavor await his tick)'] }, c);
module.exports = { ANSWERS: A };

};
__defs['./engine.js'] = function (module, exports, require) {
// HALO ALIQUID NIHIL · the rules engine (v0, 2026-11-16). No pictures. Seeded. The move list IS the match.
// Rules that are Mook's own are marked  MOOK ;  rules Claude invented are marked  INV  (and listed in RULES-v0.md).
'use strict';
const { C, DECKS, RINGS, COMBOS, buildDeck } = require('./cards.js');
// 2026-11-22 the library: new keywords live on new cards only (runner, MULTIPLY, absorb, snooze, smash, income on lib cards), so older matches replay unchanged.

// The dials. Every "test it" answer from the 2026-11-16 interview is a dial here.
const DEFAULTS = {
  rings: 7,              // 7 = the full game · 3 = Tortimer's quick game (EP10)
  handStart: 7,          // show
  draw: 'ring',          // 'ring' = one card per lit ring (show) · 'fixed' = drawFixed cards a turn
  drawFixed: 2,
  econ: 'ring',          // 'ring' = 1 ECON per lit ring · 'economy' = econLit while the Economy ring is lit, econDark after
  econLit: 5, econDark: 2,
  dev: 'relight',        // 'relight' = DEV on your grid adds up; at devStep one dark ring relights · 'income' = +1 ECON per devPer DEV
  devStep: 7, devPer: 3,
  target: 'numbers',     // 'numbers' = any enemy, lane k meets lane k · 'neighbours' = left lane/left planet, right/right, middle/anyone
  order: 'alternate',    // 'alternate' = A B A B A B round the table · 'team' = all of one team, then all of the other
  peace: 0,              // INV dial: 1 = nobody may attack during the first round (found by the sweep: going first wins too often)
  auditCap: 3,
  turnLimit: 240,
  // ───── v1 dials (2026-11-16, interview 2). Every default is the v0 behaviour, so v0 matches replay unchanged.
  keepEcon: 0,           // MOOK (call E): 1 = ECON you do not spend stays
  deckSize: 20,          // MOOK (call D): test 30 to 60
  handCap: 0,            // his rulebook draft: hand limit 10 (0 = none)
  ringsMode: 'feed',     // 'feed' = rings give draw/ECON (v0) · 'life' = rings are life points only: draw drawFixed, ECON econFixed
  econFixed: 5,
  dmgStays: 0,           // wall-breaker 1: a hit that does not kill stays on the card
  gang: 0,               // wall-breaker 2: two or three of your front cards hit one card together, A added up
  relightCap: 0,         // wall-breaker 3: DEV growth may relight this many rings a game (0 = no cap)
  siege: 0, siegeD: 6,   // wall-breaker 4: copies of SIEGE in every deck · it knocks out a front card with D siegeD or more
  traps: 0,              // copies of each of the three traps in every deck
  barrageCost: 1, barrageD: 3,   // call B
  econWin: 0,            // MOOK "buy the win": pay this much ECON in one go and your team wins (0 = off)
  relWin: 0,             // MOOK "convert the table": start your turn with your Religion ring lit and every living enemy's dark
  techWin: 0,            // MOOK "one great machine": Core in the middle square, Parts on the other eight
  roseV1: 0,             // Rose as econ + science player: +1 draw, science cards grow, Balistrai pays, the machine and the grav cards in her deck
  upgradeCap: 3,
  ringsMatter: 0,        // 2026-11-22: 1 = each road to a win hangs on one ring. Economy dark: no income, no buying the win. Science dark: nothing grows, the machine cannot be finished. (Religion: the conversion, as before.)
  floorEcon: 0, floorDraw: 0,   // 2026-11-22: with rings that feed you, a planet still gets at least this much ECON and this many cards a turn (no death spiral)
  spoils: 0,             // 2026-11-22: 'card' or 'econ' = whoever puts out an enemy ring draws a card / gains 1 ECON (attacking has to pay, most of all in a free for all)
  table: '',             // 2026-11-22: 'duel' or 'ffa' = use a deck's own list for that table when it has one (cards.js)
  reshuffle: 0,          // 2026-11-22: 1 = when your deck is empty, the cards you have LOST from your grid are shuffled into a new deck (actions you played are spent)
  bal: 0,                // 2026-11-22: 1 = the rebalanced versions of eight first-deck cards (cards.js REBAL)
  rotate: 0,             // 2026-11-22: 1 = the player who starts moves one seat on every round (free for all: going first every round loses)
  secondEcon: 0,         // 2026-11-22: the team that moves second starts with this much ECON (it needs keepEcon)
  ringCap: 0,            // 2026-11-22: a planet can lose at most this many rings between two of its own turns (0 = no limit)
  lib: 0,                // 2026-11-22: 1 = the library cards that join an existing deck are shuffled in (cards.js LIB)
  noMarket: 0,           // 2026-11-22 (evening): buying the win costs this many times econWin while NO card that pays ECON stands face up on your grid (0 or 1 = one price for all)
  harvestWin: 0,         // 2026-11-22 night: the FOOD road. Reap this many relit rings (Food ring lit) and win at the start of your next turn (0 = off)
  polWin: 0,             // 2026-11-22 night: the POLITICS road. This many treaties at once (or one with every rival, if fewer are left) at the start of your turn, Politics lit, wins
  crowdHold: 1,         // the crowd must start this many of your turns full (2 = it stands a second round)
  crowdWin: 0,         // 2026-11-22 night: the POPULATION road. This many units on your grid at the start of your turn, Population lit, wins (0 = off)
  harvestTurn: 0,       // 1 = a turn in which any of your rings relights is ONE harvest (not one per ring)
  foodCap: 2,           // a Food-road planet's growth may relight relightCap × foodCap rings a game
  mix: 0,
  // 2026-11-23 night (Mook's notes: support cards, reach, builders, the roads as their own systems). New KEYWORDS live on new cards only.
  v3: 0,                 // 1 = the v3 cards join decks (cards.js LIB3) · keywords on new cards work at any dial
  treatyV3: 0,           // 1 = a treaty is a PEACE PACT: the sealed rival cannot attack your cards; it may pay tearCost ECON to tear it up; if YOU hurt them, it's torn
  tearCost: 3,
  relConv: 0,            // N > 0 = the Religion road is CONVERSION: hold N converted cards at the start of your turn, Religion lit, and you win (relWin is then off)               // 2026-11-23: 1 = the mixed-deck combos (cards.js MIX_COMBOS) and the wild piece Armillaria (it stands in for one missing card of a combo)
  techHold: 0,         // 2026-11-22 (evening): 1 = the great machine must still be whole at the START of your next turn (the table gets one round to break a piece, like the conversion)
};

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// players: [{ name, team: 'A'|'B'|..., deck: key of DECKS }] in seat order (seat 0, 1, 2 ...). Up to 7 seats; empty seats are blank planets.
function newMatch(seed, players, config) { return { seed, players, config: Object.assign({}, config || {}), moves: [] }; }

function start(match) {
  const cfg = Object.assign({}, DEFAULTS, match.config);
  const r = rng(match.seed);
  const S = { cfg, r, players: [], cur: 0, turnNo: 0, pending: null, offer: null, quiet: 0, active: false, result: null, log: [], uid: 1, stats: { handAtEnd: [], firstBlood: null, drawn: {} } };
  match.players.forEach((p, i) => {
    const d = DECKS[p.deck];
    const pl = { id: i, name: p.name, team: p.team, seat: i, deckKey: p.deck,
      rings: RINGS.map((_, k) => k < cfg.rings), grid: Array(9).fill(null), hand: [], deck: shuffle(buildDeck(p.deck, cfg), r), relit: 0,
      cmd: { id: d.commander, where: 'shoulder', used: false }, econ: 0, devPool: 0, out: false,
      canopy: false, pink: false, parlay: null, league: false };
    for (let k = 0; k < cfg.handStart && pl.deck.length; k++) pl.hand.push(pl.deck.pop());
    if (cfg.minUnits) {   // 11-24 dial (Giovanni's report: "opening hand had no units"): swap non-units for the deck's next units until the hand holds minUnits
      const isU = id => C[id].type === 'unit'; let have = pl.hand.filter(isU).length;
      for (let j = pl.deck.length - 1; j >= 0 && have < cfg.minUnits; j--) if (isU(pl.deck[j])) { const out = pl.hand.findIndex(id => !isU(id)); if (out < 0) break; [pl.hand[out], pl.deck[j]] = [pl.deck[j], pl.hand[out]]; have++; } }
    S.players.push(pl); S.stats.drawn[i] = 0;
  });
  if (Array.isArray(cfg.secondEcon)) S.players.forEach((pl, i) => { pl.econ = cfg.secondEcon[i] || 0; });   // one number per seat
  else if (cfg.secondEcon) for (const pl of S.players) if (pl.team !== S.players[0].team) pl.econ = cfg.secondEcon;
  S.order = S.players.map(p => p.id);
  if (cfg.order === 'team') S.order.sort((a, b) => (S.players[a].team < S.players[b].team ? -1 : S.players[a].team > S.players[b].team ? 1 : a - b));
  S.oi = 0; S.cur = S.order[0];
  beginTurn(S);
  return S;
}

const lit = p => p.rings.filter(Boolean).length;
const say = (S, t) => S.log.push(`t${S.turnNo} ${t}`);
const card = cell => C[cell.card];
function front(p, lane) { for (let r = 0; r < 3; r++) { const c = p.grid[r * 3 + lane]; if (c) return { cell: c, sq: r * 3 + lane }; } return null; }
const atk = (S, p, cell) => cell.down ? 0 : card(cell).A + (card(cell).A > 0 ? (cell.up || 0) : 0) + (p.league && card(cell).type !== 'structure' && card(cell).A > 0 ? 2 : 0) + bannerOf(S, p, cell);
function bannerOf(S, p, cell) { if (card(cell).A <= 0 || card(cell).type === 'structure') return 0; const sq = p.grid.indexOf(cell); if (sq < 0) return 0; const lane = sq % 3; let n = 0;
  for (const q of S.players) if (!q.out && q.team === p.team) for (let r = 0; r < 3; r++) if (tagged(q.grid[r * 3 + lane], 'banner')) n++;
  return Math.min(2, n); }
const Dof = cell => cell.down ? 0 : Math.max(0, card(cell).D + (cell.up || 0) - (cell.dmg || 0));   // v1: growth and damage that stays
const tagged = (c, t) => !!c && !c.down && C[c.card].tags.includes(t);
// v3 KONTOR: your units cost 1 less while one stands (never below 1)
const costOf = (S, id, p) => { if (id === 'barrage') return S.cfg.barrageCost; const base = C[id].econ || 0; p = p || (S.players && S.players[S.cur]);
  return C[id].type === 'unit' && base > 1 && p && p.grid.some(c => tagged(c, 'kontor')) ? base - 1 : base; };
// v3 reach: the second card of a lane (PIERCE hits it), who attacks (VOLLEY fires from any row), who is hit
function second(p, lane) { let seen = 0; for (let r = 0; r < 3; r++) { const c = p.grid[r * 3 + lane]; if (c) { if (seen) return { cell: c, sq: r * 3 + lane }; seen = 1; } } return null; }
const attackerOf = (p, a) => a.sq !== undefined ? { cell: p.grid[a.sq], sq: a.sq } : front(p, a.lane);
const defenderOf = (q, a) => a.deep ? second(q, a.at) : front(q, a.at);
const ADJ = sq => [sq - 3, sq + 3, sq % 3 ? sq - 1 : -1, sq % 3 < 2 ? sq + 1 : -1].filter(i => i >= 0 && i < 9);
const faithOf = p => 3 + Math.min(3, p.grid.filter(c => tagged(c, 'faith')).length);   // v3 CONVERSION: a unit with D up to this can be converted
const converts = p => p.grid.filter(c => c && !c.down && c.convert !== undefined).length;
const incomeOf = c => C[c.card].income + (C[c.card].ramp ? Math.min(C[c.card].ramp, c.age || 0) : 0);   // v3 FONDACO: income that grows while it stands
// a planet a rival may not attack: PARLAY, or (treatyV3) a planet that holds a treaty with that rival
const shielded = (S, q, p) => q.parlay === p.id || (!!S.cfg.treatyV3 && (q.seals || []).includes(p.id));
const RELIGION = RINGS.indexOf('religion');
const living = S => S.players.filter(p => !p.out);
const enemies = (S, p) => S.players.filter(q => !q.out && q.team !== p.team);
// 2026-11-22 dial ringCap: a planet can lose only this many rings between two of its own turns (so nobody is stripped before they can answer)
const ECONOMY = 0, SCIENCE = 2, FOOD = 3, POP = 4;
// 11-22 night, the POPULATION road · THE CROWD: units (not walls, machines or traps; not your commander) on your squares. crowdWin of them, still there at the
// start of your next turn with your Population ring lit, wins. The answer: knock one out, or put out their Population ring.
// 11-22 night, the POLITICS road · THE TREATY: an Envoy seals a treaty with one rival. Hold a treaty with every living rival at the start of your turn,
// Politics ring lit: you win. A rival tears up its treaty with you by aiming any move at you. Peace is the politician's weapon; war is the answer.
const POLITICS = 6;
// polWin = how many treaties you need at once (never more than the rivals still in): 1 on 1 that is one; at a big table it is a few, not all
const treaties = (S, p) => enemies(S, p).filter(q => (p.seals || []).includes(q.id)).length;
const sealedAll = (S, p) => { const en = enemies(S, p); return en.length > 0 && treaties(S, p) >= Math.min(en.length, S.cfg.polWin || en.length); };
function roadPay(S, p, c) { if (!c || c.down || !card(c).pay) return 0; const k = card(c).pay;
  if (k === 'harvest') return p.rings[FOOD] ? 1 + Math.min(2, Math.floor((p.harvest || 0) / 2)) : 0;
  if (k === 'crowd') return p.rings[POP] ? Math.min(3, Math.floor(crowd(p) / 2)) : 0;
  if (k === 'machine') return p.rings[SCIENCE] ? Math.min(3, Math.floor(p.grid.filter(x => x && !x.down && (card(x).tags.includes('part') || card(x).tags.includes('core'))).length / 3)) : 0;
  return 0; }
const crowd = p => p.grid.filter(c => c && !c.down && !c.isCmd && (card(c).type === 'unit' || card(c).tags.includes('crowd'))).length;
const roadOf = p => DECKS[p.deckKey] && DECKS[p.deckKey].road;   // the ring a deck's behaviour lands on (kits.js), for the road perks
// 11-22 night, the FOOD road · THE HARVEST: every ring that relights on your planet is reaped (growth, Spring, Lichen, SNOOZE …), while your Food ring is lit.
// Reap harvestWin and you win at the start of your next turn, if your Food ring is still lit. The answer: put out their Food ring.
function reap(S, p, n) {
  if (!S.cfg.harvestWin || n <= 0 || p.out || !p.rings[FOOD]) return;
  if (S.cfg.harvestTurn) { if (p.reaped === S.turnNo) return; p.reaped = S.turnNo; n = 1; }   // one harvest a turn, however many rings come back: a burst of relight cards was a cliff (one Lichen moved Mush 5 % → 40 %)
  const was = p.harvest || 0; p.harvest = was + n;
  if (was < S.cfg.harvestWin && p.harvest >= S.cfg.harvestWin) say(S, `${p.name}'s HARVEST IS IN: put out ${p.name}'s Food ring before ${p.name}'s next turn`);
}
const ringOK = (S, p, k) => !S.cfg.ringsMatter || p.rings[k];
const baseId = id => id && id.replace(/_b$/, '');
const machine = c => card(c).tags.includes('part') || card(c).tags.includes('core');
const capped = (S, p) => !!S.cfg.ringCap && (p.lost || 0) >= S.cfg.ringCap;
// a card that pays its owner ECON every turn (Balistrai pays only Rose, as before)
const pays = (S, p, c) => !!c && !c.down && !!card(c).income && ((S.cfg.roseV1 && p.deckKey === 'rose') || !!card(c).lib);
const market = (S, p) => p.grid.some(c => pays(S, p, c));
const winPrice = (S, p) => S.cfg.econWin * (S.cfg.noMarket > 1 && !market(S, p) ? S.cfg.noMarket : 1);   // the ECON road is BUILT: a market on your grid, or you pay noMarket times the price
const whole = (S, p) => p.grid.every((c, i) => c && !c.down && card(c).tags.includes(i === 4 ? 'core' : 'part'));

function beginTurn(S) {
  const p = S.players[S.cur]; S.turnNo++; S.active = false;
  p.canopy = false; p.pink = false; p.parlay = null; p.league = false; p.lost = 0;       // "until your next turn" effects end
  for (const q of S.players) if (q.frostBy === p.id) q.frostBy = undefined;   // 11-25: a Hard Frost lasts one round
  for (const c of p.grid) if (c) { c.attacked = false; if (c.frozen) c.frozen--; if (card(c).move === 'smite') c.charge = Math.min(2, (c.charge || 0) + 1); }
  if (S.cfg.harvestWin && (p.harvest || 0) >= S.cfg.harvestWin && p.rings[FOOD]) { say(S, `${p.name} brings in the harvest`); return finish(S, { type: 'win', team: p.team, how: 'food' }); }
  if (S.cfg.polWin && p.rings[POLITICS] && sealedAll(S, p)) { say(S, `${p.name} holds its treaties: the table is at peace on ${p.name}'s terms`); return finish(S, { type: 'win', team: p.team, how: 'politics' }); }
  if (S.cfg.crowdWin) { const full =crowd(p) >= S.cfg.crowdWin && p.rings[POP]; p.crowdCount = full ? (p.crowdCount || 0) + 1 : 0;   // crowdHold: how many of your turns it must start full
    if (full && p.crowdCount >= (S.cfg.crowdHold || 1)) { say(S, `${p.name}'s crowd fills the planet`); return finish(S, { type: 'win', team: p.team, how: 'pop' }); } }
  const life = S.cfg.ringsMode === 'life', rose =S.cfg.roseV1 && (p.deckKey === 'rose' || (DECKS[p.deckKey] && DECKS[p.deckKey].road === 'science'));   // 11-22 night: the science road's perks go to any science-road deck (kits.js)
  if (S.cfg.relConv && p.rings[RELIGION] && converts(p) >= S.cfg.relConv) { say(S, `${p.name} holds ${converts(p)} converts: the table is converted`); return finish(S, { type: 'win', team: p.team, how: 'religion' }); }
  if (S.cfg.relWin && !S.cfg.relConv) { const conv = p.rings[RELIGION] && enemies(S, p).length && enemies(S, p).every(q => !q.rings[RELIGION]); p.relCount = conv ? (p.relCount || 0) + 1 : 0;
    if (conv && p.relCount >= S.cfg.relWin) { say(S, `${p.name}'s Religion ring is the only one lit: the table is converted`); return finish(S, { type: 'win', team: p.team, how: 'religion' }); }
    if (conv) say(S, `${p.name} is CONVERTING THE TABLE: put out ${p.name}'s Religion ring or relight your own before ${p.name}'s next turn`); }
  if (S.cfg.techWin && S.cfg.techHold) { const up = whole(S, p) && ringOK(S, p, SCIENCE);   // the machine has to stand a whole round
    if (up && p.whole) { say(S, `${p.name}'s great machine still stands: it starts`); return finish(S, { type: 'win', team: p.team, how: 'tech' }); }
    if (up) say(S, `${p.name}'s GREAT MACHINE IS WHOLE: break a piece or put out ${p.name}'s Science ring before ${p.name}'s next turn`);
    p.whole = up; }
  builders(S, p);
  if (rose && ringOK(S, p, SCIENCE)) for (const c of p.grid) if (c && !c.down && card(c).tags.includes('science')) c.up = Math.min(S.cfg.upgradeCap, (c.up || 0) + 1);
  const n = (life || S.cfg.draw !== 'ring' ? S.cfg.drawFixed : Math.max(lit(p), S.cfg.floorDraw)) + (rose ? 1 : 0) + (ringOK(S, p, SCIENCE) ? p.grid.filter(c => c && !c.down && card(c).tags.includes('lab')).length : 0);
  let got = 0; for (let k = 0; k < n && (!S.cfg.handCap || p.hand.length < S.cfg.handCap); k++) {
    if (!p.deck.length && S.cfg.reshuffle && p.discard && p.discard.length) { p.deck = shuffle(p.discard, S.r); p.discard = []; say(S, `${p.name}'s deck is empty: ${p.deck.length} lost cards are shuffled into a new one`); }
    if (!p.deck.length) break; p.hand.push(p.deck.pop()); got++; }
  S.stats.drawn[p.id] += got; if (got) S.active = true;
  p.econ = (S.cfg.keepEcon ? p.econ : 0) + (life ? S.cfg.econFixed : S.cfg.econ === 'ring' ? Math.max(lit(p), S.cfg.floorEcon) : (p.rings[0] ? S.cfg.econLit : S.cfg.econDark));
  if (ringOK(S, p, ECONOMY)) p.econ += p.grid.reduce((s, c) => s + (pays(S, p, c) ? incomeOf(c) : 0), 0);
  p.econ += p.grid.reduce((s, c) => s + roadPay(S, p, c), 0);   // 11-24 road income (counters.js): Granary, Guild Hall, Patent Office
  if (S.cfg.dev === 'income') p.econ += Math.floor(devSum(p) / S.cfg.devPer);
  say(S, `${p.name} draws ${got}, has ${p.econ} ECON`);
}
// v3 BUILDERS, at the start of your turn: a FORGE puts a token unit on an empty square next to it (a crowd forge needs Population lit);
// a NURTURE card trains one unit next to it (+1 A / +1 D, up to upgradeCap); a RAMP card's income grows by one (up to its ramp)
function builders(S, p) {
  for (let sq = 0; sq < 9; sq++) { const c = p.grid[sq]; if (!c || c.down) continue; const cd = card(c);
    if (cd.ramp) c.age = (c.age || 0) + 1;
    if (cd.tags.includes('forge') && cd.spawns && (!cd.needRing || p.rings[cd.needRing])) {
      const to = ADJ(sq).filter(i => !p.grid[i]).sort((a, b) => a - b)[0];
      if (to !== undefined) { p.grid[to] = { uid: S.uid++, card: cd.spawns, attacked: true, charge: 0 }; say(S, `${p.name}'s ${cd.name} makes ${/^[AEIOU]/i.test(C[cd.spawns].name) ? "an" : "a"} ${C[cd.spawns].name}`); } }
    if (cd.tags.includes('nurture')) { const u = ADJ(sq).map(i => p.grid[i]).filter(x => x && !x.down && !x.isCmd && card(x).type === 'unit' && card(x).A > 0 && (x.up || 0) < S.cfg.upgradeCap).sort((a, b) => (a.up || 0) - (b.up || 0) || card(b).A - card(a).A)[0];
      if (u) { u.up = (u.up || 0) + 1; say(S, `${p.name}'s ${cd.name} trains ${card(u).name} (+${u.up})`); } } }
}
const devSum = p => p.grid.reduce((s, c) => s + (c ? (card(c).dev || 0) : 0), 0);

// who can player p's lane hit?  → [{ tp, lane }]
function targets(S, p, lane, any) {
  const en = enemies(S, p).filter(q => !shielded(S, q, p));
  if (any) return en.flatMap(q => [0, 1, 2].map(l => ({ tp: q.id, lane: l })));
  if (S.cfg.target === 'numbers' || lane === 1) return en.map(q => ({ tp: q.id, lane }));
  // neighbours (INV): left lane (0) → the next planet on your left, right lane (2) → on your right. Blank and out planets are skipped;
  // if the first live planet that way is a team-mate, that side is quiet.
  const dir = lane === 0 ? -1 : 1, N = 7;
  for (let k = 1; k < N; k++) { const seat = ((p.seat + dir * k) % N + N) % N; const q = S.players.find(x => x.seat === seat && !x.out); if (!q) continue; return q.team !== p.team && !shielded(S, q, p) ? [{ tp: q.id, lane: 2 - lane }] : []; }
  return [];
}

function legal(S) {
  if (S.result) return [];
  if (S.pending) { const o = [{ t: 'pass' }]; return o.concat(bigOptions(S, S.players[S.pending.responder]).filter(b => b.tp === S.pending.from).map(b => Object.assign({}, b, { t: 'answer' }))); }
  const p = S.players[S.cur], o = [];
  const peace = S.turnNo <= S.cfg.peace * S.players.length;
  const empty = p.grid.map((c, i) => c ? -1 : i).filter(i => i >= 0);
  for (const id of new Set(p.hand)) {
    const cd = C[id]; if (costOf(S, id) > p.econ) continue;
    if (cd.type === 'action') {
      if (peace && (cd.fx === 'barrage' || cd.fx === 'takeover' || cd.fx === 'pollen' || cd.fx === 'siege' || cd.fx === 'smash')) continue;
      if (cd.fx === 'absorb') o.push({ t: 'play', card: id });
      if (cd.fx === 'seed' && !frosted(p) && !p.rings[FOOD] && FOOD < S.cfg.rings) o.push({ t: 'play', card: id });   // 🗣 11-22 night (his pick B): a Food-only relight
      if ((cd.fx === 'snooze' || cd.fx === 'spring' || cd.fx === 'sprout') && !frosted(p) && p.rings.some((on, k) => !on && k < S.cfg.rings)) o.push({ t: 'play', card: id });
      if (cd.fx === 'smash') for (const q of enemies(S, p)) if (!capped(S, q)) o.push({ t: 'play', card: id, tp: q.id });
      if (cd.fx === 'siege') for (const q of enemies(S, p)) for (let l = 0; l < 3; l++) { const f = front(q, l); if (f && !q.pink && !f.cell.down && Dof(f.cell) >= S.cfg.siegeD) o.push({ t: 'play', card: id, tp: q.id, lane: l }); }
      if (cd.fx === 'gain3' || cd.fx === 'gain2') o.push({ t: 'play', card: id });
      if (cd.fx === 'barrage') for (const q of enemies(S, p)) for (let l = 0; l < 3; l++) { const f = front(q, l); if (f && !q.pink && Dof(f.cell) <= S.cfg.barrageD) o.push({ t: 'play', card: id, tp: q.id, lane: l }); }
      if (cd.fx === 'envoy' && !peace) for (const q of enemies(S, p)) if (!(p.seals || []).includes(q.id)) o.push({ t: 'play', card: id, tp: q.id });   // not in the peace round: the rival must get a turn to answer
      if (cd.fx === 'sigil') { if (!peace) for (const q of enemies(S, p)) if (q.rings[RELIGION] && !capped(S, q)) o.push({ t: 'play', card: id, tp: q.id }); }
      if (cd.fx === 'takeover') for (const q of enemies(S, p)) if (q.rings[0] && !capped(S, q)) o.push({ t: 'play', card: id, tp: q.id });
      if (cd.fx === 'flip' && !peace) for (const q of enemies(S, p)) q.grid.forEach((c, sq) => { if (c && c.down) o.push({ t: 'play', card: id, tp: q.id, fsq: sq }); });   // 11-25 answers.js: spring a face-down card
      if (cd.fx === 'frost' && !peace) for (const q of enemies(S, p)) if (!q.frostBy && q.frostBy !== 0 && q.rings.some((on, k) => !on && k < S.cfg.rings)) o.push({ t: 'play', card: id, tp: q.id });   // 11-25 answers.js: dark rings stay dark for a round
      if (cd.fx === 'drain' && !peace) for (const q of enemies(S, p)) if (q.econ >= 2) o.push({ t: 'play', card: id, tp: q.id });   // 11-24 Run on the Bank
      if (cd.fx === 'snuff' && !peace) for (const q of enemies(S, p)) if (q.rings[cd.ring] && !capped(S, q)) o.push({ t: 'play', card: id, tp: q.id, ring: cd.ring });   // 11-24 ring-breakers (counters.js)
      if (cd.fx === 'pollen') for (const q of enemies(S, p)) if (!capped(S, q)) q.rings.forEach((on, k) => { if (on) o.push({ t: 'play', card: id, tp: q.id, ring: k }); });
      if (cd.fx === 'relight') for (const q of S.players) if (q.team === p.team && !frosted(q) && (!q.out || q.cmd.where !== 'out')) q.rings.forEach((on, k) => { if (!on && k < S.cfg.rings) o.push({ t: 'play', card: id, tp: q.id, ring: k }); });
      if (cd.fx === 'supply') for (const q of S.players) if (q.team === p.team && !q.out) o.push({ t: 'play', card: id, tp: q.id });
      if (cd.fx === 'testudo') for (const q of S.players) if (q.team === p.team && !q.out && !q.canopy) o.push({ t: 'play', card: id, tp: q.id });
      if (cd.fx === 'convert' && !peace && empty.length) for (const q of enemies(S, p)) if (!q.pink) for (let l = 0; l < 3; l++) { const f = front(q, l); if (f && !f.cell.down && !f.cell.isCmd && card(f.cell).type === 'unit' && Dof(f.cell) <= faithOf(p)) o.push({ t: 'play', card: id, tp: q.id, lane: l }); }
    } else { for (const sq of empty) o.push({ t: 'play', card: id, sq });
      if (cd.tags.includes('ally')) for (const q of S.players) if (q.team === p.team && q.id !== p.id && !q.out) q.grid.forEach((c, sq) => { if (!c) o.push({ t: 'play', card: id, sq, tp: q.id }); });   // v3: send it to a team-mate
      // 11-22: a machine piece may be BUILT OVER one of your own cards (the nine squares are otherwise full long before the machine is)
      if (S.cfg.techWin && S.cfg.lib && (cd.tags.includes('part') || cd.tags.includes('core'))) p.grid.forEach((c, sq) => { if (c && !c.isCmd && !machine(c)) o.push({ t: 'play', card: id, sq }); }); }
  }
  if (p.cmd.where === 'shoulder') for (const sq of empty) o.push({ t: 'deploy', sq });
  for (let lane = 0; lane < 3 && !peace; lane++) {
    const f = front(p, lane); if (!f || f.cell.attacked || f.cell.frozen || atk(S, p, f.cell) <= 0) continue;
    const tgs = targets(S, p, lane, card(f.cell).tags.includes('anylane'));
    if (card(f.cell).tags.includes('flank')) for (const l2 of [lane - 1, lane + 1]) if (l2 >= 0 && l2 < 3) for (const tg of targets(S, p, l2, false)) if (!tgs.some(t => t.tp === tg.tp && t.lane === tg.lane)) tgs.push(tg);   // v3 FLANK: the lanes next to its own
    if (card(f.cell).tags.includes('runner')) for (const q of enemies(S, p)) if (!shielded(S, q, p)) for (let l = 0; l < 3; l++) if (!front(q, l) && !tgs.some(t => t.tp === q.id && t.lane === l)) tgs.push({ tp: q.id, lane: l });   // runner: any EMPTY enemy lane
    for (const tg of tgs) {
      const q = S.players[tg.tp], d = front(q, tg.lane);
      if (d) { if (!q.pink) { o.push({ t: 'attack', lane, tp: q.id, at: tg.lane }); const d2 = card(f.cell).tags.includes('pierce') && second(q, tg.lane); if (d2 && !d2.cell.down) o.push({ t: 'attack', lane, tp: q.id, at: tg.lane, deep: 1 }); } }   // v3 PIERCE: the card behind
      else if (!capped(S, q)) q.rings.forEach((on, k) => { if (on) o.push({ t: 'attack', lane, tp: q.id, at: tg.lane, ring: k }); });
    }
  }
  // v3 VOLLEY: it fires from any row, straight across its lane
  if (!peace) p.grid.forEach((c, sq) => { const lane = sq % 3; if (!tagged(c, 'volley') || front(p, lane).sq === sq || c.attacked || c.frozen || atk(S, p, c) <= 0) return;
    for (const tg of targets(S, p, lane, false)) { const q = S.players[tg.tp], d = front(q, tg.lane);
      if (d) { if (!q.pink) o.push({ t: 'attack', lane, tp: q.id, at: tg.lane, sq }); } else if (!capped(S, q)) q.rings.forEach((on, k) => { if (on) o.push({ t: 'attack', lane, tp: q.id, at: tg.lane, ring: k, sq }); }); } });
  if (S.cfg.treatyV3) for (const q of enemies(S, p)) if ((q.seals || []).includes(p.id) && p.econ >= S.cfg.tearCost) o.push({ t: 'tear', tp: q.id });   // pay to tear up a treaty
  if (S.cfg.gang && !peace) {   // v1 wall-breaker 2 (INV): ganging cards may all hit the same enemy lane
    const ok = [0, 1, 2].filter(l => { const f = front(p, l); return f && !f.cell.attacked && !f.cell.frozen && atk(S, p, f.cell) > 0; });
    const sets = []; for (let i = 0; i < ok.length; i++) for (let j = i + 1; j < ok.length; j++) sets.push('' + ok[i] + ok[j]); if (ok.length === 3) sets.push('012');
    for (const lanes of sets) for (const q of enemies(S, p)) if (!shielded(S, q, p) && !q.pink) for (let l = 0; l < 3; l++) if (front(q, l)) o.push({ t: 'gang', lanes, tp: q.id, at: l });
  }
  if (S.cfg.econWin && p.econ >= winPrice(S, p) && ringOK(S, p, ECONOMY) && (!S.cfg.econHold || p.banked)) o.push({ t: 'buywin' });
  if (!peace) p.grid.forEach((c, sq) => { if (c && card(c).move === 'smite' && (c.charge || 0) >= 2 && !c.attacked) for (const q of enemies(S, p)) if (!capped(S, q)) q.rings.forEach((on, k) => { if (on) o.push({ t: 'smite', sq, tp: q.id, ring: k }); }); });
  if (!peace) for (const b of bigOptions(S, p)) o.push(b);
  if (!S.offer) o.push({ t: 'offer' });
  else if (S.offer.from !== p.id && S.players[S.offer.from].team !== p.team && !S.offer.yes.includes(p.id)) o.push({ t: 'accept' });
  o.push({ t: 'end' });
  return o;
}

function bigOptions(S, p) {
  const o = []; if (p.out || p.cmd.used || p.cmd.where === 'out') return o;
  const big = C[p.cmd.id].big, en = enemies(S, p);
  const count = tag => p.grid.filter(c => c && card(c).tags.includes(tag)).length;
  if (big === 'broadside' && count('ship')) for (const q of en) if (!capped(S, q)) q.rings.forEach((on, k) => { if (on) o.push({ t: 'big', big, tp: q.id, ring: k }); });
  if (big === 'audit' && count('auditor')) for (const q of en) if (!capped(S, q)) o.push({ t: 'big', big, tp: q.id });
  if (big === 'canopy' || big === 'holyleague' || big === 'moodpink') o.push({ t: 'big', big });
  if (big === 'parlay') for (const q of en) o.push({ t: 'big', big, tp: q.id });
  if (big === 'multiply') p.grid.forEach((c, sq) => { const r = sq - sq % 3; if (c && !c.isCmd && !c.down && [r, r + 1, r + 2].some(i => !p.grid[i])) o.push({ t: 'big', big, sq }); });
  return o;
}

// a rival that really HURTS a planet it has a treaty with (a ring put out, a card knocked out) tears the treaty up
function tear(S, p) { const a = S.players[S.cur]; if (a && a.team !== p.team && (p.seals || []).includes(a.id)) { p.seals = p.seals.filter(i => i !== a.id); say(S, `${a.name} tears up the treaty with ${p.name}`); } }
function knock(S, p, sq) { // a card leaves the table
  const c = p.grid[sq]; p.grid[sq] = null; if (!c) return; tear(S, p);
  if (!c.isCmd && S.cfg.reshuffle && !C[c.card].tags.includes('token')) (p.discard = p.discard || []).push(c.card);
  if (c.isCmd) { p.cmd.where = 'out'; say(S, `${p.name}'s commander ${C[c.card].name} is knocked out: ${p.name} is OUT`); putOut(S, p); } // MOOK: lose your commander, you are out
}
function putOut(S, p) { if (p.out) return; p.out = true; p.grid.fill(null); if (p.cmd.where === 'grid') p.cmd.where = 'shoulder'; } // a planet gone dark sends its commander back to the shoulder (found in playtest 1)
function dark(S, p, k, why) {
  if (p.canopy) { say(S, `${p.name}'s canopy holds (${why})`); return false; }
  if (!p.rings[k]) return false;
  if (capped(S, p)) { say(S, `${p.name}'s halo holds: ${S.cfg.ringCap} rings is all it can lose before its next turn (${why})`); return false; }
  const tr = p.grid.findIndex(c => c && c.down && card(c).trig === 'ringdark');
  if (tr >= 0) { const a = S.players[S.cur]; p.grid[tr] = null; say(S, `${p.name}'s face-down card flips: BRUMATION. Snow. The ${RINGS[k]} ring stays lit (${why})`);
    if (a.team !== p.team) for (let l = 0; l < 3; l++) { const f = front(a, l); if (f) f.cell.frozen = 2; } return false; }
  p.rings[k] = false; p.lost = (p.lost || 0) + 1; say(S, `${p.name}'s ${RINGS[k]} ring goes dark (${why})`); tear(S, p);
  if (!S.stats.firstBlood) S.stats.firstBlood = S.players[S.cur].team;
  if (S.cfg.spoils) { const a = S.players[S.cur]; if (a.team !== p.team && !a.out) {
    if (S.cfg.spoils === 'econ') a.econ++;
    else if (!S.cfg.handCap || a.hand.length < S.cfg.handCap) { if (!a.deck.length && S.cfg.reshuffle && a.discard && a.discard.length) { a.deck = shuffle(a.discard, S.r); a.discard = []; } if (a.deck.length) a.hand.push(a.deck.pop()); } } }
  if (lit(p) === 0) { say(S, `${p.name}'s planet goes quiet: OUT`); putOut(S, p); }
  return true;
}
// v1: a move that goes past the grid. A face-down trap that says "past the grid" stops all of it (call C).
function past(S, q, rings, why) {
  const tr = q.grid.findIndex(c => c && c.down && card(c).trig === 'pastgrid');
  if (tr >= 0) { say(S, `${q.name}'s face-down card flips: ${card(q.grid[tr]).name} stops ${why}`); q.grid[tr] = null; return; }
  for (const k of rings) dark(S, q, k, why);
}
function trapHit(S, p, q, d, cells) {   // an attack lands on a face-down card
  const t = card(d.cell);
  if (t.trig === 'attacked') { say(S, `${q.name}'s face-down card flips: ${t.name}. What attacked falls in`); q.grid[d.sq] = null; for (const f of cells) knock(S, p, f.sq); }
  else { say(S, `${q.name}'s face-down ${t.name} is knocked out before its moment`); q.grid[d.sq] = null; }
}
function auditRings(S, p, q) { const n = Math.min(S.cfg.auditCap, p.grid.filter(c => c && card(c).tags.includes('auditor')).length); return q.rings.map((on, k) => on ? k : -1).filter(k => k >= 0).slice(0, n); }
function bigDamage(S, p, a) { const q = S.players[a.tp]; return a.big === 'broadside' ? [a.ring] : a.big === 'audit' ? auditRings(S, p, q) : []; }

function checkCombos(S, p) {
  const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  for (const co of COMBOS) for (const l of L) {
    if ((co.lib && !S.cfg.lib) || (co.mix && !S.cfg.mix)) continue;
    const ids = l.map(i => p.grid[i] && !p.grid[i].down && baseId(p.grid[i].card)); if (ids.includes(null) || ids.includes(undefined) || ids.includes(false)) continue;
    // 11-23 (dial mix): ONE wild card (Armillaria) in the line stands in for one missing part
    const wild = S.cfg.mix ? ids.filter(x => C[x].tags.includes('wild')).length : 0, missing = co.parts.filter(x => !ids.includes(x)).length;
    if (missing === 0 || (missing === 1 && wild === 1)) { l.forEach(i => p.grid[i] = null); p.grid[l[1]] = { uid: S.uid++, card: co.makes, attacked: true }; say(S, `${p.name}: three in a row fuse into ${C[co.makes].name}`); }
  }
}

const HOSTILE_FX = ['barrage', 'siege', 'takeover', 'pollen', 'smash', 'sigil', 'convert', 'snuff', 'drain', 'flip', 'frost'];
const frosted = p => p.frostBy !== undefined && p.frostBy !== null;
const hostile = a => a.t === 'attack' || a.t === 'gang' || a.t === 'smite' || (a.t === 'big' && a.tp !== undefined) || (a.t === 'play' && HOSTILE_FX.includes(C[a.card].fx));
function sameAction(a, b) { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(k => a[k] === b[k]); }

function apply(S, a) {
  const ok = legal(S).find(x => sameAction(x, a)); if (!ok) throw new Error('illegal move ' + JSON.stringify(a));
  if (S.pending) return resolveClash(S, a);
  const p = S.players[S.cur];
  if (a.t === 'end') return endTurn(S);
  if (a.t === 'offer') { S.offer = { from: p.id, yes: [] }; say(S, `${p.name} offers a handshake`); return; }
  if (a.t === 'accept') { S.offer.yes.push(p.id); say(S, `${p.name} shakes`);
    if (enemies(S, S.players[S.offer.from]).every(q => S.offer.yes.includes(q.id))) finish(S, { type: 'amiable' }); return; }
  S.active = true;
  if (S.cfg.treatyV3 && a.tp !== undefined && (p.seals || []).includes(a.tp) && hostile(a)) { p.seals = p.seals.filter(i => i !== a.tp); say(S, `${p.name} breaks its own treaty with ${S.players[a.tp].name}`); }
  if (a.t === 'tear') { const q = S.players[a.tp]; p.econ -= S.cfg.tearCost; q.seals = q.seals.filter(i => i !== p.id); say(S, `${p.name} pays ${S.cfg.tearCost} ECON and tears up the treaty with ${q.name}`); return; }
  if (a.t === 'deploy') { p.grid[a.sq] = { uid: S.uid++, card: p.cmd.id, isCmd: true, attacked: false }; p.cmd.where = 'grid'; say(S, `${p.name} puts ${C[p.cmd.id].name} on the grid`); return; }
  if (a.t === 'play') {
    const cd = C[a.card]; p.econ -= costOf(S, a.card, p); p.hand.splice(p.hand.indexOf(a.card), 1);
    if (cd.type === 'trap') { p.grid[a.sq] = { uid: S.uid++, card: a.card, attacked: false, down: true }; say(S, `${p.name} sets a card face down`); return; }
    if (cd.type !== 'action' && a.tp !== undefined) { const q = S.players[a.tp]; q.grid[a.sq] = { uid: S.uid++, card: a.card, attacked: false, charge: 0 }; say(S, `${p.name} sends ${cd.name} to fight for ${q.name}`); checkCombos(S, q); return; }   // v3 ALLY
    if (cd.type !== 'action') { const old = p.grid[a.sq]; if (old && S.cfg.reshuffle) (p.discard = p.discard || []).push(old.card);
      p.grid[a.sq] = { uid: S.uid++, card: a.card, attacked: false, charge: 0 }; say(S, old ? `${p.name} builds ${cd.name} over ${old.down ? 'a face-down card' : card(old).name}` : `${p.name} plays ${cd.name}`); checkCombos(S, p);
      if (S.cfg.techWin && ringOK(S, p, SCIENCE) && whole(S, p)) {
        if (S.cfg.techHold) { p.whole = true; say(S, `${p.name}'s GREAT MACHINE IS WHOLE: break a piece or put out ${p.name}'s Science ring before ${p.name}'s next turn`); }
        else { say(S, `${p.name}'s great machine is whole`); finish(S, { type: 'win', team: p.team, how: 'tech' }); } }
      return; }
    const q = a.tp !== undefined ? S.players[a.tp] : null;
    if (cd.fx === 'gain3') p.econ += 3; if (cd.fx === 'gain2') p.econ += 2;
    if (cd.fx === 'gain3' || cd.fx === 'gain2') say(S, `${p.name} plays ${cd.name}: +${cd.fx === 'gain3' ? 3 : 2} ECON`);
    if (cd.fx === 'barrage') { const f = front(q, a.lane); say(S, `${p.name}'s Cannon Barrage knocks out ${card(f.cell).name}`); knock(S, q, f.sq); }
    if (cd.fx === 'siege') { const f = front(q, a.lane); say(S, `${p.name}'s SIEGE breaks ${card(f.cell).name}`); knock(S, q, f.sq); }
    if (cd.fx === 'takeover') past(S, q, [0], cd.name);
    if (cd.fx === 'flip') { const c = q.grid[a.fsq]; say(S, `${p.name} plays ${cd.name}: ${q.name}'s face-down ${card(c).name} is sprung and lost`); q.grid[a.fsq] = null; }
    if (cd.fx === 'frost') { q.frostBy = p.id; say(S, `${p.name} plays ${cd.name}: ${q.name}'s dark rings stay dark until ${p.name}'s next turn`); }
    if (cd.fx === 'drain') { const lost = Math.floor(q.econ / 2); q.econ -= lost; say(S, `${p.name} plays ${cd.name}: ${q.name} loses ${lost} ECON`); }
    if (cd.fx === 'snuff') { say(S, `${p.name} plays ${cd.name} on ${q.name}`); past(S, q, [cd.ring], cd.name); }
    if (cd.fx === 'envoy') { (p.seals = p.seals || []).push(q.id); say(S, `${p.name} sends an envoy: a treaty with ${q.name} (${treaties(S, p)} of ${Math.min(enemies(S, p).length, S.cfg.polWin || 99)})`); }
    if (cd.fx === 'sigil') { say(S, `${p.name} raises THE SIGIL over ${q.name}`); past(S, q, [RELIGION], 'The Sigil'); }
    if (cd.fx === 'supply') { q.econ += 3; say(S, `${p.name} plays ${cd.name}: +3 ECON for ${q.name}`); }
    if (cd.fx === 'testudo') { q.canopy = true; say(S, `${p.name} plays ${cd.name}: ${q.name}'s rings cannot go dark until ${q.name}'s next turn`); }
    if (cd.fx === 'convert') { const f = front(q, a.lane), to = [6, 7, 8, 3, 4, 5, 0, 1, 2].find(i => !p.grid[i]); q.grid[f.sq] = null; tear(S, q);
      p.grid[to] = Object.assign({}, f.cell, { attacked: true, convert: q.id, dmg: 0 }); say(S, `${p.name} plays ${cd.name}: ${card(f.cell).name} leaves ${q.name} and joins ${p.name} (${converts(p)} converted)`); }
    if (cd.fx === 'absorb') { p.canopy = true; say(S, `${p.name} plays ABSORB: a soft cloud over the planet`); }
    if (cd.fx === 'seed') { p.rings[FOOD] = true; say(S, `${p.name} plants a seed: the Food ring relights`); reap(S, p, 1); }
    if (cd.fx === 'snooze' || cd.fx === 'spring' || cd.fx === 'sprout') { const max = cd.fx === 'snooze' ? 5 : cd.fx === 'sprout' ? 1 : 2; let k = 0; if (S.cfg.harvestWin && roadOf(p) === 'food' && !p.rings[FOOD] && FOOD < S.cfg.rings) { p.rings[FOOD] = true; k++; } p.rings.forEach((on, i) => { if (!on && i < S.cfg.rings && k < max) { p.rings[i] = true; k++; } }); reap(S, p, k); say(S, `${p.name} plays ${cd.name}: ${k} ring${k === 1 ? '' : 's'} relight`); }
    if (cd.fx === 'smash') { say(S, `${p.name} plays SMASH on ${q.name}`); past(S, q, q.rings.map((on, k) => on ? k : -1).filter(k => k >= 0).slice(0, 2), 'SMASH'); }
    if (cd.fx === 'pollen') past(S, q, [a.ring], 'The Pollen');
    if (cd.fx === 'relight') { q.rings[a.ring] = true; if (q.out) { q.out = false; say(S, `${q.name} is back in`); } say(S, `${p.name} relights ${q.name}'s ${RINGS[a.ring]} ring`); reap(S, q, 1); }
    return after(S);
  }
  if (a.t === 'attack') {
    const f = attackerOf(p, a), q = S.players[a.tp], d = defenderOf(q, a); f.cell.attacked = true;
    if (!d) { dark(S, q, a.ring, `${card(f.cell).name} through an empty lane`); return after(S); }
    if (d.cell.down) { trapHit(S, p, q, d, [f]); return after(S); }
    const A = atk(S, p, f.cell), D = Dof(d.cell);
    say(S, `${p.name}'s ${card(f.cell).name} (A ${A}) attacks ${q.name}'s ${card(d.cell).name} (D ${D})`);
    if (A < D && S.cfg.dmgStays) d.cell.dmg = (d.cell.dmg || 0) + A;
    if (A >= D) knock(S, q, d.sq);          // show: higher stays, a tie takes both
    if (A <= D) knock(S, p, f.sq);
    return after(S);
  }
  if (a.t === 'gang') {
    const cells = a.lanes.split('').map(l => front(p, +l)), q = S.players[a.tp], d = front(q, a.at); cells.forEach(f => f.cell.attacked = true);
    if (d.cell.down) { trapHit(S, p, q, d, cells); return after(S); }
    const A = cells.reduce((s, f) => s + atk(S, p, f.cell), 0), D = Dof(d.cell);
    say(S, `${p.name}'s ${cells.map(f => card(f.cell).name).join(' + ')} (A ${A} together) attack ${q.name}'s ${card(d.cell).name} (D ${D})`);
    if (A < D && S.cfg.dmgStays) d.cell.dmg = (d.cell.dmg || 0) + A;
    if (A >= D) knock(S, q, d.sq);
    if (A <= D) for (const f of cells) knock(S, p, f.sq);
    return after(S);
  }
  if (a.t === 'buywin') { const price = winPrice(S, p); p.econ -= price; say(S, `${p.name} pays ${price} ECON and buys the win`); return finish(S, { type: 'win', team: p.team, how: 'econ' }); }
  if (a.t === 'smite') { const c = p.grid[a.sq]; c.charge = 0; c.attacked = true; past(S, S.players[a.tp], [a.ring], 'PAPAL SMITE'); return after(S); }
  if (a.t === 'big') {
    const q = a.tp !== undefined ? S.players[a.tp] : null;
    if (a.big === 'broadside' || a.big === 'audit') {
      const rings = bigDamage(S, p, a);
      // INV, from EP7: if a big move would put you out and your own big move is unused, you may answer on the same frame.
      if (!q.canopy && rings.length >= lit(q) && bigOptions(S, q).some(b => b.tp === p.id && (b.big === 'broadside' || b.big === 'audit'))) { S.pending = { responder: q.id, from: p.id, move: a }; say(S, `${p.name} calls ${a.big.toUpperCase()} on ${q.name}'s last rings. ${q.name} may answer.`); return; }
      p.cmd.used = true; say(S, `${p.name}: ${a.big.toUpperCase()}`); past(S, q, rings, a.big.toUpperCase()); return after(S);
    }
    p.cmd.used = true; say(S, `${p.name}: ${a.big.toUpperCase()}`);
    if (a.big === 'multiply') { const src = p.grid[a.sq]; let k = 0; const r0 = a.sq - a.sq % 3; [r0, r0 + 1, r0 + 2].forEach(i => { if (!p.grid[i]) { p.grid[i] = { uid: S.uid++, card: src.card, attacked: true, charge: 0 }; k++; } }); say(S, `${card(src).name} becomes ${k} more`); }
    if (a.big === 'canopy') p.canopy = true;
    if (a.big === 'holyleague') p.league = true;
    if (a.big === 'moodpink') p.pink = true;
    if (a.big === 'parlay') p.parlay = q.id;   // q cannot attack p until p's next turn
    return;
  }
}

function resolveClash(S, a) {
  const pd = S.pending, p = S.players[pd.from], q = S.players[pd.responder]; S.pending = null; S.active = true;
  const r1 = bigDamage(S, p, pd.move); p.cmd.used = true;
  if (a.t === 'pass') { say(S, `${p.name}: ${pd.move.big.toUpperCase()}`); past(S, q, r1, pd.move.big.toUpperCase()); return after(S); }
  const r2 = bigDamage(S, q, a); q.cmd.used = true;
  say(S, `SAME FRAME: ${p.name}'s ${pd.move.big.toUpperCase()} and ${q.name}'s ${a.big.toUpperCase()}`);
  past(S, q, r1, pd.move.big.toUpperCase());
  past(S, p, r2, a.big.toUpperCase());
  return after(S);
}

function after(S) {
  if (S.result) return;
  const teams = [...new Set(living(S).map(p => p.team))];
  if (teams.length === 1) finish(S, { type: 'win', team: teams[0] });
  else if (teams.length === 0) finish(S, { type: 'bothLose' });           // MOOK: you blew each other up, you both lose
  else if (S.players[S.cur].out && !S.pending) nextPlayer(S);
}
function finish(S, r) { S.result = r; say(S, 'RESULT ' + JSON.stringify(r)); }

function endTurn(S) {
  const p = S.players[S.cur];
  const food = S.cfg.harvestWin && roadOf(p) === 'food', cap = S.cfg.relightCap * (food ? S.cfg.foodCap : 1);   // 11-22 night: a Food planet may grow back more rings
  if (S.cfg.dev === 'relight') { p.devPool += devSum(p); while (p.devPool >= S.cfg.devStep) { if (frosted(p)) { p.devPool = S.cfg.devStep; break; } const threat = S.cfg.relWin > 1 && !p.rings[RELIGION] && S.players.some(q => !q.out && q.team !== p.team && (q.relCount || 0) > 0); const k = threat ? RELIGION : food && !p.rings[FOOD] ? FOOD : p.rings.findIndex((on, i) => !on && i < S.cfg.rings); if (k < 0 || (!threat && cap && p.relit >= cap)) { p.devPool = S.cfg.devStep; break; } p.rings[k] = true; if (!threat) p.relit++; p.devPool -= S.cfg.devStep; say(S, `${p.name}'s planet grows: the ${RINGS[k]} ring relights`); reap(S, p, 1); } }
  if (S.cfg.polWin && p.rings[POLITICS] && sealedAll(S, p)) say(S, `${p.name} HOLDS ENOUGH TREATIES: a rival with a treaty must hurt ${p.name} (a ring out, a card knocked out), or put out ${p.name}'s Politics ring, before ${p.name}'s next turn`);
  if (S.cfg.relConv && p.rings[RELIGION] && converts(p) >= S.cfg.relConv) say(S, `${p.name} HOLDS ${converts(p)} CONVERTS: knock one out or put out ${p.name}'s Religion ring before ${p.name}'s next turn`);
  if (S.cfg.econHold) { p.banked = !!S.cfg.econWin && p.econ >= winPrice(S, p) && ringOK(S, p, ECONOMY);   // 11-24 dial econHold: Economy warns like every other road
    if (p.banked) say(S, `${p.name} BANKS THE PRICE (${p.econ} ECON): drain ${p.name}'s bank or put out ${p.name}'s Economy ring before ${p.name}'s next turn`); }
  if (S.cfg.crowdWin && crowd(p) >= S.cfg.crowdWin && p.rings[POP]) say(S, `${p.name}'s CROWD FILLS THE GRID: knock one out or put out ${p.name}'s Population ring before ${p.name}'s next turn`);
  S.stats.handAtEnd.push(p.hand.length);
  if (S.offer && S.offer.from !== p.id && S.players[S.offer.from].team !== p.team && !S.offer.yes.includes(p.id)) { say(S, `${p.name} does not shake: the offer lapses`); S.offer = null; }
  S.quiet = S.active ? 0 : S.quiet + 1;
  if (S.quiet >= living(S).length && !(S.cfg.noIdleDraw && new Set(living(S).map(q => lit(q))).size > 1)) return finish(S, { type: 'stalemate' });   // MOOK: a stalemate is a peaceful draw
  if (S.turnNo >= S.cfg.turnLimit) return finish(S, { type: 'limit' });
  nextPlayer(S);
}
function nextPlayer(S) { for (let k = 0; k < S.order.length; k++) { S.oi = (S.oi + 1) % S.order.length; if (S.oi === 0 && S.cfg.rotate) S.order.push(S.order.shift()); if (!S.players[S.order[S.oi]].out) break; } S.cur = S.order[S.oi]; beginTurn(S); }

function replay(match) { const S = start(match); for (const m of match.moves) apply(S, m); return S; }

// ───────── the referee view: what the player to move can see (never another hand, never a score)
function describe(S, a) {
  const pact = S.cfg.treatyV3 && a.tp !== undefined && (S.players[S.cur].seals || []).includes(a.tp) && hostile(a) ? ' ⚠ breaks YOUR treaty' : '';
  return describe0(S, a) + pact; }
function describe0(S, a) {
  const P = i => S.players[i].name, sq = n => `${['FRONT', 'mid', 'back'][Math.floor(n / 3)]} row, lane ${n % 3 + 1}`;
  if (a.t === 'gang') return `attack TOGETHER with lanes ${a.lanes.split('').map(l => +l + 1).join(' + ')} → ${P(a.tp)} lane ${a.at + 1} (A added up)`;
  if (a.t === 'buywin') return `BUY THE WIN: pay ${winPrice(S, S.players[S.cur])} ECON`;
  if (a.t === 'play') { const cd = C[a.card]; if (cd.type === 'trap') return `set ${cd.name} FACE DOWN (${cd.econ} ECON) at ${sq(a.sq)}`; if (cd.type !== 'action') return `play ${cd.name} (${costOf(S, a.card)} ECON) at ${sq(a.sq)}` + (a.tp !== undefined ? ` of ${P(a.tp)}'s grid (it fights for them)` : '');
    return `play ${cd.name} (${costOf(S, a.card)} ECON)` + (a.tp !== undefined ? ` on ${P(a.tp)}` : '') + (a.lane !== undefined ? ` lane ${a.lane + 1}` : '') + (a.ring !== undefined ? ` · ${RINGS[a.ring]} ring` : ''); }
  if (a.t === 'deploy') return `put your commander on the grid at ${sq(a.sq)} (they can fight; lose them and you are out)`;
  if (a.t === 'tear') return `tear up the treaty with ${P(a.tp)} (pay ${S.cfg.tearCost} ECON)`;
  if (a.t === 'attack') return `attack with ${a.sq !== undefined ? `the ${['FRONT', 'mid', 'back'][Math.floor(a.sq / 3)]} card of lane ${a.lane + 1} (volley)` : `lane ${a.lane + 1}`} → ${P(a.tp)} lane ${a.at + 1}${a.deep ? ' (pierce: the card BEHIND)' : ''}` + (a.ring !== undefined ? ` (empty): put out their ${RINGS[a.ring]} ring` : '');
  if (a.t === 'smite') return `PAPAL SMITE → ${P(a.tp)}'s ${RINGS[a.ring]} ring`;
  if (a.t === 'big' || a.t === 'answer') return `${a.t === 'answer' ? 'ANSWER on the same frame with' : 'BIG MOVE'} ${a.big.toUpperCase()}` + (a.tp !== undefined ? ` → ${P(a.tp)}` : '') + (a.ring !== undefined ? ` · ${RINGS[a.ring]} ring` : '') + (a.sq !== undefined ? ` · copy the card at ${sq(a.sq)}` : '');
  return { offer: 'offer a handshake (an amiable draw)', accept: 'shake hands (accept the draw)', end: 'end your turn', pass: 'do not answer' }[a.t];
}
const TRIG = { attacked: 'flips when it is attacked: what attacked falls in', ringdark: 'flips when one of your rings would go dark: the ring stays lit and the attacker\'s front cards freeze for a turn', pastgrid: 'flips when a move goes past your grid (AUDIT, BROADSIDE, The Pollen, Hostile Takeover, PAPAL SMITE): the move is stopped' };
const FX = { flip: 'spring one enemy face-down card: it is turned over and lost, and does nothing', frost: "one enemy's dark rings stay dark until your next turn: no card and no growth relights them", seed: 'your FOOD ring relights (only Food: a harvest card, not a heal)', sprout: 'one of your own dark rings relights (Food first, on a Food planet)', siege: 'knock out one enemy front card with D 6 or more', barrage: 'knock out one enemy front card with low D', takeover: "put out one enemy's ECONOMY ring, past the grid", pollen: 'put out one enemy ring, past the grid', drain: 'a rival loses half their ECON', snuff: 'put out the named ring of one enemy, past the grid (a ring-breaker)', relight: "relight one dark ring, yours or a team-mate's", gain3: '+3 ECON this turn', gain2: '+2 ECON this turn', absorb: 'your rings cannot go dark until your next turn', snooze: 'up to five of your own dark rings relight', spring: 'up to two of your own dark rings relight', smash: 'two rings of one enemy go dark, past the grid', sigil: "put out one enemy's RELIGION ring, past the grid", envoy: 'seal a treaty with one rival: a PEACE PACT, they cannot attack your cards (they can pay to tear it up, or hurt you past the grid)', supply: 'you or a team-mate gains 3 ECON', testudo: "you or a team-mate: rings cannot go dark until that planet's next turn", convert: "CONVERT: an enemy front unit with low D leaves their grid and joins yours" };
const BIG = { broadside: 'BROADSIDE: needs a ship on your grid; one enemy ring goes dark, past the grid', audit: 'AUDIT: one enemy ring per Army of Auditors on your grid (max 3), past the grid', canopy: 'CANOPY: your rings cannot go dark until your next turn', holyleague: 'HOLY LEAGUE: your attackers get +2 A this turn', moodpink: 'MOOD: PINK: your cards cannot be attacked until your next turn', parlay: 'PARLAY: one enemy cannot attack you until your next turn', multiply: 'MULTIPLY: one of your cards becomes one in every empty square of its row (the copies cannot attack this turn)', none: 'no big move' };
function view(S, pid) {
  const me = S.players[pid], out = [];
  const cellTxt = (p, c) => !c ? '  ·  ' : c.down ? (p.id === pid ? `▼ ${C[c.card].name.slice(0, 12)} (down)` : '▼ face down') : `${(c.isCmd ? '★' : '') + C[c.card].name.slice(0, 14)} ${atk(S, p, c)}/${Dof(c)}${c.frozen ? ' (frozen)' : ''}`;
  for (const p of S.players) {
    out.push(`${p.id === pid ? 'YOU ' : ''}${p.name} · team ${p.team} · seat ${p.seat}${p.out ? ' · OUT' : ''} · rings ${p.rings.slice(0, S.cfg.rings).map((on, k) => (on ? RINGS[k].slice(0, 4).toUpperCase() : '----')).join(' ')} · hand ${p.hand.length} · deck ${p.deck.length} · commander ${C[p.cmd.id].name} A${C[p.cmd.id].A} D${C[p.cmd.id].D} (${p.cmd.where}${p.cmd.used ? ', big move used' : ''})`);
    if (!p.out) for (let r = 0; r < 3; r++) out.push(`   ${r === 0 ? 'front' : r === 1 ? 'mid  ' : 'back '} | ` + [0, 1, 2].map(l => cellTxt(p, p.grid[r * 3 + l]).padEnd(22)).join('| '));
  }
  out.push('', `Your hand: ${me.hand.map(id => `${C[id].name}${C[id].type === 'trap' ? ` [TRAP, set face down: ${TRIG[C[id].trig]}]` : C[id].type === 'action' ? ` [action: ${FX[C[id].fx]}]` : C[id].move === 'smite' ? ` [A0 D${C[id].D} DEV${C[id].dev} · PAPAL SMITE: after one full turn on the grid, put out any one enemy ring; then recharge]` : ` [A${C[id].A} D${C[id].D} DEV${C[id].dev}]`} cost ${costOf(S, id)}`).join(' · ') || '(empty)'}`);
  out.push(`Your commander's big move (once a game): ${BIG[C[me.cmd.id].big]}${me.cmd.used ? ' (USED)' : ''}`);
  out.push(`Your ECON this turn: ${me.econ}` + (S.cfg.dev === 'relight' ? ` · growth ${me.devPool}/${S.cfg.devStep}` : ''));
  if (S.offer) out.push(`A handshake is on offer from ${S.players[S.offer.from].name}.`);
  out.push('', 'Last things that happened:', ...S.log.slice(-10).map(l => '  ' + l));
  return out.join('\n');
}

const toMove = S => S.pending ? S.pending.responder : S.cur;
module.exports = { frosted, second, attackerOf, defenderOf, faithOf, converts, incomeOf, shielded, tagged, ADJ, treaties, sealedAll, crowd,pays, market, winPrice, whole, capped, ringOK, baseId, COMBOS, LIB: require('./cards.js').LIB, TRIG, FX, BIG, Dof, atk, costOf, toMove, DEFAULTS, newMatch, start, replay, legal, apply, view, describe, lit, front, RINGS, C, DECKS };

};
__defs['./bots.js'] = function (module, exports, require) {
// Simple seeded bots for volume. They read the same legal list a player gets. Two temperaments (colosseum: distinct theories).
'use strict';
const E = require('./engine.js'); const { C } = E;
const REL = 5;   // the Religion ring
function converting(S, q) { if (!S.cfg.relWin || q.out || !q.rings[REL]) return false; const en = S.players.filter(x => !x.out && x.team !== q.team); return en.length > 0 && en.every(x => !x.rings[REL]); }
const ffa = S => S.cfg.table === 'ffa';
const want = (S, q, style) => ffa(S) ? (E.lit(q) - 4) * 0.9 + (S.cfg.econWin && q.econ >= E.winPrice(S, q) * 0.6 ? 4 : 0) : (7 - E.lit(q)) * style.focus;   // who to hit: the leader (and whoever is close to buying the win) in a free for all, the weakest otherwise
function score(S, a, me, style, r) {
  const p = S.players[me];
  if (a.tp !== undefined && S.players[a.tp].team !== p.team && converting(S, S.players[a.tp])) {   // stop the conversion
    if (a.ring === REL) return 60; if (a.t === 'play' && C[a.card].fx === 'relight') return 0; }
  if (a.t === 'play' && C[a.card].fx === 'relight' && a.ring === REL && S.players.some(q => q.team !== p.team && converting(S, q))) return 55;   // or relight our own
  if (a.t === 'pass') return 0; if (a.t === 'answer') return style.spite ? 5 : -1;
  if (a.t === 'buywin') return 1e6; if (a.t === 'end') return 0.01; if (a.t === 'offer' || a.t === 'accept') return -1;
  if (a.t === 'attack') { if (a.ring !== undefined) return 10 + (a.ring === 0 ? 0.5 : 0) + want(S, S.players[a.tp], style);
    const f = E.attackerOf(p, a).cell, d = E.defenderOf(S.players[a.tp], a).cell, A = E.atk(S, p, f), D = d.down ? 2 : E.Dof(d);   // a face-down card: the bot guesses D 2 and never reads it
    if (d.down) return f.isCmd ? -50 : 4 - (C[f.card].econ || 0) * 0.5;
    if (d.isCmd && A >= D) return 50; if (f.isCmd && A <= D) return -50;
    if (A > D) return 6 + C[d.card].econ; if (A === D) return (C[d.card].econ || 0) - (C[f.card].econ || 0) + 1;
    if (S.cfg.dmgStays && !f.isCmd) return (C[d.card].econ || 0) * A / D - (C[f.card].econ || 0) + 1.5;   // v1: chipping a wall is worth a cheap card
    return -5; }
  if (a.t === 'gang') { const d = E.front(S.players[a.tp], a.at).cell; if (d.down) return -3; const cells = a.lanes.split('').map(l => E.front(p, +l).cell), A = cells.reduce((s, f) => s + E.atk(S, p, f), 0), D = E.Dof(d), best = Math.max(...cells.map(f => E.atk(S, p, f)));
    if (best > D) return -9; if (cells.some(f => f.isCmd) && A <= D) return -50; if (A > D) return 5 + (C[d.card].econ || 0) + (d.isCmd ? 50 : 0); if (A === D) return (C[d.card].econ || 0) - cells.reduce((s, f) => s + (C[f.card].econ || 0), 0) + 1; return -6; }
  if (a.t === 'smite') return 10; if (a.t === 'big' && a.big === 'multiply') { const r0 = a.sq - a.sq % 3, e = [r0, r0 + 1, r0 + 2].filter(i => !p.grid[i]).length, cd = C[p.grid[a.sq].card]; return e >= 2 ? 3 + e + cd.A + cd.D * 0.3 + (r0 === 0 ? 1 : 0) : -1; }   // 2026-11-22
  if (a.t === 'big') return a.tp !== undefined ? 8 + (ffa(S) ? want(S, S.players[a.tp], style) : 7 - E.lit(S.players[a.tp])) : (E.lit(p) <= 3 ? 7 : -1);
  if (a.t === 'deploy') return S.cfg.ringCap || S.cfg.lib ? -1 : (style.bold && S.turnNo > 12 ? 1 : -1);   // 2026-11-22: with the new dials a bot never puts its commander on the grid. Even the "last stand in the back row" was suicide: 61 of 133 Gil knock-outs in a free for all were his commander, the turn after it came down
  if (a.t === 'play' && C[a.card].fx === 'seed') return 9;
  if (a.t === 'play' && C[a.card].fx === 'flip') return 6;   // 11-25: spring a trap before the real hit
  if (a.t === 'play' && C[a.card].fx === 'frost') { const q = S.players[a.tp], dark = q.rings.filter((on, k) => !on && k < S.cfg.rings).length; return dark >= 3 ? 14 : dark >= 2 ? 6 : -3; }   // 11-25: hold what you have put out
  if (a.t === 'play' && C[a.card].fx === 'snuff') return -3;
  if (a.t === 'play' && C[a.card].fx === 'drain') { const q = S.players[a.tp], f = S.cfg.econWin ? q.econ / E.winPrice(S, q) : 0; return f >= 0.8 ? 50 : f >= 0.55 ? 10 : -3; }   // 11-24: drain a bank that is close to the price   // 11-24: keep it for the turn a rival's road is close (road() adds that)
  // ── v3 (11-23 night)
  if (a.t === 'tear') { const q = S.players[a.tp]; return E.sealedAll(S, q) && q.rings[6] ? 45 : E.treaties(S, q) >= Math.min(S.cfg.polWin || 2, S.players.filter(x => !x.out && x.team !== q.team).length) - 1 ? 8 : -1; }
  if (a.t === 'play' && C[a.card].fx === 'supply') { const q = S.players[a.tp]; return q.id === me ? 5 : 4 + (S.cfg.econWin && q.econ + 3 >= E.winPrice(S, q) ? 30 : 0); }
  if (a.t === 'play' && C[a.card].fx === 'testudo') { const q = S.players[a.tp], l = E.lit(q); return l <= 3 ? 9 : l <= 5 ? 5 : q.id === me ? -1 : 2; }
  if (a.t === 'play' && C[a.card].fx === 'convert') { const d = E.front(S.players[a.tp], a.lane).cell; return 8 + E.Dof(d) + (C[d.card].A || 0) * 0.5; }
  if (a.t === 'play' && a.tp !== undefined && a.sq !== undefined) { const q = S.players[a.tp], cd = C[a.card]; return 2 + cd.A * style.aggro + cd.D * 0.3 + (Math.floor(a.sq / 3) === 0 && !E.front(q, a.sq % 3) ? 4 : -1) + (8 - E.lit(q)) * 0.4 + r() * 0.2; }   // ALLY: shore up a team-mate's open lane   // Food is dark (that is the only time it is legal): plant it
  if (a.t === 'play') { const cd = C[a.card]; if (cd.fx === 'absorb') return E.lit(p) < 7 && !p.canopy ? 5 : -1; if (cd.fx === 'snooze' || cd.fx === 'spring' || cd.fx === 'sprout') { const dk = p.rings.filter(on => !on).length; return cd.fx === 'spring' ? (dk >= 2 ? 8 : 4) : 3 + 2 * dk; }   // 2026-11-22
    if (cd.type === 'action') return cd.fx.startsWith('gain') ? 9 : 7;
    if (cd.type === 'trap') return 3.5 + (Math.floor(a.sq / 3) === 0 && !E.front(p, a.sq % 3) ? (cd.trig === 'attacked' ? 2 : 0.5) : cd.trig === 'attacked' ? -1 : 1) + r() * 0.2;
    if (S.cfg.techWin && (cd.tags.includes('part') || cd.tags.includes('core'))) return cd.tags.includes('core') === (a.sq === 4) ? 6 + r() * 0.2 : -3;
    const row = Math.floor(a.sq / 3), lane = a.sq % 3, laneEmpty = !E.front(p, lane);
    let v = 2 + cd.A * style.aggro + cd.D * 0.3 + (cd.dev || 0) * style.grow;
    if (cd.tags.includes('forge')) v += 3 + E.ADJ(a.sq).filter(i => !p.grid[i]).length * 0.5;   // v3 builders want room / neighbours / time
    if (cd.tags.includes('nurture')) v += 1 + E.ADJ(a.sq).filter(i => p.grid[i] && C[p.grid[i].card].type === 'unit').length * 1.5;
    if (cd.ramp || cd.tags.includes('kontor')) v += S.turnNo < 8 * S.players.length ? 3 : 0.5;
    if (cd.pay) v += S.turnNo < 10 * S.players.length ? 3 : 1;   // 11-24 road income
    if (cd.tags.includes('banner')) v += S.players.filter(q => !q.out && q.team === p.team).length * 1.2;
    if (cd.tags.includes('faith')) v += 1;
    if (cd.type === 'structure') v += row === 0 && laneEmpty ? 1.5 : row > 0 ? 0.5 : 0; else v += row === 0 ? 2 : laneEmpty ? 1 : -1;
    return v + r() * 0.2; }
  return 0;
}
// ───── 2026-11-22: a ROAD to victory per deck, so bot games show four ways of playing, not one. (A person at the table is free; this only steers bots.)
//   table = knock planets out · econ = hold the lanes, bank ECON, buy the win · science = build the great machine · religion = put out Religion rings and convert
const ROAD = { mook: 'table', mush: 'food', finley: 'politics', bronconius: 'religion', rose: 'science', gil: 'pop', fhat: 'table', tortimer: 'food', leo: 'table' };   // 11-22 night: Gil → pop (the crowd)   // 11-22 night: Mush and Tortimer → food
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const isMachine = c => C[c.card].tags.includes('part') || C[c.card].tags.includes('core');
const stands = (S, q) => !!q.whole && E.whole(S, q) && q.rings[2];   // a whole machine waiting for its owner's next turn
// how many OTHER pieces of the same combo already stand in a clean line through this square
function comboReach(S, p, id, sq) { let best = 0; const me = E.baseId(id), wild = x => S.cfg.mix && C[x].tags.includes('wild');
  for (const co of E.COMBOS) { if ((!co.parts.includes(me) && !wild(me)) || (co.lib && !S.cfg.lib) || (co.mix && !S.cfg.mix)) continue;
    // columns only: three cards fused in one LANE still block it; a fused row or diagonal opens two lanes (Finley went out first in 46 % of duels)
    for (const l of LINES.slice(3, 6)) { if (!l.includes(sq)) continue; const others = l.filter(i => i !== sq && p.grid[i]), ids = others.map(i => E.baseId(p.grid[i].card));
      if (others.some(i => p.grid[i].down) || ids.some(x => !co.parts.includes(x) && !wild(x)) || ids.includes(me) || [me, ...ids].filter(wild).length > 1) continue;   // 11-23: one wild (Armillaria) fits any part
      best = Math.max(best, new Set(ids).size); } }
  return best; }
function hurts(S, a, p, q) {
  if (a.ring !== undefined || a.t === 'smite') return true;
  if (a.t === 'big') return a.big === 'broadside' || a.big === 'audit';
  if (a.t === 'play') return ['barrage', 'siege', 'pollen', 'smash', 'sigil', 'takeover', 'snuff', 'drain'].includes(C[a.card].fx);
  if (a.t === 'attack' || a.t === 'gang') { const d = a.t === 'gang' ? E.front(q, a.at) : E.defenderOf(q, a); if (!d || d.cell.down) return false; const A = a.t === 'gang' ? a.lanes.split('').reduce((s, l) => s + E.atk(S, p, E.front(p, +l).cell), 0) : E.atk(S, p, E.attackerOf(p, a).cell); return A >= E.Dof(d.cell); }
  return false; }
function road(S, a, me, style) {
  if (S.cfg.polWin && a.tp !== undefined) { const q = S.players[a.tp], p0 = S.players[me];   // a rival holds its treaties: HURT it (a ring out, a card knocked out) to tear ours up
    if (q.team !== p0.team && E.sealedAll(S, q) && q.rings[6] && (q.seals || []).includes(me) && hurts(S, a, p0, q)) return 45; }
  const p = S.players[me]; let goal = style.goal || ROAD[p.deckKey] || (E.DECKS[p.deckKey] && E.DECKS[p.deckKey].botRoad) || 'table', v = 0;
  if (goal === 'religion' && S.players.filter(q => !q.out && q.team !== p.team).length > 3) goal = 'table';   // converting six rivals is not a plan
  if (a.ring !== undefined && a.tp !== undefined && S.players[a.tp].team !== p.team) { const q = S.players[a.tp];   // everybody reads the table: hit the ring a rival's road hangs on
    if (a.ring === 0 && S.cfg.econWin && (q.econ >= E.winPrice(S, q) * 0.5 || E.market(S, q))) v += 3 + (q.econ >= E.winPrice(S, q) * 0.8 ? 20 : 0);
    if (a.ring === 2 && stands(S, q)) v += 45;                                                                                              // the machine is whole: its Science ring is the answer
    if (a.ring === 2 && S.cfg.techWin) { const m = q.grid.filter(c => c && !c.down && isMachine(c)).length; if (m >= 4) v += 2 + m; }
    if (goal === 'religion' && a.ring === REL) v += 4;
    if (S.cfg.snuff && S.cfg.relConv && a.ring === REL) { const n = E.converts(q); v += n >= S.cfg.relConv ? 45 : n >= S.cfg.relConv - 1 ? 6 : 0; }   // 11-24 dial snuff
    if (S.cfg.snuff && a.ring === 4 && S.cfg.crowdWin) { const n = E.crowd(q); if (n >= S.cfg.crowdWin - 1) v += 6; }
    if (S.cfg.harvestWin) { const h = q.harvest || 0, W = S.cfg.harvestWin;   // the harvest: put out their Food ring; any other ring they lose, they grow back and reap
      if (a.ring === 3 && h >= W) v += 45; else if (a.ring === 3 && h >= W - 2) v += 6; }
    if (S.cfg.polWin && E.sealedAll(S, q) && q.rings[6] && a.ring === 6) v += 45;
    if (S.cfg.crowdWin && a.ring === 4) { const n = E.crowd(q); if (n >= S.cfg.crowdWin) v += 45; } }   // (sparing a Food planet's other rings was tried: in a free for all it made Tortimer untouchable, 41 %)
  if ((a.t === 'attack' || a.t === 'gang') && a.ring === undefined && S.cfg.techWin) { const q = S.players[a.tp], d = a.t === 'gang' ? E.front(q, a.at) : E.defenderOf(q, a); if (d && !d.cell.down && isMachine(d.cell)) { const m = q.grid.filter(c => c && !c.down && isMachine(c)).length; if (m >= 5) v += m - 2; } }   // break the machine before it is whole
  if ((a.t === 'attack' || a.t === 'gang') && a.ring === undefined) { const q = S.players[a.tp], d = a.t === 'gang' ? E.front(q, a.at) : E.defenderOf(q, a);
    if (d && !d.cell.down) { const A = a.t === 'gang' ? a.lanes.split('').reduce((s, l) => s + E.atk(S, p, E.front(p, +l).cell), 0) : E.atk(S, p, E.attackerOf(p, a).cell), kills = A >= E.Dof(d.cell);
      if (S.cfg.relConv && kills && d.cell.convert !== undefined) { const n = E.converts(q); if (n >= S.cfg.relConv) v += 45; else if (n >= S.cfg.relConv - 1) v += 6; }   // v3: break the conversion
      if (S.cfg.crowdWin && kills && !d.cell.isCmd && C[d.cell.card].type === 'unit') { const n = E.crowd(q); if (n >= S.cfg.crowdWin) v += 45; }   // break the crowd, once it is full (warning one unit early made six rivals pile on the Fhat: 1 % of seven-planet games)
      if (stands(S, q) && isMachine(d.cell) && kills) v += 45;                                                                              // the machine IS whole: any hit that breaks a piece, whatever it costs
      if (S.cfg.noMarket > 1 && kills && E.pays(S, q, d.cell) && q.econ >= S.cfg.econWin * 0.6 && q.grid.filter(c => E.pays(S, q, c)).length === 1) v += 6; } }   // a rival near the price with ONE market: break it and the price doubles
  if (a.t === 'play') { const cd = C[a.card];
    if (cd.fx === 'sigil' && goal === 'religion') v += 3;
    if (cd.fx === 'convert') { v += goal === 'religion' ? 6 : 0; if (S.cfg.relConv && E.converts(p) >= S.cfg.relConv - 1) v += 10; }
    if (cd.tags.includes('faith') && goal === 'religion') v += 3;
    if (cd.tags.includes('crowd') && cd.tags.includes('forge') && goal === 'pop') v += 4;
    if (cd.tags.includes('ally') && a.tp !== undefined) v += 1;
    if (cd.fx === 'takeover' && S.players[a.tp].econ >= E.winPrice(S, S.players[a.tp]) * 0.5) v += 6;
    if (a.sq !== undefined && cd.type !== 'trap' && cd.type !== 'action') { v += comboReach(S, p, a.card, a.sq) * 3;                     // lay combo pieces in a line
      if (p.grid[a.sq]) v -= 1.5; }                                                                                                    // build a machine piece over a card only when no square is free
    const second = E.DECKS[p.deckKey] && E.DECKS[p.deckKey].second;   // a deck with a second road keeps its habits (Finley: politics first, ECON second)
    if ((goal === 'econ' || second === 'economy') && cd.income) v += 5;
    if (cd.fx === 'envoy') { const need = Math.min(S.players.filter(q => !q.out && q.team !== p.team).length, S.cfg.polWin || 99); const have = E.treaties(S, p), inHand = p.hand.filter(id => C[id].fx === 'envoy').length; v += goal !== 'politics' ? -6 : have === need - 1 ? 12 : have + inHand >= need ? 5 : -2; }   // send envoys when the treaties can be finished, not one at a time   // only a politician sends envoys
    if (goal === 'food' && a.sq !== undefined && cd.type !== 'trap' && (cd.dev || 0) >= 2) v += cd.dev * 0.8;                       // food: grow (real growth cards only: on every card it made Tortimer a better fighter, 17 % → 32 %)
    if (goal === 'food' && cd.fx === 'relight' && a.tp === me) v += a.ring === 3 ? 6 : 3;
    if (S.cfg.crowdWin && (cd.fx === 'barrage' || cd.fx === 'siege') && a.tp !== undefined) { const q = S.players[a.tp], n = E.crowd(q); if (n >= S.cfg.crowdWin) v += 45; }
    if (goal === 'pop' && a.sq !== undefined && !p.grid[a.sq]) v += cd.type === 'unit' ? 2.5 : cd.type === 'structure' ? -2 : 0; }   // pop: fill the squares with people
  if (goal === 'pop' && a.t === 'big' && a.big === 'multiply') v += 3;
  return v;
}
const STYLES = { raider: { aggro: 1, grow: 0.1, focus: 0.6, bold: true, spite: true }, gardener: { aggro: 0.4, grow: 0.9, focus: 0.1, bold: false, spite: false } };
function pick(S, style, r, brainBias) { const me = E.toMove(S), L = E.legal(S); let best = L[0], bv = -1e9; const jit = S.cfg.ringCap || S.cfg.lib ? 0.4 : 0;   // a little noise breaks ties between equal targets (new dials only: old sweeps replay the same)
  const stuck = jit && S.quiet >= 1 ? 7 : 0;   // the table has gone quiet: a stalemate is one round away, so a bot will now take an even or slightly losing fight (never with its commander)
  const P0 = S.players[me], HOST = ['attack', 'gang', 'smite', 'big'], HFX = ['barrage', 'siege', 'takeover', 'pollen', 'smash', 'sigil', 'convert', 'snuff', 'drain'];
  const breaksPact = a => S.cfg.treatyV3 && a.tp !== undefined && (P0.seals || []).includes(a.tp) && (HOST.includes(a.t) || (a.t === 'play' && HFX.includes(C[a.card].fx)));   // v3: keep your own treaties
  for (const a of L) { let v = score(S, a, me, style, r) - (breaksPact(a) ? 25 : 0) + (jit && a.tp !== undefined ? r() * jit : 0); if (S.cfg.ringsMatter && v > -40 && v < 1000) v += road(S, a, me, style); if (stuck && (a.t === 'attack' || a.t === 'gang') && v > -40) v += stuck; if (typeof brainBias === 'function' && v > -40 && v < 1000) v += brainBias(S, a, me, v); if (v > bv) { bv = v; best = a; } } return best; }
module.exports = { pick, score, road, STYLES, ROAD };

};
__defs['./budget.js'] = function (module, exports, require) {
// HALO · the card budget (2026-11-22). One question: is this card's ECON cost fair for what it does?
// The price list is NOT typed in by hand. It is FITTED to the cards the game already has (least squares):
//   cost ≈ a·A + d·D + e·DEV + k      over the plain fighting cards of the six first decks.
// A new card is then priced by the same line, plus a fixed price for each keyword it carries (KEYWORDS: Claude's numbers).
// Actions, traps and commanders have no line to sit on: they are judged by the sweep only (balance.js).
'use strict';
const { C } = require('./cards.js');

// keyword → what it means on the table, and what it adds to the fair cost (INV: every price here is Claude's)
const KEYWORDS = {
  runner:  { price: 1,   text: 'Runner: may attack ANY empty enemy lane, not only its own' },
  anylane: { price: 1.5, text: 'Reach: may attack any lane of any enemy' },
  income:  { price: 1,   text: 'Income: pays ECON at the start of your turn' },
  smite:   { price: 3,   text: 'Papal Smite: after a full turn on the grid, puts out one enemy ring' },
  science: { price: 0,   text: 'Science: grows in Rose\'s hands' },
};
const kwOf = c => [...(c.tags || []).filter(t => KEYWORDS[t]), ...(c.income ? ['income'] : []), ...(c.move === 'smite' ? ['smite'] : [])];
const plain = c => (c.type === 'unit' || c.type === 'structure') && !c.lib && !c.v2 && c.src !== 'claude' && c.econ > 0 && !kwOf(c).some(k => KEYWORDS[k].price);

function solve(M, v) { // Gaussian elimination, 4 unknowns
  const n = v.length, A = M.map((r, i) => [...r, v[i]]);
  for (let i = 0; i < n; i++) { let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c]; } }
  return A.map((r, i) => r[n] / r[i]);
}
function fit() {
  const rows = Object.values(C).filter(plain).map(c => [[c.A, c.D, c.dev || 0, 1], c.econ]);
  const M = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => rows.reduce((s, [x]) => s + x[i] * x[j], 0)));
  const v = [0, 1, 2, 3].map(i => rows.reduce((s, [x, y]) => s + x[i] * y, 0));
  const [a, d, e, k] = solve(M, v); return { a, d, e, k, n: rows.length };
}
const F = fit();

// → { fair, diff, verdict } for a fighting card; null for actions, traps and commanders
function budget(id) {
  const c = C[id]; if (c.type !== 'unit' && c.type !== 'structure') return null; if (!c.econ) return null;
  const fair = F.a * c.A + F.d * c.D + F.e * (c.dev || 0) + F.k + kwOf(c).reduce((s, k) => s + KEYWORDS[k].price, 0);
  const diff = c.econ - fair;   // minus = cheaper than the line says (strong for its price)
  return { fair: Math.round(fair * 10) / 10, diff: Math.round(diff * 10) / 10, verdict: diff < -1 ? 'cheap' : diff > 1 ? 'dear' : 'fair' };
}
module.exports = { KEYWORDS, kwOf, fit: F, budget };

};
__defs['./picks.js'] = function (module, exports, require) {
// HALO · the dials the game is played at right now. One place: the table, balance.js and modes.js all read this.
// 🗣 = Mook picked it · 🆕 = Claude's number, found by a sweep, his to change.
'use strict';
module.exports = {
  peace: 1,          // 🆕 nobody attacks in the first round
  keepEcon: 1,       // 🗣 ECON you do not spend stays
  floorEcon: 2,      // 🗣 11-25 (playtest reports: at 1 ring a full hand could not be cast): every living planet earns at least 2 ECON a turn
  deckSize: 40,      // 🗣 11-16
  handCap: 10,       // his rulebook draft
  ringsMode: 'feed', // 🗣 11-22 "rings feed you is the winner"
  dmgStays: 1, gang: 1, relightCap: 2, siege: 2,   // 🗣 all four wall-breakers
  traps: 2,          // 🗣 traps; 🆕 two of each
  roseV1: 1,         // 🗣 Rose as econ + science player
  roseMachine: 1.25,  // 🆕 half as many Machine Parts and Cores again in her deck: the machine has to be drawable to be a road
  lib: 1,            // the library cards are in
  techWin: 1,        // 🗣 one great machine
  // ───── 11-22, from the "what feels off" sweeps (all 🆕)
  noIdleDraw: 1,     // 🗣 11-25 (his pick): no peaceful draw while one planet is behind on rings: a losing player cannot sit a round out to escape
  ringCap: 2,        // a planet can lose only 2 rings between two of its own turns: nobody is stripped before they can answer
  secondEcon: 1,     // whoever does not move first starts with ECON in hand (see MODES): moving first was worth 58 % to 37 %
  relWin: 2,         // 🗣 convert the table · 🆕 it must stand for two of your turns, and growth relights Religion first: the table can answer
  econWin: 50,       // 🗣 buy the win · 🆕 50 (at 25 it ended half of all long games)
  ringsMatter: 1,    // each road to a win hangs on one ring: Economy (income, buying the win) · Science (growth, the machine) · Religion (the conversion)
  reshuffle: 1,      // when your deck runs out, your lost cards come back as a new deck: 4 in 5 no-winner games were two planets with no cards left
  bal: 1,            // the rebalanced versions of eight first-deck cards (Finley, Rose, Mush were far behind)
  harvestWin: 5,     // 🗣 "Food: the harvest" (11-22 night) · 🆕 a turn your planet grows a ring back is one harvest; 5 of them with Food lit wins at the start of your next turn
  harvestTurn: 1,    // 🆕 one harvest a turn, however many rings come back (per ring was a cliff)
  polWin: 2,         // 🗣 "Yes, Politics" (11-22 night) · 🆕 two treaties at once (one, one on one) at the start of your turn, Politics lit, wins. A rival that HURTS you tears its treaty up
  crowdWin: 9,       // 🗣 "Population: crowd" (11-22 night) · 🆕 nine units on your nine squares, still there at the start of your next turn with Population lit, wins
  foodCap: 2,        // 🆕 a Food-road planet's growth may relight twice the relight cap
  mix: 1,            // 🆕 11-23: the mixed-deck combos + Armillaria (Claude's, for his tick; show decks never hold two parts of one, so their games do not change)
  barrageCost: 2,     // 🗣 "not sure test" (call B) · 🆕 2: at 1 it was the best card in the game against low-D decks
  // ───── 11-23 night (all 🆕, for his tick): v3 cards in the decks that walk those roads · the treaty is a peace pact · Religion is conversion
  v3: 1, treatyV3: 1, tearCost: 5,   // tear price 5: at 3 every treaty was bought off (Finley 30 % one on one), at 5 he is 48 %
  relConv: 2, relWin: 0,   // hold 2 converts (3 in a free for all; faith starts at 3) at the start of your turn, Religion lit
};
// what changes at each table (all 🆕)
module.exports.MODES = {
  team: { secondEcon: [0, 2, 0, 2, 0, 1] },      // 3 on 3, one number per seat: 2 each gave the second team 56 %, 1 each gave the first team 62 %, this gives 53 / 47
  duel: { secondEcon: 6, table: 'duel', harvestWin: 5, polWin: 1, roseMachine: 1.5 },   // roseMachine 1.5 one on one (11-22 night): 41 % → 48 %, and she wins by the machine   // harvest: at 4 Mush won 67 % one on one                       // 1 on 1 (at 5 the first seat wins 54 %, at 7 the second wins 55 %)
  ffa:  { relConv: 3, rotate: 1, secondEcon: [2, 0, 1, 2, 1, 1, 1], econWin: 80, table: 'ffa',   // 11-22 night, starting ECON by seat: the start rotates, so the first FIGHTING round (round 2) began with seat 2 (33 % of 4-planet games). Now 24 / 25 / 25 / 26 %   // free for all: the start player moves one seat on every round
          noMarket: 2,      // 🗣 "Yes, keep it" · 11-22 evening: buying the win costs DOUBLE (160) with no card on your grid that pays ECON: bought wins 50 % → 23 % of seven-planet games
          turnLimit: 420,   // 11-22 evening: seven planets used up 240 turns before the last two could finish (it is a safety stop, not a rule)
          harvestWin: 7,
          crowdHold: 2 },   // 11-22 night: a full crowd has no empty lane, so six rivals could not answer it in one round (it ended 26 % of seven-planet games; now 10 %)  // 11-22 night: in a free for all every rival hits you, so rings come back more often
};

};

  const E = require('./engine.js');
  const B = require('./bots.js');
  const BG = require('./budget.js');
  const PICKS = require('./picks.js');
  const { REBAL, LIB, LIB3 } = require('./cards.js');

  B.STYLES.sharp = { aggro: 1, grow: 0.1, focus: 3, bold: true, spite: true };

  return {
    E,
    B,
    BG,
    PICKS,
    REBAL,
    LIB,
    LIB3,
    C: E.C,
    RINGS: E.RINGS,
    DECKS: E.DECKS,
    COMBOS: E.COMBOS,
  };
})();

export const E = __haloCore.E;
export const B = __haloCore.B;
export const BG = __haloCore.BG;
export const PICKS = __haloCore.PICKS;
export const REBAL = __haloCore.REBAL;
export const LIB = __haloCore.LIB;
export const LIB3 = __haloCore.LIB3;
export const C = __haloCore.C;
export const RINGS = __haloCore.RINGS;
export const DECKS = __haloCore.DECKS;
export const COMBOS = __haloCore.COMBOS;
export default __haloCore;