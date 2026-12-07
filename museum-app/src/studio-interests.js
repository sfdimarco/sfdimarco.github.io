export const studioForms = ['column', 'canopy', 'ring', 'ribbon', 'arch'];
const genericViews = new Set(['studio-surroundings', 'courtyard-view']);
const round = (value) => Math.round(value * 1000) / 1000;
const bound = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));

export function visitorForm(text) {
  const match = text?.match(/\b(?:i (?:really )?(?:like|love|enjoy)|i(?:'d| would) like to see)\s+([^.!?]{1,60})/i);
  const form = match?.[1].match(/\b(column|canopy|canopies|ring|ribbon|arch)(?:es|s)?\b/i)?.[1]?.toLowerCase();
  return form === 'canopies' ? 'canopy' : form ?? null;
}

export class StudioInterests {
  constructor(saved = {}) {
    this.night = saved.night ?? 0;
    this.traits = new Map(saved.traits ?? []);
    this.pending = new Map((saved.pending ?? []).map((event) => [event.id, event]));
    this.replayed = new Set(saved.replayed ?? []);
    this.lastDream = saved.lastDream ?? [];
  }

  get readiness() {
    const evidence = [...this.pending.values()].filter(({ source }) => source !== 'visitor');
    return { lived: evidence.length, assessed: evidence.some(({ source }) => source === 'made' || source === 'partner') };
  }

  snapshot() {
    return { night: this.night, traits: [...this.traits], pending: [...this.pending.values()],
      replayed: [...this.replayed], lastDream: this.lastDream };
  }

  note({ id, sight, form, source, quality }) {
    if (this.pending.has(id) || this.replayed.has(id) || !Number.isFinite(quality)) return false;
    const traits = [];
    if (sight?.subjectId && sight.label && !genericViews.has(sight.subjectId) && !sight.subjectId.startsWith('field:')) {
      traits.push({ key: `view:${sight.subjectId}`, label: sight.label });
    }
    if (studioForms.includes(form)) traits.push({ key: `form:${form}`, label: form });
    if (!traits.length || this.pending.size >= 96) return false;
    this.pending.set(id, { id, traits, source, quality });
    return true;
  }

  noteVisitor(form) {
    return this.note({ id: `visitor:${this.night}:${form}`, source: 'visitor', form, quality: 1 });
  }

  weight(key) {
    const trait = this.traits.get(key);
    return trait ? round(bound(trait.lived + trait.visitor, -0.12, 0.30)) : 0;
  }

  consolidate() {
    if (!this.pending.size) return [];
    const grouped = new Map();
    for (const { id, traits, source, quality } of this.pending.values()) {
      for (const { key, label } of traits) {
        const change = grouped.get(key) ?? { label, lived: 0, visitor: 0, evidence: [] };
        if (source === 'visitor') change.visitor += 0.012;
        else if (source === 'made') change.lived += bound((quality - 0.52) * 0.25, -0.055, 0.10);
        else if (source === 'partner') change.lived += bound((quality - 0.40) * 0.15, 0, 0.08);
        else change.lived += bound((quality - 0.55) * 0.095, 0, 0.033);
        change.evidence.push({ id, source });
        grouped.set(key, change);
      }
      this.replayed.add(id);
    }
    const changes = [];
    for (const [key, change] of grouped) {
      const before = this.weight(key);
      const previous = this.traits.get(key) ?? { lived: 0, visitor: 0 };
      const lived = round(bound(previous.lived + bound(change.lived, -0.09, 0.18), -0.12, 0.30));
      const visitor = round(bound(previous.visitor + change.visitor, 0, 0.05));
      this.traits.set(key, { label: change.label, lived, visitor });
      const after = this.weight(key);
      if (after !== before) changes.push({ key, label: change.label, before, after, evidence: change.evidence });
    }
    this.pending.clear();
    this.replayed = new Set([...this.replayed].slice(-384));
    this.night++;
    this.lastDream = changes.sort((a, b) => Math.abs(b.after - b.before) - Math.abs(a.after - a.before));
    return this.lastDream;
  }
}
