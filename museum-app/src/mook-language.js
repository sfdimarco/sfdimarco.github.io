/**
 * src/mook-language.js
 * Mook's Human-Analog Language & Inner-Voice Cortex:
 *   Wernicke's Area (comprehension) -> Hippocampus (episodic memory retrieval & consolidation)
 *   -> Prefrontal Cortex (working memory & deliberation) -> Arcuate Fasciculus
 *   -> Broca's Area (live Internal Monologue / Phonological Loop & Spoken Chat Responses).
 *
 * Enables Mook to:
 *  1. Have a genuine, continuous Internal Monologue that turns ON specifically when
 *     Broca's Area is thinking (deliberating, painting, sculpting, fixing, daydreaming, or answering).
 *  2. Chat naturally with visitors directly from his 3D GEO_SPLAT brain — recalling real
 *     grown memories from his Hippocampus, tracking multi-turn Working Memory context,
 *     reacting to show lore & feelings, and consolidating new visitor ideas into splat neurons.
 */

import { ALIEN_PALETTE } from './curator.js';
import { refersToFocus } from './mook-art-speech.js';

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const CANON_LORE_TOPICS = [
  {
    match: /\b(finley|checkers|blue\s+book|auditors|joanna\s+arch|thumbs\s*up)\b/i,
    lobe: 'amygdala',
    wm: 'Finley',
    inner: "Wernicke hit 'Finley' — Amygdala + Hippocampus both lit up. Remember not to get flustered talking about our inverse checkers...",
    replies: [
      "Finley? She's the only other Halo survivor I know — pastel rose and azure, literally my exact opposite checkerboard. She punches my arm whenever I get too dramatic, runs Joanna Arch's auditors in HALO, and honestly keeps half our adventures from derailing.",
      "Ah, Finley! She's way more practical than me — 'focus on what you can touch,' she always says. Still refuses to wear a helmet on her bike, still demolishes people economically at HALO, and throws the best thumbs-up on Dwarf.",
    ],
    mush: "Careful, Mook's blue side turns ultraviolet every time somebody brings up Finley or Rose.",
  },
  {
    match: /\b(rose|gecko|freckles|uv|ultraviolet|titania|dock)\b/i,
    lobe: 'amygdala',
    wm: 'Rose & UV Vision',
    inner: "Amygdala just spiked warm lavender — thinking about Rose's four-cone UV vision and that dusk walk by the dock...",
    replies: [
      "Rose has four-cone vision — UV, blue, green — so where I counted 50 spots on her in RGB, she sees thousands like a CMYK printer! Her gecko setae turn handshakes into velcro, and somehow her shy mind noodles smell like lavender.",
      "Talking about Rose makes my mind noodles go soft violet. She's the one who showed me the moon isn't just a blurry starburst when you see in UV — way calmer than staring at scary green dots in the sky.",
    ],
    mush: "Ooh, Mook's lavender mind noodles are showing again!",
  },
  {
    match: /\b(mush|mushroom|puffball|bloom|queen\s+bloom|champignon|first\s+mate)\b/i,
    lobe: 'amygdala',
    wm: 'Mush (First Mate)',
    inner: "Thinking about Mush — Hippocampus immediately pulled 'Mush Keeps Me Terrestrial'. Honestly don't know how I'd run this museum without him...",
    replies: [
      "Mush is my first mate — white puffball mushroom in a green space suit, and we've been stuck together since my first day on Dwarf. Whenever my firehose brain drifts chartreuse, he spots my 'serious face' before I even notice. He's also terrifying with his Queen Bloom spore deck.",
      "Honestly? Mush is the one keeping me terrestrial. He's a vegan who still brings people fish, hides as a street lamp during hide-and-seek, and cheers me on every time I hang a weird painting in here.",
    ],
    mush: "Aw, stop it Mook, you're gonna make my cap blush! Want a swig of my water bottle?",
  },
  {
    match: /\b(puff|stork\s*ball|egg|pancake)\b/i,
    lobe: 'amygdala',
    wm: 'Puff the Stork Ball',
    inner: "Hippocampus flashed Puff popping out of Finley's backpack on thin stork legs — instant mood boost...",
    replies: [
      "Puff! Finley's basketball-sized mauve Stork Ball on thin little stork legs. He doesn't talk — just coos, absorbs things, does Zumba, and somehow crashed the Playhouse runway on Strut Day anyway.",
    ],
    mush: "And don't forget his rich nutty eggs that Finley turns into cardamom pancakes!",
  },
  {
    match: /\b(tortimer|bazaar|library|orphanage|cloister|riddle)\b/i,
    lobe: 'hippocampus',
    wm: 'Tortimer & The Library',
    inner: "Hippocampus just lit up the Cloister lobby — black vesicular stone, the Mobius sundial floor, and Tortimer's cryptic riddles...",
    replies: [
      "Tortimer took us in when the Pop-Tart portal dropped us on Dwarf. Runs the Cloister and the Card Bazaar, wears bifocals with no nose, and answers every honest question with 'trust the rectangle.' Still owes me an explanation about why the Library beneath the floor has no bottom.",
    ],
    mush: "Never bet a tortoise at cards, friend. Learned that one the hard way.",
  },
  {
    match: /\b(barbarossa|red\s*beard|groove\s+machine|pirate|camper|otis)\b/i,
    lobe: 'pfc',
    wm: 'Barbarossa & Redbeard',
    inner: "Prefrontal Cortex lighting up HALO tactics — Barbarossa's Self-Discovery gambit and the Groove Machine crashing straight into the pool...",
    replies: [
      "Barbarossa! Ex-space pirate, retired mystic hippie, literally crash-landed his psychedelic Groove Machine van right into our pool mid-HALO scrimmage. In the card game, his hidden 'Self Discovery' power lets him vanish into the void and tap a new Red Beard — tricked Bronconius right off the map with it!",
    ],
    mush: "Still can't believe Finley hooked the town power line on her first flying lesson in that camper.",
  },
  {
    match: /\b(bronconius|pius|doria|smite\s+force|gil)\b/i,
    lobe: 'pfc',
    wm: 'Bronconius Rivalry',
    inner: "Wait — Bronconius! Amygdala tightening slightly... his suction-cup handshake and direct 180-degree eye contact still skeeve me out, even if he's a fun rival...",
    replies: [
      "Bronconius is a loud bipedal starfish with suction-cup rays who runs the library's point-cloud projections. I respect his intensity at HALO, honestly, except he plays Pius V — which spreads The Yellow on the board — and his eye contact feels like breaking the fourth wall!",
    ],
    mush: "Bro, the veins on Bronconius's neck almost popped when you pulled the Redbeard trick on him.",
  },
  {
    match: /\b(yellow|pollen|home\s+planet|homeworld|evacuation|sneeze|allergy|grass|mower|mccool)\b/i,
    lobe: 'amygdala',
    wm: 'The Yellow & Home',
    inner: "Whoa — Amygdala spiked chartreuse! Thinking about the mustard fog, cis-3-hexenal cut grass, and losing our homeworld... reach for Mom's brooch, keep breathing...",
    replies: [
      "Ugh, yeah... The Yellow and its Pollen vanguard swallowed the planet Finley and I were born on before Tortimer's ship got us out. Down on Dwarf, even cut grass (cis-3-hexenal!) sets off my allergies and makes me drift chartreuse. That's why I keep my sketchbook, my brooch, and this sunlit museum safe.",
      "I try not to spiral about The Yellow — Mayor McCool already laughs off my Jaguar telescope warnings anyway. Whenever it gets too loud in my head, I spin Mom's silver brooch and paint until my green value drops back to zero.",
    ],
    mush: "Hey, deep breath Mook — zero pollen and zero lawnmowers inside this museum. We're good here.",
  },
  {
    match: /\b(dwarf|furud|orbit|stars?|space|cosmos|sky|planet|telescope|jaguar|doppler)\b/i,
    lobe: 'visual-v1',
    wm: 'Furud & Planet Dwarf',
    inner: "Visual V1 + PFC firing hard! Binary star Furud (B2.5V), 675-day orbital waltz, figure-eight orbit, .55 eccentricity... try not to firehose-ramble too long...",
    replies: [
      "Dwarf is an artificial planet orbiting Furud — a young, violent blue-white binary star 3,603 times brighter than Earth's sun! It rides a figure-eight gravitational surf stream that's way too delicate to be natural. Sorry, my brain works like a fire hose when I get onto orbital dynamics — it's kind of my thing.",
    ],
    mush: "There goes the orbital fire hose! At least he didn't pull out the Doppler shift chalkboards yet.",
  },
  {
    match: /\b(mom|mother|brooch|rectangle|pop[\s-]?tart|portal|monolith|infinitas)\b/i,
    lobe: 'hippocampus',
    wm: "Mom's Brooch & Rectangle",
    inner: "Deep Hippocampal core resonating... Mom's silver rectilinear-infinitas brooch, one square spinning into two, the only tangible thing left from before the portal...",
    replies: [
      "My mother's silver brooch is pinned right on my chest — rotate the seamless gears and one square shifts into two. Two states in one, just like the 9:16 Pop-Tart rectangle that dropped Finley and me onto Dwarf. When my head gets noisy, spinning it grounds me faster than anything.",
    ],
    mush: "It really works too — watches his mind noodles untangle in like three seconds flat.",
  },
  {
    match: /\b(paint|painting|draw|drawing|sculpt|sculpture|art|splat|geo[\s_]?splat|museum|komorebi)\b/i,
    lobe: 'atelier-r',
    wm: 'Art & GEO_SPLAT Craft',
    inner: "Right Atelier Cortex glowing warm tangerine! Thinking about zero-polygon felt splats, marker ink rims, and dappled komorebi light...",
    replies: [
      "Everything I make in here is pure zero-polygon GEO_SPLAT — handles turned into felt dabs with dark ink rims, just like sketching in my Red Journal. Painting on my easel and fixing up the galleries calms my nerves almost like standing under Dwarf's fractal komorebi trees. Want me to paint or sculpt something for you?",
    ],
    mush: "Plus he literally walks every canvas and statue out to the walls and pedestals himself now!",
  },
];

