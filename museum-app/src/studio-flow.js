const clamp01 = (value) => Math.min(1, Math.max(0, value));
const ease = (value) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

export const STUDIO_TEMPO = {
  mook: { think: 0.12, ambiguous: 0.15, windup: 0.32, hitstop: 0.072, settle: 0.33, next: 0.66 },
  mush: { think: 0.09, ambiguous: 0.12, windup: 0.24, hitstop: 0.058, settle: 0.28, next: 0.57 },
};

const grace = 0.55;

export class StudioAttention {
  constructor() {
    this.subject = null;
    this.lastSeen = -Infinity;
    this.since = -Infinity;
    this.pendingId = null;
    this.consolidated = false;
    this.gain = 1;
    this.lowestGain = 1;
    this.graceFrames = 0;
  }

  observe(view, seconds) {
    const raw = view?.foveaSubject?.id ? view.foveaSubject : null;
    const current = this.subject;
    if (raw?.id && raw.id === current?.id) {
      this.subject = raw;
      this.lastSeen = seconds;
      this.pendingId = null;
    } else if (raw && (!current || seconds - this.lastSeen > grace || this.pendingId === raw.id
      || raw.fullyFramed && raw.retinaPct >= Math.max(34, (current.retinaPct ?? 0) + 10))) {
      this.subject = raw;
      this.since = seconds;
      this.lastSeen = seconds;
      this.pendingId = null;
      this.consolidated = false;
    } else {
      this.pendingId = raw?.id ?? null;
    }

    if (this.subject && raw?.id !== this.subject.id && seconds - this.lastSeen <= grace) this.graceFrames++;
    const dwell = raw && raw.id === this.subject?.id ? seconds - this.since : 0;
    this.gain = 1 - ease((dwell - 1.2) / 2.7) * 0.48;
    this.lowestGain = Math.min(this.lowestGain, this.gain);
    return { gain: this.gain };
  }

  decisionView(view, seconds) {
    if (!this.subject || seconds - this.lastSeen > grace || this.subject.id === view?.foveaSubject?.id) return view;
    return { ...view, foveaSubject: this.subject, heldAttention: true };
  }

  mayConsolidate(id, seconds) {
    if (!id || this.subject?.id !== id || this.consolidated || seconds - this.lastSeen > grace || seconds - this.since < 1) return false;
    this.consolidated = true;
    return true;
  }
}

export function thoughtDuration(id, scoreGap) {
  const { think, ambiguous } = STUDIO_TEMPO[id];
  return think + (1 - ease(scoreGap / 0.18)) * ambiguous;
}

export function toolPose(_id, medium, phase, fraction) {
  const t = clamp01(fraction);
  if (phase === 'consider') return { medium, phase, think: Math.sin(t * Math.PI * 0.75), lift: 0, press: 0 };
  if (phase === 'windup') {
    return { medium, phase, think: 0, lift: ease(t / 0.40) * (1 - ease((t - 0.46) / 0.54)), press: ease((t - 0.45) / 0.55) };
  }
  return { medium, phase, think: 0, lift: 0, press: phase === 'hold' ? 1 : 1 - ease(t) };
}

export function shouldHoldContact(shownFrames, progress) {
  return shownFrames === 0 || progress < 1;
}

export function travelStatus(state, remaining, seconds) {
  if (state.remaining - remaining >= 0.44) {
    return { state: { ...state, remaining, at: seconds }, action: 'continue' };
  }
  const action = seconds - state.at < 3 ? 'continue' : state.reroutes ? 'reconsider' : 'reroute';
  return { state, action };
}

export function tuneRepeatedChoice(option, history, subject) {
  if (!subject || !['study', 'paint', 'stack', 'lean', 'revise', 'join'].includes(option.action)) return option;
  const repeat = history.slice(-5).filter((item) => item.subject === subject && item.action === option.action).length;
  const penalty = Math.min(0.20, Math.max(0, repeat - 1) * 0.072);
  return { ...option, score: option.score - penalty, attentionPenalty: penalty };
}
