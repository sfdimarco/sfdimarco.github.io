/**
 * src/brain.js
 * Mook Curatorial Intelligence Engine:
 * - Works 100% offline with a deterministic, state-aware curatorial command parser
 * - Optional live LLM bridge (Local Ollama, Google Gemini API, or OpenAI-compatible API)
 *   injected with the live curator.js JSON state and capable of executing real scene actions.
 */

import * as THREE from 'three';
import { ALIEN_PALETTE, getPaletteEntry } from './curator.js';
import {
  sanitizeGeoHandle,
  synthesizeAutonomousExhibit,
  synthesizeGeoExhibit,
} from './builder.js';
import {
  buildUnifiedArtPlan,
  evaluatePaintingFidelity,
  evaluateSculptureFidelity,
} from './art-cortex.js';
import { GITHUB_MUSEUM_CATALOG } from './github-museum.js';
import { EPISODES_1_17, getEpisodeByNumber } from './episodes-data.js';
import { EXPAND_COST, PAINT_COST, SCULPT_COST } from './workshop.js';
import {
  detectPraise,
  ENERGY_COSTS,
  FLOOR_STYLES,
  matchWallColorFromText,
  SKYLIGHT_STYLES,
  TRIM_STYLES,
} from './life.js';

const BRAIN_STORAGE_KEY = 'mook_museum_v01_brain';

const ZONE_DISPLAY_NAMES = {
  'gallery-1': 'Gallery 1 (1000 Geometry Hall)',
  'gallery-2': 'Gallery 2 (0100 Character Tokens Rotunda)',
  'gallery-3': 'Gallery 3 (0010 Emergent Matrix)',
  cabin: "Mook & Mush's Cozy Cabin",
  episodes: 'Season 1 Episode Wing (Ep. 1–17)',
  'wing-1': 'East Sculpture Rotunda',
  'wing-2': 'North Botanical Conservatory',
  'wing-3': 'West Atelier Loft',
  'wing-4': 'South Colonnade Pavilion',
};

export class MookBrain {
  constructor({ curator, matrix, museum, mook, mush, visitor, workshop, life, craft, vision, mind, language, haloGallery, haloEngine, githubMuseum, onOpenPortal, onVisitEpisode, onWatchEpisode, onToggleBrainView, onOpenHaloMatch, onAsyncMookReply }) {
    this.curator = curator;
    this.matrix = matrix;
    this.museum = museum;
    this.mook = mook;
    this.mush = mush || null;
    this.visitor = visitor || null;
    this.workshop = workshop || museum?.workshop || null;
    this.life = life || null;
    this.craft = craft || null;
    this.vision = vision || null;
    this.mind = mind || null;
    this.language = language || null;
    this.haloGallery = haloGallery || null;
    this.haloEngine = haloEngine || null;
    this.githubMuseum = githubMuseum || null;
    this.onOpenPortal = onOpenPortal || (() => {});
    this.onVisitEpisode = onVisitEpisode || (() => {});
    this.onWatchEpisode = onWatchEpisode || (() => {});
    this.onToggleBrainView = onToggleBrainView || (() => {});
    this.onOpenHaloMatch = onOpenHaloMatch || (() => {});
    this.onAsyncMookReply = onAsyncMookReply || (() => {});
    this.config = this._loadConfig();
    this.history = [];
    this.recentActions = [];
    this.lastSharedImage = null;
    this.sleepCycle = {
      active: false,
      phase: 'awake', // 'awake' | 'walking' | 'gating' | 'nrem' | 'rem'
      elapsed: 0,
      walkElapsed: 0,
      duration: 19.5,
      nremStats: null,
      remDream: null,
      mushDream: null,
    };
  }

  isDreamSleeping() {
    return Boolean(this.sleepCycle?.active);
  }

  /**
   * Starts a true restorative Sleep & Dream cycle in Mook & Mush's Cozy Cabin:
   *  1. Walks Mook to his red/teal quilt bed & Mush to their plush mushroom nook
   *  2. Closes Mook's Thalamic Sensory Gate (true rest from constant external visual input!)
   *  3. Runs real NREM slow-wave splat pruning/consolidation -> REM dream replay -> refreshed wake-up!
   */
  startDreamSleep({ moveCamera = true } = {}) {
    if (this.sleepCycle.active) {
      const stageLabel = this.sleepCycle.phase.toUpperCase();
      return {
        reply: `Zzz... already tucked in (${stageLabel}) with my Thalamic visual gate closed. Say "wake up" or click ☀ WAKE whenever you want me to open my eyes!`,
        actionSummary: `🌙 SLEEPING (${stageLabel})`,
        stateCode: 6,
        matched: true,
      };
    }
    if (this.waitForStudioDream && !this.studioDream) {
      return { reply: 'I’m still opening the studio. Give me a moment to get settled.', matched: true };
    }
    if (this.studioDream?.defer(moveCamera)) {
      return { reply: 'We’ll finish what’s in our hands, then head to the cabin.', matched: true };
    }

    const cabin = this.museum?.cabin;
    this.sleepCycle = {
      active: true,
      phase: 'walking',
      elapsed: 0,
      walkElapsed: 0,
      duration: 19.5,
      nremStats: null,
      remDream: null,
      mushDream: null,
      interests: this.studioDream ?? null,
    };

    if (moveCamera && cabin) {
      this.museum.setCameraPreset('cabin');
    }

    if (cabin && this.mook) {
      const spots = cabin.getCabinSpots();
      const distToBed = Math.hypot(
        this.mook.group.position.x - spots.mookBedEdge.x,
        this.mook.group.position.z - spots.mookBedEdge.z
      );
      if (this.mush) {
        this.mush.goTo(spots.mushNookEdge, spots.hearthLook, 'activity');
      }
      if (distToBed < 2.2) {
        this._enterBedSleep();
      } else {
        this.mook.setState(6);
        this.mook.moveTo(spots.mookBedEdge, spots.hearthLook, () => {
          if (this.sleepCycle.active && this.sleepCycle.phase === 'walking') {
            this._enterBedSleep();
          }
        });
      }
    } else {
      this._enterBedSleep();
    }

    const vf = this.vision?.getState?.().visualFatigue ?? 0;
    return {
      reply: this.sleepCycle.interests ? 'Time to close our eyes and dream through what we noticed in the studio.'
        : `Heading to my bed in the Cozy Cabin for proper sleep & dreaming (Visual Load ${vf}%). Closing my Thalamic sensory gate so my eyes get true rest from constant visual input while NREM consolidates my splats and REM weaves a dream!`,
      actionSummary: '🌙 BEDTIME · THALAMIC GATE CLOSING',
      stateCode: 6,
      mushReply: `Hopping straight onto my mushroom cushion by the spore lamp — see you on the other side of REM, captain!`,
      matched: true,
    };
  }

  _enterBedSleep() {
    if (!this.sleepCycle.active) return;
    this.sleepCycle.phase = 'gating';
    this.sleepCycle.elapsed = 0;

    const spots = this.museum?.cabin?.getCabinSpots?.();
    this.mook?.setSleeping?.(true, { bedPos: spots?.mookBedSpot || null, stage: 'gating' });
    this.mush?.setSleeping?.(true, { nookPos: spots?.mushNookSpot || null });
    this.vision?.setSleepState?.({ sleeping: true, stage: 'gating' });
    this.sleepCycle.interests?.sleepStage('gating');
    this.mook?.headBrain?.setSleepStage?.('gating', { progress: 0.05, nremDone: false, remDone: false });
    this.museum?.cabin?.setDreamAmbience?.(0.75, false);
    this.life?.setActivity?.('both', 'Sleeping · Eyes Closed');
  }

  /**
   * Advances Mook & Mush's real-time biological Sleep Cycle every frame:
   *   walking -> gating (0..3s) -> NREM splat consolidation (3..10.5s) -> REM dream replay (10.5..19.5s) -> wake!
   */
  tickSleep(dt) {
    if (!this.sleepCycle?.active) return;
    const sc = this.sleepCycle;

    if (sc.phase === 'walking') {
      sc.walkElapsed += dt;
      // Clean safety arrival so even from a far wing Mook & Mush smoothly tuck into bed!
      if (sc.walkElapsed >= 5.5) {
        this._enterBedSleep();
      }
      return;
    }

    sc.elapsed += dt;
    const progress = Math.min(1, sc.elapsed / sc.duration);

    // Smooth restorative physiology during true closed-eye sleep
    if (this.life && Math.floor(sc.elapsed * 2) !== Math.floor((sc.elapsed - dt) * 2)) {
      this.life.restoreEnergy('both', 4);
      this.life.adjustMood('both', 1);
    }
    if (this.mind && Math.floor(sc.elapsed) !== Math.floor(sc.elapsed - dt)) {
      this.mind.adjustDrives({ chartreuse: -6, creativeSpark: +3, camaraderie: +2 });
    }

    // Stage 2: NREM Slow-Wave Splat Pruning & Consolidation
    if (sc.phase === 'gating' && sc.elapsed >= 2.8) {
      sc.phase = 'nrem';
      this.mook?.setDreamStage?.('nrem');
      this.vision?.setSleepState?.({ sleeping: true, stage: 'nrem' });
      this.mook?.headBrain?.setSleepStage?.('nrem', { progress });
      this.museum?.cabin?.setDreamAmbience?.(0.95, false);
      this.life?.setActivity?.('both', 'NREM · Consolidating Splats');
      if (sc.interests) {
        sc.interestReplay = sc.interests.consolidate();
        sc.interests.sleepStage('nrem');
      } else sc.nremStats = this.mook?.headBrain?.runNremSplatConsolidation?.() || null;
    } else if (sc.phase === 'nrem') {
      this.mook?.headBrain?.setSleepStage?.('nrem', { progress });
    }

    // Stage 3: REM Dream Replay (Internal Hippocampus <-> V1 <-> Atelier Dream Synthesis!)
    if (sc.phase === 'nrem' && sc.elapsed >= 10.5) {
      sc.phase = 'rem';
      this.mook?.setDreamStage?.('rem');
      if (sc.interests) {
        sc.remDream = sc.interests.dreamVision('mook', sc.interestReplay);
        sc.interests.sleepStage('rem', sc.interests.dreamVision('mush', sc.interestReplay));
      } else {
        sc.remDream = this.mook?.headBrain?.runRemDreamSynthesis?.() || null;
        sc.mushDream = this.mush?.headBrain?.consolidateDream?.() || null;
      }
      this.vision?.setSleepState?.({
        sleeping: true,
        stage: 'rem',
        dreamVisions: sc.remDream
          ? { title: sc.remDream.title, seeds: sc.remDream.seeds, colors: sc.remDream.colors }
          : null,
      });
      this.mook?.headBrain?.setSleepStage?.('rem', { progress });
      this.museum?.cabin?.setDreamAmbience?.(1.0, true);
      this.life?.setActivity?.('both', 'REM · Dreaming');
    } else if (sc.phase === 'rem') {
      this.mook?.headBrain?.setSleepStage?.('rem', { progress });
    }

    // Stage 4: Natural Refreshed Wake-Up!
    if (sc.elapsed >= sc.duration) {
      const report = this.wakeFromDream({ early: false });
      if (report && this.onAsyncMookReply) {
        this.onAsyncMookReply(report);
      }
    }
  }

  /**
   * Gently wakes Mook & Mush up, opens the Thalamic Sensory Gate, guarantees NREM/REM
   * splat consolidation ran cleanly, and returns Mook's Morning Dream Report!
   */
  wakeFromDream({ early = false } = {}) {
    if (!this.sleepCycle?.active) {
      if (this.studioDream?.cancel()) return { reply: 'We’ll stay up a little longer.', matched: true };
      return {
        reply: `Already wide awake and bright-eyed! Say "go to sleep" or click 🌙 DREAM anytime you want me to rest my eyes and consolidate my splats.`,
        actionSummary: '☀ ALREADY AWAKE',
        stateCode: 4,
        matched: true,
      };
    }

    const sc = this.sleepCycle;
    // Guarantee real consolidation even if woken early
    if (!sc.interests) {
      sc.nremStats ??= this.mook?.headBrain?.runNremSplatConsolidation?.();
      sc.remDream ??= this.mook?.headBrain?.runRemDreamSynthesis?.();
      sc.mushDream ??= this.mush?.headBrain?.consolidateDream?.();
    }

    const stats = sc.nremStats || { prunedMemories: 0, mergedDuplicates: 0, consolidatedEngrams: 0, boostedSynapses: 0 };
    const dream = sc.remDream;
    const mushDream = sc.mushDream;

    this.sleepCycle.active = false;
    this.sleepCycle.phase = 'awake';

    const spots = this.museum?.cabin?.getCabinSpots?.();
    this.mook?.setSleeping?.(false, { wakePos: spots?.mookHome || null });
    this.mush?.setSleeping?.(false, { wakePos: spots?.mushHome || null });
    this.vision?.setSleepState?.({ sleeping: false, stage: 'awake' });
    sc.interests?.sleepStage('awake');
    this.mook?.headBrain?.setSleepStage?.('awake', { progress: 0 });
    this.museum?.cabin?.setDreamAmbience?.(0, false);

    if (this.life) {
      this.life.restoreEnergy('both', 100);
      this.life.adjustMood('both', 20, 'Woke Refreshed from Dreaming!');
    }
    if (this.mind) {
      this.mind.adjustDrives({ chartreuse: -100, creativeSpark: +24, curiosity: +15 });
    }
    this.mook?.setState?.(3);
    this.mook?.startWave?.(1.7);
    this.mook?.triggerEureka?.(2.0);
    this.curator?.setMookState?.(3);

    if (sc.interests) return sc.interests.wake(sc.interestReplay ?? {});
    const nremSummary = `NREM consolidated my splats (pruned ${stats.prunedMemories}, merged ${stats.mergedDuplicates + (stats.consolidatedEngrams || 0)}, strengthened ${stats.boostedSynapses} synapses) and reset my Visual Load to 0%`;
    const dreamLine = dream
      ? `In REM I dreamed "${dream.title}" — ${dream.summary}`
      : `My eyes feel completely clear and rested!`;

    return {
      reply: `${early ? 'Mmm—good morning! ' : '*stretches* Good morning! '}That true closed-eye sleep felt AMAZING! ${nremSummary}. ${dreamLine}`,
      actionSummary: `☀ WOKE REFRESHED · ${dream ? `DREAM: ${dream.title.slice(0, 22).toUpperCase()}` : 'SPLATS CONSOLIDATED'}`,
      stateCode: 3,
      mushReply: mushDream?.mushDream
        ? `*yawn* Morning! ${mushDream.mushDream}`
        : `*yawn* Best mushroom cushion nap ever! Ready for more art and HALO.`,
      matched: true,
    };
  }

  /**
   * Generates Mook's personalized startup greeting — automatically greets remembered visitors (#5)
   * and shares any open curiosity or museum goal without needing to be asked!
   */
  buildStartupGreeting() {
    const remembered = this.mook?.headBrain?.getPrimaryVisitor?.();
    const ops = this.museum?.getMuseumOpsStatus?.(this.curator, this.life, this.workshop) || {};
    const openQ = this.mook?.headBrain?.getPendingOpenQuestions?.() || [];
    const haloSt = this.mook?.headBrain?.getHaloStats?.() || { wins: 0, losses: 0, matchesPlayed: 0 };

    if (remembered?.name) {
      this.mook.headBrain.markVisitorReturned(remembered.name);
      const noteRef = remembered.notes?.[0] ? ` Still have "${remembered.notes[0]}" locked safely in my Hippocampus!` : '';
      const qBit = openQ[0] ? ` Also still thinking about your question "${openQ[0].topic}" — might make something for it soon!` : '';
      const haloBit = haloSt.matchesPlayed > 0 ? ` (HALO record: ${haloSt.wins}W-${haloSt.losses}L)` : '';
      return {
        reply: `Hey ${remembered.name}! Welcome back to the Museum!${noteRef}${qBit} Mush has his own 3D Splat Brain inside his cap now and we can play real-time HALO together${haloBit}. Hit B to peek inside either of our brains!`,
        actionSummary: `💛 WELCOME BACK, ${remembered.name.toUpperCase()}`,
        stateCode: 3,
        mushReply: `Yo ${remembered.name}! Good to see you back — hit B and switch to my cap if you want to see my new Mycelial Splat Brain, or challenge us at the HALO table!`,
      };
    }

    const gapNote =
      (ops.bareWallSlots || 0) > 0 || (ops.emptyPedestals || 0) > 0
        ? ` My Splat Brain sees ${ops.bareWallSlots || 0} open wall bays and ${ops.emptyPedestals || 0} open plinths to fill on my own.`
        : '';
    return {
      reply: `Hey! Welcome in — it's I, Mook! I live here with Mush (who now has his own 3D Mycelial Splat Brain inside his cap!), we play real-time HALO matches at the table, and my Splat Brain drives my whole body & goals.${gapNote} Hit B to peek inside our brains, or click any artwork to ♥ like it!`,
      actionSummary: 'MIND & WORKSHOP ONLINE',
      stateCode: 5,
      mushReply: "Yo! Mush here — got my own 3D Splat Brain glowing inside my mushroom cap now. Click the HALO table to watch us duel live or play Mook yourself!",
    };
  }

  recordAction(desc) {
    if (!desc) return;
    this.recentActions.push(String(desc).trim());
    if (this.recentActions.length > 8) this.recentActions.shift();
  }

  getLiveSituation() {
    const mp = this.mook?.group.position || new THREE.Vector3();
    const mookZone = this.museum?._getZoneId(mp.x, mp.z) || 'gallery-2';
    const vp = this.visitor?.getPosition() || mp;
    const visitorZone = this.museum?._getZoneId(vp.x, vp.z) || mookZone;
    const mushP = this.mush?.group.position || mp;
    const mushZone = this.museum?._getZoneId(mushP.x, mushP.z) || mookZone;
    const dist = Number(Math.hypot(vp.x - mp.x, vp.z - mp.z).toFixed(1));
    const lifeSt = this.life?.getState() || {};
    const exhibits = this.curator?.getExhibits() || [];
    const exhibitsInVisitorRoom = exhibits.filter((e) => e.galleryId === visitorZone).map((e) => e.name);
    const exhibitsInMookRoom = exhibits.filter((e) => e.galleryId === mookZone).map((e) => e.name);
    const mookPaintings = this.museum?.exportMookPaintings ? this.museum.exportMookPaintings().map((p) => p.title) : [];
    const doorStates = this.museum?.getDoorStates ? this.museum.getDoorStates() : [];
    const openDoors = doorStates.filter((d) => d.isOpen).map((d) => d.leadsPos || d.id);
    const doorsNearVisitor = doorStates
      .filter((d) => Math.hypot(d.x - vp.x, d.z - vp.z) < 12)
      .slice(0, 4)
      .map((d) => `${d.leadsNeg.replace(/^[←→↑↓]\s*/, '')} ↔ ${d.leadsPos.replace(/^[←→↑↓]\s*/, '')}`);

    return {
      mookZone,
      visitorZone,
      mushZone,
      mookRoom: ZONE_DISPLAY_NAMES[mookZone] || mookZone,
      visitorRoom: ZONE_DISPLAY_NAMES[visitorZone] || visitorZone,
      mushRoom: ZONE_DISPLAY_NAMES[mushZone] || mushZone,
      sameRoom: mookZone === visitorZone,
      distanceToVisitor: dist,
      mookBusy: Boolean(this.mook?.isBusy?.()),
      mookActivity: lifeSt.mookActivity || 'exploring the gallery',
      mushActivity: lifeSt.mushActivity || 'floating nearby',
      exhibitsInVisitorRoom,
      exhibitsInMookRoom,
      mookPaintings,
      openDoors,
      doorsNearVisitor,
      recentActions: this.recentActions.slice(-5),
      lastSharedImage: this.lastSharedImage,
    };
  }