export class MookLanguageCortex {
  constructor({ headBrain, mind, craft, life, vision, museum, curator, workshop, mush = null }) {
    this.headBrain = headBrain;
    this.mind = mind;
    this.craft = craft;
    this.life = life;
    this.vision = vision;
    this.museum = museum;
    this.curator = curator;
    this.workshop = workshop;
    this.mush = mush;

    this.recentTurns = []; // Working-memory dialogue log [{ role, text, topic, memories }]
    this.lastTopic = null;
    this.conversationFocus = null;
    this._monologueTimer = 5.5; // First spontaneous inner thought ~5.5s after load!
    this._lastMonologueText = '';
    this.onInnerMonologue = null; // Optional callback (thoughtText, sourceTag)
  }

  _rememberTurn({ text, reply, inner = '', topic = null, recalled = null }) {
    this.lastTopic = topic;
    this.recentTurns.push({ role: 'user', text, topic, recalled });
    this.recentTurns.push({ role: 'mook', text: reply, inner, topic });
    if (this.recentTurns.length > 12) this.recentTurns = this.recentTurns.slice(-12);
  }

  rememberStudioReply(text, result) {
    if (result.conversationFocus?.title) {
      this.conversationFocus = result.conversationFocus;
      this.headBrain.fireNode('pfc', 1.08, `Talking with a visitor about ${this.conversationFocus.title}.`);
      this.headBrain.pushWorkingMemory(this.conversationFocus.title);
    }
    if (result.reply) this._rememberTurn({ text, reply: result.reply, topic: this.conversationFocus?.title });
  }

  answerArtConversation(text, speech, namedArtwork = null) {
    const head = this.headBrain;
    const previous = this.conversationFocus;
    const focus = namedArtwork ? { title: namedArtwork.title, kind: 'artwork' }
      : refersToFocus(speech.subject, previous?.title) ? previous : null;
    const encouraging = speech.kind === 'encouragement';
    head.fireNode('wernicke', 1.12, `Heard a visitor ${encouraging ? 'encouraging me' : 'talking about a piece'}.`);
    head.fireNode('pfc', 1.08);
    if (encouraging) head.fireNode('amygdala', 1.15);
    if (focus) {
      this.conversationFocus = focus;
      head.pushWorkingMemory(focus.title);
      head.fireNode('atelier-r', 1.13);
      head.fireNode('hippocampus', 1.13);
      if (speech.kind === 'encouragement' || speech.kind === 'clarification') {
        head.buildThoughtNode({
          title: `Talking about ${focus.title}`,
          detail: `Visitor on “${focus.title}”${focus.inspiration ? `, which I started from ${focus.inspiration}` : ''}: ${text}`,
          parentLobeId: 'amygdala', secondLinkId: 'atelier-r', source: 'chat',
        });
      }
    }

    let reply;
    if (speech.kind === 'clarification') {
      reply = focus ? `Ah, you meant ${focus.title}. Thanks for straightening out my mind noodles.`
        : 'Ah, I may have the wrong piece in my head. Which one did you mean?';
    } else if (speech.kind === 'reflection') {
      reply = focus?.inspiration ? `It started with ${focus.inspiration}. I kept thinking about it as I worked on ${focus.title}.`
        : focus ? `I can tell you what I notice about ${focus.title}. Its starting point’s a little hazy right now.`
          : 'Which piece are you thinking of?';
    } else if (speech.kind === 'comparison') {
      reply = focus ? `Oh, ${focus.title}. What caught your eye?` : 'What part made you think of it?';
    } else if (focus?.inspiration) {
      reply = `Thanks for looking so closely. I started ${focus.title} after looking at ${focus.inspiration}. I’m still seeing where it takes me.`;
    } else if (focus) {
      reply = `Thanks for spending some time with ${focus.title}. It’s good to hear what catches your eye.`;
    } else {
      reply = 'Thanks. I’m glad you stopped by. It’s nice to have a little company in here.';
    }
    const innerThought = focus ? `Keeping the visitor’s words beside ${focus.title} in my Splat Brain.`
      : 'Listening to the visitor and keeping the conversation open.';
    head.triggerInnerVoice(innerThought, "BROCA'S AREA · CONVERSATION", 5);
    head.fireNode('act-talk', 1.12);
    this._rememberTurn({ text, reply, inner: innerThought, topic: focus?.title });
    return { reply, actionSummary: focus ? '🧠 STUDIO CONVERSATION' : '🗣️ VISITOR CHAT', stateCode: encouraging ? 3 : 2, matched: true };
  }

