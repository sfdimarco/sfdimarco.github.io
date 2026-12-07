/**
 * src/craft.js
 * Mook's Creative Learning, Skill Progression, Style Genome, and Artist Notebook.
 *
 * Ensures Mook genuinely explores, learns, and improves at painting & sculpting:
 *  - Persistent Painting Lv. 1–10 & Sculpting Lv. 1–10 with unlocked artistic techniques
 *  - Style Genome (preference weights over palettes, compositions, brush techniques, sculpt traits)
 *  - Explore-vs-Refine selection so Mook experiments with new ideas AND refines what works
 *  - Learns from visitor praise, Canon-Locks, critique/direction, and answers to Mook's questions
 *  - Writes reflective journal entries + saves painting thumbnails in his Artist Notebook
 */

const CRAFT_STORAGE_KEY = 'mook_museum_v01_craft_v1';

export const PAINT_PALETTES = {
  'mook-split': { id: 'mook-split', name: 'Mook Split Red/Teal', colors: ['#c93c45', '#2f9fbc', '#f2c230', '#fdfcf5', '#223f95'] },
  'sunset-ochre': { id: 'sunset-ochre', name: 'Warm Sunset Ochre', colors: ['#ef6c00', '#d9ae5b', '#e8506a', '#f6e2b3', '#7c3448'] },
  'botanical': { id: 'botanical', name: 'Botanical Sage & Rose', colors: ['#629b58', '#8fa888', '#e8506a', '#f6ebcb', '#3b7a57'] },
  'midnight-gold': { id: 'midnight-gold', name: 'Midnight Cobalt & Gold', colors: ['#223f95', '#3b79e0', '#f2c230', '#6e95f2', '#e8c531'] },
  'rainbowbrain': { id: 'rainbowbrain', name: 'Rainbowbrain Full SYN', colors: ['#00bcd4', '#e53935', '#1565c0', '#f9a825', '#2e7d32', '#ef6c00', '#6a1b9a', '#c2185b'] },
};

export const COMPOSITIONS = [
  { id: 'centered-icon', name: 'Centered Icon', minLevel: 1 },
  { id: 'layered-horizon', name: 'Layered Horizon', minLevel: 2 },
  { id: 'rule-of-thirds', name: 'Rule of Thirds', minLevel: 3 },
  { id: 'water-reflection', name: 'Water Reflection', minLevel: 4 },
  { id: 'diagonal-dynamic', name: 'Dynamic Diagonal', minLevel: 5 },
];

export const TECHNIQUES = [
  { id: 'flat-marker', name: 'Flat Marker & Ink', minLevel: 1 },
  { id: 'stippled-gouache', name: 'Stippled Gouache', minLevel: 2 },
  { id: 'cross-hatch', name: 'Ink Cross-Hatching', minLevel: 4 },
  { id: 'impasto-splat', name: 'Impasto Splat Layering', minLevel: 6 },
];

function xpToLevel(xp) {
  // Smooth curve: Lv 1 (0), Lv 2 (25), Lv 3 (60), Lv 4 (105), Lv 5 (160)... up to Lv 10
  let lv = 1;
  let need = 25;
  let total = 0;
  while (lv < 10 && xp >= total + need) {
    total += need;
    lv += 1;
    need += 15;
  }
  return { level: lv, intoLevel: xp - total, nextNeed: lv >= 10 ? 1 : need };
}

function weightedPick(weightsObj, allowedIds = null) {
  const keys = allowedIds ? allowedIds.filter((k) => k in weightsObj) : Object.keys(weightsObj);
  if (keys.length === 0) return Object.keys(weightsObj)[0];
  const sum = keys.reduce((acc, k) => acc + Math.max(0.1, weightsObj[k] || 1), 0);
  let r = Math.random() * sum;
  for (const k of keys) {
    r -= Math.max(0.1, weightsObj[k] || 1);
    if (r <= 0) return k;
  }
  return keys[keys.length - 1];
}

export class MookCraftEngine {
  constructor() {
    this.listeners = new Set();
    this.state = this._load();
    this.lastWorkMeta = null; // { kind: 'paint'|'sculpt', paletteId, compId, techId, title }
    this.pendingQuestion = null; // { kind, prompt, askedAt }
  }