  _loadConfig() {
    try {
      const raw = localStorage.getItem(BRAIN_STORAGE_KEY);
      if (raw) {
        return {
          provider: 'offline',
          endpoint: 'http://localhost:11434/api/chat',
          apiKey: '',
          model: 'llama3.2',
          ...JSON.parse(raw),
        };
      }
    } catch {
      // ignore
    }
    return {
      provider: 'offline',
      endpoint: 'http://localhost:11434/api/chat',
      apiKey: '',
      model: 'llama3.2',
    };
  }

  saveConfig(partial) {
    this.config = { ...this.config, ...partial };
    try {
      localStorage.setItem(BRAIN_STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // ignore
    }
  }

  getConfig() {
    return { ...this.config };
  }

  /**
   * Main entry point for user chat messages (with optional real Visitor image perception!).
   * Returns { reply, actionSummary, stateCode }
   */
  async processMessage(inputText, { imageAnalysis = null } = {}) {
    const text = String(inputText || '').trim();
    if (!text && !imageAnalysis) return { reply: '', actionSummary: null, stateCode: 0 };

    // Turn Mook naturally toward the Visitor whenever the Visitor speaks to him in the same room!
    if (this.visitor && this.mook && !this.mook.isBusy()) {
      const vp = this.visitor.getPosition();
      if (Math.hypot(vp.x - this.mook.group.position.x, vp.z - this.mook.group.position.z) < 14) {
        this.mook.lookTarget.set(vp.x, 1.5, vp.z);
      }
    }

    // If the Visitor attached/dropped an image, feed it directly into Mook's Visual Cortex (V1) & 3D preview easel!
    if (imageAnalysis) {
      this.lastSharedImage = imageAnalysis;
      this.mook?.headBrain?.studioCortex?.rememberDrawing(imageAnalysis);
      this.museum?.showVisitorImageFrame?.(
        imageAnalysis.dataUrl,
        imageAnalysis.hintTitle || imageAnalysis.primaryColor?.name || 'Visitor Image',
        this.mook?.group.position,
        imageAnalysis.studioReferenceId
      );
      if (this.mook?.headBrain) {
        this.mook.headBrain.updateVisualField(imageAnalysis.v1Strip, {
          minClearance: 2.4,
          blockedSectorCount: 0,
          steeringMode: 'STUDYING IMAGE',
          nearestObstacleKind: 'visitor image',
          steerOffsetDeg: 0,
        });
        this.mook.headBrain.buildThoughtNode({
          title: `Image: ${imageAnalysis.hintTitle || imageAnalysis.primaryColor?.name || 'Visitor Art'}`.slice(0, 40),
          detail: `Visitor showed me ${imageAnalysis.visualSummary}.`,
          parentLobeId: 'visual-v1',
          secondLinkId: 'atelier-r',
          synCode: imageAnalysis.alienStateCode ?? 6,
          source: 'visitor-image',
        });
        this.mook.triggerEureka(2.6);
      }
      this.recordAction(`studied the ${imageAnalysis.primaryColor?.name || ''} image you showed me`);
    }

    // Always try deterministic command execution first so explicit curatorial commands
    // execute reliably even if an LLM is configured or offline.
    const effectiveText = text || 'What do you see in this image?';
    const deterministic = this._parseAndExecute(effectiveText, imageAnalysis);
    if (deterministic?.actionSummary && deterministic.matched) {
      this.recordAction(deterministic.actionSummary.replace(/^[^\w]+/, '').toLowerCase());
    }

    // If offline mode or no credentials/endpoint configured, return deterministic reply directly.
    if (this.config.provider === 'offline') {
      return deterministic;
    }

    // If an LLM provider is configured, enrich Mook's voice response (forwarding real image base64 for VLM vision!)
    try {
      const llmResult = await this._queryLLM(effectiveText, deterministic, imageAnalysis);
      if (llmResult && llmResult.reply) {
        return llmResult;
      }
    } catch (err) {
      const fallbackNote = `(LLM bridge unavailable: ${err.message} — using deterministic parser)`;
      return {
        ...deterministic,
        actionSummary: deterministic.actionSummary
          ? `${deterministic.actionSummary} · ${fallbackNote}`
          : fallbackNote,
      };
    }

    return deterministic;
  }

  _checkEnergyOrRest(cost, taskLabel) {
    if (!this.life) return null;
    const spend = this.life.spendEnergy('mook', cost);
    if (spend.ok) return null;
    // Too tired! Send Mook & Mush to the Cozy Cabin to rest, sip tea, and consolidate memories!
    if (this.museum.cabin) {
      const spots = this.museum.cabin.getCabinSpots();
      this.mook.setState(4);
      this.mook.moveTo(spots.mookHome, spots.hearthLook, () => {
        this.mook.startCozyRest(6.5);
        this.life.restoreEnergy('both', 50);
        this.life.adjustMood('both', 12, 'Cozy Hearth Rest');
      });
      if (this.mush) this.mush.goTo(spots.mushHome, spots.hearthLook, 'activity');
    }
    return {
      reply: `Whew, my head's buzzing and I'm running on fumes (${spend.current}⚡ energy, need ${cost}⚡ to ${taskLabel})! Walking back to the Cozy Cabin for bitter coffee, strawberry Pop-Tarts, and a breather before I start drifting chartreuse.`,
      actionSummary: `⚡ LOW ENERGY (${spend.current}⚡) → CABIN REST`,
      stateCode: 4,
      mushReply: this.mind ? this.mind.getMushBanter('cabin') : null,
      matched: true,
    };
  }

  _executeAction(action) {
    if (!action || !action.type) return null;

    switch (action.type) {
      case 'move': {
        const res = this.curator.moveExhibit(action.exhibit, action.gallery, action.pedestalIndex);
        if (res.ok && res.exhibit) {
          this.museum.syncExhibits(this.curator.getExhibits());
          const pos = this.museum.getExhibitInspectPositions(res.exhibit);
          this.mook.setState(2);
          this.mook.moveTo(pos.mookPos, pos.lookAt);
          this.matrix.coupleNodeToGallery(res.exhibit.id, res.exhibit.galleryId, 0.5);
          this.matrix.pulseNode(res.exhibit.id, 0.45, 2);
        } else if (res.locked && res.exhibit) {
          const pos = this.museum.getExhibitInspectPositions(res.exhibit);
          this.mook.setState(8);
          this.mook.moveTo(pos.mookPos, pos.lookAt);
        }
        return {
          reply: res.message,
          actionSummary: res.ok ? `MOVE → ${res.exhibit.name} to ${res.targetGallery.shortName}` : 'BOUNDARY / MOVE BLOCKED',
          stateCode: res.ok ? 2 : res.locked ? 8 : 1,
          matched: true,
        };
      }

      case 'lock':
      case 'unlock': {
        const shouldLock = action.type === 'lock';
        const res = this.curator.setLock(action.exhibit, shouldLock);
        if (res.ok && res.exhibit) {
          this.museum.syncExhibits(this.curator.getExhibits());
          const pos = this.museum.getExhibitInspectPositions(res.exhibit);
          this.mook.setState(shouldLock ? 8 : 4);
          this.mook.moveTo(pos.mookPos, pos.lookAt);
          this.matrix.pulseNode(res.exhibit.id, 0.3, shouldLock ? 8 : 4);
          if (shouldLock && this.craft) {
            this.craft.reinforceLastWork(0.55, `Canon-Locking ${res.exhibit.name}`);
          }
          if (shouldLock && this.mook.headBrain?.lastDecision?.motorId) {
            this.mook.headBrain.reinforceMotor(this.mook.headBrain.lastDecision.motorId, 0.14, `Canon-Lock ${res.exhibit.name}`);
          }
        }
        return {
          reply: res.message,
          actionSummary: res.ok
            ? `${shouldLock ? 'CANON LOCK 🎬' : 'UNLOCK'} → ${res.exhibit.name}`
            : 'EXHIBIT NOT FOUND',
          stateCode: shouldLock ? 8 : 4,
          matched: true,
        };
      }

      case 'inspect_exhibit': {
        const ex = this.curator.findExhibit(action.exhibit);
        if (!ex) {
          return {
            reply: `I could not locate "${action.exhibit}" in the museum manifest.`,
            actionSummary: null,
            stateCode: 1,
            matched: true,
          };
        }
        this.curator.selectExhibit(ex.id);
        const pos = this.museum.getExhibitInspectPositions(ex);
        this.curator.setMookState(3);
        this.mook.setState(3);
        this.mook.moveTo(pos.mookPos, pos.lookAt);
        this.matrix.pulseNode(ex.id, 0.35, ex.stateCode);

        const g = this.curator.getGallery(ex.galleryId);
        const pal = getPaletteEntry(ex.stateCode);
        const lockText = ex.locked ? 'Canon-Locked 🎬' : 'Unlocked';
        this.mook.headBrain?.fireNode(this.mook.headBrain.classifyLobe(ex.name), 0.9, `Inspecting ${ex.name} in ${g?.shortName || ex.galleryId}`);
        return {
          reply: `Walking over to ${ex.name} in ${g?.shortName || ex.galleryId} (Pedestal ${ex.pedestalIndex + 1}) — status [${ex.stateCode}] ${pal.name}, ${lockText}. ${ex.notes}`,
          actionSummary: `INSPECT → ${ex.name}`,
          stateCode: 3,
          matched: true,
        };
      }

      case 'inspect_gallery': {
        const g = this.curator.getGallery(action.gallery);
        if (!g) {
          return { reply: 'Specify Gallery 1, Gallery 2, or Gallery 3.', actionSummary: null, stateCode: 1, matched: true };
        }
        const pos = this.museum.getGalleryCenterPosition(g.id);
        this.curator.setMookState(2);
        this.mook.setState(2);
        this.mook.moveTo(pos.mookPos, pos.lookAt);
        this.museum.setCameraPreset(g.id);
        this.matrix.pulseNode(g.id, 0.4);

        const exhibits = this.curator.getExhibits().filter((e) => e.galleryId === g.id);
        const names = exhibits.length
          ? exhibits.map((e) => `${e.locked ? '🎬 ' : ''}${e.name}`).join(', ')
          : 'no exhibits currently placed';
        return {
          reply: `Entering ${g.title}. ${g.description} Currently housing: ${names}.`,
          actionSummary: `NAVIGATE → ${g.shortName}`,
          stateCode: 2,
          matched: true,
        };
      }

      case 'stewardship': {
        const res = this.curator.runStewardshipPass(this.matrix);
        this.museum.syncExhibits(this.curator.getExhibits());
        if (res.targetExhibit) {
          const pos = this.museum.getExhibitInspectPositions(res.targetExhibit);
          this.mook.setState(5);
          this.mook.moveTo(pos.mookPos, pos.lookAt);
        }
        return {
          reply: res.message,
          actionSummary: `STEWARDSHIP CYCLE #${this.curator.getState().stewardshipCycle}`,
          stateCode: 5,
          matched: true,
        };
      }

      case 'pulse_matrix': {
        const targetEx = action.exhibit ? this.curator.findExhibit(action.exhibit) : null;
        const nodeId = targetEx ? targetEx.id : 'gallery-3';
        const lockedIds = new Set(this.curator.getExhibits().filter((e) => e.locked).map((e) => e.id));
        this.matrix.pulseNode(nodeId, 0.65, 6, lockedIds);
        this.curator.setMookState(6);
        this.mook.setState(6);
        const pos = targetEx
          ? this.museum.getExhibitInspectPositions(targetEx)
          : this.museum.getGalleryCenterPosition('gallery-3');
        this.mook.moveTo(pos.mookPos, pos.lookAt);
        this.curator.log(`Propagated bounded weight pulse from ${targetEx ? targetEx.name : 'Gallery 3 Matrix'}.`, 6);
        return {
          reply: `Propagated a bounded temporal weight pulse across the N×N matrix from ${targetEx ? targetEx.name : 'Gallery 3'}. Canon-locked nodes resisted drift.`,
          actionSummary: `MATRIX PULSE → ${nodeId}`,
          stateCode: 6,
          matched: true,
        };
      }

      case 'build': {
        const tired = this._checkEnergyOrRest(ENERGY_COSTS.sculpt, 'sculpt a statue');
        if (tired) return tired;
        if (this.workshop) {
          const spend = this.workshop.spendPoints(SCULPT_COST);
          if (!spend.ok) {
            this.life?.restoreEnergy('mook', ENERGY_COSTS.sculpt);
            return {
              reply: `I need ${SCULPT_COST} Studio Points to sculpt a statue (I have ${spend.points} pts — ${spend.needed} more needed). Send me a message or click + Gift Points to fuel my workshop!`,
              actionSummary: `NEED ${spend.needed} MORE PTS`,
              stateCode: 3,
              matched: true,
            };
          }
        }

        const foveaNow = action.fromSight && this.vision ? this.vision.captureArtistRetina()?.foveaSubject : null;
        const sculptSubject = action.prompt || foveaNow?.subject || 'Sculpted Study';
        const sculptPlan = buildUnifiedArtPlan({
          subject: sculptSubject,
          promptText: sculptSubject,
          mode: 'sculpt',
          fromSight: Boolean(action.fromSight),
          vision: this.vision,
          headBrain: this.mook.headBrain,
          craft: this.craft,
        });
        if (action.splatConstruction) sculptPlan.splatConstruction = action.splatConstruction;
        let spec;
        if (action.handle && (Array.isArray(action.handle.solids) || Array.isArray(action.handle.limbs))) {
          const base = synthesizeGeoExhibit(action.prompt || action.name || 'Custom Geo Statue', {
            galleryId: this.curator.getGallery(action.gallery)?.id || null,
            craftPlan: sculptPlan,
          });
          base.geoHandle = sanitizeGeoHandle(action.handle, base.id);
          base.notes = `Sculpted live in Mook's Workshop (${base.geoHandle.solids.length} solids + ${base.geoHandle.limbs.length} limbs → GEO_SPLAT).`;
          spec = base;
        } else if (action.autonomous) {
          const cycle = this.curator.getState().stewardshipCycle + 1;
          spec = synthesizeAutonomousExhibit(this.matrix, cycle);
          if (sculptPlan?.visualConcept && !action.prompt) {
            spec = synthesizeGeoExhibit(sculptPlan.visualConcept.subject || spec.name, {
              galleryId: spec.galleryId,
              stateCode: spec.stateCode,
              craftPlan: sculptPlan,
            });
          }
        } else {
          const targetGallery = this.curator.getGallery(action.gallery)?.id || null;
          spec = synthesizeGeoExhibit(sculptSubject, { galleryId: targetGallery, craftPlan: sculptPlan });
        }

        const res = this.curator.addExhibit(spec, this.matrix);
        let craftNote = '';
        let learnedEval = null;
        if (res.ok && res.exhibit) {
          this.mook.setState(6);
          if (this.life) this.life.adjustMood('mook', 14, `Sculpting & placing ${res.exhibit.name}`);
          // TRUE LEARN-BY-DOING: Compare Mook's finished 3D sculpture against his eye/engram visualConcept!
          const evalScores = evaluateSculptureFidelity(res.exhibit.geoHandle, sculptPlan.visualConcept, sculptPlan.brainMastery);
          this.mook.headBrain?.rememberArtOutcome(foveaNow, 'sculpt', evalScores, { note: `Built ${res.exhibit.name}` });
          if (this.mook.headBrain?.learnFromArtAttempt) {
            learnedEval = this.mook.headBrain.learnFromArtAttempt({
              mode: 'sculpt',
              subject: res.exhibit.name,
              evaluation: evalScores,
            });
            if (this.craft) {
              this.craft.syncFromBrainMastery(learnedEval.mastery, learnedEval.critique);
            }
            const gap = learnedEval.critique?.biggestGap || 'form';
            const gapKey = Object.keys(learnedEval.critique?.deltas || {}).find((k) =>
              (gap.includes('color') && k === 'colorAccuracy') ||
              (gap.includes('proportion') && k === 'proportionControl') ||
              (gap.includes('form') && k === 'formComplexity') ||
              (gap.includes('balance') && k === 'compositionBalance')
            );
            const gd = gapKey ? learnedEval.critique.deltas[gapKey] : null;
            craftNote = ` Eye self-check: ${evalScores.overallPct}% visual match (Art Lv.${learnedEval.mastery.artLevel}${gd ? ` · improved ${gap} ${Math.round(gd.prev * 100)}%→${Math.round(gd.next * 100)}%` : ''}).`;
          } else if (this.craft && sculptPlan) {
            const h0 = res.exhibit.geoHandle;
            const cr = this.craft.recordSculptureCompleted(
              res.exhibit.name,
              sculptPlan,
              h0 ? `${h0.solids.length} solids + ${h0.limbs.length} limbs` : ''
            );
            craftNote = cr.leveledUp ? ` 🎉 SCULPT LV.${cr.newLevel}!` : ` (+${cr.xpGain} Sculpt XP)`;
          }
          const pedTarget = this.museum.getExhibitInspectPositions(res.exhibit);
          if (this.mook.headBrain) {
            this.mook.headBrain.buildThoughtNode({
              title: res.exhibit.name,
              detail: `Sculpted from ${sculptPlan.visualConcept?.source === 'live-eyes' ? 'live eye sight' : sculptPlan.visualConcept?.source === 'brain-engram' ? 'recalled visual engram' : 'studio study'} (${evalScores.overallPct}% match).`,
              parentLobeId: 'atelier-r',
              secondLinkId: 'visual-v1',
              source: 'sculpture',
            });
            this.mook.triggerEureka(2.2);
          }
          if (this.workshop && res.exhibit.geoHandle) {
            this.workshop.showSculptureOnTurntable(res.exhibit.geoHandle, this.museum.splatParams);
            const wp = this.workshop.getMookWorkPositions();
            this.mook.moveTo(wp.sculptStand, wp.sculptLook, () => {
              this.mook.startSculpting(1.8);
              setTimeout(() => {
                this.mook.moveTo(pedTarget.mookPos, pedTarget.lookAt, () => {
                  this.museum.syncExhibits(this.curator.getExhibits());
                  this.mook.celebrate(0.9);
                });
              }, 1600);
            });
          } else {
            this.museum.syncExhibits(this.curator.getExhibits());
          }
        }
        const h = res.exhibit?.geoHandle;
        const detail = h ? ` (${h.solids.length} solids + ${h.limbs.length} limbs → GEO_SPLAT)` : '';
        const rem = this.workshop ? ` · ${this.workshop.getState().points} pts` : '';
        return {
          reply: res.ok
            ? `Sculpting "${res.exhibit.name}" on my turntable (-${ENERGY_COSTS.sculpt}⚡) from my ${sculptPlan.visualConcept?.source === 'live-eyes' ? 'live eyes' : sculptPlan.visualConcept?.source === 'brain-engram' ? 'visual memory engram' : 'Atelier cortex'} and placing it on a pedestal!${detail}${craftNote}`
            : res.message,
          actionSummary: res.ok
            ? `🗿 SCULPT (${learnedEval?.critique?.overallPct ?? 50}% MATCH · -${ENERGY_COSTS.sculpt}⚡${rem}) → ${res.exhibit.name}`
            : 'SCULPT BLOCKED',
          stateCode: res.ok ? 6 : 1,
          mushReply: res.ok && this.mind && Math.random() < 0.65 ? this.mind.getMushBanter('sculpted', { title: res.exhibit.name }) : null,
          matched: true,
        };
      }

      case 'paint': {
        if (!this.workshop) {
          return { reply: 'My painting easel is warming up.', actionSummary: null, stateCode: 3, matched: true };
        }
        const isPractice = Boolean(action.practice);
        const eCost = isPractice ? ENERGY_COSTS.practice : ENERGY_COSTS.paint;
        const tired = this._checkEnergyOrRest(eCost, isPractice ? 'practice sketching' : 'paint a canvas');
        if (tired) return tired;

        if (!isPractice) {
          const spend = this.workshop.spendPoints(PAINT_COST);
          if (!spend.ok) {
            this.life?.restoreEnergy('mook', eCost);
            return {
              reply: `I need ${PAINT_COST} Studio Points to hang a full gallery canvas (I have ${spend.points} pts — ${spend.needed} more needed). Send me a message or say "practice sketch" to watch me study on my easel for free!`,
              actionSummary: `NEED ${spend.needed} MORE PTS`,
              stateCode: 3,
              matched: true,
            };
          }
        }

        const learnedPool = this.craft?.getState().learnedTopics || ['Sunlit Rainbowbrain Study'];
        const brainInspiration = !action.prompt && this.mook.headBrain ? this.mook.headBrain.pickInspiringMemory()?.title : null;
        const fallbackTopic = brainInspiration || learnedPool[Math.floor(Math.random() * learnedPool.length)] || 'Sunlit Rainbowbrain Study';
        const rawTitle = (action.prompt || fallbackTopic)
          .replace(/^(?:sketch|repaired|study|painting)\s*:?\s*/gi, '')
          .replace(/^(?:sketch|repaired|study|painting)\s*:?\s*/gi, '')
          .replace(/^(a|an|the|me|us|some)\s+/i, '')
          .trim()
          .replace(/\b\w/g, (c) => c.toUpperCase()) || 'Rainbowbrain Study';
        const stateCode = this.curator.getState().mookStateCode || 3;
        const retinaSnap = this.vision ? this.vision.captureArtistRetina() : null;
        const craftPlan = buildUnifiedArtPlan({
          subject: rawTitle,
          promptText: action.prompt || rawTitle,
          mode: 'paint',
          fromSight: Boolean(action.fromSight),
          vision: this.vision,
          headBrain: this.mook.headBrain,
          craft: this.craft,
        });
        if (action.medium === 'splat' || /\bsplat[\s-]+(?:study|painting|portrait|wash)\b/i.test(rawTitle)) {
          craftPlan.medium = 'splat';
          craftPlan.paintRhythm = craftPlan.visualConcept?.symmetry < 0.56 ? 'loose' : 'layered';
        }
        const liveSwatches = action.fromSight && retinaSnap ? retinaSnap.swatches : null;
        const painted = this.workshop.paintOnEasel(rawTitle, action.prompt || rawTitle, stateCode, craftPlan, liveSwatches);
        painted.styleMeta = {
          paletteId: craftPlan?.paletteId || null,
          compId: craftPlan?.compId || null,
          techId: craftPlan?.techId || null,
          paletteHexes: (craftPlan?.palette?.colors || []).slice(0, 4),
          builtByMook: true,
        };

        // TRUE LEARN-BY-DOING: Inspect the actual painted canvas pixels against Mook's visualConcept!
        const evalScores = evaluatePaintingFidelity(painted.canvas, craftPlan.visualConcept, craftPlan.brainMastery);
        this.mook.headBrain?.rememberArtOutcome(retinaSnap?.foveaSubject, 'paint', evalScores, { note: `Painted ${rawTitle}` });
        let learnedEval = null;
        if (this.mook.headBrain?.learnFromArtAttempt) {
          learnedEval = this.mook.headBrain.learnFromArtAttempt({
            mode: 'paint',
            subject: rawTitle,
            evaluation: evalScores,
          });
          if (this.craft) {
            this.craft.syncFromBrainMastery(learnedEval.mastery, learnedEval.critique);
          }
        }

        const wp = this.workshop.getMookWorkPositions();
        this.curator.setMookState(5);
        this.mook.setState(5);
        const brushHex = liveSwatches?.[0]?.hex || craftPlan?.palette?.colors?.[0] || '#f2c230';

        // Wire this painting into Mook's 3D head-brain splats!
        if (this.mook.headBrain) {
          this.mook.headBrain.buildThoughtNode({
            title: rawTitle,
            detail: `Painted from ${craftPlan.visualConcept?.source === 'live-eyes' ? 'live eye sight' : craftPlan.visualConcept?.source === 'brain-engram' ? 'recalled visual engram' : 'studio study'} (${evalScores.overallPct}% visual match).`,
            parentLobeId: 'atelier-r',
            secondLinkId: 'visual-v1',
            color: brushHex,
            source: isPractice ? 'sketch' : 'painting',
          });
          this.mook.triggerEureka(1.8);
        }
        if (this.mind) {
          this.mind.adjustDrives({ chartreuse: -12, creativeSpark: +10 });
        }

        // If full gallery painting, after finishing on the easel, Mook physically walks over to the wall to hang it!
        if (!isPractice) {
          const wallTarget = this.museum.getNextMookPaintingTarget();
          if (this.workshop.activeDrawSession && wallTarget) {
            this.workshop.activeDrawSession.onComplete = () => {
              this.mook.moveTo(wallTarget.standPos, wallTarget.lookAt, () => {
                this.museum.hangMookPainting(painted, wallTarget.slotIdx);
                this.mook.celebrate(0.8);
              });
            };
          } else {
            this.museum.hangMookPainting(painted);
          }
        }

        this.mook.moveTo(wp.easelStand, wp.easelLook, () => this.mook.startEaselPainting(brushHex, 2.6));
        this.mook.startEaselPainting(brushHex, 2.6);
        if (this.life) this.life.adjustMood('mook', isPractice ? 9 : 12, `${isPractice ? 'Practicing' : 'Painting'} ${rawTitle}`);

        let craftNote = '';
        if (learnedEval) {
          const gap = learnedEval.critique?.biggestGap || 'proportions';
          const gapKey = Object.keys(learnedEval.critique?.deltas || {}).find((k) =>
            (gap.includes('color') && k === 'colorAccuracy') ||
            (gap.includes('proportion') && k === 'proportionControl') ||
            (gap.includes('form') && k === 'formComplexity') ||
            (gap.includes('balance') && k === 'compositionBalance')
          );
          const gd = gapKey ? learnedEval.critique.deltas[gapKey] : null;
          craftNote = ` Eye self-check: ${evalScores.overallPct}% visual match (Art Lv.${learnedEval.mastery.artLevel}${gd ? ` · improved ${gap} ${Math.round(gd.prev * 100)}%→${Math.round(gd.next * 100)}%` : ''}).`;
        } else if (this.craft && craftPlan) {
          const cr = this.craft.recordPaintingCompleted(rawTitle, craftPlan, painted.thumb, isPractice);
          craftNote = ` Used ${craftPlan.technique?.name || 'Brushwork'} + ${craftPlan.composition?.name || 'Study'}.` +
            (cr.leveledUp ? ` 🎉 PAINTING LV.${cr.newLevel}!` : ` (+${cr.xpGain} Paint XP)`);
        }
        this.curator.log(`${isPractice ? 'Practiced' : 'Painted'} "${rawTitle}" (${evalScores.overallPct}% eye match).`, 5);

        return {
          reply: isPractice
            ? `Doing a live study of "${rawTitle}" on my easel (-${eCost}⚡) straight from my ${craftPlan.visualConcept?.source === 'live-eyes' ? 'eyes' : craftPlan.visualConcept?.source === 'brain-engram' ? 'visual memory engram' : 'Atelier cortex'}!${craftNote}`
            : `Painting "${rawTitle}" live on my easel (-${eCost}⚡), then hanging it on a gallery wall!${craftNote} (${this.workshop.getState().points} pts left.)`,
          actionSummary: isPractice
            ? `✏ STUDY (${evalScores.overallPct}% MATCH · -${eCost}⚡) → ${rawTitle}`
            : `🎨 PAINT (${evalScores.overallPct}% MATCH · -${eCost}⚡) → ${rawTitle}`,
          stateCode: 5,
          mushReply: !isPractice && this.mind && Math.random() < 0.65 ? this.mind.getMushBanter('painted', { title: rawTitle }) : null,
          matched: true,
        };
      }

      case 'fix_up': {
        const tired = this._checkEnergyOrRest(ENERGY_COSTS.fix, 'fix up the museum');
        if (tired) return tired;

        const ops = this.museum.getMuseumOpsStatus(this.curator, this.life, this.workshop);
        this.mook.headBrain?.fireNode('act-fix', 1.25, 'Walking over to fix up & maintain the museum!');
        this.mook.setState(4);
        this.curator.setMookState(4);

        // Priority 1: Walk to a dusty/flickering amber pedestal, polish & calibrate it!
        if (ops.nextDustyTarget) {
          const t = ops.nextDustyTarget;
          this.mook.moveTo(t.standPos, t.lookAt, () => {
            this.mook.startFixing(2.2);
            this.museum.fixPedestal(t.key);
            this.matrix.pulseNode(t.galleryId, 0.4, 4);
            setTimeout(() => this.mook.celebrate(0.7), 1900);
          });
          const ptsAward = this.workshop ? this.workshop.awardPoints(12, 'museum fix-up') : null;
          if (this.life) this.life.adjustMood('mook', 10, `Fixed up ${t.exhibitName}`);
          this.mind?.adjustDrives({ chartreuse: -10, creativeSpark: +6 });
          this.mook.headBrain?.triggerInnerVoice(
            `Spotted amber upkeep ring on ${t.exhibitName} — grab the calibration wand, walk over, polish it clean, and bring Museum Health up!`,
            "BROCA ↔ VISUAL V1 · FIX-UP",
            7.0
          );
          this.mook.headBrain?.buildThoughtNode({
            title: `Repaired ${t.exhibitName}`,
            detail: `Polished pedestal & recalibrated spotlight in ${t.galleryId} (+12 pts).`,
            parentLobeId: 'visual-v1',
            secondLinkId: 'hippocampus',
            color: '#00f5a0',
            source: 'fix-up',
          });
          this.curator.log(`Mook walked over and fixed up ${t.exhibitName} in ${t.galleryId} (+12 pts).`, 4);
          return {
            reply: `On it! Walking over to polish and recalibrate ${t.exhibitName} (-${ENERGY_COSTS.fix}⚡) — cleared the amber upkeep alert and visitors tipped +12 Studio Points (${ptsAward?.points ?? ''} pts total)!`,
            actionSummary: `🔧 FIXED UP → ${t.exhibitName.toUpperCase()} (+12 PTS)`,
            stateCode: 4,
            mushReply: this.mind ? this.mind.getMushBanter('fixed_up') : null,
            matched: true,
          };
        }

        // Priority 2: Place missing gallery bench or olive tree decor!
        if (ops.decorGaps > 0) {
          const idx = this.life?.getState()?.decorCount || 0;
          const placed = this.museum.addBuildingDecor(idx);
          if (placed) {
            this.life?.setBuildingStyle({ addDecor: true });
            this.life?.adjustMood('mook', 10, 'Fixed up gallery seating & greenery');
            const ptsAward = this.workshop ? this.workshop.awardPoints(10, 'decor fix-up') : null;
            this.mook.moveTo(new THREE.Vector3(placed.x, 0.04, placed.z + 1.4), new THREE.Vector3(placed.x, 1.0, placed.z), () => {
              this.mook.startFixing(1.8);
            });
            const what = placed.kind === 'bench' ? 'an oak viewing bench' : 'a potted studio olive tree';
            this.curator.log(`Mook fixed up the gallery by placing ${what} (+10 pts).`, 4);
            return {
              reply: `All pedestals are spotless, so I fixed up a bare corner by installing ${what} (-${ENERGY_COSTS.fix}⚡)! Earned +10 Studio Points (${ptsAward?.points ?? ''} pts) for sprucing up the museum.`,
              actionSummary: `🔧 INSTALLED ${placed.kind.toUpperCase()} (+10 PTS)`,
              stateCode: 4,
              mushReply: this.mind ? this.mind.getMushBanter('fixed_up') : null,
              matched: true,
            };
          }
        }

        // Priority 3: General stewardship & spotlight tuning pass
        const res = this.curator.runStewardshipPass(this.matrix);
        this.museum.syncExhibits(this.curator.getExhibits());
        const ptsAward = this.workshop ? this.workshop.awardPoints(8, 'museum tuning') : null;
        if (res.targetExhibit) {
          const pos = this.museum.getExhibitInspectPositions(res.targetExhibit);
          this.mook.moveTo(pos.mookPos, pos.lookAt, () => this.mook.startFixing(1.8));
        }
        return {
          reply: `Did a full fix-up sweep (-${ENERGY_COSTS.fix}⚡): tuned the gallery lights and balanced the matrix weights! Museum Health is ${ops.museumHealth}% (+8 pts → ${ptsAward?.points ?? ''} pts).`,
          actionSummary: `🔧 MUSEUM TUNED (${ops.museumHealth}% HEALTH)`,
          stateCode: 4,
          mushReply: this.mind ? this.mind.getMushBanter('fixed_up') : null,
          matched: true,
        };
      }

      case 'edit_building': {
        const tired = this._checkEnergyOrRest(ENERGY_COSTS.renovate, 'renovate the museum');
        if (tired) return tired;

        const st = this.life ? this.life.getState() : null;
        const lowerPrompt = String(action.prompt || '').toLowerCase();
        const updates = {};
        const summaryBits = [];

        if (/bench|plant|tree|decor|furniture/.test(lowerPrompt) || (!lowerPrompt && (st?.decorCount || 0) < 6 && Math.random() < 0.5)) {
          const idx = st?.decorCount || 0;
          const placed = this.museum.addBuildingDecor(idx);
          if (placed) {
            updates.addDecor = true;
            summaryBits.push(`placed a ${placed.kind === 'bench' ? 'gallery viewing bench' : 'potted studio olive tree'}`);
            this.mook.moveTo(new THREE.Vector3(placed.x, 0.04, placed.z + 1.4), new THREE.Vector3(placed.x, 1.0, placed.z), () => {
              this.mook.startSculpting(1.5);
            });
          }
        }

        if (/floor|oak|tile|slate|terrazzo|travertine/.test(lowerPrompt) || summaryBits.length === 0) {
          const curFloor = FLOOR_STYLES.findIndex((f) => f.id === st?.floorStyleId);
          const pickFloor = FLOOR_STYLES.find((f) => lowerPrompt.includes(f.id.split('-')[0]) || lowerPrompt.includes(f.name.toLowerCase()))
            || FLOOR_STYLES[(curFloor + 1) % FLOOR_STYLES.length];
          updates.floorId = pickFloor.id;
          summaryBits.push(`refinished floors in ${pickFloor.name}`);
        }

        if (/trim|brass|walnut|copper|iron|charcoal/.test(lowerPrompt) || (!lowerPrompt && Math.random() < 0.6)) {
          const curTrim = TRIM_STYLES.findIndex((t) => t.id === st?.trimStyleId);
          const pickTrim = TRIM_STYLES.find((t) => lowerPrompt.includes(t.id))
            || TRIM_STYLES[(curTrim + 1) % TRIM_STYLES.length];
          updates.trimId = pickTrim.id;
          summaryBits.push(`updated trim to ${pickTrim.name}`);
        }

        if (/light|sky|golden|morning|daylight|warm/.test(lowerPrompt) || (!lowerPrompt && Math.random() < 0.5)) {
          const curSky = SKYLIGHT_STYLES.findIndex((s) => s.id === st?.skylightStyleId);
          const pickSky = SKYLIGHT_STYLES.find((s) => lowerPrompt.includes(s.id.split('-')[0]))
            || SKYLIGHT_STYLES[(curSky + 1) % SKYLIGHT_STYLES.length];
          updates.skylightId = pickSky.id;
          summaryBits.push(`tuned skylights to ${pickSky.name}`);
        }

        const next = this.life ? this.life.setBuildingStyle(updates) : null;
        if (next) {
          this.museum.applyBuildingStyle({
            floorHex: next.floorStyle.hex,
            trimHex: next.trimStyle.hex,
            skylightHex: next.skylightStyle.hex,
          });
          this.life.adjustMood('mook', 10, 'Renovating museum');
        }
        this.mook.setState(5);
        this.mook.celebrate(0.9);
        const desc = summaryBits.join(', ');
        if (this.mook.headBrain) {
          this.mook.headBrain.buildThoughtNode({
            title: `Renovation: ${next?.floorStyle?.name || 'Gallery'}`,
            detail: `Edited museum architecture: ${desc} (kept the skylights open — definitely not a bunker).`,
            parentLobeId: 'orbital-math',
            secondLinkId: 'atelier-craft',
            source: 'renovation',
          });
          this.mook.triggerEureka(1.8);
        }
        this.curator.log(`Mook renovated the museum building: ${desc}.`, 5);
        return {
          reply: `Renovation done (-${ENERGY_COSTS.renovate}⚡)! I ${desc}. And yes, I left the big windows in so nobody calls it a bunker this time. How's the room feel?`,
          actionSummary: `🏛 RENOVATED (-${ENERGY_COSTS.renovate}⚡)`,
          stateCode: 5,
          mushReply: this.mind && Math.random() < 0.6 ? this.mind.getMushBanter('renovated') : null,
          matched: true,
        };
      }

      case 'grow_brain': {
        if (!this.mook.headBrain) {
          return { reply: 'My splat brain is still warming up.', actionSummary: null, stateCode: 6, matched: true };
        }
        const topic = action.topic ? String(action.topic).trim() : null;
        const built = this.mind
          ? this.mind.synthesizeThought({ topic, detail: action.detail || null, source: action.source || 'visitor' })
          : this.mook.headBrain.buildThoughtNode({ title: topic || 'New Rainbowbrain Spark', source: 'visitor' });
        if (!built?.node) {
          return { reply: 'Give me an idea to wire into my brain splats!', actionSummary: null, stateCode: 6, matched: true };
        }
        const snap = this.mook.headBrain.getSnapshot();
        this.mook.setState(built.node.synCode ?? 6);
        this.mook.triggerEureka(3.4);
        this.curator.setMookState(built.node.synCode ?? 6);
        if (this.craft) {
          this.craft.addNotebookEntry({
            kind: 'learned',
            title: `🧠 Brain Node: ${built.node.title}`,
            note: `${built.node.detail} (${snap.totalNodes} nodes · ${snap.synapseCount} synapses · ${snap.splatCount.toLocaleString()} brain splats)`,
          });
        }
        this.curator.log(`Mook built a new 3D GEO_SPLAT neuron "${built.node.title}" inside his head.`, 6);
        return {
          reply: built.isNew
            ? `Whoa—just grew a brand-new GEO_SPLAT neuron cluster inside my skull: "${built.node.title}"! (${snap.totalNodes} brain nodes · ${snap.synapseCount} synaptic bridges · ${snap.splatCount.toLocaleString()} live splats inside my head — press B or click 🧠 BRAIN to look inside!)`
            : `Just fired and strengthened "${built.node.title}" inside my skull! The synaptic splats between lobes are glowing bright.`,
          actionSummary: `🧠 BRAIN +1 → ${built.node.title.slice(0, 24).toUpperCase()}`,
          stateCode: built.node.synCode ?? 6,
          mushReply: this.mind ? this.mind.getMushBanter('brain_grow', { title: built.node.title }) : null,
          matched: true,
        };
      }

      case 'calm_brooch': {
        this.mook.startBroochFidget(3.4);
        this.mook.setState(0);
        if (this.mind) {
          this.mind.adjustDrives({ chartreuse: -45, camaraderie: +8 });
        }
        if (this.mush) {
          const mp = this.mook.group.position;
          this.mush.goTo(new THREE.Vector3(mp.x - 1.1, 0.02, mp.z + 0.5), mp, 'activity');
        }
        return {
          reply: `Okay, okay — pulling out Mom's silver brooch. Spin it once, one square turns into two... stare at a crack in the floor... chartreuse value dropping back to zero. Whew. Thanks for keeping me grounded.`,
          actionSummary: '✦ BROOCH GROUNDING (CHARTREUSE → 0%)',
          stateCode: 0,
          mushReply: this.mind ? this.mind.getMushBanter('brooch_calm') : null,
          matched: true,
        };
      }

      case 'brain_view': {
        const enable = action.enable !== undefined ? action.enable : !this.mook.brainViewEnabled;
        this.onToggleBrainView(enable);
        const snap = this.mook.headBrain?.getSnapshot();
        this.mook.setState(enable ? 6 : 0);
        return {
          reply: enable
            ? `Opening my skull cutaway! Welcome inside Mook's head — ${snap?.totalNodes || 10} GEO_SPLAT neural clusters, ${snap?.synapseCount || 15} live synaptic bridges, and my helical mind noodles (${snap?.splatCount?.toLocaleString() || '3,000'} splats). Tell me any thought and watch me build it right in here!`
            : `Closing my skull cutaway back up — back to normal red-and-teal Mook!`,
          actionSummary: enable ? '🧠 BRAIN CUTAWAY OPEN' : '🧠 BRAIN CUTAWAY CLOSED',
          stateCode: enable ? 6 : 0,
          matched: true,
        };
      }

      case 'paint_walls': {
        const tired = this._checkEnergyOrRest(ENERGY_COSTS.walls, 'paint the museum walls');
        if (tired) return tired;
        const chosen = action.color || (this.life ? this.life.pickNextWallColor() : { name: 'Studio Sage', hex: '#8fa888', stateCode: 4 });
        if (this.life) {
          this.life.setWallColor(chosen);
          this.life.adjustMood('mook', 10, `Painting walls ${chosen.name}`);
        }
        // Mook walks right up to the gallery wall and visibly rolls on the new coat!
        const wallX = Math.max(-24, Math.min(this.museum.eastBoundX - 3, this.mook.group.position.x));
        const standPos = new THREE.Vector3(wallX, 0.04, -5.8);
        const wallLook = new THREE.Vector3(wallX, 2.2, -7.5);
        this.curator.setMookState(chosen.stateCode ?? 4);
        this.mook.setState(chosen.stateCode ?? 4);
        this.mook.moveTo(standPos, wallLook, () => {
          this.mook.startWallPainting(chosen.hex, 2.8);
          this.museum.setWallColor(chosen.hex);
        });
        // Also start tinting gently right away if Mook is already near a wall
        if (this.mook.group.position.distanceTo(standPos) < 2.2) {
          this.mook.startWallPainting(chosen.hex, 2.8);
          this.museum.setWallColor(chosen.hex);
        }
        this.curator.log(`Mook rolled a fresh coat of ${chosen.name} (${chosen.hex}) onto the museum walls.`, chosen.stateCode ?? 4);
        return {
          reply: `Grabbing my paint roller! Rolling a fresh coat of ${chosen.name} (${chosen.hex}) across the gallery walls — much warmer than plain white (+10 mood).`,
          actionSummary: `🖌 WALLS → ${chosen.name.toUpperCase()}`,
          stateCode: chosen.stateCode ?? 4,
          matched: true,
        };
      }

      case 'expand_museum': {
        if (!this.workshop) {
          return { reply: 'Workshop is not ready yet.', actionSummary: null, stateCode: 1, matched: true };
        }
        const nextSpec = this.workshop.getNextExpansionSpec();
        if (!nextSpec) {
          return {
            reply: 'All 4 East Expansion Wings are already built! Plenty of sunlit walls and pedestals for sculptures and paintings.',
            actionSummary: 'ALL WINGS BUILT',
            stateCode: 4,
            matched: true,
          };
        }
        const spend = this.workshop.spendPoints(EXPAND_COST);
        if (!spend.ok) {
          return {
            reply: `I need ${EXPAND_COST} Studio Points to build ${nextSpec.title} (I have ${spend.points} pts — ${spend.needed} more needed). Keep messaging me or click +GIFT to help expand the museum!`,
            actionSummary: `NEED ${spend.needed} MORE PTS TO EXPAND`,
            stateCode: 3,
            matched: true,
          };
        }

        this.curator.registerGallery(nextSpec);
        this.museum.buildExpansionWing(nextSpec);
        this.workshop.recordExpansionBuilt();
        this.museum.setCameraPreset(nextSpec.id);
        this.mook.setState(5);
        const targetZ = nextSpec.centerZ || 0;
        this.mook.moveTo(new THREE.Vector3(nextSpec.centerX, 0.04, targetZ + 1.2), new THREE.Vector3(nextSpec.centerX, 2.0, targetZ - 4.0));
        if (this.mush) {
          this.mush.goTo(new THREE.Vector3(nextSpec.centerX - 1.5, 0.02, targetZ + 1.8), new THREE.Vector3(nextSpec.centerX, 2.0, targetZ - 4.0), 'activity');
        }
        if (this.life) {
          this.life.adjustMood('both', 18, `Built ${nextSpec.shortName}!`);
        }
        this.curator.log(`Mook expanded the museum with ${nextSpec.title} (+4 pedestals, +6 painting bays)!`, 5);
        return {
          reply: `We did it! I spent ${EXPAND_COST} Studio Points to build ${nextSpec.title} — a brand-new sunlit room with 4 empty sculpture pedestals and 6 dedicated painting bays! (+18 mood!)`,
          actionSummary: `🏗 BUILT ${nextSpec.shortName.toUpperCase()} (-${EXPAND_COST} PTS)`,
          stateCode: 5,
          matched: true,
        };
      }

      case 'play_halo': {
        const tired = this._checkEnergyOrRest(ENERGY_COSTS.halo, 'play HALO');
        if (tired) return tired;
        const station = this.museum.haloStation;
        if (!station) {
          return { reply: 'The HALO Game Station is getting set up.', actionSummary: null, stateCode: 2, matched: true };
        }
        const vsVisitor = Boolean(action.vsVisitor);
        if (this.haloEngine) {
          const matchMode = vsVisitor ? 'visitor-vs-mook' : 'mook-vs-mush';
          this.haloEngine.startMatch({ mode: matchMode, autoPlay: !vsVisitor });
          // Immediately play opening round in Mook vs Mush so cards hit the 3D table right away!
          if (!vsVisitor) {
            this.haloEngine.playRound();
          }
          if (action.openPanel !== false) {
            this.onOpenHaloMatch(matchMode);
          }
          const hs = this.mook.headBrain?.getHaloStats?.() || { wins: 0, losses: 0 };
          this.mind?.adjustDrives({ chartreuse: -12, camaraderie: +14 });
          return {
            reply: vsVisitor
              ? `Deal 'em! Opening a canonical HALO Aliquid Nihil table: YOU vs my Splat Brain (${hs.wins}W-${hs.losses}L)! 7 rings, 3 colored lanes, 3×3 grid — spend ECON to play cards onto your front row, clash A vs D across lanes, and guard your rings!`
              : `Game on! Mush and I just sat down at the canonical HALO Aliquid Nihil table — Barbarossa (${hs.wins}W-${hs.losses}L) vs Queen Bloom across all 7 rings & 3 lanes! Watch our Splat Brains play live or jump in with "Play vs Mook".`,
            actionSummary: vsVisitor ? '🃏 HALO TABLE · YOU vs MOOK' : '🃏 HALO TABLE · MOOK vs MUSH',
            stateCode: 3,
            mushReply: vsVisitor
              ? `Ooh, visitor stepping up to the onyx moon! Put cards in your FRONT row on Peace Round so Barbarossa doesn't walk straight into your rings.`
              : `My Queen Bloom spore deck is shuffled and all 7 rings are lit — let's play real HALO!`,
            matched: true,
          };
        }
        const pos = station.getPlayerPositions();
        this.mook.setState(3);
        this.mook.moveTo(pos.mookStand, pos.tableCenter);
        if (this.mush) {
          this.mush.goTo(pos.mushStand, pos.tableCenter, 'activity');
        }
        const match = station.playRound(this.haloGallery, this.life);
        if (match.winner === 'mook') this.mook.celebrate(1.2);
        else if (this.mush) this.mush.celebrate(1.2);
        const winnerName = match.winner === 'mook' ? 'Mook' : 'Mush';
        return {
          reply: `HALO Aliquid Nihil at the Game Table! I dropped "${match.mookCardName}" (${match.mookPower}) against Mush's "${match.mushCardName}" (${match.mushPower}) — ${winnerName} takes it!`,
          actionSummary: `🃏 HALO → ${winnerName.toUpperCase()} WINS`,
          stateCode: 3,
          matched: true,
        };
      }

      case 'visit_cabin': {
        const cabin = this.museum.cabin;
        if (!cabin) {
          return { reply: 'Our cabin is right behind Gallery 1.', actionSummary: null, stateCode: 4, matched: true };
        }
        const spots = cabin.getCabinSpots();
        this.mook.setState(4);
        this.mook.moveTo(spots.mookHome, spots.hearthLook, () => {
          this.mook.startCozyRest(7.5);
        });
        if (this.mush) {
          this.mush.goTo(spots.mushHome, spots.hearthLook, 'activity');
        }
        if (this.life) {
          this.life.adjustMood('both', 14, 'Cozy Hearth & Tea');
          this.life.restoreEnergy('both', 50);
        }
        if (this.mind) {
          this.mind.adjustDrives({ chartreuse: -30, camaraderie: +14, creativeSpark: +12 });
        }
        // Rest-time Hippocampus Consolidation: quietly reflect on recent memories/art/HALO lessons by the fire!
        let consolidated = null;
        if (this.mind && this.mook.headBrain) {
          this.mook.headBrain.fireNode('heart-crew', 1.0, 'Resting by the Cabin hearth with Mush — consolidating memories.');
          this.mook.headBrain.fireNode('hippocampus', 0.95);
          if (Math.random() < 0.7) {
            consolidated = this.mind.synthesizeThought({ source: 'cabin-rest' });
          }
        }
        if (action.moveCamera) {
          this.museum.setCameraPreset('cabin');
        }
        const cTitle = consolidated?.node?.title || consolidated?.title || null;
        const studyBit = cTitle ? ` Quietly wired "${cTitle}" in my Red Book while the fire crackled.` : '';
        return {
          reply: `Heading out the Gallery 1 garden door to our Cozy Cabin! Warm hearth, steaming copper kettle, toasted strawberry Pop-Tarts, Furud orrery spinning on the desk, and zero Mowersville lawn allergies (+50⚡ energy, +14 mood).${studyBit}`,
          actionSummary: '🏡 CABIN REST (+50⚡ · +14 MOOD)',
          stateCode: 4,
          mushReply:
            this.mind?.getMushBanter('cabin') ||
            `I'll curl up on my mushroom cushion by the spore lamp while the kettle whistles!`,
          matched: true,
        };
      }

      case 'comfort_treat': {
        if (this.life) {
          this.life.restoreEnergy('both', 26);
          this.life.adjustMood('both', 16, 'Warm Tea & Pop-Tarts!');
        }
        if (this.mind) {
          this.mind.adjustDrives({ chartreuse: -22, camaraderie: +18, creativeSpark: +10 });
        }
        if (this.workshop) {
          this.workshop.awardPoints(8, 'cozy visitor treat');
        }
        this.mook.setState(3);
        this.mook.startWave(1.8);
        this.mook.triggerEureka(1.6);
        this.mush?.greetVisitor?.(1.5);
        this.mook.headBrain?.fireNode('heart-crew', 1.25, 'Visitor brought warm tea & strawberry Pop-Tarts!');
        return {
          reply: `WHOA — warm tea and toasted strawberry Pop-Tarts?! You just turned my whole mind-noodle helix warm lavender-gold (+26⚡ energy, +16 mood, -22% chartreuse)! Thank you for taking such good care of us!`,
          actionSummary: '☕ COZY TREAT (+26⚡ · +16 MOOD)',
          stateCode: 3,
          mushReply: `Strawberry Pop-Tarts AND warm tea? Best museum visitor in the entire Furud system!`,
          matched: true,
        };
      }

      case 'move_easel': {
        if (!this.workshop) {
          return { reply: 'My portable easel is still getting assembled.', actionSummary: null, stateCode: 3, matched: true };
        }
        const nearVisitor = Boolean(action.nearVisitor && this.visitor);
        const zoneId = action.zoneId || (nearVisitor ? this.museum._getZoneId(this.visitor.getPosition().x, this.visitor.getPosition().z) : null) || 'gallery-2';
        const spot = this.museum.pickPleinAirSpot(
          zoneId,
          nearVisitor ? this.visitor.getPosition() : null,
          action.lookAt || null
        );
        const andPaint = Boolean(action.andPaint);

        // Visually pack up easel under Mook's left arm while he walks through the museum doors!
        this.workshop.setEaselCarried(true);
        this.mook.setCarryingEasel(true);
        this.mook.setState(5);
        const standPos = new THREE.Vector3(spot.x + Math.sin(spot.yaw) * 1.18, 0.04, spot.z + Math.cos(spot.yaw) * 1.18);

        this.mook.moveTo(standPos, spot.lookAt, () => {
          this.mook.setCarryingEasel(false);
          this.workshop.moveEaselTo(spot.x, spot.z, spot.yaw, spot.roomLabel);
          // Capture Mook's REAL 3D Artist Eye-Cam sight at this exact new location!
          const retina = this.vision ? this.vision.captureArtistRetina() : null;
          if (andPaint) {
            const sightTitle = action.prompt || retina?.foveaSubject?.subject || `${spot.roomLabel.split('(')[0].trim()} Plein-Air Study`;
            const craftPlan = buildUnifiedArtPlan({
              subject: sightTitle,
              promptText: sightTitle,
              mode: 'paint',
              fromSight: true,
              vision: this.vision,
              headBrain: this.mook.headBrain,
              craft: this.craft,
            });
            const painted = this.workshop.paintOnEasel(
              sightTitle,
              `${sightTitle} ${retina?.summary || ''}`,
              5,
              craftPlan,
              retina?.swatches || null
            );
            painted.styleMeta = {
              paletteId: craftPlan?.paletteId || null,
              compId: craftPlan?.compId || null,
              techId: craftPlan?.techId || null,
              paletteHexes: (craftPlan?.palette?.colors || []).slice(0, 4),
              builtByMook: true,
            };
            const evalScores = evaluatePaintingFidelity(painted.canvas, craftPlan.visualConcept, craftPlan.brainMastery);
            if (this.mook.headBrain?.learnFromArtAttempt) {
              const learned = this.mook.headBrain.learnFromArtAttempt({
                mode: 'paint',
                subject: sightTitle,
                evaluation: evalScores,
              });
              if (this.craft) this.craft.syncFromBrainMastery(learned.mastery, learned.critique);
            }
            this.mook.startEaselPainting(retina?.swatches?.[0]?.hex || '#f2c230', 2.8);
            const wallTarget = this.museum.getNextMookPaintingTarget();
            if (this.workshop.activeDrawSession && wallTarget) {
              this.workshop.activeDrawSession.onComplete = () => {
                this.mook.moveTo(wallTarget.standPos, wallTarget.lookAt, () => {
                  this.museum.hangMookPainting(painted, wallTarget.slotIdx);
                  this.mook.celebrate(0.8);
                });
              };
            }
          } else {
            this.mook.celebrate(0.6);
          }
        });

        const retinaNow = this.vision ? this.vision.captureArtistRetina() : null;
        const colorBit = retinaNow?.swatches?.length
          ? ` Right now my eyes are picking up ${retinaNow.swatches.slice(0, 3).map((s) => s.name).join(', ')} under ${retinaNow.lightMood}.`
          : '';
        this.recordAction(`carried my easel to ${spot.roomLabel}${andPaint ? ' to paint from life' : ''}`);
        this.mook.headBrain?.fireNode('atelier-r', 1.25, `Setting up portable easel in ${spot.roomLabel}`);

        const shortRoom = spot.roomLabel.split('(')[0].trim().toUpperCase();
        return {
          reply: andPaint
            ? `Grabbing my wooden easel and heading straight to ${spot.roomLabel}! Setting up on location so I can sample the real light and paint what I actually see.${colorBit}`
            : `Tucking my easel under my arm and moving it over to ${spot.roomLabel}! Tell me to "paint what you see" once I set it down, or point me at anything cool.`,
          actionSummary: andPaint ? `🎨 PLEIN-AIR → ${shortRoom}` : `🎨 EASEL → ${shortRoom}`,
          stateCode: 5,
          mushReply: this.mind && Math.random() < 0.65 ? `Ooh, plein-air studio road trip! Watch the easel legs on the doorways, Mook!` : null,
          matched: true,
        };
      }

      case 'rearrange_art': {
        const wantDecor = /\b(bench|plant|tree|furniture|decor|chair)\b/i.test(action.prompt || '');
        if (wantDecor) {
          const moved = this.museum.rearrangeBuildingDecor();
          if (moved) {
            this.mook.setState(5);
            this.mook.moveTo(new THREE.Vector3(moved.x, 0.04, moved.z + 1.2), new THREE.Vector3(moved.x, 0.8, moved.z));
            this.recordAction(`rearranged a gallery ${moved.kind}`);
            return {
              reply: `Shifted the ${moved.kind} over to a fresher spot in ${ZONE_DISPLAY_NAMES[moved.zone] || moved.zone} — opens up the sightlines way better!`,
              actionSummary: `🪑 MOVED ${moved.kind.toUpperCase()}`,
              stateCode: 5,
              matched: true,
            };
          }
        }
        const movedPaint = this.museum.rearrangeMookPainting(action.zoneId || null);
        if (movedPaint) {
          this.mook.setState(5);
          this.mook.moveTo(movedPaint.standPos, movedPaint.lookAt, () => this.mook.celebrate(0.7));
          this.recordAction(`moved my painting "${movedPaint.title}" to a new wall bay`);
          return {
            reply: `Walking over to re-hang "${movedPaint.title}" in ${ZONE_DISPLAY_NAMES[movedPaint.toZone] || movedPaint.toZone} — it catches the skylight way better on that wall!`,
            actionSummary: `🖼 RE-HUNG → ${movedPaint.title.slice(0, 20).toUpperCase()}`,
            stateCode: 5,
            matched: true,
          };
        }
        return this._executeAction({ type: 'move_easel', nearVisitor: true, andPaint: false });
      }

      case 'set_state': {
        const res = this.curator.setExhibitState(action.exhibit, action.stateCode);
        if (res.ok && res.exhibit) {
          this.museum.syncExhibits(this.curator.getExhibits());
          this.matrix.pulseNode(res.exhibit.id, 0.35, res.exhibit.stateCode);
          this.mook.setState(res.exhibit.stateCode);
        }
        return {
          reply: res.message,
          actionSummary: res.ok ? `STATE [${action.stateCode}] → ${res.exhibit.name}` : 'STATE BLOCKED',
          stateCode: res.ok ? action.stateCode : 8,
          matched: true,
        };
      }

      default:
        return null;
    }
  }

  _parseAndExecute(text, imageAnalysis = null) {
    const lower = text.toLowerCase();

    // Decode visitor's message into Mook's Red Book Mind Noodles & fire the matching brain lobe!
    const noodle = this.mind ? this.mind.decodeMindNoodle(text) : null;
    if (noodle && this.mook?.headBrain) {
      this.mook.headBrain.fireNode(noodle.lobeId, 0.85, `Heard visitor: "${text.slice(0, 56)}" (${noodle.read})`);
      if (noodle.chartreuseSpike) {
        this.mook.startBroochFidget(2.2);
      }
    }

    // 0-img. If the Visitor sent an image with "paint this" / "sculpt this", create directly from the image's real V1 palette!
    const refImg = imageAnalysis || this.lastSharedImage;
    if (imageAnalysis && /\b(paint|draw|canvas)\b/i.test(lower)) {
      return this._executeAction({ type: 'paint', prompt: imageAnalysis.paintPrompt });
    }
    if (imageAnalysis && /\b(sculpt|statue|build|make)\b/i.test(lower)) {
      return this._executeAction({ type: 'build', prompt: imageAnalysis.paintPrompt, autonomous: false });
    }
    if (imageAnalysis) {
      // Otherwise let Mook's Language Cortex + V1 Visual Cortex directly inspect & respond to the uploaded image!
      if (this.language) {
        const conv = this.language.converse(text, this.getBrainSensors(), this.getLiveSituation(), imageAnalysis);
        if (conv.topicTag === 'greeting') {
        this.mook.startWave(1.6);
        this.mush?.greetVisitor?.(1.3);
      }
      this.curator.setMookState(conv.stateCode ?? 6);
        this.mook.setState(conv.stateCode ?? 6);
        return conv;
      }
    }
    if (!imageAnalysis && refImg && /\b(paint|draw)\s+(?:that|this|the)\s*(?:image|picture|photo|one)\b/i.test(lower)) {
      return this._executeAction({ type: 'paint', prompt: refImg.paintPrompt });
    }
    if (!imageAnalysis && refImg && /\b(sculpt|build|make)\s+(?:that|this|the|from\s+that)\s*(?:image|picture|photo|one)\b/i.test(lower)) {
      return this._executeAction({ type: 'build', prompt: refImg.paintPrompt, autonomous: false });
    }

    // 0-easel. Portable Easel / Canvas Relocation & Plein-Air Painting ("move your easel over here", "bring your canvas to Gallery 3", "paint what you see")
    //          MUST run BEFORE "come here" so "move your easel over here and paint what you see" never gets hijacked!
    const wantsMoveEasel =
      /\b(easel|canvas)\b/i.test(lower) && /\b(move|bring|carry|take|set\s*up|put|relocate|here|gallery|cabin|matrix|geometry|episodes|wing|rotunda|conservatory|atelier)\b/i.test(lower);
    const wantsPleinAir =
      /\b(paint\s+what\s+you\s+see|draw\s+what\s+you\s+see|sketch\s+what\s+you\s+see|plein[\s-]?air|paint\s+from\s+life|paint\s+this\s+room|paint\s+here)\b/i.test(lower);
    if (wantsMoveEasel || wantsPleinAir) {
      let zoneId = null;
      if (/\b(gallery\s*1|geometry)\b/i.test(lower)) zoneId = 'gallery-1';
      else if (/\b(gallery\s*3|matrix)\b/i.test(lower)) zoneId = 'gallery-3';
      else if (/\b(gallery\s*2|tokens?|rotunda)\b/i.test(lower)) zoneId = 'gallery-2';
      else if (/\bcabin\b/i.test(lower)) zoneId = 'cabin';
      else if (/\bepisodes?\b/i.test(lower)) zoneId = 'episodes';
      else if (/\bconservatory\b/i.test(lower)) zoneId = 'wing-2';
      else if (/\batelier\b/i.test(lower)) zoneId = 'wing-3';
      else if (/\bpavilion\b/i.test(lower)) zoneId = 'wing-4';
      const nearVisitor = !zoneId && (/\b(here|beside\s+me|next\s+to\s+me|with\s+me|this\s+room)\b/i.test(lower) || wantsPleinAir);
      const andPaint = wantsPleinAir || /\b(paint|draw|sketch)\b/i.test(lower);
      return this._executeAction({ type: 'move_easel', zoneId, nearVisitor, andPaint });
    }

    // 0-rearrange. Let Mook rearrange paintings, benches, or plants around the museum!
    if (/\b(rearrange|reorganize|move\s+(?:a|your|the)\s+(?:painting|art|bench|plant|tree)|move\s+stuff\s+around|re[\s-]?hang)\b/i.test(lower)) {
      let zoneId = null;
      if (/\b(gallery\s*1|geometry)\b/i.test(lower)) zoneId = 'gallery-1';
      else if (/\b(gallery\s*3|matrix)\b/i.test(lower)) zoneId = 'gallery-3';
      else if (/\b(gallery\s*2|tokens?)\b/i.test(lower)) zoneId = 'gallery-2';
      return this._executeAction({ type: 'rearrange_art', prompt: text, zoneId });
    }

    // 0-visitor. Direct Visitor-to-Mook interaction ("come here", "walk over", "follow me", "meet me", "open the door")
    if (/\b(come\s+here|walk\s+over|come\s+over|meet\s+me|follow\s+me|over\s+here|come\s+say\s+hi)\b/i.test(lower) && this.visitor) {
      const vp = this.visitor.getPosition();
      const vYaw = this.visitor.currentYaw ?? Math.PI;
      // Stand 1.8m in front of the Visitor facing them cleanly!
      const rawX = vp.x + Math.sin(vYaw) * 1.85;
      const rawZ = vp.z + Math.cos(vYaw) * 1.85;
      const stand = this.museum.resolveCharacterMove(vp.x, vp.z, rawX, rawZ, 0.45);
      const sit = this.getLiveSituation();
      this.mook.setState(3);
      this.mook.moveTo(new THREE.Vector3(stand.x, 0.04, stand.z), new THREE.Vector3(vp.x, 1.5, vp.z), () => {
        this.mook.celebrate(0.8);
      });
      if (this.mush) {
        this.mush.goTo(new THREE.Vector3(stand.x - 1.1, 0.02, stand.z + 0.6), new THREE.Vector3(vp.x, 1.3, vp.z), 'activity');
      }
      this.mook.headBrain?.fireNode('amygdala', 1.15, `Walking over to meet our visitor in ${sit.visitorRoom}!`);
      this.recordAction(`walked over to meet you in ${sit.visitorRoom}`);
      const travelLine = sit.sameRoom
        ? `Walking right over to you here in ${sit.visitorRoom}!`
        : `On my way over from ${sit.mookRoom} to meet you in ${sit.visitorRoom} — the gallery doors will swing open as I head through!`;
      return {
        reply: travelLine,
        actionSummary: `🚶 WALKING TO VISITOR`,
        stateCode: 3,
        mushReply: this.mind ? `Wait up Mook, I wanna say hi too!` : null,
        matched: true,
      };
    }

    if (/\bopen\s+(?:the\s+|that\s+)?doors?\b/i.test(lower) && this.museum?.doorSystem?.doors?.length) {
      const refPos = this.visitor ? this.visitor.getPosition() : this.mook.group.position;
      let nearest = null;
      let bestD = Infinity;
      for (const d of this.museum.doorSystem.doors) {
        const dist = Math.hypot(d.x - refPos.x, d.z - refPos.z);
        if (dist < bestD) {
          bestD = dist;
          nearest = d;
        }
      }
      if (nearest) {
        this.museum.doorSystem.openDoor(nearest, refPos, 8.0);
        const dest = this.museum.doorSystem.resolveDestination(nearest, refPos);
        this.recordAction(`opened the door to ${dest?.label || 'the next gallery'}`);
        return {
          reply: `Swinging the nearest double doors wide open for you (${dest?.label || 'next room'})! Walk right through whenever you're ready.`,
          actionSummary: `🚪 OPENED DOOR → ${(dest?.preset || 'GALLERY').toUpperCase()}`,
          stateCode: 4,
          matched: true,
        };
      }
    }

    // 0a. Direct chat with MUSH (Canon Ruling R09: Mush speaks as Mook's friend!)
    if (/^(?:hey\s+|hi\s+|yo\s+)?mush\b|\bask\s+mush\b|\btalk\s+to\s+mush\b/i.test(lower) && !/\b(move|lock|unlock|set)\s+mush\b/i.test(lower)) {
      if (this.mush) this.mush.celebrate(0.95);
      this.mook.headBrain?.fireNode('heart-crew', 1.0, 'Listening to Mush chat with our visitor!');
      const mushLine = this.mind ? this.mind.getMushBanter('direct_chat') : "Hey! Mush here — keeping Mook terrestrial as usual!";
      return {
        reply: '',
        mushReply: mushLine,
        actionSummary: '🍄 MUSH SPEAKS',
        stateCode: 4,
        matched: true,
      };
    }

    // 0b. Open / Close Mook's 3D GEO_SPLAT Head Brain Cutaway View
    if (/\b(look\s+inside|show\s+(?:me\s+)?(?:your\s+)?brain|open\s+(?:your\s+)?(?:brain|head|mind)|brain\s+view|splat\s+brain|x[\s-]?ray)\b/i.test(lower)) {
      const closing = /\b(close|exit|hide|leave|stop)\b/i.test(lower);
      return this._executeAction({ type: 'brain_view', enable: !closing });
    }

    // 0c. Explicitly Grow / Build on Mook's 3D Splat Brain ("grow your brain", "build a thought about X", "remember X")
    //     (Never hijack "do you remember ...?" / "what do you remember?" — those go to Hippocampal Recall!)
    const isRecallQuestion = /\b(do\s+you\s+remember|can\s+you\s+remember|what\s+do\s+you\s+remember|did\s+you\s+remember)\b/i.test(lower);
    const growMatch = !isRecallQuestion
      ? text.match(
          /(?:grow\s+(?:your\s+)?brain|build\s+(?:a\s+)?(?:thought|memory|neuron|brain\s+node)(?:\s+about|\s+for)?|add\s+(?:a\s+)?(?:thought|memory|neuron)\s*(?:about)?|wire\s+into\s+(?:your\s+)?brain|remember\s+(?:that)?)\s*(.*)/i
        )
      : null;
    if (growMatch) {
      const topic = growMatch[1]?.replace(/^(to\s+your\s+brain|in\s+your\s+head|about)\s*/i, '').trim() || null;
      return this._executeAction({ type: 'grow_brain', topic, source: 'visitor-prompt' });
    }

    // 0d. Calm down / Fidget with Mother's Silver Brooch
    if (/\b(calm\s+down|fidget|brooch|deep\s+breath|breathe|ground\s+yourself|chartreuse|mind\s+noodles?)\b/i.test(lower)) {
      if (/\bmind\s+noodles?\b/i.test(lower) && !/\b(calm|fidget|brooch|breath)\b/i.test(lower)) {
        const ms = this.mind?.getState();
        this.mook.headBrain?.fireNode('mind-noodles', 1.15);
        this.mook.triggerEureka(2.5);
        return {
          reply: `My mind noodles? Helical colored spaghetti — x = cos(t), y = sin(t), z = t — because reading regular facial expressions is weirdly hard for me. Right now I'm reading a ${ms?.lastNoodleRead || 'calm violet-teal helix'}, chartreuse at ${ms?.chartreuse ?? 12}%. Hit B to watch them twist inside my head!`,
          actionSummary: '🌀 MIND NOODLES',
          stateCode: 6,
          matched: true,
        };
      }
      return this._executeAction({ type: 'calm_brooch' });
    }

    // 0e. Explicit Fix-Up / Maintain / Run Museum Brain commands!
    if (/\b(fix\s+up|fix\s+(?:the\s+)?museum|clean|polish|repair|tidy|spruce\s+up|upkeep)\b/i.test(lower)) {
      return this._executeAction({ type: 'fix_up' });
    }
    if (/\b(run\s+(?:the\s+)?museum|let\s+your\s+brain\s+decide|brain\s+step|brain\s+decide|think\s+and\s+act|what\s+should\s+you\s+do)\b/i.test(lower)) {
      return this.runSplatBrainStep({ force: true }) || {
        reply: 'My splat brain is charging up — give me a second to finish my current task!',
        actionSummary: '🧠 BRAIN CHARGING',
        stateCode: 6,
        matched: true,
      };
    }
    if (/\b(museum\s+health|how\s+is\s+the\s+museum|what\s+needs\s+fixing|museum\s+ops|museum\s+report)\b/i.test(lower)) {
      const ops = this.museum.getMuseumOpsStatus(this.curator, this.life, this.workshop);
      const snap = this.mook.headBrain?.getSnapshot();
      this.mook.headBrain?.fireNode('act-talk', 1.1, `Reporting museum health (${ops.museumHealth}%)`);
      return {
        reply: `Museum Ops readout straight from my splat brain: Health ${ops.museumHealth}%! ${ops.dustyCount} pedestal(s) need polishing, ${ops.bareWallSlots} wall bay(s) open for paintings, ${ops.emptyPedestals} empty pedestal(s) ready for statues, and ${ops.decorGaps} decor spot(s) left. (${snap?.totalNodes || 18} live brain nodes active!)`,
        actionSummary: `🏛 HEALTH ${ops.museumHealth}% · ${ops.dustyCount} TO FIX`,
        stateCode: 4,
        matched: true,
      };
    }
    const moveMatch = text.match(
      /(?:move|relocate|put|place|transfer)\s+(.+?)\s+(?:to|into|in)\s+(?:gallery\s*)?([123]|geometry|tokens?|character|matrix)(?:\s+(?:pedestal|slot)\s*([123]))?/i
    );
    if (moveMatch) {
      const exhibitQuery = moveMatch[1].trim();
      const galleryRaw = moveMatch[2].trim();
      const pedIdx = moveMatch[3] ? Number(moveMatch[3]) - 1 : null;
      return this._executeAction({
        type: 'move',
        exhibit: exhibitQuery,
        gallery: galleryRaw,
        pedestalIndex: pedIdx,
      });
    }

    // 2. Unlock exhibit: "unlock otis red whiskers"
    const unlockMatch = text.match(/(?:unlock|release|unfreeze)\s+(?:canon\s+(?:lock\s+(?:on\s+)?)?)?(.+)/i);
    if (unlockMatch) {
      return this._executeAction({ type: 'unlock', exhibit: unlockMatch[1].trim() });
    }

    // 3. Lock exhibit: "lock otis red whiskers"
    const lockMatch = text.match(/(?:canon\s+lock|lock|protect|freeze)\s+(?:canon\s+(?:on\s+)?)?(.+)/i);
    if (lockMatch) {
      return this._executeAction({ type: 'lock', exhibit: lockMatch[1].trim() });
    }

    // 4. Set state code: "set mush state 6"
    const stateMatch = text.match(/set\s+(.+?)\s+(?:to\s+)?(?:state|color)\s+([0-9])/i);
    if (stateMatch) {
      return this._executeAction({
        type: 'set_state',
        exhibit: stateMatch[1].trim(),
        stateCode: Number(stateMatch[2]),
      });
    }

    // 4b. GEO_SPLAT Node Tree commands ("show handles", "show splats", "show hybrid", "set ink edge 0.4")
    const modeMatch = lower.match(/\b(?:show|view|mode)\s+(handles|splats|hybrid)\b/);
    if (modeMatch) {
      const mode = modeMatch[1];
      this.museum.setSplatParams({ renderMode: mode }, this.mook);
      const stats = this.museum.getSplatStats(this.mook);
      this.curator.setMookState(2);
      this.mook.setState(2);
      return {
        reply: `GEO_SPLAT render mode set to "${mode}" (${stats.totalHandles} .geo handle nodes → ${stats.totalSplats.toLocaleString()} splat points).`,
        actionSummary: `GEO_SPLAT → ${mode.toUpperCase()}`,
        stateCode: 2,
        matched: true,
      };
    }

    const inkMatch = lower.match(/(?:ink\s*edge|ink)\s+(?:to\s+)?([0-9]*\.?[0-9]+)/);
    if (inkMatch) {
      const val = Math.max(0, Math.min(0.65, Number(inkMatch[1])));
      this.museum.setSplatParams({ inkEdge: val }, this.mook);
      this.curator.setMookState(6);
      this.mook.setState(6);
      return {
        reply: `Updated GEO_SPLAT camera-facing Ink Edge threshold to ${val.toFixed(2)}.`,
        actionSummary: `INK EDGE → ${val.toFixed(2)}`,
        stateCode: 6,
        matched: true,
      };
    }

    // 4b-art-like. Viewer liking a specific museum painting or sculpture directly in chat ("I love TV Girl", "Like The Red | Blue Chair", "I love the colors on ...")
    if (!text.includes('?') && /\b(like|love|adore|heart|upvote|favorite|thumbs\s+up)\b/i.test(lower)) {
      const mLike = text.match(
        /\b(?:i\s+(?:really\s+)?(?:like|love|adore)|like|love|heart|upvote|thumbs\s+up\s+(?:on|for))\s+(?:the\s+(?:colors?|colours?|shape|proportions?|details?|form|balance|composition)\s+(?:on|of|in)\s+)?(.{3,52})/i
      );
      if (mLike) {
        const rawTarget = mLike[1].replace(/^(?:your|that|this|the)\s+/i, '').replace(/[!.,]+$/, '').trim();
        let targetArt = this.museum?.findArtworkByName?.(rawTarget) || null;
        if (!targetArt && /^(?:last\s+)?(?:painting|canvas|sketch)$/i.test(rawTarget)) {
          const allP = this.museum?.exportMookPaintings?.() || [];
          const latest = allP[allP.length - 1];
          if (latest?.artId) targetArt = this.museum.getArtworkById(latest.artId);
        } else if (!targetArt && /^(?:last\s+)?(?:sculpture|statue|exhibit)$/i.test(rawTarget)) {
          const mookSculpts = (this.curator?.getExhibits?.() || []).filter((e) => e.builtByMook);
          const latestS = mookSculpts[mookSculpts.length - 1];
          if (latestS) targetArt = this.museum?.getArtworkById?.(`exhibit:${latestS.id}`) || null;
        }
        if (targetArt) {
          let tag = null;
          if (/\b(colors?|colours?|palette|pigment)\b/i.test(lower)) tag = 'colors';
          else if (/\b(shape|proportions?|silhouette)\b/i.test(lower)) tag = 'shape';
          else if (/\b(details?|form|texture|intricate)\b/i.test(lower)) tag = 'detail';
          else if (/\b(balance|composition|framing)\b/i.test(lower)) tag = 'balance';

          const curFb = this.mook.headBrain?.getArtworkFeedback?.(targetArt.artId);
          const actionKind = tag && curFb?.likedByMe ? 'tag' : 'toggle-like';
          let fbRes = this.handleArtworkFeedback({
            artId: targetArt.artId,
            title: targetArt.title,
            kind: targetArt.kind,
            artist: targetArt.artist,
            action: actionKind === 'toggle-like' && curFb?.likedByMe && !tag ? 'toggle-like' : actionKind,
            tag: actionKind === 'tag' ? tag : null,
            pos: targetArt.pos,
            styleMeta: targetArt.styleMeta,
          });
          if (tag && actionKind === 'toggle-like') {
            fbRes = this.handleArtworkFeedback({
              artId: targetArt.artId,
              title: targetArt.title,
              kind: targetArt.kind,
              artist: targetArt.artist,
              action: 'tag',
              tag,
              pos: targetArt.pos,
              styleMeta: targetArt.styleMeta,
            }) || fbRes;
          }
          if (fbRes) return fbRes;
        }
      }
    }

    // 4b-extra. Praise / Compliment boost + Style Genome reinforcement + joyful celebration hop!
    const isPraise = detectPraise(text);
    if (isPraise && this.life) {
      this.life.adjustMood('both', 14);
      this.mook.celebrate(1.1);
      if (this.mush) this.mush.celebrate(1.1);
      if (this.craft) this.craft.reinforceLastWork(0.45, 'visitor praise');
      if (this.mook.headBrain?.lastDecision?.motorId) {
        this.mook.headBrain.reinforceMotor(this.mook.headBrain.lastDecision.motorId, 0.14, 'visitor praise');
      }
    }

    // 4b-vision. "what are you looking at / seeing / what sculpture do you see?"
    //            Reads directly from Mook's TRUE 128×96 Eye-Cam + Fovea Sculpture Projection!
    if (/\b(what\s+are\s+you\s+(looking|seeing|thinking|watching)|what\s+do\s+you\s+see|what\s+sculpture|can\s+you\s+see|what'?s\s+on\s+your\s+mind)\b/i.test(lower)) {
      const retina = this.vision ? this.vision.captureArtistRetina() : null;
      const fov = retina?.foveaSubject || null;
      const sit = this.getLiveSituation();
      const colorsList = fov?.paletteNames?.length
        ? fov.paletteNames.slice(0, 3).join(', ')
        : retina?.swatches?.length
          ? retina.swatches.slice(0, 3).map((s) => `${s.name} (${s.pct}%)`).join(', ')
          : 'warm travertine and sunlit sage';
      const visibleSculpts = (retina?.visibleRoomItems || []).filter((it) => it.isSculpture).map((it) => `${it.name} (${it.dist}m)`);
      const visibleList = retina?.visibleRoomItems?.length
        ? retina.visibleRoomItems.slice(0, 3).map((it) => it.name).join(', ')
        : 'the sunlit gallery walls';
      const lightMood = retina?.lightMood || 'warm sunlit gallery light';

      let sightReply;
      if (fov) {
        const shapeDesc = fov.aspectRatio < 0.78 ? 'tall vertical form' : fov.aspectRatio > 1.25 ? 'broad wide silhouette' : 'balanced silhouette';
        const engramRes = this.mook.headBrain?.encodeVisualObservation?.(fov);
        const engramNote = engramRes?.isNew ? ' Just encoded a fresh Visual Engram of it into my Splat Brain!' : ' Strengthened its Visual Engram in my Splat Brain!';
        const otherSculpts = visibleSculpts.length > 1 ? ` Also spotting ${visibleSculpts.slice(1, 3).join(', ')} in my periphery.` : '';
        sightReply = `Right in the center of my eyes (${fov.distance}m away, filling ${fov.retinaPct}% of my retina) is ${fov.subject}! I'm seeing ${colorsList} with a ${shapeDesc} (${Math.round((fov.symmetry || 0.7) * 100)}% symmetry) under ${lightMood}.${engramNote}${otherSculpts} Want me to paint or sculpt it from life?`;
      } else {
        sightReply = `Looking across ${sit.mookRoom}, my eyes see ${visibleList} — dominant pigments are ${colorsList} under ${lightMood}. Tell me "look at TV Girl" or "look at The Red | Blue Chair" and I'll study it straight into my Splat Brain!`;
      }

      this.mook.headBrain?.fireNode('visual-v1', 1.25);
      this.mook.headBrain?.triggerInnerVoice(
        fov
          ? `Fovea locked on ${fov.subject} (${fov.distance}m, ${fov.retinaPct}% retina): ${colorsList} under ${lightMood} — streaming pixels into my occipital V1 splats!`
          : `Sampling real light in ${sit.mookRoom}: ${colorsList} under ${lightMood}.`,
        'EYE-CAM → V1 SPLAT BRAIN',
        7.5
      );
      this.mook.setState(retina?.swatches?.[0]?.code ?? 6);
      return {
        reply: sightReply,
        actionSummary: `👁 EYE-CAM → ${(fov?.subject || sit.mookRoom).slice(0, 18).toUpperCase()}`,
        stateCode: retina?.swatches?.[0]?.code ?? 6,
        matched: true,
      };
    }

    // 4b-study-sculpture. "look at <sculpture>" / "study <sculpture>" — walk right up, look with real 128×96 eyes & encode Visual Engram!
    const studyMatch = text.match(/\b(?:look\s+at|study|observe|examine|check\s+out)\s+(?:the\s+)?(.+)/i);
    if (studyMatch) {
      const targetQuery = studyMatch[1].replace(/[?!.]+$/, '').trim();
      const exMatch = this.curator.findExhibit(targetQuery);
      const origMatch = (this.museum.originalSculptures || []).find(
        (sc) => sc.title.toLowerCase().includes(targetQuery.toLowerCase()) || targetQuery.toLowerCase().includes(sc.title.toLowerCase().split(' ')[0])
      );
      if (exMatch || origMatch) {
        let standPos;
        let lookAt;
        let subjectName;
        if (exMatch) {
          const p = this.museum.getExhibitInspectPositions(exMatch);
          standPos = p.mookPos;
          lookAt = p.lookAt;
          subjectName = exMatch.name;
        } else {
          standPos = new THREE.Vector3(origMatch.x, 0.04, origMatch.z + (origMatch.z > 3.5 ? -2.0 : 2.1));
          lookAt = new THREE.Vector3(origMatch.x, origMatch.y, origMatch.z);
          subjectName = origMatch.title;
        }
        this.mook.setState(6);
        this.mook.moveTo(standPos, lookAt, () => {
          const ret = this.vision?.captureArtistRetina?.();
          if (ret?.foveaSubject) {
            this.mook.headBrain?.encodeVisualObservation?.(ret.foveaSubject);
            this.mook.headBrain?.triggerInnerVoice(
              `Studying ${ret.foveaSubject.subject} up close! Seeing ${ret.foveaSubject.paletteNames.slice(0, 3).join(', ')} — saved its exact silhouette & colors in my Splat Brain!`,
              'V1 → HIPPOCAMPUS · VISUAL ENGRAM',
              7.5
            );
          }
          this.mook.celebrate(0.5);
        });
        return {
          reply: `Walking right over to study ${subjectName} with my real eyes! Once I lock onto it, I'll encode its exact colors and silhouette into my Splat Brain so I can paint or sculpt it better.`,
          actionSummary: `👁 STUDYING → ${subjectName.slice(0, 18).toUpperCase()}`,
          stateCode: 6,
          matched: true,
        };
      }
    }

    // 4b-coach. Direct Art Coaching in Chat (just like teaching math!) — e.g. "work on proportions", "match colors closer", "add more detail"
    if (/\b(work\s+on|focus\s+on|improve|practice|tighten|better|closer|sharper|more)\b/i.test(lower) && /\b(colors?|colours?|pigments?|proportions?|shapes?|silhouettes?|details?|forms?|depths?|balance|compositions?|painting|sculpting)\b/i.test(lower) && !/\bpractice\s+(?:sketch(?:ing)?|draw(?:ing)?|paint(?:ing)?|sculpt(?:ing)?)\s+\w+/i.test(lower)) {
      const coached = this.mook.headBrain?.coachArtSkill?.(text);
      if (coached) {
        if (this.craft) this.craft.syncFromBrainMastery(coached.mastery);
        return {
          reply: `Got it! Wired that coaching straight into my Splat Brain's Art Cortex: boosted ${coached.summary} (Unified Art Lv.${coached.mastery.artLevel} · ${coached.mastery.overallMasteryPct}% mastery). Ask me to paint or sculpt what I see and watch it improve!`,
          actionSummary: `🧠 ART COACHED → LV.${coached.mastery.artLevel}`,
          stateCode: 5,
          matched: true,
        };
      }
    }

    // 4b-sculpt-sight. "sculpt what you see" / "sculpt from life" (100% parity with "paint what you see"!)
    if (/\b(sculpt|carve|build)\s+(?:what\s+you\s+see|from\s+life|that\s+sculpture|this\s+sculpture|what'?s\s+in\s+front)\b/i.test(lower)) {
      const ret = this.vision ? this.vision.captureArtistRetina() : null;
      const subj = ret?.foveaSubject?.subject || 'Observational Sculpture Study';
      return this._executeAction({ type: 'build', prompt: subj, fromSight: true, autonomous: false });
    }

    // 4b-practice. Free Practice / Exploration Sketch ("practice", "practice sketch", "sketch a cabin")
    if (/\b(practice|sketch(?:ing)?|doodl(?:e|ing)|experiment|study(?:ing)?)\b/i.test(lower) && !/\b(sculpt(?:ing|ure)?|statue|wall|walls|about|what|why|how|tell|do\s+you)\b/i.test(lower)) {
      const m = text.match(/\b(?:practice\s+sketch(?:ing)?|practice\s+draw(?:ing)?|practice|sketch(?:ing)?|doodl(?:e|ing)|study(?:ing)?)\b\s+(.+)/i);
      const subj = m ? m[1].replace(/^(a|an|the|some|something)\s*/i, '').trim() : null;
      return this._executeAction({ type: 'paint', prompt: subj && !/^sketch(?:ing)?$/i.test(subj) ? subj : null, practice: true });
    }

    // 4b-renovate. Edit / Renovate museum building ("edit building", "renovate", "change floor", "add bench", "add plant")
    if (/\b(renovate|edit\s+(?:the\s+)?building|remodel|change\s+(?:the\s+)?floor|add\s+a?\s*(?:bench|plant|tree|decor)|change\s+(?:the\s+)?(?:trim|skylight|lighting))\b/i.test(lower)) {
      return this._executeAction({ type: 'edit_building', prompt: text });
    }

    // 4b-expand. Expand museum / build a new room ("expand museum", "build a new room", "add a wing")
    if (/\b(expand|new\s+room|build\s+a?\s*room|new\s+wing|add\s+a?\s*wing|add\s+a?\s*room)\b/i.test(lower)) {
      return this._executeAction({ type: 'expand_museum' });
    }

    // 4b-walls. Paint museum walls ("paint the walls sage", "change wall color", "paint walls whatever you want")
    if (/\b(wall|walls)\b/i.test(lower) && /\b(paint|color|colour|repaint|change|pick|choose|make)\b/i.test(lower)) {
      const requested = matchWallColorFromText(text);
      return this._executeAction({ type: 'paint_walls', color: requested });
    }

    // 4b-halo. Play HALO card game ("play halo", "play halo with me", "challenge mook", "halo table")
    if (/\b(play\s+halo|play\s+a?\s*game|play\s+cards|halo\s+station|halo\s+table|challenge\s+mook|play\s+me\s+in\s+halo)\b/i.test(lower)) {
      const vsVisitor = /\b(with\s+me|against\s+me|vs\s+me|challenge|play\s+me)\b/i.test(lower);
      return this._executeAction({ type: 'play_halo', vsVisitor, openPanel: true });
    }

    // 4b-self-goal. Direct trigger for Mook's Self-Driven Goal or Revisiting an Old Question (#1 & #3)
    if (/\b(fill\s+a?\s*goal|pick\s+a?\s*goal|check\s+your\s+goals|revisit\s+.*question|old\s+question)\b/i.test(lower)) {
      return this.runSelfDrivenGoalStep();
    }

    // 4b-treat. Cozy snacks / tea / coffee / strawberry Pop-Tarts gift for Mook & Mush!
    if (/\b(pop[\s-]?tarts?|bring\s+.*(tea|coffee|snack|treat)|have\s+some\s+(tea|coffee|snack)|here'?s\s+.*(tea|coffee|snack|treat)|cup\s+of\s+(tea|coffee))\b/i.test(lower)) {
      return this._executeAction({ type: 'comfort_treat' });
    }

    // 4b-sleep. Proper Dreaming, Sensory Gate Sleep & Wake-Up ("go to sleep", "dream", "rest your eyes", "wake up", "paint your dream")
    if (/\b(wake\s*up|good\s*morning|rise\s+and\s+shine|open\s+your\s+eyes)\b/i.test(lower)) {
      return this.wakeFromDream({ early: true });
    }
    if (/\b(go\s+to\s+sleep|sleep|dream|dreaming|bedtime|rest\s+your\s+eyes|close\s+your\s+eyes|consolidate\s+(?:your\s+)?splats|take\s+a\s+nap|nap|good\s*night|tuck\s+.*in)\b/i.test(lower)) {
      return this.startDreamSleep({ moveCamera: true });
    }
    if (/\b(paint|draw|sculpt)\s+(?:your\s+|that\s+)?dream\b/i.test(lower)) {
      const seed = this.mook?.headBrain?.state?.pendingDreamArtSeed || this.mook?.headBrain?.state?.dreamJournal?.slice(-1)[0]?.artSeed || 'Dream of Furud Binary Suns';
      if (this.mook?.headBrain?.state) this.mook.headBrain.state.pendingDreamArtSeed = null;
      const isSculpt = /\bsculpt\b/i.test(lower);
      return this._executeAction(isSculpt ? { type: 'build', prompt: `${seed} Sculpture` } : { type: 'paint', prompt: seed, fromSight: false });
    }

    // 4b-cabin. Visit Cozy Living Cabin ("go to cabin", "go home", "cabin", "take a break", "relax", "hearth")
    if (/\b(cabin|go\s+home|living\s+room|bedroom|take\s+a\s+break|relax|hearth|study\s+desk)\b/i.test(lower)) {
      return this._executeAction({ type: 'visit_cabin', moveCamera: true });
    }

    // 4c. Workshop Painting (only when user gives an imperative paint/draw command, not conversational "why do you like painting?")
    const isConversationalPaintQ = /\b(why|do\s+you|how\s+do|tell\s+me|what\s+do\s+you\s+think|love\s+painting|like\s+painting)\b/i.test(lower);
    const paintMatch = !isConversationalPaintQ ? text.match(/^(?:please\s+|can\s+you\s+|go\s+)?(?:paint|draw|sketch)\s+(.+)/i) : null;
    if (paintMatch || (!isConversationalPaintQ && /^(?:please\s+)?(?:paint|painting|draw)\b/i.test(lower))) {
      const prompt = paintMatch ? paintMatch[1].trim() : 'Sunlit Rainbowbrain Study';
      return this._executeAction({ type: 'paint', prompt });
    }

    // 4d. Visit Workshop ("go to workshop", "show workshop")
    if (/\b(workshop|studio|turntable|workbench)\b/i.test(lower) && !/\b(build|sculpt|create|make)\b/i.test(lower)) {
      if (this.workshop) {
        const wp = this.workshop.getMookWorkPositions();
        this.mook.setState(5);
        this.mook.moveTo(wp.sculptStand, wp.sculptLook);
        this.museum.setCameraPreset('workshop');
        const st = this.workshop.getState();
        return {
          reply: `Welcome to my Workshop! I have ${st.points} Studio Points ready (${SCULPT_COST} pts to sculpt a statue, ${PAINT_COST} pts to paint a canvas). Every message you send me gifts more points!`,
          actionSummary: `WORKSHOP · ${st.points} PTS`,
          stateCode: 5,
          matched: true,
        };
      }
    }

    // 4e. Build / Sculpt new .geo handle statue ("sculpt a golden owl statue", "build a statue", "build on your own")
    if (/\b(build\s+on\s+your\s+own|auto[\s-]?build\s+now|invent\s+something|create\s+something\s+on\s+your\s+own|surprise\s+me|sculpt\s+something)\b/i.test(lower)) {
      return this._executeAction({ type: 'build', autonomous: true });
    }

    const isConversationalBuildQ = /\b(why|what\s+did|what\s+do|do\s+you\s+like|how\s+do\s+you|tell\s+me)\b/i.test(lower);
    const buildMatch = !isConversationalBuildQ
      ? text.match(/^(?:please\s+|can\s+you\s+|go\s+|practice\s+)?(?:build|create|construct|make|sculpt(?:ing)?|carve|spawn|generate)\s+(.+?)(?:\s+(?:in|for|at)\s+(?:gallery\s*)?([123]|geometry|tokens?|character|matrix))?$/i)
      : null;
    if (buildMatch && !/\b(stewardship|pass|matrix\s+pulse|thought|memory|neuron|brain)\b/i.test(buildMatch[1])) {
      const prompt = buildMatch[1].trim();
      const gallery = buildMatch[2]?.trim() || null;
      const splatConstruction = /\b(?:splat\s+construction|freeform\s+splats)\b/i.test(prompt)
        ? (/\blayered|compact\b/i.test(prompt) ? 'layered' : 'open')
        : null;
      return this._executeAction({ type: 'build', prompt, gallery, autonomous: false, splatConstruction });
    }

    // 4d. GitHub Museum awareness & live portal ("can you see my github museum?", "open my github museum")
    if (/\b(open|enter|launch|visit|load)\b.*\b(github|geov|council|live)\b.*\b(museum|site|portal)\b/i.test(lower) || /\bopen\s+my\s+museum\b/i.test(lower)) {
      this.onOpenPortal();
      this.curator.setMookState(6);
      this.mook.setState(6);
      return {
        reply: `Opening your live GeoV Museum (${GITHUB_MUSEUM_CATALOG.url}) in the portal window now.`,
        actionSummary: 'PORTAL → GEOV MUSEUM',
        stateCode: 6,
        matched: true,
      };
    }

    if (/\b(github|geov|council|sfdimarco|my\s+museum|my\s+site)\b/i.test(lower)) {
      this.curator.setMookState(4);
      this.mook.setState(4);
      const reply = this.githubMuseum
        ? this.githubMuseum.getSummary()
        : `Linked to ${GITHUB_MUSEUM_CATALOG.url} (${GITHUB_MUSEUM_CATALOG.pieces.length} GeoV paintings across 4 galleries).`;
      return {
        reply,
        actionSummary: 'GITHUB MUSEUM LINK',
        stateCode: 4,
        matched: true,
      };
    }

    // 5. Stewardship / Maintenance pass
    if (/\b(stewardship|maintain|maintenance|patrol|audit|check\s+exhibits)\b/i.test(lower)) {
      return this._executeAction({ type: 'stewardship' });
    }

    // 6. Matrix pulse / boost
    const pulseMatch = text.match(/\b(?:pulse|boost|couple|excite|resonance|matrix)\b(?:\s+(.+))?/i);
    if (/\b(pulse|boost|couple|excite|resonance)\b/i.test(lower)) {
      const target = pulseMatch?.[1]?.replace(/\b(the|matrix|weight|weights|node)\b/gi, '').trim();
      return this._executeAction({ type: 'pulse_matrix', exhibit: target || null });
    }

    // 6b. Season 1 Episode Exhibitions (Ep. 1–17)
    const watchEpMatch = lower.match(/\b(?:watch|play|screen)\s+(?:episode|ep\.?)\s*(\d{1,2})\b/);
    if (watchEpMatch) {
      const ep = getEpisodeByNumber(Number(watchEpMatch[1]));
      if (ep) {
        this.onWatchEpisode(ep.ep);
        this.curator.setMookState(ep.stateCode);
        this.mook.setState(ep.stateCode);
        return {
          reply: `Opening screening for Episode ${ep.ep}: "${ep.title}" (${ep.subtitle}). ${ep.mookQuote}`,
          actionSummary: `WATCH EP. ${ep.ep}`,
          stateCode: ep.stateCode,
          matched: true,
        };
      }
    }

    const visitEpMatch = lower.match(/\b(?:episode|ep\.?)\s*(\d{1,2})\b/);
    if (visitEpMatch) {
      const ep = getEpisodeByNumber(Number(visitEpMatch[1]));
      if (ep) {
        this.onVisitEpisode(ep.ep);
        this.curator.setMookState(ep.stateCode);
        this.mook.setState(ep.stateCode);
        return {
          reply: `Welcome to Exhibition Bay ${ep.ep}: "${ep.title}" (${ep.subtitle}). ${ep.mookQuote}`,
          actionSummary: `EP. ${ep.ep} · ${ep.title}`,
          stateCode: ep.stateCode,
          matched: true,
        };
      }
    }

    const epByTitle = EPISODES_1_17.find(
      (ep) => lower.includes(ep.title.toLowerCase()) || (ep.title.length > 5 && lower.includes(ep.title.toLowerCase().replace(/^the\s+/, '')))
    );
    if (epByTitle && !/\b(build|create|sculpt|move|lock|unlock)\b/.test(lower)) {
      if (/\b(watch|play|screen)\b/.test(lower)) {
        this.onWatchEpisode(epByTitle.ep);
      } else {
        this.onVisitEpisode(epByTitle.ep);
      }
      this.curator.setMookState(epByTitle.stateCode);
      this.mook.setState(epByTitle.stateCode);
      return {
        reply: `Episode ${epByTitle.ep}: "${epByTitle.title}" — ${epByTitle.mookQuote}`,
        actionSummary: `EP. ${epByTitle.ep} · ${epByTitle.title}`,
        stateCode: epByTitle.stateCode,
        matched: true,
      };
    }

    if (/\b(episodes?|season\s*1|north\s+wing|episode\s+wing|exhibition\s+wing)\b/i.test(lower)) {
      this.museum.setCameraPreset('episodes');
      this.curator.setMookState(6);
      this.mook.setState(6);
      return {
        reply:
          'Entering the Season 1 Episode Pavilion! All 17 episodes (Downhill through The Cloud Sheep) have bespoke GEO_SPLAT artifacts, HD frames, and screening plaques. Say "Episode 11" or click any bay!',
        actionSummary: 'SEASON 1 WING (EP. 1–17)',
        stateCode: 6,
        matched: true,
      };
    }

    // 7. Go to / Inspect Gallery
    const galMatch = text.match(/(?:go\s+to|visit|show|inspect|enter|explain|view)\s+(?:the\s+)?gallery\s*([123])/i);
    if (galMatch) {
      return this._executeAction({ type: 'inspect_gallery', gallery: galMatch[1] });
    }

    // 8. Inspect an exhibit explicitly (never hijack questions like "what color is Lo?" away from MookLanguageCortex!)
    const isQuestion =
      text.includes('?') ||
      /^\s*(what|who|why|how|when|where|is|are|do|does|did|can|tell\s+me)\b/i.test(lower);
    const wantsInspect =
      /\b(inspect|show\s+me|go\s+to|visit|walk\s+to|check\s+out|pedestal|exhibit)\b/i.test(lower) ||
      (!isQuestion && text.split(/\s+/).length <= 3);
    const knownExhibit = wantsInspect
      ? this.curator.getExhibits().find((ex) => {
          const escName = ex.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const escId = ex.id.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(`\\b${escName}\\b`, 'i').test(lower) || new RegExp(`\\b${escId}\\b`, 'i').test(lower);
        })
      : null;
    if (knownExhibit) {
      return this._executeAction({ type: 'inspect_exhibit', exhibit: knownExhibit.id });
    }

    // 9. Status / List exhibits
    if (/\b(status|list|manifest|inventory|exhibits|galleries|overview)\b/i.test(lower)) {
      const exhibits = this.curator.getExhibits();
      const lockedCount = exhibits.filter((e) => e.locked).length;
      const snap = this.mook.headBrain?.getSnapshot();
      const summary = exhibits
        .map((e) => `${e.locked ? '🎬 ' : ''}${e.name} (${this.curator.getGallery(e.galleryId)?.shortName})`)
        .join(', ');
      this.curator.setMookState(4);
      this.mook.setState(4);
      return {
        reply: `Quick museum roll call from Mook the Magnificent! ${exhibits.length} pieces on pedestals (${lockedCount} Canon-Locked 🎬): ${summary}. Plus ${snap?.totalNodes || 10} live GEO_SPLAT neurons (${snap?.splatCount?.toLocaleString() || '3,000'} splats) humming inside my skull!`,
        actionSummary: 'MUSEUM ROLL CALL',
        stateCode: 4,
        matched: true,
      };
    }

    // 10. Offering to help Mook (warm, grounded live museum needs!) vs explicit command list ("commands")
    if (/\b(how\s+can\s+i\s+help|can\s+i\s+help|need\s+any\s+help|want\s+(?:some\s+)?help|what\s+do\s+you\s+need|anything\s+i\s+can\s+do|help\s+you)\b/i.test(lower)) {
      const ops = this.museum.getMuseumOpsStatus(this.curator, this.life, this.workshop);
      const sit = this.getLiveSituation();
      const tasks = [];
      if (ops.dustyCount > 0 && ops.nextDustyTarget) {
        tasks.push(`${ops.nextDustyTarget.exhibitName} has an amber upkeep ring (${ops.dustyCount} ${ops.dustyCount === 1 ? 'pedestal needs' : 'pedestals need'} polishing — say "fix up" if you want me to shine them)`);
      }
      if (ops.bareWallSlots > 0) {
        tasks.push(`we still have ${ops.bareWallSlots} open wall bay${ops.bareWallSlots === 1 ? '' : 's'} — drop a reference photo with 📷 or tell me "move your easel to Gallery 3 and paint what you see"`);
      }
      if (ops.canExpand) {
        tasks.push(`we have enough Studio Points to build a brand-new expansion wing!`);
      }
      const needLine = tasks.length
        ? `Right now in ${sit.mookRoom}, ${tasks.slice(0, 2).join(', and ')}.`
        : `Everything's shining at ${ops.museumHealth}% health! You can drop an image with 📷 to inspire a new painting, teach my brain something new, or have me carry my easel into another gallery!`;
      this.curator.setMookState(3);
      this.mook.setState(3);
      return {
        reply: `Aw, thanks for asking! ${needLine} Every chat also boosts our mood & Studio Points.`,
        actionSummary: `🤝 MUSEUM NEEDS · ${ops.museumHealth}% HEALTH`,
        stateCode: 3,
        mushReply: this.mind ? `Honestly, just hanging out and tossing Mook fresh art ideas keeps him super inspired!` : null,
        matched: true,
      };
    }

    if (/^(?:help|commands|what\s+can\s+you\s+do)[?.!]*$/i.test(lower.trim())) {
      this.curator.setMookState(0);
      this.mook.setState(0);
      return {
        reply:
          'Try asking me what I see, saying "Move your easel to Gallery 3 and paint what you see", "Rearrange a painting", "Come here", "Fix up", "Open your brain" (B), or dropping any image into chat with 📷!',
        actionSummary: 'HELP',
        stateCode: 0,
        matched: true,
      };
    }

    // Praise-only response (mood, style genome & Hebbian weights already boosted above!)
    if (isPraise && text.split(/\s+/).length <= 8 && !text.includes('?')) {
      const st = this.life ? this.life.getState() : { mookMood: 85, mushMood: 85 };
      this.curator.setMookState(3);
      this.mook.setState(3);
      if (this.mook.headBrain) {
        this.mook.headBrain.fireNode('amygdala', 1.2, 'Visitor praise warmed my mind noodles!');
        this.mook.headBrain.triggerInnerVoice('Whoa, they actually liked it! Amygdala glowing warm gold — reinforcing those synapses right now!', "BROCA ↔ AMYGDALA · PRAISE", 6.5);
        this.mook.triggerEureka(1.6);
      }
      return {
        reply: `Whoa—thanks!! My mind noodles just went full warm lavender-gold, and my brain just strengthened the exact synapses that made that happen (Mook ${st.mookMood}%, Mush ${st.mushMood}%).`,
        actionSummary: `♥ PRAISED (+14 MOOD · HEBBIAN LEARNED)`,
        stateCode: 3,
        mushReply: this.mind && Math.random() < 0.55 ? `See Mook? Told you people dig your weird splat art!` : null,
        matched: true,
      };
    }

    // Absorb any artistic style preference hints silently into Craft Style Genome, then respond via Mook's Human-Analog Language Cortex!
    const learned = this.craft ? this.craft.learnFromVisitorInput(text) : null;
    if (this.language) {
      const conv = this.language.converse(text, this.getBrainSensors(), this.getLiveSituation(), imageAnalysis);
      if (conv.needsQuest) {
        this._launchKnowledgeQuest(conv.needsQuest);
      }
      if (learned && conv.reply) {
        conv.reply = `${conv.reply} (Also saved "${learned.learnedSummary}" into my Sketchbook weights!)`;
      }
      if (conv.topicTag === 'greeting') {
        this.mook.startWave(1.6);
        this.mush?.greetVisitor?.(1.3);
      }
      this.curator.setMookState(conv.stateCode ?? 6);
      this.mook.setState(conv.stateCode ?? 6);
      return conv;
    }

    // Fallback if language cortex not attached
    this.curator.setMookState(0);
    this.mook.setState(0);
    return {
      reply: `Heard you loud and clear — reading a ${noodle?.read || 'curious teal mind noodle'} off "${text.slice(0, 48)}". Tell me to "Paint", "Sculpt", "Fix up", "Play HALO", or say "Hey Mush!" anytime!`,
      actionSummary: '🌀 MIND NOODLE READ',
      stateCode: 0,
      mushReply: this.mind && Math.random() < 0.35 ? this.mind.getMushBanter('direct_chat') : null,
      matched: false,
    };
  }

  /**
   * Collects live physical museum & body sensors fed into Mook's 3D Splat Brain every frame.
   */
  getBrainSensors() {
    const ops = this.museum.getMuseumOpsStatus(this.curator, this.life, this.workshop);
    const lifeSt = this.life ? this.life.getState() : { mookEnergy: 80, mookMood: 80, mushMood: 80 };
    const mindSt = this.mind ? this.mind.getState() : { chartreuse: 10 };
    const visSt = this.vision ? this.vision.getState() : { targetKind: 'room', targetName: '', dwellSeconds: 0 };
    const pts = this.workshop ? this.workshop.getState().points : 0;
    const gazeLobeId = this.mook?.headBrain ? this.mook.headBrain.classifyLobe(visSt.targetName) : 'mind-noodles';

    return {
      ...ops,
      mookEnergy: lifeSt.mookEnergy,
      mookMood: lifeSt.mookMood,
      mushMood: lifeSt.mushMood,
      chartreuse: mindSt.chartreuse,
      points: pts,
      gazeKind: visSt.targetKind,
      gazeName: visSt.targetName,
      observedSubject: this.vision?.artistSight?.foveaSubject ?? null,
      gazeDwellSec: visSt.dwellSeconds || 0,
      gazeLobeId,
      visualFatigue: visSt.visualFatigue ?? 0,
      isSleeping: Boolean(visSt.isSleeping || this.sleepCycle?.active),
    };
  }

  /**
   * #2 SELF-GUIDED KNOWLEDGE QUESTS:
   * Instead of stopping at "not in memory yet", Mook walks to the exhibit plaque or asks Mush's
   * Splat Brain, verifies the fact with his eyes/ears, and wires it into his permanent vault himself!
   */
  _launchKnowledgeQuest(quest) {
    if (!quest || !this.mook?.headBrain) return;

    if (quest.kind === 'plaque') {
      const completePlaqueQuest = () => {
        if (quest._done) return;
        quest._done = true;
        this.mook.headBrain.buildThoughtNode({
          title: quest.fact,
          detail: `Self-discovered on a museum quest by checking the [${quest.digit}]${quest.exhibit ? ` "${quest.exhibit.name}"` : ''} plaque with Visual V1!`,
          parentLobeId: 'visual-v1',
          secondLinkId: 'hippocampus',
          synCode: quest.digit,
          source: 'quest',
        });
        this.mook.headBrain.fireNode('visual-v1', 1.3);
        this.mook.headBrain.triggerInnerVoice(
          `Quest complete! Read [${quest.digit}] ${quest.answer.toUpperCase()} right off the plaque and locked "${quest.fact}" into my permanent Hippocampus vault!`,
          'VISUAL V1 ↔ HIPPOCAMPUS · QUEST SOLVED',
          7.5
        );
        this.mook.celebrate(0.95);
        this.mook.triggerEureka(2.0);
        this.onAsyncMookReply({
          reply: `${quest.answer}! Quest complete — I walked over to the [${quest.digit}]${quest.exhibit ? ` "${quest.exhibit.name}"` : ''} plaque, saw [${quest.digit}] ${quest.answer.toUpperCase()} with my own eyes, and wired "${quest.fact}" into my permanent Splat Brain vault myself!`,
          actionSummary: `🧭 QUEST WIRED → ${quest.fact.toUpperCase()}`,
          stateCode: quest.digit,
        });
      };

      if (quest.exhibit) {
        const pos = this.museum.getExhibitInspectPositions(quest.exhibit);
        this.mook.setState(quest.digit);
        this.mook.moveTo(pos.mookPos, pos.lookAt, completePlaqueQuest);
        setTimeout(completePlaqueQuest, 4500);
      } else {
        setTimeout(completePlaqueQuest, 1100);
      }
      return;
    }

    if (quest.kind === 'ask-mush') {
      const completeMushQuest = () => {
        if (quest._done) return;
        quest._done = true;
        this.mook.headBrain.buildThoughtNode({
          title: quest.fact,
          detail: `Learned from Mush's Mycelial Splat Brain: "${quest.answer}"`,
          parentLobeId: 'wernicke',
          secondLinkId: 'hippocampus',
          synCode: 4,
          source: 'quest',
        });
        this.mook.headBrain.triggerInnerVoice(
          `Mush came through! Wired "${quest.fact}" straight from Mush's cap into my permanent Hippocampus vault!`,
          'MUSH → MOOK · QUEST SOLVED',
          7.0
        );
        this.mook.triggerEureka(1.8);
        this.onAsyncMookReply({
          reply: `Aha — thanks Mush! I just locked "${quest.fact}" into my own permanent Splat Brain vault so I'll know it myself next time!`,
          actionSummary: `🍄→🧠 WIRED FROM MUSH`,
          stateCode: 4,
        });
      };

      if (this.mush) {
        const mp = this.mush.group.position;
        this.mook.lookAt(mp);
      }
      setTimeout(completeMushQuest, 950);
    }
  }

  /**
   * #1 SELF-DRIVEN MUSEUM GOALS & #3 COMING BACK TO OLD QUESTIONS:
   * Mook reads his real Museum Health / Bare Walls / Open Plinths / Pending Questions and autonomously
   * selects a real gap to fill or revisits an old visitor question to create something for it!
   */
  runSelfDrivenGoalStep(sensors = null) {
    const s = sensors || this.getBrainSensors();
    const hb = this.mook?.headBrain;
    if (!hb) return null;

    // 1. Check for an old unanswered visitor question to come back to (#3) — works even when walls/plinths are full!
    const openQs = hb.getPendingOpenQuestions?.() || [];
    if (openQs.length > 0) {
      const q = openQs[0];
      const makeSculpt = (s.emptyPedestals || 0) > 0 && ((s.bareWallSlots || 0) === 0 || Math.random() < 0.45);
      // Self-fund Mook's own curatorial initiative if Studio Points are low so he isn't stuck waiting for tips
      if (this.workshop && s.points < (makeSculpt ? SCULPT_COST : PAINT_COST)) {
        this.workshop.awardPoints(makeSculpt ? SCULPT_COST : PAINT_COST, 'curatorial self-initiative');
      }
      hb.activeGoalSummary = `Revisit "${q.topic}" → ${makeSculpt ? 'Sculpt' : 'Paint'}`;
      const res = makeSculpt
        ? this._executeAction({ type: 'build', prompt: `${q.topic} Sculpture`, autonomous: false })
        : this._executeAction({ type: 'paint', prompt: q.topic, practice: false, fromSight: false });
      hb.resolveOpenQuestion(q.id, `Created ${makeSculpt ? 'sculpture' : 'painting'} inspired by "${q.topic}"`, q.topic);
      hb.buildThoughtNode({
        title: `Made for: ${q.topic}`.slice(0, 38),
        detail: `Came back to visitor's old question "${q.question}" and created a ${makeSculpt ? '3D sculpture' : 'wall painting'} for it!`,
        parentLobeId: 'atelier-r',
        secondLinkId: 'hippocampus',
        source: 'question-art',
      });
      if (res) {
        res.reply = `Hey — earlier you asked about "${q.topic}", so I made this for it! ${res.reply}`;
        res.actionSummary = `💡 REVISITED QUESTION → ${q.topic.slice(0, 18).toUpperCase()}`;
      }
      return res;
    }

    // 2. Dusty pedestals hurting Museum Health -> go polish!
    if ((s.dustyCount || 0) > 0 && (s.museumHealth ?? 100) < 88) {
      hb.activeGoalSummary = `Boost Museum Health (${s.museumHealth}% · ${s.dustyCount} dusty)`;
      const res = this._executeAction({ type: 'fix_up' });
      if (res?.reply) {
        res.reply = `Noticed Museum Health dipped to ${s.museumHealth}% (${s.dustyCount} dusty) — heading over on my own! ${res.reply}`;
      }
      return res;
    }

    // 3. Bare walls -> paint and hang an original piece to fill a bare bay!
    if ((s.bareWallSlots || 0) > 0 && ((s.emptyPedestals || 0) === 0 || Math.random() < 0.55)) {
      if (this.workshop && s.points < PAINT_COST) {
        this.workshop.awardPoints(PAINT_COST, 'curatorial wall-fill grant');
      }
      hb.activeGoalSummary = `Fill bare wall (${s.bareWallSlots} open)`;
      const topMem = hb.pickInspiringMemory()?.title || this.vision?.getState()?.promptHint || 'Komorebi Sunlight Study';
      const res = this._executeAction({ type: 'paint', prompt: topMem, practice: false, fromSight: true });
      if (res?.reply) {
        res.reply = `Spotted ${s.bareWallSlots} bare wall bay${s.bareWallSlots === 1 ? '' : 's'} (Health ${s.museumHealth}%) — painting a canvas on my own to fill one! ${res.reply}`;
      }
      return res;
    }

    // 4. Open plinths -> sculpt a new .geo statue to fill an empty pedestal!
    if ((s.emptyPedestals || 0) > 0) {
      if (this.workshop && s.points < SCULPT_COST) {
        this.workshop.awardPoints(SCULPT_COST, 'curatorial plinth-fill grant');
      }
      hb.activeGoalSummary = `Fill open plinth (${s.emptyPedestals} open)`;
      const topMem = hb.pickInspiringMemory()?.title || null;
      const sculptPrompt = topMem ? (/\b(statue|sculpture|bust|monument)\b/i.test(topMem) ? topMem : `${topMem} Statue`) : null;
      const res = this._executeAction({ type: 'build', prompt: sculptPrompt, autonomous: !sculptPrompt });
      if (res?.reply) {
        res.reply = `Noticed ${s.emptyPedestals} open plinth${s.emptyPedestals === 1 ? '' : 's'} waiting in the galleries — sculpting a new piece on my own! ${res.reply}`;
      }
      return res;
    }

    // 5. All full & clean -> challenge Mush to a real-time HALO match!
    hb.activeGoalSummary = 'Play real-time HALO vs Mush';
    return this._executeAction({ type: 'play_halo', vsVisitor: false, openPanel: false });
  }

  /**
   * Executes a real Motor Output neuron fired from inside Mook's 3D GEO_SPLAT head brain!
   */
  executeMotorDecision(decision, sensors = null) {
    if (!decision?.motorId) return null;
    const s = sensors || this.getBrainSensors();
    const hb = this.mook?.headBrain;
    const openQs = hb?.getPendingOpenQuestions?.() || [];
    const memTopic = decision.topMemory?.title || null;
    let res = null;

    switch (decision.motorId) {
      case 'act-fix':
        if (hb) hb.activeGoalSummary = `Polish dusty plinth (${s.dustyCount || 0} left)`;
        res = this._executeAction({ type: 'fix_up' });
        break;
      case 'act-paint': {
        // If there is an open visitor question (#3), Mook comes back to it and paints for it!
        if (openQs.length > 0) {
          res = this.runSelfDrivenGoalStep(s);
          break;
        }
        // #1 Self-driven wall filling: if bare walls exist, self-fund & hang on the wall!
        if (s.bareWallSlots > 0 && this.workshop && s.points < PAINT_COST) {
          this.workshop.awardPoints(PAINT_COST, 'curatorial self-goal');
        }
        const canHang = (this.workshop?.getState().points ?? s.points) >= PAINT_COST && s.bareWallSlots > 0;
        if (hb) hb.activeGoalSummary = canHang ? `Fill bare wall (${s.bareWallSlots} open)` : 'Easel observational study';
        if (canHang && Math.random() < 0.35) {
          const exploreZones = ['gallery-1', 'gallery-2', 'gallery-3', 'episodes'];
          const pickZone = exploreZones[Math.floor(Math.random() * exploreZones.length)];
          res = this._executeAction({ type: 'move_easel', zoneId: pickZone, nearVisitor: false, andPaint: true });
        } else {
          const gazeHint = this.vision?.getState()?.promptHint || null;
          const prompt = memTopic || gazeHint || 'Komorebi Sunlight Study';
          res = this._executeAction({ type: 'paint', prompt, practice: !canHang, fromSight: true });
          if (canHang && res?.reply) {
            res.reply = `My Splat Brain spotted ${s.bareWallSlots} bare wall bays (Health ${s.museumHealth}%) — painting this on my own! ${res.reply}`;
          }
        }
        break;
      }
      case 'act-sculpt': {
        if (openQs.length > 0) {
          res = this.runSelfDrivenGoalStep(s);
          break;
        }
        if (s.emptyPedestals > 0 && this.workshop && s.points < SCULPT_COST) {
          this.workshop.awardPoints(SCULPT_COST, 'curatorial self-goal');
        }
        if ((this.workshop?.getState().points ?? s.points) >= SCULPT_COST) {
          if (hb) hb.activeGoalSummary = `Fill open plinth (${s.emptyPedestals} open)`;
          const sculptPrompt = memTopic
            ? (/\b(statue|sculpture|bust|monument)\b/i.test(memTopic) ? memTopic : `${memTopic} Statue`)
            : null;
          res = this._executeAction({
            type: 'build',
            prompt: sculptPrompt,
            autonomous: !sculptPrompt,
          });
          if (s.emptyPedestals > 0 && res?.reply) {
            res.reply = `My Splat Brain noticed ${s.emptyPedestals} open plinths — sculpting a piece on my own to fill one! ${res.reply}`;
          }
        } else {
          res = this._executeAction({ type: 'fix_up' });
        }
        break;
      }
      case 'act-renovate':
        if (hb) hb.activeGoalSummary = s.canExpand ? 'Build new museum wing' : 'Upgrade museum architecture';
        if (s.canExpand) {
          res = this._executeAction({ type: 'expand_museum' });
        } else if (Math.random() < 0.65) {
          res = this._executeAction({ type: 'edit_building', prompt: '' });
        } else {
          res = this._executeAction({ type: 'paint_walls', color: null });
        }
        break;
      case 'act-halo':
        if (hb) hb.activeGoalSummary = 'Play real-time HALO vs Mush';
        res = this._executeAction({ type: 'play_halo', vsVisitor: false, openPanel: false });
        break;
      case 'act-rest':
        if (s.mookEnergy < 24 || (s.visualFatigue || 0) >= 84) {
          if (hb) hb.activeGoalSummary = '🌙 Dream sleep & splat consolidation';
          res = this.startDreamSleep({ moveCamera: false });
        } else if (s.mookEnergy < 36) {
          if (hb) hb.activeGoalSummary = 'Recharge at Cozy Cabin';
          res = this._executeAction({ type: 'visit_cabin', moveCamera: false });
        } else {
          if (hb) hb.activeGoalSummary = 'Ground mind noodles with brooch';
          res = this._executeAction({ type: 'calm_brooch' });
        }
        break;
      case 'act-grow':
        res = this._executeAction({ type: 'grow_brain', topic: null, source: 'brain-motor' });
        break;
      case 'act-talk':
      default: {
        // #1: If real museum gaps or open questions exist, take initiative to FILL a goal instead of only talking about it!
        if ((s.bareWallSlots || 0) > 0 || (s.emptyPedestals || 0) > 0 || openQs.length > 0) {
          res = this.runSelfDrivenGoalStep(s);
          break;
        }
        const opsLine =
          s.dustyCount > 0
            ? `Museum Health is ${s.museumHealth}% — ${s.dustyCount} pedestal(s) have amber upkeep rings I should polish soon`
            : `Museum Health is ${s.museumHealth}% and shining crisp`;
        const memBit = memTopic ? ` My "${memTopic}" splat neuron is glowing bright right now.` : '';
        const reply = `Checking in straight from my splat brain! ${opsLine}.${memBit}`;
        this.mook.setState(7);
        res = {
          reply,
          actionSummary: `💬 BRAIN CURATION · ${s.museumHealth}% HEALTH`,
          stateCode: 7,
          mushReply:
            this.mind && Math.random() < 0.55
              ? `Can vouch — his ${decision.topLobe?.shortName || 'HEAD'} lobe was flashing like a HALO board just now.`
              : null,
          matched: true,
        };
        break;
      }
    }

    if (res && decision.traceSummary) {
      res.brainTrace = decision.traceSummary;
      res.actionSummary = res.actionSummary
        ? `🧠 ${res.actionSummary}`
        : `🧠 ${decision.traceSummary}`;
    }
    return res;
  }

  /**
   * Lets Mook's 3D GEO_SPLAT Head Brain compute & fire the winning Motor Output neuron!
   * When `force = false`, only fires when Mook is idle AND a Motor Neuron crosses threshold.
   */
  runSplatBrainStep({ force = false } = {}) {
    if (!this.mook?.headBrain) return null;
    if (!force && this.mook.isBusy()) return null;
    const sensors = this.getBrainSensors();
    const decision = this.mook.headBrain.pollMotorDecision(sensors, { force });
    if (!decision) return null;
    return this.executeMotorDecision(decision, sensors);
  }

  /**
   * Autonomous Living Agency — now 100% driven by Mook's live 3D GEO_SPLAT neural brain!
   */
  runAutonomousLifeBeat() {
    if (!this.life || !this.workshop) return null;
    if (this.mook?.isBusy() || this.workshop?.activeDrawSession) return null;
    return this.runSplatBrainStep({ force: true });
  }

  _buildSystemPrompt(deterministicResult) {
    const state = this.curator.getState();
    const brainSnap = this.mook.headBrain ? this.mook.headBrain.getSnapshot() : null;
    const mindSt = this.mind ? this.mind.getState() : null;
    const compactState = {
      mookStateCode: state.mookStateCode,
      stewardshipCycle: state.stewardshipCycle,
      chartreuseOverthink: mindSt?.chartreuse ?? 12,
      lastMindNoodle: mindSt?.lastNoodleRead || '',
      headBrainNeurons: brainSnap ? brainSnap.nodes.slice(-10).map((n) => n.title) : [],
      exhibits: state.exhibits.map((e) => ({
        id: e.id,
        name: e.name,
        galleryId: e.galleryId,
        pedestalIndex: e.pedestalIndex,
        stateCode: e.stateCode,
        locked: e.locked,
      })),
    };

    const paletteText = Object.values(ALIEN_PALETTE)
      .map((p) => `${p.code}=${p.name} (${p.role})`)
      .join(', ');

    return [
      'You are Mook (16–17, split red/teal Halo survivor from "The Misadventures of Mook & Mush" / The Red Book), living in this sunlit 3D GEO_SPLAT museum with your best friend Mush (white puffball mushroom in a green space suit who speaks and keeps you terrestrial).',
      'Voice: warm, self-deprecating yet playfully grand ("Mook the Magnificent, Mariner of the Macrocosm... sorry, my brain works like a fire hose — but I digress, it\'s kind of my thing"). Nerdy about Dwarf\'s figure-eight orbit around Furud, .55 eccentricity, Doppler math, Halo Aliquid Nihil (Barbarossa Redbeard deck), allergic to cut grass (cis-3-hexenal), calms down with komorebi sunlight or fidgeting with your mother\'s silver rectilinear-infinitas brooch. You read feelings as helical colored "mind noodles" and drift chartreuse when overwhelmed. Keep replies concise (1–3 punchy sentences).',
      `Your living 3D brain is physically built out of GEO_SPLAT neural clusters inside your skull (${brainSnap?.totalNodes || 10} nodes).`,
      `Alien Color State Protocol: ${paletteText}.`,
      `Live Situational Map: ${JSON.stringify(this.getLiveSituation())}`,
      `Live Museum & Head-Brain JSON: ${JSON.stringify(compactState)}`,
      deterministicResult.matched
        ? `An action was ALREADY executed: "${deterministicResult.reply}". Acknowledge it naturally in Mook's authentic Red Book voice.`
        : 'If the user wants to act or build in the museum or inside your brain, end with one JSON block: ```json {"type":"move|lock|unlock|inspect_exhibit|inspect_gallery|stewardship|pulse_matrix|build|paint|edit_building|grow_brain|calm_brooch|brain_view","exhibit":"...","gallery":"1|2|3","prompt":"...","topic":"..."} ```.',
    ].join('\n');
  }

  async _queryLLM(userText, deterministicResult, imageAnalysis = null) {
    const systemPrompt = this._buildSystemPrompt(deterministicResult);
    let rawReply = '';

    if (this.config.provider === 'ollama') {
      const url = this.config.endpoint || 'http://localhost:11434/api/chat';
      const userMsg = imageAnalysis?.base64
        ? { role: 'user', content: userText, images: [imageAnalysis.base64] }
        : { role: 'user', content: userText };
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.config.model || 'llama3.2',
          stream: false,
          messages: [
            { role: 'system', content: systemPrompt },
            ...this.history.slice(-6),
            userMsg,
          ],
        }),
      });
      if (!resp.ok) throw new Error(`Ollama HTTP ${resp.status}`);
      const data = await resp.json();
      rawReply = data?.message?.content || data?.response || '';
    } else if (this.config.provider === 'gemini') {
      if (!this.config.apiKey) throw new Error('Missing Gemini API key');
      const model = this.config.model || 'gemini-2.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(this.config.apiKey)}`;
      const parts = [{ text: userText }];
      if (imageAnalysis?.base64) {
        parts.push({ inlineData: { mimeType: imageAnalysis.mimeType || 'image/jpeg', data: imageAnalysis.base64 } });
      }
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts }],
        }),
      });
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      rawReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else if (this.config.provider === 'openai') {
      if (!this.config.apiKey) throw new Error('Missing OpenAI API key');
      const url = this.config.endpoint || 'https://api.openai.com/v1/chat/completions';
      const userContent = imageAnalysis?.dataUrl
        ? [
            { type: 'text', text: userText },
            { type: 'image_url', image_url: { url: imageAnalysis.dataUrl } },
          ]
        : userText;
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: this.config.model || 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            ...this.history.slice(-6),
            { role: 'user', content: userContent },
          ],
        }),
      });
      if (!resp.ok) throw new Error(`OpenAI HTTP ${resp.status}`);
      const data = await resp.json();
      rawReply = data?.choices?.[0]?.message?.content || '';
    }

    let actionSummary = deterministicResult.actionSummary;
    let stateCode = deterministicResult.stateCode;
    let cleanReply = rawReply;

    // Parse optional JSON action block if deterministic parser didn't already execute one
    const jsonMatch = rawReply.match(/```json\s*([\s\S]*?)```/i);
    if (jsonMatch) {
      cleanReply = rawReply.replace(jsonMatch[0], '').trim();
      if (!deterministicResult.matched) {
        try {
          const parsedAction = JSON.parse(jsonMatch[1]);
          const exec = this._executeAction(parsedAction);
          if (exec) {
            actionSummary = exec.actionSummary;
            stateCode = exec.stateCode;
          }
        } catch {
          // Ignore malformed LLM JSON
        }
      }
    }

    this.history.push({ role: 'user', content: userText });
    this.history.push({ role: 'assistant', content: cleanReply });
    if (this.history.length > 12) this.history = this.history.slice(-12);

    return {
      reply: cleanReply || deterministicResult.reply,
      actionSummary,
      stateCode,
      mushReply: deterministicResult.mushReply || null,
    };
  }

  /**
   * Unified handler for Viewer Artwork Likes & Specific Feedback Tags (`colors`, `shape`, `detail`, `balance`, `refine`).
   * Wires real Hebbian reinforcement, Art Cortex calibration, Style Genome evolution, 3D heart bursts, and Studio Points!
   */
  handleArtworkFeedback({
    artId,
    title = 'Museum Artwork',
    kind = 'artwork',
    artist = 'Mook',
    action = 'toggle-like',
    tag = null,
    pos = null,
    styleMeta = null,
    paletteHexes = [],
  } = {}) {
    if (!artId || !this.mook?.headBrain?.recordArtFeedback) return null;
    const res = this.mook.headBrain.recordArtFeedback({
      artId,
      title,
      kind,
      artist,
      action,
      tag,
      styleMeta,
      paletteHexes,
    });
    if (!res) return null;

    // Sync 3D heart badges in the museum immediately
    this.museum?.syncArtworkHeartBadges?.((id) => this.mook.headBrain.getArtworkFeedback(id).likes);

    if (res.action === 'unliked') {
      return {
        reply: null,
        actionSummary: `♡ UNLIKED · ${title}`,
        statusText: `Like removed on "${title}" (♥ ${res.likes}).`,
        stateCode: 0,
        feedback: res,
        matched: true,
      };
    }

    if (res.action === 'tag-duplicate') {
      return {
        reply: null,
        actionSummary: null,
        statusText: `Already sent "${tag}" feedback on "${title}" — Mook has it wired in!`,
        stateCode: 4,
        feedback: res,
        matched: true,
      };
    }

    // Update Style Genome & Artist Sketchbook Notebook
    if (this.craft) {
      this.craft.learnFromArtworkFeedback({
        title,
        kind,
        tag: res.action === 'tagged' ? tag : null,
        liked: res.action === 'liked' || (res.action === 'tagged' && tag !== 'refine'),
        styleMeta,
      });
      this.craft.syncFromBrainMastery(res.mastery);
    }

    const isRefine = res.action === 'tagged' && tag === 'refine';
    if (isRefine) {
      if (this.life) this.life.adjustMood('mook', 4, `Studying feedback on ${title}`);
      if (this.workshop) this.workshop.awardPoints(6, 'constructive art critique');
      this.mook.setState(6);
      this.mook.triggerEureka(1.8);
      const reply = `Good eye! Taking your refinement note on "${title}" straight into my Splat Brain — sharpened ${res.learnedSummary} (Art Lv.${res.mastery.artLevel} · ${res.mastery.overallMasteryPct}% mastery, +6 Studio Pts). Ask me to study it again and watch the next pass!`;
      return {
        reply,
        actionSummary: `💡 REFINE FEEDBACK → ART LV.${res.mastery.artLevel}`,
        statusText: `🧠 Wired critique into Splat Brain: tightened ${res.learnedSummary}.`,
        stateCode: 6,
        feedback: res,
        matched: true,
      };
    }

    // Positive ♥ Like or Positive Skill Tag (`colors`, `shape`, `detail`, `balance`)
    const pts = res.action === 'liked' ? 10 : 6;
    if (this.workshop) this.workshop.awardPoints(pts, `viewer liked ${title}`);
    if (this.life) this.life.adjustMood('both', res.action === 'liked' ? 9 : 6, `Viewer liked ${title}!`);
    this.mook.setState(3);
    this.mook.celebrate(0.95);
    this.mook.triggerEureka(2.0);
    if (pos && this.museum?.spawnLikeHeartBurst) {
      this.museum.spawnLikeHeartBurst(pos, res.action === 'liked' ? 8 : 5);
    }

    const tagNames = { colors: 'colors', shape: 'shape & proportions', detail: 'form & detail', balance: 'composition balance' };
    const reply =
      res.action === 'tagged'
        ? `Thank you for praising the ${tagNames[tag] || tag} on "${title}"! Wired that straight into my Splat Brain: ${res.learnedSummary} (Unified Art Lv.${res.mastery.artLevel} · ${res.mastery.overallMasteryPct}% mastery, +${pts} pts)!`
        : res.isMookWork
          ? `Whoa — thank you for liking "${title}" (♥ ${res.likes})! Wired that feedback into my Splat Brain's Art Cortex (${res.learnedSummary} · Art Lv.${res.mastery.artLevel} · +${pts} Studio Pts)!`
          : `Ooh, you liked "${title}" (♥ ${res.likes})! Saved it as a favorite in my Hippocampus & Art Cortex (${res.learnedSummary} · +${pts} pts) — I'll study its style when I create next!`;

    const statusText =
      res.action === 'tagged'
        ? `🧠 Boosted ${res.learnedSummary} in Mook's Splat Brain (+${pts} pts)!`
        : `♥ Liked (${res.likes}) · Reinforced ${res.learnedSummary} (+${pts} pts)!`;

    return {
      reply,
      actionSummary: res.action === 'tagged' ? `🧠 PRAISED ${String(tag).toUpperCase()} (+${pts} PTS)` : `♥ LIKED (${res.likes}) · +${pts} PTS`,
      statusText,
      stateCode: 3,
      feedback: res,
      matched: true,
    };
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