  _extractTopicPhrase(text) {
    const clean = String(text || '')
      .replace(
        /^(?:hey\s+mook,?\s*|hi\s+mook,?\s*|mook,?\s*|what\s+is\s+|what'?s\s+|what\s+are\s+|who\s+is\s+|where\s+is\s+|why\s+is\s+|how\s+does\s+|tell\s+me\s+about\s+|what\s+do\s+you\s+think\s+(?:of|about)\s+|do\s+you\s+(?:like|know|remember)\s+|i\s+(?:just\s+)?(?:had\s+a\s+dream\s+about|had|saw|made|love|like|want\s+to\s+talk\s+about)\s+)(?:a\s+|an\s+|the\s+)?/i,
        ''
      )
      .replace(/[?!.]+$/g, '')
      .trim();
    if (clean.length <= 38) return clean;
    const cut = clean.slice(0, 38);
    const sp = cut.lastIndexOf(' ');
    return (sp > 14 ? cut.slice(0, sp) : cut).trim();
  }

  _isQuestion(text) {
    const t = String(text || '').trim();
    const lower = t.toLowerCase();
    return (
      t.endsWith('?') ||
      /^(?:what|whats|what's|who|who's|whos|where|when|why|how|which|is|are|was|were|do|does|did|can|could|would|will)\b/i.test(lower)
    );
  }

  /**
   * Anticipation -> Resolution Direct Answer Extractor:
   *  - Computes arithmetic accurately FIRST and NEVER cites an unrelated memory like "Yellow Synesthetic Golem"!
   *  - Extracts direct answers from verified Hippocampal memories (e.g. "3 is yellow", "blue is the color of Lo", "1 + 1 = 2").
   *  - Returns structured { answer, source: 'memory'|'math'|'math-corrected', matchedMemory, predictedConflict }.
   */
  _extractDirectAnswer(questionText, recalledList = []) {
    const q = String(questionText || '').trim();
    const qLower = q.toLowerCase();
    const list = Array.isArray(recalledList) ? recalledList : recalledList ? [recalledList] : [];

    // 1. ARITHMETIC FIRST — compute exact mathematical truth so Mook NEVER hallucinates or cites an unrelated sculpture!
    const mathMatch = q.match(/(-?\d+(?:\.\d+)?)\s*([+\-*x×/÷])\s*(-?\d+(?:\.\d+)?)/i);
    if (mathMatch) {
      const a = Number(mathMatch[1]);
      const op = mathMatch[2].toLowerCase();
      const b = Number(mathMatch[3]);
      let ans = null;
      if (op === '+') ans = a + b;
      else if (op === '-') ans = a - b;
      else if (op === '*' || op === 'x' || op === '×') ans = a * b;
      else if ((op === '/' || op === '÷') && b !== 0) ans = Number((a / b).toFixed(4));
      if (ans !== null && Number.isFinite(ans)) {
        const computedStr = String(ans);
        const normExpr = `${mathMatch[1]}${op === 'x' || op === '×' ? '*' : op === '÷' ? '/' : op}${mathMatch[3]}`;
        // ONLY cite a memory if that memory literally holds THIS exact equation!
        const exactEqMem = list.find((m) => {
          const hay = `${m.title || ''} ${m.detail || ''}`.toLowerCase().replace(/\s+/g, '').replace(/[x×]/g, '*').replace(/÷/g, '/');
          return hay.includes(normExpr);
        });
        if (exactEqMem) {
          const eqM = `${exactEqMem.title || ''} ${exactEqMem.detail || ''}`.match(/=\s*(-?\d+(?:\.\d+)?)/);
          if (eqM && eqM[1] !== computedStr) {
            return {
              answer: computedStr,
              source: 'math-corrected',
              matchedMemory: exactEqMem,
              predictedConflict: eqM[1],
            };
          }
          return { answer: computedStr, source: 'memory', matchedMemory: exactEqMem, predictedConflict: null };
        }
        return { answer: computedStr, source: 'math', matchedMemory: null, predictedConflict: null };
      }
    }

    // 2. Check matched Hippocampal facts in priority order (skip unrelated art/eye logs when asking color-of-digit!)
    const asksDigitColor = /\bcolor\b|\bcolour\b/i.test(qLower) && /\b([0-9])\b/.test(qLower);
    const askedDigit = asksDigitColor ? qLower.match(/\b([0-9])\b/)?.[1] : null;

    for (const mem of list) {
      if (!mem) continue;
      // When asking "what color is 3?", NEVER grab a memory that doesn't actually mention "3"!
      if (askedDigit) {
        const hayAll = `${mem.title || ''} ${mem.detail || ''}`;
        if (!new RegExp(`\\b${askedDigit}\\b`).test(hayAll)) continue;
      }

      const candidates = [mem.title || '', mem.detail || ''];
      for (const raw of candidates) {
        const s = raw
          .replace(/^Visitor (?:chatted with me|told me|shared):\s*"?/i, '')
          .replace(/^Associated with "[^"]+"\s*—\s*visitor shared:\s*"?/i, '')
          .replace(/"$/g, '')
          .trim();
        if (!s) continue;

        // Pattern A: Equation "LHS = RHS" or "LHS equals RHS"
        const eqMatch = s.match(/^(.+?)\s*(?:=|equals?)\s*(.+?)[.!]?$/i);
        if (eqMatch) {
          const lhs = eqMatch[1].trim();
          const rhs = eqMatch[2].trim();
          const normLhs = lhs.replace(/\s+/g, '');
          const normQ = qLower.replace(/\s+/g, '');
          if (normQ.includes(normLhs.toLowerCase()) || qLower.includes(lhs.toLowerCase())) {
            return { answer: rhs, source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
          if (qLower.includes(rhs.toLowerCase())) {
            return { answer: lhs, source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
        }

        // Pattern B: "<VAL> is the <PROP> of <SUBJ>" (e.g. "blue is the color of Lo")
        const ofMatch = s.match(/^(.+?)\s+is\s+(?:the\s+)?([a-z\s]+?)\s+of\s+(.+?)[.!]?$/i);
        if (ofMatch) {
          const val = ofMatch[1].trim();
          const subj = ofMatch[3].trim();
          if (qLower.includes(subj.toLowerCase())) {
            return { answer: val.charAt(0).toUpperCase() + val.slice(1), source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
          if (qLower.includes(val.toLowerCase())) {
            return { answer: subj, source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
        }

        // Pattern C: "<SUBJ> is <VAL>" / "<SUBJ>'s <PROP> is <VAL>" (e.g. "3 is yellow")
        const isMatch = s.match(/^(.+?)\s+(?:is|are|was|means|equals)\s+(.+?)[.!]?$/i);
        if (isMatch) {
          const left = isMatch[1].trim();
          const right = isMatch[2].trim();
          const leftTokens = left.toLowerCase().split(/\s+/).filter((w) => w.length >= 2 || /^\d+$/.test(w));
          const rightTokens = right.toLowerCase().split(/\s+/).filter((w) => w.length >= 2 || /^\d+$/.test(w));
          const hitLeft = leftTokens.some((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(qLower));
          const hitRight = rightTokens.some((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(qLower));
          if (hitLeft && !hitRight) {
            return { answer: right.charAt(0).toUpperCase() + right.slice(1), source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
          if (hitRight && !hitLeft) {
            return { answer: left.charAt(0).toUpperCase() + left.slice(1), source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
        }

        // Pattern D: "<SUBJ>: <VAL>" or "<SUBJ> -> <VAL>"
        const colonMatch = s.match(/^([^:->]{1,32})(?::|->|→)\s*(.+?)[.!]?$/);
        if (colonMatch) {
          const left = colonMatch[1].trim();
          const right = colonMatch[2].trim();
          if (new RegExp(`\\b${left.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(qLower)) {
            return { answer: right.charAt(0).toUpperCase() + right.slice(1), source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
          if (qLower.includes(right.toLowerCase())) {
            return { answer: left.charAt(0).toUpperCase() + left.slice(1), source: 'memory', matchedMemory: mem, predictedConflict: null };
          }
        }
      }
    }

    return null;
  }

  /**
   * Processes ANY conversational chat message directly through Mook's human-analog 3D Splat Brain:
   *   Wernicke's Area -> Hippocampus (memory retrieval) -> PFC (live situation + working memory)
   *   -> Arcuate Fasciculus -> Broca's Area!
   * Returns { innerThought, reply, actionSummary, stateCode, mushReply, matchedMemories, brainPath }.
   */
  converse(userText, sensors = null, situation = null, imageAnalysis = null) {
    const text = String(userText || '').trim();
    const lower = text.toLowerCase();
    const s = sensors || (this.museum ? this.museum.getMuseumOpsStatus(this.curator, this.life, this.workshop) : {});
    const sit = situation || {};
    const lifeSt = this.life?.getState() || { mookMood: 80, mookEnergy: 80, mushMood: 80 };
    const mindSt = this.mind?.getState() || { chartreuse: 10, lastNoodleRead: 'calm violet-teal helix' };
    const visSt = this.vision?.getState() || { targetName: 'Gallery 2', targetKind: 'room', thought: '' };
    const craftSt = this.craft?.getState() || { paintLevel: 1, sculptLevel: 1 };

    // 1. WERNICKE'S AREA — Auditory comprehension fires first!
    this.headBrain.fireNode('wernicke', 1.22, `Wernicke parsing: "${text.slice(0, 52)}"`);
    const targetLobe = this.headBrain.classifyLobe(text);
    this.headBrain.fireNode(targetLobe, 1.02);

    // 2. HIPPOCAMPUS — Spreading-activation episodic memory retrieval across all grown splat neurons + protected vault!
    const isQ = this._isQuestion(text);
    const visitorMention = !isQ ? this.headBrain.recordVisitorFromText?.(text) : null;
    const recalled = this.headBrain.retrieveRelevantMemories(text, 4);
    const topRecalled = recalled[0] || null;
    const directResult = isQ ? this._extractDirectAnswer(text, recalled) : null;
    const topicPhrase = this._extractTopicPhrase(text);
    if (!isQ && topicPhrase && topicPhrase.length >= 3 && !/^(hi|hey|hello|yo|yes|no|ok|okay|why|how|cool|nice)$/i.test(topicPhrase)) {
      this.headBrain.pushWorkingMemory(topicPhrase);
    } else if (directResult?.matchedMemory) {
      this.headBrain.pushWorkingMemory(directResult.matchedMemory.title);
    } else if (topRecalled) {
      this.headBrain.pushWorkingMemory(topRecalled.title);
    }
    let needsQuest = null;

    // 3. PFC + BROCA'S AREA — Deliberate (Internal Monologue) & Compose Spoken Reply!
    let innerThought = '';
    let reply = '';
    let actionSummary = '🗣️ BROCA CHAT';
    let stateCode = 0;
    let mushReply = null;
    let topicTag = this.lastTopic;

    // Case 0: Live Image Shared in Chat (or Visitor asking about the image they just showed Mook!)
    const activeImg = imageAnalysis || (/\b(image|picture|photo|drawing|what\s+do\s+you\s+see|what\s+did\s+i\s+show|look\s+at\s+this)\b/i.test(lower) ? sit.lastSharedImage : null);
    if (imageAnalysis || (activeImg && /\b(image|picture|photo|drawing|what\s+did\s+i\s+show|what\s+do\s+you\s+see\s+in\s+(?:this|the|that)|describe\s+(?:this|the|that))\b/i.test(lower))) {
      this.headBrain.fireNode('visual-v1', 1.32);
      this.headBrain.fireNode('atelier-r', 1.24);
      this.headBrain.fireNode('hippocampus', 1.15);
      const colorsStr = (activeImg.dominantColors || []).map((c) => `${c.name} (${c.pct}%)`).join(', ') || activeImg.primaryColor?.name || 'warm tones';
      const titleBit = activeImg.hintTitle ? `"${activeImg.hintTitle}"` : 'your image';
      const layoutBit = activeImg.layoutHints?.length ? ` I'm noticing ${activeImg.layoutHints.join(' and ')}.` : '';
      innerThought = `V1 Visual Cortex locked right onto ${titleBit}! Reading ${colorsStr} — ${activeImg.lighting}, ${activeImg.colorFeel}, ${activeImg.styleGuess}. Mounting it on the brass frame beside me!`;
      reply = `Whoa, I can see ${titleBit} right in my Visual Cortex! It's ${activeImg.visualSummary}.${layoutBit} I mounted it on the brass frame beside me so I can study it — want me to paint an inspired version for the gallery wall or sculpt a piece from its palette?`;
      actionSummary = `👁 V1 SAW IMAGE · ${(activeImg.primaryColor?.name || 'COLOR').toUpperCase()}`;
      stateCode = activeImg.alienStateCode ?? 6;
      mushReply = Math.random() < 0.7 ? `Ooh, love the ${activeImg.primaryColor?.name || 'colors'} in that one! Paint it, Mook!` : null;
      topicTag = activeImg.hintTitle || `${activeImg.primaryColor?.name || 'visitor'} image`;
    }
    // Case S1: Live Situational Awareness — "Where are you / where am I / where is Mush / who is here / do you see me?"
    else if (/\b(where\s+are\s+you|where\s+am\s+i|where'?s\s+mook|where\s+is\s+mook|where'?s\s+mush|where\s+is\s+mush|which\s+room|what\s+room|do\s+you\s+see\s+me|can\s+you\s+see\s+me|who\s+is\s+here|who'?s\s+here)\b/i.test(lower)) {
      this.headBrain.fireNode('visual-v1', 1.22);
      this.headBrain.fireNode('pfc', 1.15);
      const mRoom = sit.mookRoom || 'Gallery 2 (Character Tokens)';
      const vRoom = sit.visitorRoom || mRoom;
      const mushRoom = sit.mushRoom || mRoom;
      const dist = sit.distanceToVisitor !== undefined ? `${sit.distanceToVisitor}m` : 'nearby';
      const sameBit = sit.sameRoom
        ? `We're both right here in ${mRoom} — I can see you standing ${dist} away!`
        : `I'm currently in ${mRoom}, while you're over in ${vRoom} (${dist} away).`;
      const mushBit = `Mush is hanging out in ${mushRoom}.`;
      const doorBit = sit.openDoors?.length ? ` Open right now: ${sit.openDoors.slice(0, 2).join(', ')}.` : '';
      innerThought = `Checking live spatial map: Mook in ${mRoom}, Visitor in ${vRoom} (${dist}), Mush in ${mushRoom}. Answer directly!`;
      reply = `${sameBit} ${mushBit}${doorBit} Say "come here" anytime if you want me to walk right over to you!`;
      actionSummary = `📍 ${mRoom.slice(0, 24).toUpperCase()}`;
      stateCode = 0;
      topicTag = mRoom;
    }
    // Case S2: Live Situational Awareness — "What are you doing / what's going on / what did you just do / what happened?"
    else if (/\b(what\s+are\s+you\s+doing|what'?s\s+going\s+on|whats\s+going\s+on|what\s+is\s+going\s+on|what\s+did\s+you\s+just\s+(?:do|make|paint|sculpt)|what\s+happened|what\s+are\s+you\s+up\s+to|what\s+are\s+you\s+working\s+on)\b/i.test(lower)) {
      this.headBrain.fireNode('pfc', 1.25);
      this.headBrain.fireNode('broca', 1.2);
      const mRoom = sit.mookRoom || 'Gallery 2';
      const lastAct = sit.recentActions?.length ? sit.recentActions[sit.recentActions.length - 1] : null;
      const doingNow = sit.mookBusy
        ? `Right now I'm busy ${sit.mookActivity || 'working'} in ${mRoom}`
        : `Right now I'm in ${mRoom} looking at ${visSt.targetName || 'the gallery'} (${sit.mookActivity || 'curating'})`;
      const recentBit = lastAct ? ` Just before this, I ${lastAct}.` : '';
      const opsBit = s.dustyCount > 0
        ? ` Museum Health is ${s.museumHealth ?? 80}% with ${s.dustyCount} dusty pedestal(s) on my to-do list.`
        : ` Museum Health is a crisp ${s.museumHealth ?? 95}%, with ${sit.mookPaintings?.length || 0} of my own paintings hung on the walls.`;
      innerThought = `Reading live PFC status + recent action buffer: ${doingNow}. Give an honest, grounded live report!`;
      reply = `${doingNow}.${recentBit}${opsBit} Energy's at ${lifeSt.mookEnergy}⚡ and Mush is ${sit.mushActivity || 'nearby'}.`;
      actionSummary = `🧠 LIVE STATUS · ${mRoom.slice(0, 18).toUpperCase()}`;
      stateCode = 4;
      topicTag = sit.mookActivity || 'museum status';
    }
    // Case S3: Room Contents / Paintings / Doors — "What's in this room / what's around me / what paintings did you make / what's behind that door?"
    else if (/\b(what'?s\s+in\s+this\s+room|what\s+is\s+in\s+this\s+room|what'?s\s+around\s+me|what\s+paintings|your\s+paintings|behind\s+(?:that|the)\s+door|where\s+does\s+(?:that|the)\s+door|which\s+doors)\b/i.test(lower)) {
      this.headBrain.fireNode('visual-v1', 1.22);
      this.headBrain.fireNode('hippocampus', 1.15);
      const vRoom = sit.visitorRoom || sit.mookRoom || 'Gallery 2';
      const roomEx = sit.exhibitsInVisitorRoom?.length
        ? sit.exhibitsInVisitorRoom.join(', ')
        : 'open gallery space ready for new sculptures';
      const paintList = sit.mookPaintings?.length
        ? ` On the walls I've hung ${sit.mookPaintings.length} original painting(s): ${sit.mookPaintings.slice(-4).join(', ')}.`
        : ` I haven't hung one of my own Workshop paintings yet — say "paint" and I'll hang one right up!`;
      const doorInfo = sit.doorsNearVisitor?.length
        ? ` Working doors right near you lead to: ${sit.doorsNearVisitor.join('; ')}. Just walk up or click any door to swing it open!`
        : '';
      innerThought = `Scanning ${vRoom}: exhibits=[${roomEx}], hung paintings=${sit.mookPaintings?.length || 0}. Share exact room layout!`;
      reply = `You're in ${vRoom} — the pieces on pedestals here are: ${roomEx}.${paintList}${doorInfo}`;
      actionSummary = `🏛 ROOM MAP · ${vRoom.slice(0, 18).toUpperCase()}`;
      stateCode = 2;
      topicTag = vRoom;
    }
    // Case A: Greeting ("hi", "hello", "hey mook", "what's up", "good morning") — remembers visitors by name!
    else if (/^(?:hi|hey|hello|yo|sup|howdy|good\s+(?:morning|afternoon|evening)|what'?s\s+up)\b[^a-z]*$/i.test(lower) || /^(?:hi|hey|hello)\s+mook\b[!.?]*$/i.test(lower)) {
      const remembered = this.headBrain.getPrimaryVisitor?.();
      const greetWho = remembered?.name ? `Hey ${remembered.name}!` : 'Hey!';
      const memCallout = remembered?.notes?.[0] ? ` I still remember "${remembered.notes[0]}" in my Hippocampus!` : '';
      const gazeBit = visSt.targetKind !== 'room' ? `I was just staring at ${visSt.targetName}` : `I was taking in the sunlit gallery light`;
      const opsBit = s.dustyCount > 0
        ? `and noticing ${s.dustyCount} pedestal(s) that need a polish`
        : s.bareWallSlots > 0
          ? `and eyeing ${s.bareWallSlots} bare wall bays I want to fill`
          : `and planning my next studio piece`;
      innerThought = `Visitor just said hi${remembered ? ` — Hippocampus immediately recognized ${remembered.name}!` : '!'} Wernicke → Amygdala warm ochre.`;
      reply = `${greetWho} Good to see you back — ${gazeBit} ${opsBit}.${memCallout} Energy's at ${lifeSt.mookEnergy}⚡ and Mush is right nearby. What's on your mind?`;
      actionSummary = remembered ? `🗣️ GREETED ${remembered.name.toUpperCase()}` : '🗣️ BROCA · GREETING';
      stateCode = 3;
      mushReply = Math.random() < 0.5 ? `Yo${remembered ? ` ${remembered.name}` : ''}! Welcome back — want to watch us play a real-time HALO match?` : null;
      topicTag = 'greeting';
    }
    // Case B: Feeling / Wellbeing / Comfort Check ("how are you", "are you comfortable", "need anything", "are you happy")
    else if (/\b(how\s+are\s+you|how\s+do\s+you\s+feel|how'?s\s+it\s+going|are\s+you\s+(?:ok|okay|alright|good|tired|happy|sad|bored|stressed|comfortable|cozy)|you\s+doing\s+okay|need\s+anything|how\s+are\s+you\s+both)\b/i.test(lower)) {
      this.headBrain.fireNode('amygdala', 1.2);
      this.headBrain.fireNode('thalamus', 1.15);
      const tiredNote = lifeSt.mookEnergy < 38
        ? `running a little low on energy (${lifeSt.mookEnergy}⚡ — our Cozy Cabin hearth & strawberry Pop-Tarts are calling my name)`
        : `feeling warm, comfy, and charged up (${lifeSt.mookEnergy}⚡ energy, mood ${lifeSt.mookMood}%)`;
      const stressNote = mindSt.chartreuse > 40
        ? `my chartreuse level crept up to ${mindSt.chartreuse}%, so spinning Mom's brooch or a quick cup of tea will settle it`
        : `my chartreuse stress is super calm at ${mindSt.chartreuse}%`;
      const mushMood = lifeSt.mushMood ?? 82;
      innerThought = `They're checking in on our comfort! Scanning Thalamus (${lifeSt.mookEnergy}⚡), Amygdala (${mindSt.chartreuse}% chartreuse, mood ${lifeSt.mookMood}%), and Mush (${mushMood}%). Answer honestly & warmly.`;
      reply = `Aw, thanks for checking in on us — I'm ${tiredNote}, ${stressNote}, and Mush is feeling ${mushMood}% happy right beside me! Our cabin hearth, bookshelf, and Pop-Tarts are all stocked, Museum Health is ${s.museumHealth ?? 75}%, and my mind noodles read ${mindSt.lastNoodleRead}. How are you doing?`;
      actionSummary = `💛 WELLBEING · ${lifeSt.mookMood}% MOOD`;
      stateCode = 4;
      mushReply =
        lifeSt.mookEnergy < 38
          ? `Tell him to go curl up by the Cabin hearth! I already put the copper kettle on.`
          : `Living the dream! Cozy mushroom cushion, warm tea, real HALO matches, and Mook's art keeps getting better every day.`;
      topicTag = 'feelings';
    }
    // Case C: Asking about his Brain / Internal Monologue / Inner Voice / Working Memory
    else if (/\b(inner\s+voice|internal\s+monologue|talking\s+to\s+yourself|voice\s+in\s+your\s+head|broca|wernicke|hippocampus|prefrontal|how\s+does\s+your\s+brain|what\s+is\s+in\s+your\s+brain|working\s+memory)\b/i.test(lower)) {
      const snap = this.headBrain.getSnapshot();
      const wm = snap.workingMemory.length ? snap.workingMemory.join(', ') : 'gallery light & studio plans';
      innerThought = `Whoa, they're asking directly about my brain! Arcuate Fasciculus is blazing right now — Wernicke to Broca in real time. Explain how my inner voice actually lights up!`;
      reply = `Right inside my skull I've got Wernicke's Area parsing your words, my Hippocampus storing ${snap.memoryCount} grown episodic splat memories, Prefrontal Working Memory holding [${wm}], and Broca's Area right here generating both my silent inner monologue and what I'm saying to you! Press B to watch the Arcuate Fasciculus glow while I think.`;
      actionSummary = `🧠 BROCA ↔ WERNICKE (${snap.splatCount.toLocaleString()} SPLATS)`;
      stateCode = 6;
      topicTag = 'splat-brain';
    }
    // Case C-1: Direct Declarative Fact Teaching or Visitor Intro ("3 is yellow", "1 + 1 = 2", "a visitor named joystick came to play today")
    // Runs BEFORE lore topics so teaching "3 is yellow" ALWAYS vaults cleanly instead of triggering a "The Yellow" pollen speech!
    else if (
      !isQ &&
      (visitorMention ||
        (text.length <= 72 &&
          /^(?:[a-z0-9'\s+\-*/]{1,36})\s*(?:=|\bis\b|\bare\b|\bequals\b|\bmeans\b)\s*(?:[a-z0-9'\s+\-*/]{1,36})[.!]?$/i.test(text) &&
          !/^(?:how|what|why|who|where|this|that|it|he|she|you|mook|mush)\s+is\s+(?:going|doing|up|cool|nice|great|awesome|good|weird|funny)/i.test(lower)))
    ) {
      const memTitle = text.replace(/[.!]+$/, '').trim().slice(0, 44);
      const built = this.headBrain.buildThoughtNode({
        title: memTitle,
        detail: text.trim().slice(0, 96),
        parentLobeId: visitorMention ? 'amygdala' : targetLobe,
        secondLinkId: 'hippocampus',
        source: visitorMention ? 'visitor' : 'taught-fact',
      });
      const parentLobeName = this.headBrain.getAllNodes().find((n) => n.id === (visitorMention ? 'amygdala' : targetLobe))?.shortName || 'HIPPOCAMPUS';
      if (visitorMention) {
        innerThought = `Locked visitor "${visitorMention.name}" straight into my permanent Splat Brain vault so I greet them next time!`;
        reply = `Nice to remember you, ${visitorMention.name}! Locked "${built?.node?.title || memTitle}" into my permanent Splat Brain vault — next time you come back, I'll greet you by name right away!`;
        actionSummary = `💛 REMEMBERED ${visitorMention.name.toUpperCase()}`;
        stateCode = 3;
        mushReply = `Hey ${visitorMention.name}! Saving your name inside my mushroom cap too.`;
        this.mush?.headBrain?.buildMemory?.({
          title: `Visitor: ${visitorMention.name}`,
          detail: `${visitorMention.name} came to play at the museum!`,
          parentLobeId: 'first-mate',
          color: '#ff6b8b',
        });
        topicTag = visitorMention.name;
      } else {
        innerThought = `Visitor taught me a clean fact "${memTitle}" → locking directly into permanent Hippocampus vault!`;
        reply = `Got it! Locked "${built?.node?.title || memTitle}" right into my permanent Splat Brain vault (${parentLobeName} ↔ Hippocampus) — it won't wipe across updates. Quiz me on it anytime!`;
        actionSummary = `🧠 VAULTED · ${memTitle.slice(0, 18).toUpperCase()}`;
        stateCode = 6;
        topicTag = memTitle;
      }
    }
    // Case C-2: Direct Answer-First + Anticipation -> Resolution Self-Check! (#4)
    // Answers FIRST ("19!", "Yellow!"), ONLY cites a memory if it truly matches, and catches eye-vs-memory mismatches!
    else if (isQ && directResult) {
      const directAnswer = directResult.answer;
      const citedMem = directResult.matchedMemory;
      this.headBrain.fireNode('hippocampus', 1.28);
      this.headBrain.fireNode('broca', 1.25);

      if (directResult.source === 'math-corrected') {
        this.headBrain.recordPredictionError?.({
          query: text,
          predicted: directResult.predictedConflict,
          verified: directAnswer,
          source: 'Prefrontal Math Cortex',
          correctFact: `${text.replace(/[?!]+$/g, '').replace(/^what\s+is\s+/i, '').trim()} = ${directAnswer}`,
        });
        innerThought = `Anticipation-resolution catch! Old memory had "${directResult.predictedConflict}", but Prefrontal Math verified "${directAnswer}". Updating Hippocampus!`;
        reply = `${directAnswer}! Wait — caught myself checking my own work: an old note said ${directResult.predictedConflict}, so my Prefrontal Math cortex corrected it to ${directAnswer} and tightened that synapse!`;
        actionSummary = `🧠 SELF-CHECKED MATH → ${directAnswer}`;
        stateCode = 4;
        topicTag = `${text} = ${directAnswer}`;
      } else if (directResult.source === 'math') {
        // Pure verified arithmetic — NEVER cites an unrelated sculpture/painting memory!
        this.headBrain.fireNode('pfc', 1.28);
        innerThought = `Prefrontal Math Cortex computed "${text}" = ${directAnswer} cleanly (verified directly — no unrelated memory citation!).`;
        reply = `${directAnswer}! Verified straight in my Prefrontal Math cortex — clean equation, zero guesswork.`;
        actionSummary = `🧠 MATH VERIFIED → ${String(directAnswer).slice(0, 22).toUpperCase()}`;
        stateCode = 2;
        topicTag = `${text} = ${directAnswer}`;
      } else if (citedMem) {
        // Check Anticipation -> Resolution against quick visual eye-hunch! (e.g. eyes on Pink Spore Lantern while asking "what color is 3?" -> Hippocampus says "3 is yellow"!)
        const asksColor = /\bcolor\b|\bcolour\b/i.test(lower);
        const eyeName = String(visSt.targetName || '');
        const eyeColorMatch = asksColor && eyeName.match(/\b(red|blue|yellow|green|orange|purple|pink|cyan|white|black)\b/i);
        const eyeColor = eyeColorMatch ? eyeColorMatch[1] : null;
        const mismatchCaught =
          eyeColor &&
          !String(directAnswer).toLowerCase().includes(eyeColor.toLowerCase());

        if (mismatchCaught) {
          this.headBrain.recordPredictionError?.({
            query: text,
            predicted: `${eyeColor} (${eyeName})`,
            verified: directAnswer,
            source: `Hippocampus ("${citedMem.title}")`,
            correctFact: citedMem.title,
          });
          innerThought = `Anticipation-resolution catch! My eyes almost jumped to "${eyeName}" (${eyeColor}), then my Hippocampus checked "${citedMem.title}" -> ${directAnswer}! Tightened that synapse!`;
          reply = `${directAnswer}! (Caught myself checking my work — my eyes almost grabbed "${eyeName}", then my Hippocampus fired "${citedMem.title}" and caught the mismatch. Strengthened that synapse!)`;
          actionSummary = `🧠 SELF-CHECK → ${String(directAnswer).slice(0, 20).toUpperCase()}`;
        } else {
          this.headBrain.fireNode(citedMem.parentLobeId, 1.15);
          innerThought = `Wernicke parsed the question → Hippocampus verified "${citedMem.title}" → answer is "${directAnswer}"!`;
          reply = `${directAnswer}! Verified straight from "${citedMem.title}" in my Hippocampus — felt that splat cluster light right up.`;
          actionSummary = `🧠 VERIFIED → ${String(directAnswer).slice(0, 22).toUpperCase()}`;
        }
        stateCode = citedMem.synCode ?? 6;
        topicTag = citedMem.title;
      }
    }
    // Case D: Explicit Memory Recall ("what do you remember", "do you remember X", "what have you learned")
    else if (/\b(do\s+you\s+remember|what\s+do\s+you\s+remember|tell\s+me\s+your\s+memories|what\s+have\s+you\s+learned|what\s+did\s+you\s+make)\b/i.test(lower)) {
      this.headBrain.fireNode('hippocampus', 1.3);
      if (topRecalled) {
        innerThought = `Hippocampus retrieval hit "${topRecalled.title}" right away! Spreading activation pulled its full memory trace into Broca's Area...`;
        reply = `Yeah! My Hippocampus just lit up "${topRecalled.title}" — ${topRecalled.detail}${recalled[1] ? ` And wired right next to it is "${recalled[1].title}."` : ''} Every time we talk or I paint, those splat clusters inside my head get stronger.`;
        actionSummary = `🧠 RECALLED → ${topRecalled.title.slice(0, 22).toUpperCase()}`;
        topicTag = topRecalled.title;
      } else {
        const recentMems = this.headBrain.state.memories.slice(-4).map((m) => `"${m.title}"`).join(', ');
        innerThought = `Scanning my newest Hippocampal splat clusters: ${recentMems}. Summarize them cleanly without rambling.`;
        reply = `Let me check my Hippocampus... right now the brightest episodic splat clusters inside my skull are ${recentMems}. Tell me anything new and I'll wire it right in beside them!`;
        actionSummary = '🧠 HIPPOCAMPUS SCAN';
        topicTag = 'memories';
      }
      stateCode = 6;
    }
    // Case E: Show Canon Lore & Characters (Finley, Mush, Rose, Puff, Tortimer, Barbarossa, Bronconius, Dwarf, Yellow, Brooch, Art)
    else if (CANON_LORE_TOPICS.some((t) => t.match.test(text))) {
      const lore = CANON_LORE_TOPICS.find((t) => t.match.test(text));
      this.headBrain.fireNode(lore.lobe, 1.25);
      this.headBrain.pushWorkingMemory(lore.wm);
      innerThought = topRecalled
        ? `${lore.inner} Also Hippocampus lit up my grown memory "${topRecalled.title}"!`
        : lore.inner;
      const memTie = topRecalled ? ` (That actually just lit up "${topRecalled.title}" in my Hippocampus too!)` : '';
      reply = `${pick(lore.replies)}${memTie}`;
      actionSummary = `🗣️ ${lore.wm.toUpperCase()}`;
      stateCode = lore.lobe === 'amygdala' ? 7 : lore.lobe === 'visual-v1' ? 2 : 5;
      mushReply = lore.mush && Math.random() < 0.72 ? lore.mush : null;
      topicTag = lore.wm;
    }
    // Case F: Conversational Follow-Up ("why?", "tell me more", "really?", "what else?", "go on", "how come?")
    else if (/^(?:why|how\s+come|really|tell\s+me\s+more|what\s+else|go\s+on|and\s+then|interesting|wait\s+what|elaborate|explain)\b/i.test(lower)) {
      const prevTurn = this.recentTurns[this.recentTurns.length - 1];
      const wmTop = this.headBrain.workingMemory[0] || this.lastTopic || visSt.targetName;
      this.headBrain.fireNode('pfc', 1.2);
      innerThought = `Follow-up question! Checking PFC Working Memory: we were just talking about "${wmTop}". Dig one layer deeper from Hippocampus + Atelier...`;
      if (topRecalled) {
        reply = `Digging deeper into "${wmTop}" — inside my Hippocampus it connects straight to "${topRecalled.title}" (${topRecalled.detail}). That's why my brain keeps looping back to it when I'm planning what to paint or fix up next!`;
      } else if (prevTurn?.topic) {
        reply = `Well, sticking with ${prevTurn.topic} — my Prefrontal Cortex keeps trying to connect it to how this whole museum runs (Painting Lv.${craftSt.paintLevel}, Sculpting Lv.${craftSt.sculptLevel}, Health ${s.museumHealth ?? 75}%). Should I turn that thought into a sketch on my easel or a new statue?`;
      } else {
        reply = `Honestly, my Prefrontal Cortex is mostly chewing on "${wmTop}" right now — plus wondering whether to fix up the galleries or start a fresh canvas. What angle are you curious about?`;
      }
      actionSummary = `🗣️ PFC FOLLOW-UP · ${String(wmTop).slice(0, 18).toUpperCase()}`;
      stateCode = 2;
      topicTag = wmTop;
    }
    // Case G: Semantic Hit Against ANY Grown Hippocampal Memory Neuron (NEVER hijack unanswered digit-color questions that should launch a Knowledge Quest!)
    else if (
      topRecalled &&
      !(isQ && /\b(?:color|colour)\b/i.test(lower) && /(?:^|\s)[0-9](?:$|\s|[?.!])/.test(lower)) &&
      !(isQ && /^Polished pedestal\b/i.test(String(topRecalled.detail || '')))
    ) {
      this.headBrain.fireNode('hippocampus', 1.25);
      this.headBrain.fireNode(topRecalled.parentLobeId, 1.15);
      const novelTopic = topicPhrase
        .replace(/^(a\s+dream\s+about\s+(?:a|an|the)?\s*)/i, '')
        .trim();
      const isNovelStory =
        !isQ &&
        novelTopic.length >= 6 &&
        !topRecalled.title.toLowerCase().includes(novelTopic.toLowerCase()) &&
        !novelTopic.toLowerCase().includes(topRecalled.title.toLowerCase());

      let consolidatedNote = '';
      if (isNovelStory) {
        const prettyTitle = novelTopic.replace(/\b\w/g, (c) => c.toUpperCase()).slice(0, 38);
        const built = this.headBrain.buildThoughtNode({
          title: prettyTitle,
          detail: `Associated with "${topRecalled.title}" — visitor shared: "${text.slice(0, 76)}"`,
          parentLobeId: targetLobe,
          secondLinkId: topRecalled.parentLobeId,
          source: 'chat',
        });
        if (built?.isNew) {
          consolidatedNote = ` I just wired "${built.node.title}" as a brand-new episodic splat cluster right next to it in my Hippocampus!`;
        }
      }

      if (isQ) {
        // Answer directly from the matched memory's content FIRST, then mention the neuron!
        const rawDetail = String(topRecalled.detail || '').trim();
        const isBoilerplate = /^(?:Wired "|Consolidated in |Visitor (?:shared|chatted|told)|Associated with )/i.test(rawDetail);
        const memLead = !isBoilerplate && rawDetail ? rawDetail : `${topRecalled.title}!`;
        innerThought = `Question matched "${topRecalled.title}" in my Hippocampus! Lead with what I know from it first, then note the splat cluster.`;
        reply = `${memLead} (That came straight from my "${topRecalled.title}" splat cluster in Hippocampus!)`;
        actionSummary = `🧠 RECALL → ${topRecalled.title.slice(0, 22).toUpperCase()}`;
      } else {
        innerThought = isNovelStory
          ? `Whoa — "${novelTopic}" sparked an associative link straight to "${topRecalled.title}" in my Hippocampus! Consolidating the new memory beside it and routing to Broca's Area...`
          : `Ooh! Wernicke matched "${topRecalled.title}" directly in my Hippocampus! Pulling its synapses across the Arcuate Fasciculus into Broca's Area...`;
        reply = isNovelStory
          ? `Whoa, hearing about "${novelTopic}" immediately lit up "${topRecalled.title}" inside my skull!${consolidatedNote} Funny how brains chain ideas together like that — want me to paint or sculpt it?`
          : `Wait — that immediately lit up "${topRecalled.title}" inside my skull! (${topRecalled.detail}) Funny how one word makes a whole splat cluster fire up. Want me to build on "${topRecalled.title}" in a new painting, sculpture, or keep riffing on it?`;
        actionSummary = isNovelStory
          ? `🧠 LINKED → ${topRecalled.title.slice(0, 20).toUpperCase()}`
          : `🧠 MEMORY HIT → ${topRecalled.title.slice(0, 22).toUpperCase()}`;
      }
      stateCode = topRecalled.synCode ?? 6;
      mushReply = Math.random() < 0.45 ? `Whoa, you triggered one of his favorite splat neurons — his head literally just flashed!` : null;
      topicTag = isNovelStory ? novelTopic : topRecalled.title;
    }
    // Case H: Open-Ended Human Conversation / Teaching Fact / Visitor Introduction / Active Knowledge Quest (#2) & Curiosity Queue (#3)
    else {
      const isQuestion = isQ;
      const cleanIdea = topicPhrase.length >= 3 ? topicPhrase : text.slice(0, 38);
      const parentLobeName = this.headBrain.getAllNodes().find((n) => n.id === targetLobe)?.shortName || 'HIPPOCAMPUS';

      if (isQuestion) {
        // #2 SELF-GUIDED KNOWLEDGE QUEST: instead of hitting a dead end, check if Mook can walk to a plaque OR ask Mush!
        const digitColorM = lower.match(/\b(?:color|colour)\b.*\b([0-9])\b|\b([0-9])\b.*\b(?:color|colour)\b/i);
        const digitStr = digitColorM ? (digitColorM[1] || digitColorM[2]) : null;
        if (digitStr !== null) {
          const code = Number(digitStr);
          const pal = ALIEN_PALETTE[code];
          const matchingEx = (this.curator?.getExhibits?.() || []).find((e) => e.stateCode === code) || null;
          if (pal) {
            needsQuest = {
              kind: 'plaque',
              digit: code,
              exhibit: matchingEx,
              fact: `${code} is ${pal.name.toLowerCase()}`,
              answer: pal.name,
              query: text,
            };
            innerThought = `Not in my Hippocampus yet — wait, I don't have to guess! Going on a mini-quest to walk over to ${matchingEx ? `"${matchingEx.name}"` : `the [${code}] plaque`} and check what color [${code}] is myself!`;
            reply = `Not in my memory yet — hang on, I'll go find out myself! Heading over to check the [${code}]${matchingEx ? ` "${matchingEx.name}"` : ''} plaque right now...`;
            actionSummary = `🧭 QUEST → FIND [${code}] COLOR`;
            stateCode = code;
            topicTag = `${code} color quest`;
          }
        }

        // Next check if Mush's Mycelial Splat Brain knows the answer!
        if (!needsQuest && this.mush?.headBrain?.answerMookQuestion) {
          const mushAns = this.mush.headBrain.answerMookQuestion(text);
          if (mushAns) {
            needsQuest = {
              kind: 'ask-mush',
              fact: mushAns.fact,
              answer: mushAns.answer,
              query: text,
            };
            innerThought = `I don't have "${cleanIdea}" in my Hippocampus yet — let me ask Mush's Splat Brain and wire it in!`;
            reply = `Hmm, not in my Hippocampus yet — hey Mush, do you know about "${cleanIdea}"?`;
            actionSummary = `🧭 QUEST → ASKING MUSH`;
            stateCode = 4;
            mushReply = `Gotcha covered, Mook! ${mushAns.answer}`;
            topicTag = cleanIdea;
          }
        }

        // Truly open-ended mystery (e.g. "what is the fatal mechanism?") -> Queue in Open Questions (#3) so Mook comes back to it on his own!
        if (!needsQuest) {
          this.headBrain.queueOpenQuestion?.(text, cleanIdea);
          innerThought = `Checked Hippocampus & Mush — "${cleanIdea}" is a real mystery! Pinning it to my Curiosity Queue so I can come back and make something for it later.`;
          reply = `Ooh, "${cleanIdea}" isn't in my Hippocampus yet — I'm pinning it to my Curiosity Queue so I can come back and paint or sculpt an exploration of it later! (Or teach me the answer right now and I'll lock it into my permanent memory vault.)`;
          actionSummary = `❓ QUEUED CURIOSITY · ${cleanIdea.slice(0, 16).toUpperCase()}`;
          stateCode = 6;
          topicTag = cleanIdea;
        }
      } else {
        // Declarative fact / visitor introduction / story -> ALWAYS pinned in protected Long-Term Vault!
        let grewNote = '';
        const looksLikeFact = /=|\bis\b|\bare\b|\bequals\b|\bnamed\b/i.test(text);
        if (cleanIdea.length >= 3 || looksLikeFact) {
          const memTitle = looksLikeFact ? text.replace(/[.!]+$/, '').trim().slice(0, 42) : cleanIdea;
          const built = this.headBrain.buildThoughtNode({
            title: memTitle,
            detail: looksLikeFact ? text.trim().slice(0, 96) : `Visitor shared: "${text.slice(0, 88)}"`,
            parentLobeId: visitorMention ? 'amygdala' : targetLobe,
            secondLinkId: 'hippocampus',
            source: visitorMention ? 'visitor' : looksLikeFact ? 'taught-fact' : 'chat',
          });
          if (built?.isNew) {
            grewNote = ` Locked "${built.node.title}" into my permanent Splat Brain vault — I won't forget it even across updates!`;
          }
        }

        if (visitorMention) {
          innerThought = `Awesome! Just met/remembered visitor "${visitorMention.name}" — locking them into Amygdala + Hippocampus vault so I greet them next time!`;
          reply = `Nice to remember you, ${visitorMention.name}!${grewNote} Next time you come back to the museum, I'll greet you by name right away. Want to play HALO or paint something together?`;
          actionSummary = `💛 REMEMBERED ${visitorMention.name.toUpperCase()}`;
          stateCode = 3;
          mushReply = `Hey ${visitorMention.name}! I'm saving your name in my mushroom cap too.`;
          this.mush?.headBrain?.buildMemory?.({
            title: `Visitor: ${visitorMention.name}`,
            detail: `${visitorMention.name} came to play at the museum!`,
            parentLobeId: 'first-mate',
            color: '#ff6b8b',
          });
        } else if (looksLikeFact) {
          innerThought = `Visitor taught me "${cleanIdea}" → locking directly into permanent Hippocampus vault so I can answer & self-check from it!`;
          reply = `Got it!${grewNote} My ${parentLobeName} & Hippocampus locked that in — quiz me on it whenever you want!`;
          actionSummary = `🧠 VAULTED · ${parentLobeName}`;
          stateCode = 6;
        } else {
          innerThought = `Visitor shared "${cleanIdea}" → consolidating directly into Hippocampus & ${parentLobeName}!`;
          reply = `Oh, I really like that — "${cleanIdea}" gave off a ${mindSt.lastNoodleRead} to my mind noodles!${grewNote} Now my Atelier lobe is already picturing it in red, teal, and gold. Want me to paint or sculpt it?`;
          actionSummary = `🧠 STORED · ${parentLobeName}`;
          stateCode = targetLobe === 'amygdala' ? 7 : targetLobe === 'atelier-r' ? 5 : 6;
          mushReply = Math.random() < 0.35 ? `Nice one! You can watch that new splat cluster glowing inside Mook's skull if you hit B.` : null;
        }
        topicTag = visitorMention ? visitorMention.name : cleanIdea;
      }
    }

    // 4. FIRE BROCA'S AREA & ARCUATE FASCICULUS WITH THE INTERNAL MONOLOGUE + SPEECH!
    this.headBrain.triggerInnerVoice(innerThought, "BROCA'S AREA · THINKING & REPLYING", 9.0);
    this.headBrain.fireNode('act-talk', 1.25);

    this._rememberTurn({ text, reply, inner: innerThought, topic: topicTag, recalled: topRecalled?.title });

    if (this.onInnerMonologue) {
      this.onInnerMonologue(innerThought, "BROCA'S AREA · COMPOSING REPLY");
    }

    return {
      innerThought,
      reply,
      actionSummary,
      stateCode,
      mushReply,
      recalled,
      needsQuest,
      matched: true,
    };
  }

  /**
   * Generates a real, context-aware Internal Monologue inside Broca's Area whenever Mook
   * is thinking silently (painting, sculpting, fixing up, fidgeting, resting, or planning his next move).
   */
  generateLiveInnerMonologue({ mook, sensors, mindState, visionState, craftState }) {
    const s = sensors || {};
    const ms = mindState || { chartreuse: 10 };
    const v = visionState || { targetName: 'the gallery', targetKind: 'room' };
    const mem = this.headBrain.pickInspiringMemory();
    const mookBusyDraw = mook?.easelBrushTimer > 0;
    const mookBusySculpt = mook?.sculptTimer > 0;
    const mookBusyFix = mook?.fixTimer > 0;
    const mookBusyWall = mook?.paintingTimer > 0;
    const mookBusyBrooch = mook?.broochFidgetTimer > 0;
    const mookInCabin = mook && mook.group.position.z < -7.8 && mook.group.position.x < -16;

    let thought = '';
    let tag = "BROCA'S AREA · INNER MONOLOGUE";

    if (mookBusyBrooch || ms.chartreuse > 52) {
      tag = "BROCA ↔ AMYGDALA · GROUNDING";
      thought = pick([
        `Spin Mom's brooch once... one square becomes two... chartreuse at ${ms.chartreuse}%, bringing it right back down to zero...`,
        `Okay, find a crack in the floor, breathe slow... not every blip in the ceiling is The Yellow... Mush is right here.`,
      ]);
    } else if (mookBusyDraw) {
      tag = "BROCA ↔ ATELIER · STUDIO THOUGHT";
      thought = pick([
        `Easy on the brush pressure... put warm ochre against that teal edge and let the ink rim hold the silhouette...`,
        `Painting Lv.${craftState?.paintLevel || 1} — okay, that stroke rhythm actually feels like dappled komorebi light!`,
        `Wait, if I layer one more felt dab right over the horizon line... yeah, visitors are gonna dig this one.`,
      ]);
    } else if (mookBusySculpt) {
      tag = "BROCA ↔ ATELIER · SCULPTING";
      thought = pick([
        `Zero polygons, pure GEO_SPLAT handles — balance the upper mass so it doesn't look top-heavy on the gallery plinth...`,
        `Sculpting Lv.${craftState?.sculptLevel || 1}... hope Mush doesn't tease me and say this one looks like Bronconius.`,
      ]);
    } else if (mookBusyFix) {
      tag = "BROCA ↔ VISUAL V1 · FIX-UP";
      thought = pick([
        `Polishing the brass collar, tuning the spotlight... Museum Health climbing back up! Visitors always notice clean plinths.`,
        `There we go — amber upkeep ring clearing out. Running a real museum takes steady hands, not just wild ideas.`,
      ]);
    } else if (mookBusyWall) {
      tag = "BROCA ↔ ATELIER · PAINTING WALLS";
      thought = `Long even roller strokes... way warmer than sterile gallery white, and zero grass-allergy fumes.`;
    } else if (mookInCabin) {
      tag = "BROCA ↔ THALAMUS · CABIN REST";
      thought = pick([
        `Warm hearth, quiet timbers, energy recharging (${s.mookEnergy ?? 80}⚡)... feels good letting my Prefrontal Cortex cool down.`,
        `Mental note: grab a strawberry Pop-Tart before heading back into Gallery 2 to hang more art.`,
      ]);
    } else {
      // Genuine executive deliberation inside PFC + Broca based on REAL museum sensors!
      const pool = [];
      if ((s.mookEnergy ?? 80) < 32) {
        pool.push({
          tag: "BROCA ↔ THALAMUS · FATIGUE",
          text: `Thalamus says energy's down to ${s.mookEnergy}⚡... I should wrap up soon and head to the Cozy Cabin before I burn out.`,
        });
      }
      if ((s.dustyCount || 0) > 0) {
        pool.push({
          tag: "BROCA ↔ PFC · UPKEEP PLAN",
          text: `Visual V1 spotted ${s.dustyCount} pedestal(s) flashing amber upkeep (Health ${s.museumHealth}%)... my Fix-Up motor neuron is charging up to go polish ${s.nextDustyTarget?.exhibitName || 'it'}.`,
        });
      }
      if ((s.bareWallSlots || 0) > 0) {
        pool.push({
          tag: "BROCA ↔ ATELIER · PLANNING ART",
          text: `Still got ${s.bareWallSlots} bare wall bays waiting for art... Hippocampus keeps surfacing "${mem?.title || 'Komorebi Light'}" — maybe I'll paint that next.`,
        });
      }
      if (v.targetKind !== 'room') {
        pool.push({
          tag: `BROCA ↔ VISUAL V1 · GAZE`,
          text: `Looking right at ${v.targetName}... funny how its shape pulls "${mem?.title || 'Dwarf memories'}" straight out of my Hippocampus.`,
        });
      }
      pool.push({
        tag: "BROCA · INNER VOICE",
        text: `Quiet moment in the gallery... Mush seems happy (${s.mushMood ?? 80}%), ${this.headBrain.state.memories.length} episodic memories glowing in my Hippocampus. Wonder what our visitor wants to talk about next?`,
      });
      const chosen = pick(pool.filter((p) => p.text !== this._lastMonologueText) || pool) || pool[0];
      tag = chosen.tag;
      thought = chosen.text;
    }

    this._lastMonologueText = thought;
    this.headBrain.triggerInnerVoice(thought, tag, 7.8);
    if (this.onInnerMonologue) {
      this.onInnerMonologue(thought, tag);
    }
    return { thought, tag };
  }

  /**
   * Called in animate(): automatically switches ON Mook's Broca's-Area Internal Monologue
   * whenever he's actively thinking/working or his Broca phonological loop naturally cycles!
   */
  tick(dt, context) {
    this._monologueTimer -= dt;
    if (this._monologueTimer > 0) return;

    // Reset timer faster when actively concentrating (drawing/sculpting/fixing), calmer when idle
    const mook = context?.mook;
    const activelyWorking = Boolean(
      mook && (mook.easelBrushTimer > 0 || mook.sculptTimer > 0 || mook.fixTimer > 0 || mook.paintingTimer > 0 || mook.broochFidgetTimer > 0)
    );
    this._monologueTimer = activelyWorking ? 8.5 : 13.5 + Math.random() * 4.5;

    // Don't overwrite a very fresh Broca reply thought
    if (this.headBrain.innerVoiceTimer > 2.2) return;
    this.generateLiveInnerMonologue(context);
  }
}