  _load() {
    try {
      const raw = localStorage.getItem(CRAFT_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.paintXP === 'number') {
          return {
            paintXP: p.paintXP,
            sculptXP: p.sculptXP || 0,
            genome: {
              palettes: { 'mook-split': 1.2, 'sunset-ochre': 1.0, botanical: 1.0, 'midnight-gold': 1.0, rainbowbrain: 1.1, ...(p.genome?.palettes || {}) },
              compositions: { 'centered-icon': 1.0, 'layered-horizon': 1.0, 'rule-of-thirds': 1.0, 'water-reflection': 1.0, 'diagonal-dynamic': 1.0, ...(p.genome?.compositions || {}) },
              techniques: { 'flat-marker': 1.0, 'stippled-gouache': 1.0, 'cross-hatch': 1.0, 'impasto-splat': 1.0, ...(p.genome?.techniques || {}) },
              sculptTraits: { ornamentation: 0.35, asymmetry: 0.3, verticality: 0.5, detailDensity: 0.4, ...(p.genome?.sculptTraits || {}) },
            },
            learnedTopics: Array.isArray(p.learnedTopics) ? p.learnedTopics.slice(-24) : ['mushroom hills', 'golden owls'],
            notebook: Array.isArray(p.notebook) ? p.notebook.slice(-36) : [],
          };
        }
      }
    } catch {
      // ignore
    }
    return {
      paintXP: 15,
      sculptXP: 15,
      genome: {
        palettes: { 'mook-split': 1.2, 'sunset-ochre': 1.0, botanical: 1.0, 'midnight-gold': 1.0, rainbowbrain: 1.1 },
        compositions: { 'centered-icon': 1.0, 'layered-horizon': 1.0, 'rule-of-thirds': 1.0, 'water-reflection': 1.0, 'diagonal-dynamic': 1.0 },
        techniques: { 'flat-marker': 1.0, 'stippled-gouache': 1.0, 'cross-hatch': 1.0, 'impasto-splat': 1.0 },
        sculptTraits: { ornamentation: 0.35, asymmetry: 0.3, verticality: 0.5, detailDensity: 0.4 },
      },
      learnedTopics: ['mushroom hills', 'golden owls', 'cozy cabins'],
      notebook: [
        {
          id: 'nb-init',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          kind: 'note',
          title: 'Opened my new Artist Sketchbook',
          note: 'Starting fresh in my sunlit Workshop! Going to practice brushwork, try new color harmonies, and write down ideas visitors share with me.',
          levelTag: 'PAINT LV.1 · SCULPT LV.1',
          thumb: null,
        },
      ],
    };
  }

  _save() {
    try {
      localStorage.setItem(CRAFT_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore storage quota
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    const snap = this.getState();
    for (const fn of this.listeners) fn(snap);
  }

  getState() {
    const paint = xpToLevel(this.state.paintXP);
    const sculpt = xpToLevel(this.state.sculptXP);
    return {
      ...this.state,
      paintLevel: paint.level,
      paintIntoLevel: paint.intoLevel,
      paintNextNeed: paint.nextNeed,
      sculptLevel: sculpt.level,
      sculptIntoLevel: sculpt.intoLevel,
      sculptNextNeed: sculpt.nextNeed,
      unlockedCompositions: COMPOSITIONS.filter((c) => c.minLevel <= paint.level),
      unlockedTechniques: TECHNIQUES.filter((t) => t.minLevel <= paint.level),
      pendingQuestion: this.pendingQuestion,
    };
  }

  addNotebookEntry({ kind = 'note', title, note, thumb = null }) {
    const st = this.getState();
    const entry = {
      id: `nb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      kind,
      title,
      note,
      levelTag: kind === 'sculpt' ? `SCULPT LV.${st.sculptLevel}` : kind === 'paint' ? `PAINT LV.${st.paintLevel}` : `LV.${st.paintLevel}/${st.sculptLevel}`,
      thumb,
    };
    this.state.notebook.push(entry);
    if (this.state.notebook.length > 36) {
      this.state.notebook = this.state.notebook.slice(-36);
    }
    this._save();
    this._emit();
    return entry;
  }

  /**
   * Plans a painting using Mook's current Painting Level + Explore/Refine Style Genome.
   */
  planPainting(promptText = '') {
    const st = this.getState();
    const lower = String(promptText || '').toLowerCase();
    const exploring = Math.random() < 0.38;

    const allowedComps = st.unlockedCompositions.map((c) => c.id);
    const allowedTechs = st.unlockedTechniques.map((t) => t.id);

    // Pick palette (respect explicit prompt hints, otherwise explore or use learned weights)
    let paletteId = null;
    if (/sunset|warm|orange|gold|ochre|fire/.test(lower)) paletteId = 'sunset-ochre';
    else if (/night|star|moon|space|midnight|cobalt/.test(lower)) paletteId = 'midnight-gold';
    else if (/garden|forest|sage|tree|plant|mush|meadow/.test(lower)) paletteId = 'botanical';
    else if (/rainbow|syn|color|prism/.test(lower)) paletteId = 'rainbowbrain';
    else if (/mook|red|teal|portrait/.test(lower)) paletteId = 'mook-split';
    else {
      const ids = Object.keys(PAINT_PALETTES);
      paletteId = exploring ? ids[Math.floor(Math.random() * ids.length)] : weightedPick(this.state.genome.palettes);
    }

    const compId = exploring
      ? allowedComps[Math.floor(Math.random() * allowedComps.length)]
      : weightedPick(this.state.genome.compositions, allowedComps);
    const techId = exploring
      ? allowedTechs[Math.floor(Math.random() * allowedTechs.length)]
      : weightedPick(this.state.genome.techniques, allowedTechs);

    const palette = PAINT_PALETTES[paletteId] || PAINT_PALETTES['mook-split'];
    const composition = COMPOSITIONS.find((c) => c.id === compId) || COMPOSITIONS[0];
    const technique = TECHNIQUES.find((t) => t.id === techId) || TECHNIQUES[0];

    return {
      paintLevel: st.paintLevel,
      exploring,
      paletteId: palette.id,
      palette,
      compId: composition.id,
      composition,
      techId: technique.id,
      technique,
      learnedTopics: st.learnedTopics,
    };
  }

  /**
   * Plans a sculpture using Mook's current Sculpting Level + Style Genome traits.
   */
  planSculpture() {
    const st = this.getState();
    const t = this.state.genome.sculptTraits;
    const exploring = Math.random() < 0.35;
    const jitter = () => (exploring ? (Math.random() - 0.5) * 0.35 : (Math.random() - 0.5) * 0.12);

    return {
      sculptLevel: st.sculptLevel,
      exploring,
      ornamentation: Math.max(0.1, Math.min(1, t.ornamentation + jitter() + (st.sculptLevel - 1) * 0.06)),
      asymmetry: Math.max(0.05, Math.min(1, t.asymmetry + jitter())),
      verticality: Math.max(0.3, Math.min(1.2, t.verticality + jitter())),
      detailDensity: Math.max(0.3, Math.min(1.3, t.detailDensity + (st.sculptLevel - 1) * 0.08)),
    };
  }

  recordPaintingCompleted(title, plan, thumb = null, isPractice = false) {
    const prevLv = xpToLevel(this.state.paintXP).level;
    const xpGain = isPractice ? 14 : 20;
    this.state.paintXP += xpGain;
    const nextLv = xpToLevel(this.state.paintXP).level;
    this.lastWorkMeta = { kind: 'paint', title, paletteId: plan.paletteId, compId: plan.compId, techId: plan.techId };

    const note =
      (plan.exploring ? 'Experimented with ' : 'Refined ') +
      `${plan.technique.name} + ${plan.composition.name} in ${plan.palette.name}.` +
      (nextLv > prevLv ? ` LEVELED UP to Painting Lv.${nextLv}!` : ` (+${xpGain} Paint XP)`);

    this.addNotebookEntry({ kind: 'paint', title: isPractice ? `Study: ${title}` : title, note, thumb });
    return { xpGain, leveledUp: nextLv > prevLv, newLevel: nextLv };
  }

  recordSculptureCompleted(title, plan, partSummary = '') {
    const prevLv = xpToLevel(this.state.sculptXP).level;
    const xpGain = 22;
    this.state.sculptXP += xpGain;
    const nextLv = xpToLevel(this.state.sculptXP).level;
    this.lastWorkMeta = { kind: 'sculpt', title, plan };

    const note =
      (plan.exploring ? 'Explored a new sculptural silhouette' : 'Built on my favorite proportions') +
      ` (Sculpt Lv.${nextLv}${partSummary ? `, ${partSummary}` : ''}).` +
      (nextLv > prevLv ? ` LEVELED UP to Sculpting Lv.${nextLv}!` : ` (+${xpGain} Sculpt XP)`);

    this.addNotebookEntry({ kind: 'sculpt', title, note });
    return { xpGain, leveledUp: nextLv > prevLv, newLevel: nextLv };
  }

  /**
   * Keeps Mook's Sketchbook Notebook progression unified with his Splat Brain's Art Mastery!
   */
  syncFromBrainMastery(mastery, critique = null) {
    if (!mastery) return;
    const targetXP = Math.max(15, Math.round((mastery.overallMasteryPct || 30) * 6.5));
    this.state.paintXP = Math.max(this.state.paintXP, targetXP);
    this.state.sculptXP = Math.max(this.state.sculptXP, targetXP);
    if (critique?.lesson) {
      this.addNotebookEntry({
        kind: critique.mode === 'sculpt' ? 'sculpt' : 'paint',
        title: `${critique.mode === 'sculpt' ? 'Sculpt' : 'Paint'} Study: ${critique.subject} (${critique.overallPct}%)`,
        note: critique.lesson,
      });
    } else {
      this._save();
      this._emit();
    }
  }

  /**
   * Reinforces Mook's learned Style Genome when praised or when a visitor Canon-Locks a work!
   */
  reinforceLastWork(boost = 0.45, reason = 'visitor praise') {
    const m = this.lastWorkMeta;
    if (!m) {
      this.state.paintXP += 8;
      this.state.sculptXP += 8;
      this._save();
      this._emit();
      return null;
    }
    if (m.kind === 'paint') {
      this.state.genome.palettes[m.paletteId] = Math.min(3.5, (this.state.genome.palettes[m.paletteId] || 1) + boost);
      this.state.genome.compositions[m.compId] = Math.min(3.5, (this.state.genome.compositions[m.compId] || 1) + boost);
      this.state.genome.techniques[m.techId] = Math.min(3.5, (this.state.genome.techniques[m.techId] || 1) + boost);
      this.state.paintXP += 10;
    } else if (m.kind === 'sculpt' && m.plan) {
      const t = this.state.genome.sculptTraits;
      t.ornamentation = Math.max(0.1, Math.min(1, t.ornamentation * 0.75 + m.plan.ornamentation * 0.25));
      t.asymmetry = Math.max(0.05, Math.min(1, t.asymmetry * 0.75 + m.plan.asymmetry * 0.25));
      this.state.sculptXP += 12;
    }
    this.addNotebookEntry({
      kind: 'learned',
      title: `Learned from ${reason}`,
      note: `Visitors really liked "${m.title}"! Saving these style choices to use and evolve in future work.`,
    });
    return m.title;
  }

  /**
   * Evolves Mook's Style Genome, learned subjects, and Artist Notebook directly from a viewer's
   * artwork like or specific feedback tag (`colors`, `shape`, `detail`, `balance`, `refine`).
   */
  learnFromArtworkFeedback({ title = 'Museum Work', kind = 'artwork', tag = null, liked = true, styleMeta = null } = {}) {
    const cleanTitle = String(title || 'Museum Work').trim().slice(0, 42);
    const isPainting = /paint|canvas|sketch|geov/i.test(kind);
    const notes = [];

    if (styleMeta?.paletteId && this.state.genome.palettes[styleMeta.paletteId] !== undefined) {
      this.state.genome.palettes[styleMeta.paletteId] = Math.min(3.5, this.state.genome.palettes[styleMeta.paletteId] + (tag === 'colors' ? 0.55 : 0.35));
      notes.push(`palette "${styleMeta.paletteId}"`);
    }
    if (styleMeta?.compId && this.state.genome.compositions[styleMeta.compId] !== undefined) {
      this.state.genome.compositions[styleMeta.compId] = Math.min(3.5, this.state.genome.compositions[styleMeta.compId] + (tag === 'balance' ? 0.55 : 0.3));
      notes.push(`composition "${styleMeta.compId}"`);
    }
    if (styleMeta?.techId && this.state.genome.techniques[styleMeta.techId] !== undefined) {
      this.state.genome.techniques[styleMeta.techId] = Math.min(3.5, this.state.genome.techniques[styleMeta.techId] + (tag === 'detail' ? 0.55 : 0.3));
      notes.push(`technique "${styleMeta.techId}"`);
    }

    if (tag === 'colors') {
      this.state.genome.palettes.rainbowbrain = Math.min(3.5, (this.state.genome.palettes.rainbowbrain || 1) + 0.25);
      notes.push('color harmony');
    } else if (tag === 'detail') {
      this.state.genome.sculptTraits.ornamentation = Math.min(1, this.state.genome.sculptTraits.ornamentation + 0.08);
      this.state.genome.sculptTraits.detailDensity = Math.min(1.25, this.state.genome.sculptTraits.detailDensity + 0.08);
      this.state.genome.techniques['cross-hatch'] = Math.min(3.5, (this.state.genome.techniques['cross-hatch'] || 1) + 0.3);
      notes.push('richer detail & hatching');
    } else if (tag === 'balance') {
      this.state.genome.compositions['rule-of-thirds'] = Math.min(3.5, (this.state.genome.compositions['rule-of-thirds'] || 1) + 0.3);
      notes.push('stronger visual balance');
    } else if (tag === 'shape') {
      this.state.genome.sculptTraits.verticality = Math.min(1.15, Math.max(0.35, this.state.genome.sculptTraits.verticality + 0.04));
      notes.push('crisper proportions & silhouette');
    } else if (tag === 'refine') {
      notes.push('sharpening next pass');
    }

    if (liked && cleanTitle.length >= 3 && !this.state.learnedTopics.includes(cleanTitle)) {
      this.state.learnedTopics.push(cleanTitle);
      if (this.state.learnedTopics.length > 24) this.state.learnedTopics.shift();
    }

    if (isPainting) this.state.paintXP += tag === 'refine' ? 6 : 8;
    else this.state.sculptXP += tag === 'refine' ? 6 : 8;

    const noteText =
      tag === 'refine'
        ? `Viewer suggested refining "${cleanTitle}". Taking careful studio notes (${notes.join(', ')}) for my next study!`
        : tag
          ? `Viewer praised ${tag} on "${cleanTitle}"! Boosting ${notes.join(', ')} in my Style Genome.`
          : `Viewer liked "${cleanTitle}"! Remembering this piece${notes.length ? ` (${notes.join(', ')})` : ''} as inspiration for future art.`;

    this.addNotebookEntry({
      kind: 'learned',
      title: tag === 'refine' ? `Critique note: ${cleanTitle}` : `♥ Liked: ${cleanTitle}`,
      note: noteText,
    });
    return notes.join(', ') || cleanTitle;
  }

  /**
   * Learns directly from visitor chat messages (critique, color/style hints, or answers to Mook's questions).
   */
  learnFromVisitorInput(text) {
    const clean = String(text || '').trim();
    if (!clean || clean.length < 3) return null;
    const lower = clean.toLowerCase();
    const notes = [];

    // Style & direction feedback
    if (/\b(warm|warmer|sunset|ochre|gold|cozy|orange)\b/.test(lower)) {
      this.state.genome.palettes['sunset-ochre'] = Math.min(3.5, (this.state.genome.palettes['sunset-ochre'] || 1) + 0.5);
      notes.push('warmer ochre/sunset tones');
    }
    if (/\b(cool|blue|cobalt|night|star|moon|space)\b/.test(lower)) {
      this.state.genome.palettes['midnight-gold'] = Math.min(3.5, (this.state.genome.palettes['midnight-gold'] || 1) + 0.5);
      notes.push('midnight cobalt & gold');
    }
    if (/\b(nature|green|sage|tree|plant|garden|forest|mush)\b/.test(lower)) {
      this.state.genome.palettes.botanical = Math.min(3.5, (this.state.genome.palettes.botanical || 1) + 0.5);
      notes.push('botanical sage & rose');
    }
    if (/\b(weird|weirder|wild|abstract|asymmetr|funky|experimental)\b/.test(lower)) {
      this.state.genome.sculptTraits.asymmetry = Math.min(1, this.state.genome.sculptTraits.asymmetry + 0.2);
      this.state.genome.compositions['diagonal-dynamic'] = Math.min(3.5, (this.state.genome.compositions['diagonal-dynamic'] || 1) + 0.5);
      notes.push('bolder experimental asymmetry');
    }
    if (/\b(detail|detailed|intricate|fancy|ornate|halo|crown|more)\b/.test(lower)) {
      this.state.genome.sculptTraits.ornamentation = Math.min(1, this.state.genome.sculptTraits.ornamentation + 0.18);
      this.state.genome.sculptTraits.detailDensity = Math.min(1.2, this.state.genome.sculptTraits.detailDensity + 0.15);
      this.state.genome.techniques['cross-hatch'] = Math.min(3.5, (this.state.genome.techniques['cross-hatch'] || 1) + 0.45);
      notes.push('more intricate detail & cross-hatching');
    }
    if (/\b(water|lake|river|reflect|reflection|pond)\b/.test(lower)) {
      this.state.genome.compositions['water-reflection'] = Math.min(3.5, (this.state.genome.compositions['water-reflection'] || 1) + 0.6);
      notes.push('water reflection compositions');
    }

    // Extract a memorable topic if Mook had asked a question or the user shared a creative idea
    const hadQuestion = Boolean(this.pendingQuestion);
    const topicClean = clean.replace(/^(try|maybe|how about|you should|i like|i love|paint|sculpt|draw|make|build)\s+/i, '').slice(0, 42).trim();
    if ((hadQuestion || notes.length > 0) && topicClean.length >= 3 && !this.state.learnedTopics.includes(topicClean)) {
      this.state.learnedTopics.push(topicClean);
      if (this.state.learnedTopics.length > 24) this.state.learnedTopics.shift();
    }

    if (hadQuestion || notes.length > 0) {
      this.state.paintXP += 6;
      this.state.sculptXP += 6;
      const summary = notes.length > 0 ? notes.join(', ') : `"${topicClean}"`;
      this.addNotebookEntry({
        kind: 'learned',
        title: hadQuestion ? 'Visitor answered my question!' : 'Studio note from visitor',
        note: `Wrote down ${summary} from "${clean.slice(0, 72)}". Going to explore this in my next studio session!`,
      });
      this.pendingQuestion = null;
      return { learnedSummary: summary, answeredQuestion: hadQuestion, topic: topicClean };
    }
    return null;
  }

  /**
   * Generates a proactive, conversational message from Mook asking visitors for ideas,
   * sharing what he's practicing in his Notebook, or asking for Studio Points.
   */
  generateProactiveChat(studioPoints, moodState) {
    const st = this.getState();
    const favTopic = st.learnedTopics[Math.floor(Math.random() * st.learnedTopics.length)] || 'mushroom hills';
    const prompts = [
      {
        kind: 'ask-subject',
        text: `Hey! I'm jotting ideas in my Sketchbook (Painting Lv.${st.paintLevel}). What should I try drawing next — maybe something with "${favTopic}", or do you have a brand-new idea for me?`,
      },
      {
        kind: 'ask-style',
        text: `Quick studio question: for my next piece, should I push toward warmer sunset colors, cooler midnight blues, or try something weirder and more experimental?`,
      },
      {
        kind: 'ask-sculpt',
        text: `I'm at Sculpting Lv.${st.sculptLevel} and want to test a new statue silhouette on my turntable. What creature, character, or monument should I sculpt next?`,
      },
      {
        kind: 'ask-points',
        text:
          studioPoints < 80
            ? `Just wrote a floor-plan sketch in my Notebook — I'm ${80 - studioPoints} Studio Points away from building a new museum wing! Chat with me or share an art idea to help me get there.`
            : `We have ${studioPoints} Studio Points saved up! Should I expand the museum with a new wing, or sculpt a big centerpiece statue?`,
      },
      {
        kind: 'share-mush',
        text: `Mush is in a ${moodState?.mushMoodMeta?.label?.toLowerCase() || 'playful'} mood (${moodState?.mushMood ?? 80}%)! Want us to play a round of HALO, or should I do a quick practice sketch on my easel?`,
      },
    ];
    const picked = prompts[Math.floor(Math.random() * prompts.length)];
    this.pendingQuestion = { kind: picked.kind, prompt: picked.text, askedAt: Date.now() };
    this.addNotebookEntry({
      kind: 'note',
      title: 'Asked visitors in chat',
      note: picked.text,
    });
    return picked;
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

