import * as THREE from 'three';
import { sightFromFovea } from './brain-experiences.js';

export class MushGalleryStudy {
  constructor(mush, museum) {
    this.mush = mush;
    this.museum = museum;
    this.pending = null;
    this.nextStudyAt = 12;
  }

  observe(view, elapsed) {
    const observation = view?.foveaSubject;
    if (this.pending) {
      if (elapsed > this.pending.deadline || this.mush.headBrain.isSleeping) {
        this.pending = null;
        return;
      }
      const arrived = this.mush.group.position.distanceTo(this.pending.destination) < 0.6;
      if (arrived && observation?.id === this.pending.before.id) {
        this.mush.headBrain.rememberVisualOutcome(this.pending.before, observation, {
          note: `Studied ${observation.subject} from a closer position.`,
        });
        this.pending = null;
      }
      return;
    }

    if (elapsed < this.nextStudyAt || !observation?.fullyFramed || observation.retinaPct > 40) return;
    if (!['exhibit', 'original-sculpture', 'painting'].includes(observation.kind)) return;
    if (!['idle', 'look', 'wander'].includes(this.mush.mode)) return;

    const brain = this.mush.headBrain;
    const sight = sightFromFovea(observation);
    const memory = brain.experiences.log.preferredAction(sight, ['study']);
    if (memory && memory.score < 0.18) return;
    const pos = this.mush.group.position;
    const target = new THREE.Vector3().fromArray(observation.position);
    const travel = Math.min(1.3, observation.distance * 0.23);
    const direction = target.clone().sub(pos).setY(0).normalize();
    const destination = pos.clone().addScaledVector(direction, travel);
    if (!this.museum._isWalkable(destination.x, destination.z)) return;
    this.nextStudyAt = elapsed + 24;
    this.pending = { before: observation, destination, deadline: elapsed + 10 };
    brain.fireNode('mush-roam', 1.18);
    this.mush.goTo(destination, target);
  }
}
