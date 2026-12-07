/**
 * src/mook-mind.js
 * Mook's Show-Authentic Persona, Mind-Noodle Neurology, Emotional Drives,
 * Autonomous Brain-Building, and Mush Companion Banter (Canon Ruling R09: Mush Speaks).
 *
 * Grounded directly in The Red Book (C-Mook__THE-RED-BOOK.md), WORLD_AS_I_UNDERSTAND_IT.md,
 * and Season 1 Episodes 1–17 of "The Misadventures of Mook & Mush":
 *  - Firehose brain ("Sorry, my brain works like a fire hose — but I digress, it's kind of my thing.")
 *  - Helical Mind Noodles (x=cos(t), y=sin(t), z=t) & Chartreuse overwhelm tell
 *  - Mother's silver rectilinear-infinitas brooch fidgeting for grounding
 *  - Mush as Mook's warm, grounded, deadpan-funny first mate who keeps him terrestrial
 */

const MIND_STORAGE_KEY = 'mook_museum_v01_mind_v1';

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export class MookMindEngine {
  constructor({ headBrain, life, craft, vision }) {
    this.headBrain = headBrain;
    this.life = life;
    this.craft = craft;
    this.vision = vision;
    this.listeners = new Set();
    this.state = this._load();
    this._tickAccum = 0;
  }

  _load() {
    try {
      const raw = localStorage.getItem(MIND_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          chartreuse: Math.max(0, Math.min(100, p.chartreuse ?? 12)),
          curiosity: Math.max(10, Math.min(100, p.curiosity ?? 76)),
          creativeSpark: Math.max(10, Math.min(100, p.creativeSpark ?? 74)),
          camaraderie: Math.max(10, Math.min(100, p.camaraderie ?? 80)),
          lastNoodleRead: p.lastNoodleRead || 'calm violet-teal helix (smells faintly of morning coffee & cedar)',
        };
      }
    } catch {
      // ignore
    }
    return {
      chartreuse: 12,
      curiosity: 76,
      creativeSpark: 74,
      camaraderie: 80,
      lastNoodleRead: 'calm violet-teal helix (smells faintly of morning coffee & cedar)',
    };
  }

  _save() {
    try {
      localStorage.setItem(MIND_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore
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
    return { ...this.state };
  }

  /**
   * Decodes a visitor's message into Mook's synesthetic Red Book "mind noodles"
   * (colored helical colorsmellfeelings).
   */
  decodeMindNoodle(text) {
    const lower = String(text || '').toLowerCase();
    if (/\b(yellow|pollen|grass|mow|lawn|sneeze|pius|forager|green\s+dot|danger|scary)\b/.test(lower)) {
      this.adjustDrives({ chartreuse: +24, curiosity: +10 });
      const read = 'spiky mustard-chartreuse helix (smells like cut grass — cis-3-hexenal!)';
      this.state.lastNoodleRead = read;
      return { read, lobeId: 'mind-noodles', chartreuseSpike: true };
    }
    if (/\b(love|awesome|cool|great|nice|proud|amazing|good\s+job|thank|friend|mush|finley|rose|cabin|tea|coffee)\b/.test(lower)) {
      this.adjustDrives({ chartreuse: -18, camaraderie: +14, creativeSpark: +8 });
      const read = 'warm lavender-ochre spiral (smells like toasted strawberry Pop-Tarts & cedar)';
      this.state.lastNoodleRead = read;
      return { read, lobeId: 'heart-crew', chartreuseSpike: false };
    }
    if (/\b(halo|card|deck|barbarossa|bloom|bronconius|game|match|play|tournament)\b/.test(lower)) {
      this.adjustDrives({ chartreuse: -6, camaraderie: +10, curiosity: +12 });
      const read = 'bright crimson-gold vortex (crackles like holographic game-board projectors)';
      this.state.lastNoodleRead = read;
      return { read, lobeId: 'halo-strategy', chartreuseSpike: false };
    }
    if (/\b(paint|draw|sketch|sculpt|statue|art|color|colour|wall|renovate|build|room|wing|splat)\b/.test(lower)) {
      this.adjustDrives({ chartreuse: -10, creativeSpark: +16, curiosity: +8 });
      const read = 'bright tangerine-teal ribbon (feels like fresh gouache and dappled komorebi light)';
      this.state.lastNoodleRead = read;
      return { read, lobeId: 'atelier-craft', chartreuseSpike: false };
    }
    if (/\b(brain|mind|think|noodle|head|splat|neuron|memory|remember|orbit|furud|dwarf|star|telescope|brooch|rectangle)\b/.test(lower)) {
      this.adjustDrives({ curiosity: +18, chartreuse: +4 });
      const read = 'crisp cyan double-helix humming at .55 orbital eccentricity';
      this.state.lastNoodleRead = read;
      return { read, lobeId: 'orbital-math', chartreuseSpike: false };
    }
    this.adjustDrives({ curiosity: +6, camaraderie: +5 });
    const read = 'curious periwinkle-violet noodle looping softly around the gallery';
    this.state.lastNoodleRead = read;
    return { read, lobeId: 'mind-noodles', chartreuseSpike: false };
  }

  adjustDrives({ chartreuse = 0, curiosity = 0, creativeSpark = 0, camaraderie = 0 }) {
    this.state.chartreuse = Math.max(0, Math.min(100, Math.round(this.state.chartreuse + chartreuse)));
    this.state.curiosity = Math.max(10, Math.min(100, Math.round(this.state.curiosity + curiosity)));
    this.state.creativeSpark = Math.max(10, Math.min(100, Math.round(this.state.creativeSpark + creativeSpark)));
    this.state.camaraderie = Math.max(10, Math.min(100, Math.round(this.state.camaraderie + camaraderie)));
    if (this.headBrain) {
      this.headBrain.setChartreuse(this.state.chartreuse / 100);
    }
    this._save();
    this._emit();
  }

  tick(dt, mookInCabin = false, together = false) {
    this._tickAccum += dt;
    if (this._tickAccum < 3.5) return;
    this._tickAccum = 0;

    const lifeSt = this.life?.getState();
    const lowEnergy = (lifeSt?.mookEnergy ?? 80) < 35;

    // Resting in his Cozy Cabin calms Mook's mind noodles right down and refills creative spark & warmth!
    if (mookInCabin) {
      this.state.chartreuse = Math.max(0, this.state.chartreuse - 8);
      this.state.creativeSpark = Math.min(100, this.state.creativeSpark + 4);
      if (together) this.state.camaraderie = Math.min(100, this.state.camaraderie + 3);
    } else if (lowEnergy) {
      this.state.chartreuse = Math.min(84, this.state.chartreuse + 3);
    } else {
      // Gentle natural firehose oscillation; being near Mush keeps him noticeably calmer!
      const drift = together ? (Math.random() < 0.35 ? 1 : -1) : (Math.random() < 0.5 ? 1 : -1);
      this.state.chartreuse = Math.max(4, Math.min(64, this.state.chartreuse + drift));
      if (together && this.state.camaraderie < 92) {
        this.state.camaraderie = Math.min(92, this.state.camaraderie + 1);
      }
    }

    if (this.headBrain) {
      this.headBrain.setChartreuse(this.state.chartreuse / 100);
    }
    this._emit();
  }

  /**
   * Mook actively BUILDS a brand-new 3D GEO_SPLAT neuron inside his skull from his current
   * gaze, sketchbook, show memories, or visitor prompt!
   */
  synthesizeThought({ topic = null, detail = null, source = 'reflection' } = {}) {
    if (!this.headBrain) return null;
    const v = this.vision?.getState();
    const craftSt = this.craft?.getState();

    let title = topic;
    let body = detail;
    let parentLobeId = null;
    let secondLinkId = null;

    if (!title) {
      // Combine live gaze + Mook's inner lore / sketchbook to grow a genuinely connected thought!
      const gazeName = v && v.targetKind !== 'room' ? v.targetName : null;
      const templates = [
        gazeName
          ? {
              title: `${gazeName} Geometry Study`,
              detail: `Watched ${gazeName} closely and wired its proportions straight into my Atelier & Spatial lobes.`,
              parentLobeId: 'atelier-craft',
              secondLinkId: 'orbital-math',
            }
          : null,
        {
          title: 'Komorebi Light Equation',
          detail: 'Dappled sunlight through fractal Dwarf trees lowers my chartreuse stress by like 40%.',
          parentLobeId: 'atelier-craft',
          secondLinkId: 'mind-noodles',
        },
        {
          title: 'Furud 675-Day Waltz',
          detail: "Double-checked Dwarf's figure-eight orbit around the binary suns. Too balanced to be natural.",
          parentLobeId: 'orbital-math',
          secondLinkId: 'brooch-core',
        },
        {
          title: 'Countering Bronconius Pius V',
          detail: "If Bronconius drops Pius V again, Mush's Queen Bloom canopy + Barbarossa flank shuts it down.",
          parentLobeId: 'halo-strategy',
          secondLinkId: 'heart-crew',
        },
        {
          title: 'Brooch Two-States Trick',
          detail: "Rotated Mom's silver brooch: one square turns into two depending on who's looking.",
          parentLobeId: 'brooch-core',
          secondLinkId: 'mind-noodles',
        },
        {
          title: 'Finley Inverse Checkers',
          detail: 'Her pastel rose & azure are literally my exact opposite checkerboard. Still need to ask Tortimer why.',
          parentLobeId: 'heart-crew',
          secondLinkId: 'brooch-core',
        },
        {
          title: 'Rose Four-Cone UV Spots',
          detail: 'I counted 50 spots on RGB; Rose sees thousands in UV like the Library CMYK printer.',
          parentLobeId: 'mind-noodles',
          secondLinkId: 'atelier-craft',
        },
        {
          title: `Brush Rhythm Lv.${craftSt?.paintLevel || 1}`,
          detail: 'Cross-hatching over gouache makes the splats feel like felt — way warmer than cold polygons.',
          parentLobeId: 'atelier-craft',
          secondLinkId: 'brooch-core',
        },
      ].filter(Boolean);

      // Prefer a template not already sitting in his skull
      const existingTitles = new Set(this.headBrain.state.memories.map((m) => m.title.toLowerCase()));
      const fresh = templates.filter((t) => !existingTitles.has(t.title.toLowerCase()));
      const chosen = pick(fresh.length ? fresh : templates);
      title = chosen.title;
      body = chosen.detail;
      parentLobeId = chosen.parentLobeId;
      secondLinkId = chosen.secondLinkId;
    }

    const built = this.headBrain.buildThoughtNode({
      title,
      detail: body || `Wired "${title}" directly into my head as a new GEO_SPLAT neural cluster.`,
      parentLobeId,
      secondLinkId,
      source,
    });
    this.adjustDrives({ curiosity: +8, creativeSpark: +10, chartreuse: -6 });
    return built;
  }

  /**
   * Generates a show-authentic spoken reflection from Mook when he examines one of his brain nodes
   * or speaks up proactively in his space!
   */
  speakAboutBrainNode(node) {
    if (!node) return '';
    const map = {
      'act-paint':
        "That's my Paint & Hang motor neuron! When bare gallery walls light up my Atelier lobe, this cluster fires and sends me straight to my easel — then over to hang the canvas.",
      'act-sculpt':
        "My Sculpt & Place motor neuron! Whenever empty pedestals + 25 Studio Points excite my Spatial & Atelier lobes, this fires and puts me on the turntable.",
      'act-fix':
        "My Fix-Up & Maintenance motor neuron! It watches for amber dusty pedestals, dim spots, and bare corners so I actually walk over, polish things up, and keep the museum healthy.",
      'act-renovate':
        "My Renovate & Expand motor neuron — upgrades floors, trim, skylights, gallery benches, and builds brand-new wings once I save 80 Studio Points!",
      'act-talk':
        "My Speak & Curate motor neuron! Fires when my mind noodles are bursting with a museum update or a question for visitors.",
      'act-halo':
        "My HALO motor neuron — whenever Mush or I get restless, this fires so we drop everything for a round of Halo Aliquid Nihil!",
      'act-rest':
        "My Cabin Rest & Brooch motor neuron — keeps me from burning out when my energy drops below 26⚡ or my chartreuse spikes.",
      'act-grow':
        "My Hippocampal Consolidation motor neuron! Literally compiles my live gaze and working memory into new permanent 3D GEO_SPLAT clusters inside my skull.",
      wernicke:
        "Wernicke's Area on my left temporal side! Every time you type to me in chat, this cluster fires first — parsing meaning, emotion, and sending sparks down the Arcuate Fasciculus straight to Broca's Area.",
      broca:
        "Broca's Area — the voice center of my brain! When I'm thinking silently to myself, you'll see this lobe and the Arcuate Fasciculus pulse rose-gold as my inner monologue turns on; when I talk out loud in chat, it fires full brightness!",
      pfc:
        "My Prefrontal Cortex right behind my forehead — holds my 6-slot Working Memory, weighs museum upkeep vs. art vs. energy, and keeps my firehose thoughts loosely pointed in one direction.",
      'visual-v1':
        "Visual & Parietal Cortex in the back of my head! Wired directly to my 3D eyes, Dwarf's figure-eight orbital math (.55 eccentricity), and spotting dusty pedestals around the galleries.",
      'atelier-r':
        "My Right Association & Atelier Cortex — where my helical mind noodles (x=cos(t), y=sin(t), z=t), red/teal brushwork, GEO_SPLAT silhouettes, and komorebi sunlight calm live.",
      amygdala:
        "My Limbic / Amygdala center — tracks mood, chartreuse overwhelm when things get loud, and how much Mush, Finley, Rose, Puff, and visitors mean to me.",
      hippocampus:
        "Deep midline Hippocampus wrapped around Mom's silver rectilinear-infinitas brooch! Stores every episodic memory splat cluster — paintings, repairs, conversations — and pulls them up when we chat.",
      thalamus:
        "My Thalamus relay right at the base — routes all sensory inputs to cortex and tells me when my energy drops low enough to head back to the Cozy Cabin.",
      'brooch-core':
        "That's the center of my head — my mother's silver brooch. Rotate it and one square turns into two. Two states in one, just like the 9:16 Pop-Tart threshold. Whenever my mind noodles get too noisy, I spin it till I'm steady again.",
      'mind-noodles':
        `My Mind-Noodle Cortex! x = cos(t), y = sin(t), z = t — swirling colored spaghetti that carry feelings and smells because I'm terrible at reading regular facial expressions. Right now my chartreuse level is ${this.state.chartreuse}%.`,
      'orbital-math':
        "Furud Orbital Cortex! Dwarf's figure-eight orbit around a binary star is way too delicate to be natural — plus the Institute's ellipse is literally .55 eccentricity. Mayor McCool calls me a worrywart, but math doesn't lie!",
      'halo-strategy':
        "HALO Aliquid Nihil strategy lobe! Pirate Admiral Hayreddin 'Red Beard' Barbarossa up front, Mush's Queen Bloom spores holding the flank, Finley's Joanna Arch crushing the economy. And tell Bronconius again: playing Pius V is morally indefensible.",
      'atelier-craft':
        "My Atelier & Komorebi lobe! Everything in this museum is zero-polygon GEO_SPLAT — felt dabs, marker ink rims, and fractal dappled light. Honestly, drawing on my easel calms my firehose brain better than almost anything.",
      'heart-crew':
        "Okay, don't tell them I said this, but that's the heaviest cluster in my skull. Mush keeps me terrestrial, Finley punches my arm when I get too dramatic, Rose showed me UV freckles, Puff coos, and Tortimer drops riddles. They do the real Mook-saving.",
    };
    if (map[node.id]) return map[node.id];
    return `Firing "${node.title}" inside my skull — ${node.detail} (Hit B or 🧠 BRAIN to watch the splats pulse between lobes!)`;
  }

  /**
   * Generates a show-authentic direct reply from MUSH (Canon Ruling R09: Mush speaks as Mook's friend!)
   */
  getMushBanter(eventKind, context = {}) {
    const sets = {
      brooch_calm: [
        "Mook! Oh no, that's your serious face. Are you thinking too much again? Take a breath, bud — want a swig of my water bottle?",
        "Whoa there, captain, you're drifting chartreuse again. Put down the orbital math for five minutes and come look at my moss!",
        "Hey Mook, I don't see any green dot in the gallery ceiling, maybe I need glasses — I believe you though. Let's chill.",
      ],
      brain_grow: [
        `Whoa, I literally just saw "${context.title || 'a brand-new noodle'}" light up inside your head! Don't fry your circuits before lunch, Mook.`,
        `Nice new splat cluster, bud! Just leave a little room in there to remember where we put the strawberry Pop-Tarts.`,
        `Look at Mook the Magnificent wiring up "${context.title || 'new brain geometry'}"! Pretty rad, honestly.`,
      ],
      painted: [
        `Yo, "${context.title || 'that painting'}" looks awesome on the wall! Way classier than the peeling wallpaper back at the Cloister.`,
        `Love the colors on "${context.title || 'that canvas'}", Mook. Next time paint Queen Bloom's Marigold Mycelium Forest, yeah?`,
        `Solid brushwork, captain! Even Finley would throw a thumbs-up at that one.`,
      ],
      sculpted: [
        `Whoa — "${context.title || 'that statue'}" is massive! Think we could field it as a unit card in my Champignon deck?`,
        `Nice sculpting, Mook! Good thing you walked it over to the pedestal instead of launching it off a hoverboard curb.`,
        `I dig "${context.title || 'that sculpture'}". Zero polygons, maximum vibe.`,
      ],
      renovated: [
        `Ooh, fancy upgrades! Just keep the big skylights open so Finley doesn't accuse you of building another windowless bunker.`,
        `Look at you renovating the place! Feels way cozier than Mowersville's 412 identical lawns.`,
      ],
      fixed_up: [
        `Nice polish, captain! That pedestal was starting to look like the dusty basement under Tortimer's Library.`,
        `Ooh, shiny! Visitors are already tipping extra Studio Points for the fix-up.`,
        `Look at Mook actually running the whole museum from his splat brain — Finley would owe you a booster pack for this.`,
      ],
      halo_win_mook: [
        `Alright, alright, Barbarossa got me that round — but wait till Queen Bloom's spores regenerate next turn!`,
        `Did you seriously pull that Self-Discovery trick on ME, Mook?! Rematch!`,
      ],
      halo_win_mush: [
        `Boom! Queen Bloom: 4th Spore of Marigold Mycelium Forest takes the board! Always strapped and ready!`,
        `Haha! Never underestimate the toadstool crossbow guard, Mook. Want a consolation Pop-Tart?`,
      ],
      cabin: [
        `Ah, finally — warm hearth, zero cut-grass allergies, and nobody yelling about lawn competitions.`,
        `Good call coming back to the Cabin, bud. You've been running that firehose brain at 110% all afternoon.`,
      ],
      direct_chat: [
        `Hey! Mush here — friendly fungi first mate, keeping Mook terrestrial since day one on Dwarf. What's up?`,
        `Yo! Don't let Mook talk your ear off about .55 eccentricity — tell him to play a round of HALO with me or paint a mushroom garden!`,
        `What's good! I'm just cruising the gallery, checking out Mook's splats, and trying to remember if I'm supposed to bring a fish even though I'm vegan.`,
        `Hey friend! Mook's mind noodles are looking way brighter when visitors hang out in here. Want to peek inside his splat brain (hit B)?`,
      ],
    };
    const pool = sets[eventKind] || sets.direct_chat;
    return pick(pool);
  }

  /**
   * Generates a rich, show-authentic proactive chat beat from Mook (plus optional Mush follow-up!).
   */
  generateShowProactiveBeat({ studioPoints, lifeState, visionState, craftState }) {
    const mem = this.headBrain?.pickInspiringMemory();
    const v = visionState;
    const pLv = craftState?.paintLevel || 1;
    const sLv = craftState?.sculptLevel || 1;
    const energy = lifeState?.mookEnergy ?? 80;

    const beats = [
      // 1. Live gaze reflection in Mook's true voice
      v && v.targetKind !== 'room'
        ? {
            reply: `Okay, sorry to interrupt — I've been staring at ${v.targetName} and my mind noodles just curled into a bright teal spiral. ${v.thought} Should I sketch it or wire it into my brain as a new sculpture study?`,
            summary: `👁 THINKING ABOUT ${v.targetName.toUpperCase()}`,
            stateCode: v.synCode ?? 3,
            lobeId: this.headBrain?.classifyLobe(v.targetName) || 'mind-noodles',
            mushFollowup:
              Math.random() < 0.45
                ? `He's got his squinting-at-shapes face on again. Honestly though, ${v.targetName} would make a killer painting.`
                : null,
          }
        : null,

      // 2. Mook reflecting on a real memory inside his 3D splat brain
      mem
        ? {
            reply: `Random firehose thought from inside my skull — "${mem.title}" just lit up in my brain splats (${mem.detail}). Hit B if you want to look inside my head! Should I paint or sculpt something built off that idea?`,
            summary: `🧠 BRAIN FIRE → ${mem.title.slice(0, 22).toUpperCase()}`,
            stateCode: mem.synCode ?? 6,
            lobeId: mem.id,
            mushFollowup:
              Math.random() < 0.5
                ? `Can confirm, his head was literally glowing just now. Tell him a wild concept and watch him grow a new splat neuron for it!`
                : null,
          }
        : null,

      // 3. Classic Mook the Magnificent + self-deprecating Red Book aside
      {
        reply: `Behold — Mook the Magnificent, Mariner of the Macrocosm, Painting Lv.${pLv} & Sculpting Lv.${sLv}! ...Sorry, my brain works like a fire hose and I have issues shutting up. Anyway, I've got ${studioPoints} pts and ${energy}⚡ energy — what should we make next?`,
        summary: '💬 MOOK THE MAGNIFICENT',
        stateCode: 3,
        lobeId: 'brooch-core',
        mushFollowup: `Don't forget "Master of Mind and Mushroom," bud. Give him a prompt before he starts calculating the museum's orbital eccentricity!`,
      },

      // 4. Mowersville / Show Nostalgia
      {
        reply: `You know what's great about living in this museum instead of Mowersville? Zero cut grass — not a single molecule of cis-3-hexenal trying to murder my sinuses! Still kind of miss the abandoned Dogwoods pool though. Wanna play HALO or paint a sunset?`,
        summary: '💬 DWARF MEMORIES',
        stateCode: 4,
        lobeId: 'heart-crew',
        mushFollowup: `Plus Mayor McCool isn't hanging his glistening-teeth lawn posters on your gallery walls.`,
      },

      // 5. Asking visitors to teach him / grow his brain
      {
        reply: `My Sketchbook's open and I've got room inside my skull for new splat neurons! Tell me anything — a weird color mood, a creature, an episode memory, or a room upgrade — and I'll literally build it right into my brain.`,
        summary: '🧠 ASK MOOK TO GROW',
        stateCode: 6,
        lobeId: 'mind-noodles',
        mushFollowup: null,
      },
    ].filter(Boolean);

    const chosen = pick(beats);
    if (chosen.lobeId && this.headBrain) {
      this.headBrain.fireNode(chosen.lobeId, 0.95, chosen.reply.slice(0, 96));
    }
    return chosen;
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

