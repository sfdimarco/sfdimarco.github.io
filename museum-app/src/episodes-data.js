/**
 * src/episodes-data.js
 * Curated Exhibition Manifest & Bespoke .geo Handle Sculptures for
 * "The MisAdventures of Mook & Mush" — Season 1, Episodes 1–17.
 *
 * Every episode has:
 *  - Verified YouTube ID, title, subtitle, runtime, and local HD keyframe (./episodes/epXX.jpg)
 *  - Curatorial wall text, cast, setting, and Alien Color state code (0–9)
 *  - A handcrafted .geo Handle document (solids + limbs) evaluated live through GEO_SPLAT
 */

import { SHAPE } from './geosplat.js';

export const EPISODES_1_17 = [
  {
    ep: 1,
    id: 'ep-01-downhill',
    videoId: 'xen3MACcZbs',
    thumbnail: './episodes/ep01.jpg',
    title: 'DOWNHILL!',
    subtitle: 'or; The Slowest Box Car Ever Built',
    runtime: '10:36',
    publishedAt: '2026-10-02',
    stateCode: 5, // Orange — Maintenance / Build
    accentHex: '#FF8000',
    location: 'Mowerville Hill, Planet Dwarf',
    characters: ['Mook', 'Mush', 'TV Gurl', 'The Mower'],
    synopsis:
      'Mook has been afraid of speed ever since he fell to Dwarf. Mush signs them up for the Mowersville Downhill anyway, so Mook engineers the slowest, safest pop-tart box car in history — with zero brakes — to face a bathtub, a wheelbarrow, and the reigning champion, The Mower.',
    artifactTitle: 'The Pop-Tart Box Car',
    artifactNote: 'Frosted strawberry-tan cardboard chassis, four wobbly caster wheels, steering stick, and checkered finish flag.',
    mookQuote:
      'Episode 1! I engineered that box car for maximum aerodynamic drag. Mush still signed us up for the steepest hill on Dwarf.',
    geoHandle: {
      id: 'ep-01-boxcar',
      seed: 101,
      solids: [
        // Pop-tart cardboard box body
        { pos: [0, 0.36, 0], size: [0.34, 0.20, 0.56], shape: SHAPE.BOX, col: '#D9A76A', col2: '#C48B4C', fine: 1.15 },
        // Pink frosting top slab
        { pos: [0, 0.57, 0], size: [0.28, 0.04, 0.48], shape: SHAPE.BOX, col: '#FF69B4', col2: '#F598C5', fine: 1.3 },
        // Sprinkles / dashboard gauges
        { pos: [-0.10, 0.61, 0.16], size: [0.04, 0.03, 0.04], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFF00', noink: true, fine: 1.4 },
        { pos: [0.10, 0.61, -0.10], size: [0.04, 0.03, 0.04], shape: SHAPE.BALL, col: '#FF0000', col2: '#00FF00', noink: true, fine: 1.4 },
        // 4 chunky soapbox wheels
        { pos: [-0.38, 0.16, 0.36], size: [0.06, 0.16, 0.16], rot: [0, 0, Math.PI / 2], shape: SHAPE.CYL, col: '#221C29', col2: '#443B4E', fine: 1.1 },
        { pos: [0.38, 0.16, 0.36], size: [0.06, 0.16, 0.16], rot: [0, 0, Math.PI / 2], shape: SHAPE.CYL, col: '#221C29', col2: '#443B4E', fine: 1.1 },
        { pos: [-0.38, 0.16, -0.36], size: [0.06, 0.16, 0.16], rot: [0, 0, Math.PI / 2], shape: SHAPE.CYL, col: '#221C29', col2: '#443B4E', fine: 1.1 },
        { pos: [0.38, 0.16, -0.36], size: [0.06, 0.16, 0.16], rot: [0, 0, Math.PI / 2], shape: SHAPE.CYL, col: '#221C29', col2: '#443B4E', fine: 1.1 },
        // Race pennant flag
        { pos: [0.14, 1.16, -0.44], size: [0.18, 0.12, 0.02], shape: SHAPE.BOX, col: '#FF0000', col2: '#FFFFFF', fine: 1.2 },
      ],
      limbs: [
        { points: [[0, 0.56, 0.16], [0, 0.84, 0.06]], rad: 0.026, col: '#B98E62' },
        { points: [[0, 0.56, -0.44], [0, 1.26, -0.44]], rad: 0.022, col: '#EFE9E0' },
        { points: [[-0.38, 0.16, 0.36], [0.38, 0.16, 0.36]], rad: 0.03, col: '#64748B' },
        { points: [[-0.38, 0.16, -0.36], [0.38, 0.16, -0.36]], rad: 0.03, col: '#64748B' },
      ],
    },
  },
  {
    ep: 2,
    id: 'ep-02-square-eyes',
    videoId: 'EbJyxJTFUdo',
    thumbnail: './episodes/ep02.jpg',
    title: 'SQUARE EYES',
    subtitle: 'or; The TV Who Sees in Squares',
    runtime: '10:59',
    publishedAt: '2026-10-03',
    stateCode: 7, // Pink — Character Token
    accentHex: '#FF69B4',
    location: 'The Orphanage Steps & Neighborhood',
    characters: ['Mook', 'Mush', 'TV Gurl'],
    synopsis:
      'A mysterious package delivers TV Gurl, a sentient television with legs who sees the world strictly through a 16×16 grid of chunky pixels and updates every five minutes and seven seconds. Mook challenges Mush to hide-and-seek while Mush camouflages as a street lamp, gumball, and balloon.',
    artifactTitle: 'TV Gurl 16×16 Grid Monitor',
    artifactNote: 'Retro CRT chassis with twin rabbit-ear antennas, chunky pixel-quadrant eye tiles, and a floating red decoy balloon.',
    mookQuote:
      'Episode 2: TV Gurl only updates every five minutes and seven seconds. Mush hid in plain sight as a street lamp and a balloon!',
    geoHandle: {
      id: 'ep-02-square-eyes',
      seed: 102,
      solids: [
        // CRT TV cabinet
        { pos: [0, 0.70, 0], size: [0.38, 0.30, 0.28], shape: SHAPE.BOX, col: '#E8558D', col2: '#C73872', fine: 1.2 },
        // 16x16 pixel grid screen quadrants
        { pos: [-0.14, 0.76, 0.29], size: [0.11, 0.09, 0.02], shape: SHAPE.BOX, col: '#00FFFF', col2: '#00FFFF', noink: true, fine: 1.4 },
        { pos: [0.14, 0.76, 0.29], size: [0.11, 0.09, 0.02], shape: SHAPE.BOX, col: '#FFFF00', col2: '#FFFF00', noink: true, fine: 1.4 },
        { pos: [-0.14, 0.62, 0.29], size: [0.11, 0.09, 0.02], shape: SHAPE.BOX, col: '#2E5BE6', col2: '#2E5BE6', noink: true, fine: 1.4 },
        { pos: [0.14, 0.62, 0.29], size: [0.11, 0.09, 0.02], shape: SHAPE.BOX, col: '#00FF00', col2: '#00FF00', noink: true, fine: 1.4 },
        // Mush disguised as a floating balloon
        { pos: [0.46, 1.24, 0.08], size: [0.17, 0.21, 0.17], shape: SHAPE.BALL, col: '#FF3B5C', col2: '#FF85A1', fine: 1.25 },
      ],
      limbs: [
        // TV Gurl legs
        { points: [[-0.16, 0.40, 0], [-0.18, 0.05, 0.04]], rad: 0.042, col: '#241B2C' },
        { points: [[0.16, 0.40, 0], [0.18, 0.05, -0.04]], rad: 0.042, col: '#241B2C' },
        // Rabbit-ear antennas
        { points: [[-0.08, 1.00, 0], [-0.28, 1.38, -0.06]], rad: 0.02, col: '#D9D1C4' },
        { points: [[0.08, 1.00, 0], [0.28, 1.38, -0.06]], rad: 0.02, col: '#D9D1C4' },
        // Balloon string
        { points: [[0.46, 1.02, 0.08], [0.38, 0.66, 0.06], [0.42, 0.32, 0.02]], rad: 0.014, col: '#EFE9E0' },
      ],
    },
  },
  {
    ep: 3,
    id: 'ep-03-groove-machine',
    videoId: 'RHTErtGOQRI',
    thumbnail: './episodes/ep03.jpg',
    title: 'THE GROOVE MACHINE',
    subtitle: 'or; A Crash Next Door',
    runtime: '16:25',
    publishedAt: '2026-10-06',
    stateCode: 6, // Purple — Emergent / Cosmic
    accentHex: '#8000FF',
    location: 'The Pool Clubhouse & Starfield',
    characters: ['Mook', 'Mush', 'Finley', 'Barbarossa', 'Team Smite Force'],
    synopsis:
      'Mook and Mush arrive late to their Halo scrimmage against Team Smite Force and their ruthless purple starfish leader. Mid holographic space battle, the legendary space pirate Barbarossa literally crash-lands his psychedelic van-spaceship right into the pool.',
    artifactTitle: 'Barbarossa’s Groove Machine',
    artifactNote: 'Psychedelic camper-spaceship hull with glowing thruster rings and a miniature Smite Force purple starfish hull.',
    mookQuote:
      'Episode 3 — our scrimmage turned into a real space-pirate crash landing! Barbarossa parked the Groove Machine right next door.',
    geoHandle: {
      id: 'ep-03-groove-machine',
      seed: 103,
      solids: [
        // Camper spaceship van hull
        { pos: [0, 0.62, 0], size: [0.34, 0.26, 0.56], shape: SHAPE.BOX, col: '#8A4BD6', col2: '#FF8000', fine: 1.2 },
        // Bubble cockpit windshield
        { pos: [0, 0.72, 0.44], size: [0.28, 0.16, 0.16], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFFFF', noink: true, fine: 1.35 },
        // Psychedelic stripe roof rack
        { pos: [0, 0.90, -0.06], size: [0.24, 0.06, 0.36], shape: SHAPE.BOX, col: '#FFFF00', col2: '#FF69B4', fine: 1.15 },
        // Rear grav-thruster ring
        { pos: [0, 0.58, -0.58], size: [0.16, 0.16, 0.06], rot: [Math.PI / 2, 0, 0], shape: SHAPE.RING, col: '#00FFFF', col2: '#8000FF', noink: true, fine: 1.3 },
        // Holographic pool base ring
        { pos: [0, 0.12, 0], size: [0.30, 0.05, 0.30], shape: SHAPE.RING, col: '#2E5BE6', col2: '#00FFFF', noink: true, fine: 1.0 },
      ],
      limbs: [
        // Folded solar-sail booms
        { points: [[-0.34, 0.70, -0.10], [-0.66, 0.96, -0.24]], rad: 0.025, col: '#B98E62' },
        { points: [[0.34, 0.70, -0.10], [0.66, 0.96, -0.24]], rad: 0.025, col: '#B98E62' },
        { points: [[0, 0.96, 0], [0, 1.26, -0.12]], rad: 0.022, col: '#FF69B4' },
      ],
    },
  },
  {
    ep: 4,
    id: 'ep-04-mowing-day',
    videoId: 'ox660uLa8II',
    thumbnail: './episodes/ep04.jpg',
    title: 'MOWING DAY',
    subtitle: 'or; Never Bet a Tortoise at Cards',
    runtime: '11:00',
    publishedAt: '2026-10-08',
    stateCode: 4, // Green — Validated / Lawn
    accentHex: '#00FF00',
    location: 'Mount Clipping & Tortimer’s Card Bazaar',
    characters: ['Mook', 'Mush', 'Finley', 'Tortimer'],
    synopsis:
      'All 412 lawns on Dwarf are mowed at the exact same time, and Mook is allergic to cut grass. To dodge mowing Mount Clipping, Mook, Mush, and Finley bet Tortimer the tortoise at a high-stakes game of Halo Aliquid Nihil in his Card Bazaar.',
    artifactTitle: 'Mount Clipping & Tortimer’s Shell',
    artifactNote: 'Steep emerald grass peak, push-mower deck, and Tortimer’s hexagonal card-table shell with floating Halo cards.',
    mookQuote:
      'Episode 4! All 412 lawns on Dwarf mowed simultaneously — my allergies could never survive Mount Clipping. Never bet a tortoise at cards.',
    geoHandle: {
      id: 'ep-04-mowing-day',
      seed: 104,
      solids: [
        // Mount Clipping steep grass mound
        { pos: [0, 0.34, 0], size: [0.54, 0.34, 0.54], shape: SHAPE.BELL, col: '#2FA84F', col2: '#1E7A38', fine: 1.2 },
        // Red lawnmower deck perched on top
        { pos: [0, 0.74, 0.06], size: [0.24, 0.10, 0.28], shape: SHAPE.BOX, col: '#D7263D', col2: '#FF4D5A', fine: 1.25 },
        // Lawnmower engine cylinder
        { pos: [0, 0.88, 0.06], size: [0.10, 0.08, 0.10], shape: SHAPE.CYL, col: '#221C29', col2: '#B98E62', fine: 1.1 },
        // Floating Halo cards orbiting Mount Clipping
        { pos: [-0.46, 1.04, 0.18], size: [0.12, 0.18, 0.02], rot: [0.2, 0.5, -0.2], shape: SHAPE.BOX, col: '#EFE9E0', col2: '#B98E62', fine: 1.25 },
        { pos: [0.46, 1.12, -0.12], size: [0.12, 0.18, 0.02], rot: [-0.15, -0.4, 0.2], shape: SHAPE.BOX, col: '#EFE9E0', col2: '#2E5BE6', fine: 1.25 },
      ],
      limbs: [
        // Lawnmower push handle
        { points: [[-0.14, 0.78, -0.18], [-0.16, 1.18, -0.44], [0.16, 1.18, -0.44], [0.14, 0.78, -0.18]], rad: 0.022, col: '#CBD5E1' },
      ],
    },
  },
  {
    ep: 5,
    id: 'ep-05-the-fhat',
    videoId: 'HM1jWlas3iA',
    thumbnail: './episodes/ep05.jpg',
    title: 'THE FHAT',
    subtitle: 'or; The Hat Plays for the Pool',
    runtime: '11:00',
    publishedAt: '2026-10-09',
    stateCode: 2, // Blue — Spatial / Pool
    accentHex: '#2E5BE6',
    location: 'The Dogwoods Abandoned Swimming Pool',
    characters: ['Mook', 'Mush', 'Finley', 'Puff', 'Fianna', 'The Fhat'],
    synopsis:
      'Escaping Mowing Day Part 2 into the un-mowed Dogwoods, the gang finds Fianna already in their abandoned swimming pool. She won’t play cards — but her sentient hat, The Fhat, will. Finley battles The Fhat one-on-one across a seven-ring holographic planet for ownership of the pool.',
    artifactTitle: 'The Fhat & 7-Ring Pool Planet',
    artifactNote: 'The sentient wide-brimmed Fhat hovering above a glowing cyan Dogwoods pool planet ringed by holographic orbits.',
    mookQuote:
      'Episode 5: Fianna wouldn’t play cards for the Dogwoods pool, so her hat did! Finley won us Tuesdays and Thursdays.',
    geoHandle: {
      id: 'ep-05-the-fhat',
      seed: 105,
      solids: [
        // Dogwoods pool planet orb
        { pos: [0, 0.42, 0], size: [0.24, 0.24, 0.24], shape: SHAPE.BALL, col: '#00FFFF', col2: '#2E5BE6', fine: 1.25 },
        // Planetary defense rings
        { pos: [0, 0.42, 0], size: [0.26, 0.03, 0.26], rot: [0.22, 0, 0.12], shape: SHAPE.RING, col: '#FFFF00', col2: '#00FFFF', noink: true, fine: 1.1 },
        { pos: [0, 0.42, 0], size: [0.34, 0.02, 0.34], rot: [-0.28, 0.3, -0.14], shape: SHAPE.RING, col: '#8000FF', col2: '#FF69B4', noink: true, fine: 1.0 },
        // The Fhat — wide brim
        { pos: [0, 0.96, 0], size: [0.24, 0.04, 0.24], shape: SHAPE.RING, col: '#3B2848', col2: '#5B3E70', fine: 1.2 },
        // The Fhat — tall crown
        { pos: [0, 1.16, 0], size: [0.24, 0.22, 0.24], shape: SHAPE.BELL, col: '#4C335E', col2: '#2A1B38', fine: 1.25 },
        // Fhat gold band & glowing eyes
        { pos: [0, 1.02, 0], size: [0.25, 0.04, 0.25], shape: SHAPE.CYL, col: '#F2C230', col2: '#B98E62', fine: 1.2 },
        { pos: [-0.08, 1.14, 0.22], size: [0.04, 0.04, 0.03], shape: SHAPE.BALL, col: '#FFFF00', col2: '#FFFFFF', noink: true, fine: 1.4 },
        { pos: [0.08, 1.14, 0.22], size: [0.04, 0.04, 0.03], shape: SHAPE.BALL, col: '#FFFF00', col2: '#FFFFFF', noink: true, fine: 1.4 },
      ],
      limbs: [],
    },
  },
  {
    ep: 6,
    id: 'ep-06-snooze',
    videoId: 'fSacRPNsgis',
    thumbnail: './episodes/ep06.jpg',
    title: 'SNOOZE',
    subtitle: 'or; The New Kid Wins in His Sleep',
    runtime: '11:00',
    publishedAt: '2026-10-13',
    stateCode: 0, // Cyan — Calm / Sleep
    accentHex: '#00FFFF',
    location: 'The Cloister & Floor Clock',
    characters: ['Mook', 'Mush', 'Leo', 'Tortimer'],
    synopsis:
      'Before dawn, Tortimer’s bus drops off a new kid: Leo, a gentle giant of Puff’s kind who sleeps balanced on one leg with his eyes wide open. Mook gives him the grand tour of the Cloister — from the clock in the floor to the basement’s basement — before Leo gets dealt into a card game and wins fast asleep.',
    artifactTitle: 'Sleeping Stork-Ball Leo & Floor Clock',
    artifactNote: 'Giant round stork-ball silhouette perched serenely on one leg above the Cloister’s inlaid brass floor clock.',
    mookQuote:
      'Episode 6: I gave Leo the best tour of the Cloister in history. He slept on one leg the entire time and still won the card game!',
    geoHandle: {
      id: 'ep-06-snooze',
      seed: 106,
      solids: [
        // Cloister floor clock dial
        { pos: [0, 0.08, 0], size: [0.54, 0.04, 0.54], shape: SHAPE.CYL, col: '#EFE9E0', col2: '#B98E62', fine: 1.15 },
        { pos: [0, 0.11, 0], size: [0.26, 0.02, 0.26], shape: SHAPE.RING, col: '#B98E62', col2: '#221C29', fine: 1.1 },
        // Leo's giant spherical stork-ball body
        { pos: [0, 0.88, 0], size: [0.38, 0.36, 0.38], shape: SHAPE.BALL, col: '#E8EDF5', col2: '#B8D4E8', fine: 1.25 },
        // Wide-open sleeping eyes
        { pos: [-0.14, 0.96, 0.34], size: [0.065, 0.065, 0.04], shape: SHAPE.BALL, col: '#FFFFFF', col2: '#00FFFF', noink: true, fine: 1.4 },
        { pos: [0.14, 0.96, 0.34], size: [0.065, 0.065, 0.04], shape: SHAPE.BALL, col: '#FFFFFF', col2: '#00FFFF', noink: true, fine: 1.4 },
        // Floating Zzz dream bubble
        { pos: [0.36, 1.38, 0.08], size: [0.09, 0.09, 0.09], shape: SHAPE.BALL, col: '#00FFFF', col2: '#8000FF', noink: true, fine: 1.3 },
      ],
      limbs: [
        // Single balancing stork leg
        { points: [[0, 0.52, 0], [0, 0.12, 0]], rad: 0.036, col: '#F08A2A' },
        // Tucked second leg
        { points: [[0.14, 0.56, 0.04], [0.22, 0.42, 0.14], [0.04, 0.40, 0.10]], rad: 0.03, col: '#F08A2A' },
        // Clock hands
        { points: [[0, 0.13, 0], [0.34, 0.13, 0.10]], rad: 0.02, col: '#120C16' },
        { points: [[0, 0.13, 0], [-0.12, 0.13, 0.28]], rad: 0.02, col: '#D7263D' },
      ],
    },
  },
  {
    ep: 7,
    id: 'ep-07-sign-ups',
    videoId: '9B7YG-2siXw',
    thumbnail: './episodes/ep07.jpg',
    title: 'SIGN-UPS',
    subtitle: 'or; Who Gets to Be Captain?',
    runtime: '11:00',
    publishedAt: '2026-10-16',
    stateCode: 3, // Yellow — Highlight / Captaincy
    accentHex: '#FFFF00',
    location: 'The Stadium Sign-Up Desk',
    characters: ['Mook', 'Mush', 'Finley', 'Puff', 'Mayor McCool', 'Dog Stars of Sirius'],
    synopsis:
      'Tournament sign-ups close at sundown. The team needs a name, three players, and a captain — and both Mook and Finley want the armband. They duel one-on-one at cards while Mayor McCool mans the desk, the Dog Stars of Sirius roll in, and Puff makes a very small new friend.',
    artifactTitle: 'The Captain’s Sign-Up Desk',
    artifactNote: 'Brass tournament sign-up lectern, glowing sundown hourglass, and crossed captaincy duel cards.',
    mookQuote:
      'Episode 7: Sundown deadline at the Stadium! Finley and I dueled for captain while the Dog Stars of Sirius rolled into town.',
    geoHandle: {
      id: 'ep-07-sign-ups',
      seed: 107,
      solids: [
        // Sign-up desk counter
        { pos: [0, 0.44, 0], size: [0.54, 0.36, 0.26], shape: SHAPE.BOX, col: '#7A5230', col2: '#5A3A20', fine: 1.15 },
        // Registration ledger paper
        { pos: [-0.14, 0.84, 0.02], size: [0.22, 0.03, 0.18], shape: SHAPE.BOX, col: '#EFE9E0', col2: '#D9D1C4', fine: 1.2 },
        // Captain's gold star badge hovering
        { pos: [0.20, 1.12, 0], size: [0.16, 0.16, 0.06], shape: SHAPE.BALL, col: '#F2C230', col2: '#FF8000', noink: true, fine: 1.35 },
        // Sundown orbit ring
        { pos: [0.20, 1.12, 0], size: [0.14, 0.02, 0.14], rot: [Math.PI / 2, 0.4, 0], shape: SHAPE.RING, col: '#FFFF00', col2: '#FF0000', noink: true, fine: 1.2 },
        // Crossed duel cards
        { pos: [-0.26, 1.12, 0.04], size: [0.12, 0.18, 0.02], rot: [0, 0.2, 0.25], shape: SHAPE.BOX, col: '#FF0000', col2: '#EFE9E0', fine: 1.25 },
        { pos: [-0.16, 1.14, -0.02], size: [0.12, 0.18, 0.02], rot: [0, -0.2, -0.25], shape: SHAPE.BOX, col: '#2E5BE6', col2: '#EFE9E0', fine: 1.25 },
      ],
      limbs: [
        // Desk quill pen
        { points: [[-0.02, 0.86, 0.04], [0.06, 1.16, 0.08]], rad: 0.018, col: '#EFE9E0' },
      ],
    },
  },
  {
    ep: 8,
    id: 'ep-08-the-jaguar',
    videoId: 'TckG3eP3CfM',
    thumbnail: './episodes/ep08.jpg',
    title: 'THE JAGUAR',
    subtitle: 'Night Watch at the Institute',
    runtime: '09:53',
    publishedAt: '2026-10-20',
    stateCode: 4, // Green — The Green Dot
    accentHex: '#00FF00',
    location: 'The Institute & Jaguar Observatory',
    characters: ['Mook', 'Mush', 'Finley', 'Mayor McCool', 'Beatle'],
    synopsis:
      'That same night, the mysterious green dot in the sky jumps. Mook, Mush, and Finley cross sleeping Mowersville to the Institute, borrow the keys from Mayor McCool, and climb the winding stair with Beatle the night keeper to aim the Jaguar telescope before tomorrow’s tournament.',
    artifactTitle: 'The Jaguar Observatory Telescope',
    artifactNote: 'Brass refracting observatory tube aimed skyward at an eerie pulsing emerald dot suspended above the dome.',
    mookQuote:
      'Episode 8: Beatle let us up the winding stair to the Jaguar. One look through that lens and we knew the green dot was moving.',
    geoHandle: {
      id: 'ep-08-the-jaguar',
      seed: 108,
      solids: [
        // Observatory dome base
        { pos: [0, 0.24, 0], size: [0.46, 0.24, 0.46], shape: SHAPE.CYL, col: '#2B2233', col2: '#3B3044', fine: 1.1 },
        // Brass Jaguar telescope tube aimed up
        { pos: [0, 0.78, 0], size: [0.13, 0.50, 0.13], rot: [0.85, 0, 0], shape: SHAPE.CYL, col: '#B98E62', col2: '#E8C23A', fine: 1.25 },
        // Objective lens aperture
        { pos: [0, 1.06, 0.34], size: [0.16, 0.06, 0.16], rot: [0.85, 0, 0], shape: SHAPE.CYL, col: '#F2C230', col2: '#B98E62', fine: 1.3 },
        { pos: [0, 1.10, 0.39], size: [0.13, 0.02, 0.13], rot: [0.85, 0, 0], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFFFF', noink: true, fine: 1.4 },
        // The Green Dot in the sky!
        { pos: [0, 1.42, 0.58], size: [0.09, 0.09, 0.09], shape: SHAPE.BALL, col: '#00FF00', col2: '#80FF80', noink: true, fine: 1.5 },
      ],
      limbs: [
        // Observatory mount legs
        { points: [[0, 0.62, 0], [-0.28, 0.42, 0.20]], rad: 0.03, col: '#64748B' },
        { points: [[0, 0.62, 0], [0.28, 0.42, 0.20]], rad: 0.03, col: '#64748B' },
        { points: [[0, 0.62, 0], [0, 0.42, -0.32]], rad: 0.03, col: '#64748B' },
      ],
    },
  },
  {
    ep: 9,
    id: 'ep-09-tournament-day',
    videoId: 'qEH2qdtnU_0',
    thumbnail: './episodes/ep09.jpg',
    title: 'TOURNAMENT DAY!',
    subtitle: 'or; The Final Nobody Won',
    runtime: '09:45',
    publishedAt: '2026-10-23',
    stateCode: 1, // Red — Alert / High Stakes
    accentHex: '#FF0000',
    location: 'Mowersville Stadium',
    characters: ['Mook', 'Mush', 'Finley', 'The Big TV', 'Dale', 'Kingpin', 'Tortimer'],
    synopsis:
      'The whole town packs the Stadium for the first full three-on-three Halo Aliquid Nihil tournament. The orphans cheer from the stands, the Big TV presides as judge, and the Poptarts play for the cup — while every time we cut outside, the green dot is a little bigger.',
    artifactTitle: 'The Stadium Cup & Big TV Judge',
    artifactNote: 'Golden tournament trophy cup flanked by the Big TV judge screen and an ominously growing green dot overhead.',
    mookQuote:
      'Episode 9: The Poptarts played our hearts out under the Big TV’s gaze — and every cutaway, that green dot got bigger.',
    geoHandle: {
      id: 'ep-09-tournament-day',
      seed: 109,
      solids: [
        // Stadium bowl ring
        { pos: [0, 0.14, 0], size: [0.30, 0.08, 0.30], shape: SHAPE.RING, col: '#3B3044', col2: '#B98E62', fine: 1.1 },
        // Trophy pedestal & chalice cup
        { pos: [0, 0.32, 0], size: [0.16, 0.16, 0.16], shape: SHAPE.CYL, col: '#B98E62', col2: '#7A5230', fine: 1.15 },
        { pos: [0, 0.68, 0], size: [0.24, 0.24, 0.24], shape: SHAPE.DISH, col: '#F2C230', col2: '#FF8000', fine: 1.3 },
        // Big TV Judge hovering behind
        { pos: [0, 1.06, -0.26], size: [0.38, 0.24, 0.10], shape: SHAPE.BOX, col: '#1E293B', col2: '#00FFFF', fine: 1.2 },
        // Looming green dot above stadium
        { pos: [0, 1.44, 0.12], size: [0.13, 0.13, 0.13], shape: SHAPE.BALL, col: '#00FF00', col2: '#39FF14', noink: true, fine: 1.45 },
      ],
      limbs: [
        // Trophy handles
        { points: [[-0.22, 0.72, 0], [-0.36, 0.64, 0], [-0.20, 0.50, 0]], rad: 0.025, col: '#F2C230' },
        { points: [[0.22, 0.72, 0], [0.36, 0.64, 0], [0.20, 0.50, 0]], rad: 0.025, col: '#F2C230' },
      ],
    },
  },
  {
    ep: 10,
    id: 'ep-10-red-beard',
    videoId: 'MWCHbOlu8hQ',
    thumbnail: './episodes/ep10.jpg',
    title: 'RED BEARD',
    subtitle: 'or; Loser Sweeps the Stadium',
    runtime: '08:45',
    publishedAt: '2026-10-27',
    stateCode: 1, // Red — Red Beard / Pirate
    accentHex: '#D7263D',
    location: 'The Stadium & Landing Field',
    characters: ['Barbarossa', 'Bronconius', 'Finley', 'Puff', 'Dog Stars'],
    synopsis:
      'The morning after Tournament Day, the Stadium is ankle-deep in popcorn. Bronconius demands a rematch on Tortimer’s new board: loser sweeps the whole bowl alone. Out on the landing field, Finley discovers her backpack empty — Puff has sneaked aboard the Dog Stars’ ship.',
    artifactTitle: 'The Pirate Broom & Poptart Portal',
    artifactNote: 'Barbarossa’s crimson-bearded pirate crest, the stadium sweeping broom, and a humming Poptart-sized dimensional portal.',
    mookQuote:
      'Episode 10: A stupid bet, a stadium full of popcorn, a broom for the loser — and Puff stowing away on the Dog Stars’ ship!',
    geoHandle: {
      id: 'ep-10-red-beard',
      seed: 110,
      solids: [
        // Glowing Poptart-sized rectangular portal
        { pos: [0, 0.78, -0.10], size: [0.34, 0.44, 0.04], shape: SHAPE.BOX, col: '#8000FF', col2: '#00FFFF', noink: true, fine: 1.35 },
        // Red Beard pirate crest / hat
        { pos: [0, 1.24, -0.06], size: [0.26, 0.14, 0.16], shape: SHAPE.BELL, col: '#D7263D', col2: '#8B0000', fine: 1.2 },
        // Broom bristle head
        { pos: [0.26, 0.22, 0.22], size: [0.18, 0.18, 0.12], shape: SHAPE.BELL, col: '#E8B93A', col2: '#C48B4C', fine: 1.2 },
        // Popcorn kernels scattered at base
        { pos: [-0.26, 0.12, 0.24], size: [0.08, 0.08, 0.08], shape: SHAPE.BALL, col: '#FFF8DC', col2: '#F2C230', fine: 1.2 },
        { pos: [-0.12, 0.10, 0.34], size: [0.07, 0.07, 0.07], shape: SHAPE.BALL, col: '#FFF8DC', col2: '#F2C230', fine: 1.2 },
      ],
      limbs: [
        // Broomstick leaning diagonally
        { points: [[0.26, 0.36, 0.22], [-0.18, 1.32, 0.16]], rad: 0.028, col: '#8A6A58' },
      ],
    },
  },
  {
    ep: 11,
    id: 'ep-11-the-big-one',
    videoId: '7BPL2zKEzFQ',
    thumbnail: './episodes/ep11.jpg',
    title: 'THE BIG ONE',
    subtitle: 'or; The Library Has No Bottom',
    runtime: '10:38',
    publishedAt: '2026-10-30',
    stateCode: 2, // Blue — Lake / Deep Library
    accentHex: '#2E5BE6',
    location: 'The Lake & The Infinite Library',
    characters: ['Bronconius', 'Leo', 'Rose', 'Gil', 'Finley', 'Fianna', 'The Fhat', 'Puff'],
    synopsis:
      'Smite Force take Leo to the lake because Bronconius read stork balls are Dwarf’s greatest fishers — Leo sleeps through the entire trip and catches everything. Meanwhile under the Cloister, Finley and Fianna pry open a floor hatch and descend floor after endless floor searching for the grav-drive cards.',
    artifactTitle: 'The Giant Koi & Bottomless Library Hatch',
    artifactNote: 'A leaping golden-orange koi arching above an illuminated spiral library hatch descending into infinite bookshelves.',
    mookQuote:
      'Episode 11: Leo caught the biggest koi in his sleep while Finley and Fianna found out the Cloister library has no bottom.',
    geoHandle: {
      id: 'ep-11-the-big-one',
      seed: 111,
      solids: [
        // Bottomless library hatch rings descending
        { pos: [0, 0.12, 0], size: [0.28, 0.04, 0.28], shape: SHAPE.RING, col: '#B98E62', col2: '#221C29', fine: 1.1 },
        { pos: [0, 0.28, 0], size: [0.22, 0.04, 0.22], shape: SHAPE.RING, col: '#8000FF', col2: '#2E5BE6', noink: true, fine: 1.1 },
        // Giant leaping Koi fish body
        { pos: [0, 0.84, 0], size: [0.20, 0.22, 0.46], rot: [-0.35, 0.2, 0], shape: SHAPE.BALL, col: '#FF8000', col2: '#FFFFFF', fine: 1.3 },
        // Koi tail fin
        { pos: [-0.06, 0.64, -0.44], size: [0.06, 0.22, 0.18], rot: [-0.35, 0.2, 0], shape: SHAPE.BELL, col: '#FF4500', col2: '#FFFF00', fine: 1.2 },
        // Koi dorsal fin
        { pos: [0.04, 1.06, -0.02], size: [0.04, 0.12, 0.22], rot: [-0.35, 0.2, 0], shape: SHAPE.BOX, col: '#FFFFFF', col2: '#FF8000', fine: 1.2 },
      ],
      limbs: [
        // Fishing line arching up to a rod tip
        { points: [[-0.44, 0.14, 0.20], [-0.32, 1.32, 0.12]], rad: 0.022, col: '#8A6A58' },
        { points: [[-0.32, 1.32, 0.12], [0.04, 0.96, 0.34]], rad: 0.012, col: '#00FFFF' },
      ],
    },
  },
  {
    ep: 12,
    id: 'ep-12-matchstick-house',
    videoId: 'AhLTRJh8SJ4',
    thumbnail: './episodes/ep12.jpg',
    title: 'THE MATCHSTICK HOUSE',
    subtitle: "or; It's Not a Bunker",
    runtime: '09:34',
    publishedAt: '2026-11-03',
    stateCode: 5, // Orange — Construction / Matchsticks
    accentHex: '#FF8000',
    location: 'Next Door & Barbarossa’s Camper',
    characters: ['Mook', 'Barbarossa', 'Finley', 'Otis', 'Mayor McCool'],
    synopsis:
      'For community service, Barbarossa has to rebuild the matchstick house he flattened. Mook uncharacteristically volunteers and drafts the blueprints: meter-thick walls, a hatch, zero windows — definitely not a bunker while the green dot parks overhead. Meanwhile Finley bribes Otis and fires up the Groove Machine’s solar sails.',
    artifactTitle: 'The Meter-Thick Matchstick Bunker',
    artifactNote: 'Windowless timber-and-matchstick fortress with top blast hatch and twin golden solar sails unfurling behind it.',
    mookQuote:
      'Episode 12: Meter-thick walls, a top hatch, and no windows is just good thermal insulation! It is NOT a bunker.',
    geoHandle: {
      id: 'ep-12-matchstick-house',
      seed: 112,
      solids: [
        // Thick windowless matchstick house / bunker
        { pos: [0, 0.42, 0], size: [0.42, 0.36, 0.42], shape: SHAPE.BOX, col: '#C48B4C', col2: '#9A6832', fine: 1.2 },
        // Top reinforced hatch
        { pos: [0, 0.80, 0], size: [0.22, 0.06, 0.22], shape: SHAPE.CYL, col: '#475569', col2: '#B98E62', fine: 1.2 },
        // Red matchstick tips lining the cornice
        { pos: [-0.36, 0.80, 0.36], size: [0.07, 0.08, 0.07], shape: SHAPE.BALL, col: '#D7263D', col2: '#FF4500', fine: 1.3 },
        { pos: [0.36, 0.80, 0.36], size: [0.07, 0.08, 0.07], shape: SHAPE.BALL, col: '#D7263D', col2: '#FF4500', fine: 1.3 },
        { pos: [-0.36, 0.80, -0.36], size: [0.07, 0.08, 0.07], shape: SHAPE.BALL, col: '#D7263D', col2: '#FF4500', fine: 1.3 },
        { pos: [0.36, 0.80, -0.36], size: [0.07, 0.08, 0.07], shape: SHAPE.BALL, col: '#D7263D', col2: '#FF4500', fine: 1.3 },
        // Unfurling golden solar sail panel
        { pos: [0, 1.18, -0.34], size: [0.56, 0.26, 0.02], rot: [0.2, 0, 0], shape: SHAPE.BOX, col: '#F2C230', col2: '#FF8000', noink: true, fine: 1.25 },
      ],
      limbs: [
        { points: [[0, 0.82, -0.34], [0, 1.44, -0.34]], rad: 0.024, col: '#B98E62' },
      ],
    },
  },
  {
    ep: 13,
    id: 'ep-13-lights-out',
    videoId: 'IJMqT9mvvkk',
    thumbnail: './episodes/ep13.jpg',
    title: 'LIGHTS OUT',
    subtitle: 'or; Mook Is in Charge',
    runtime: '10:04',
    publishedAt: '2026-11-06',
    stateCode: 9, // Black / Lantern Gold — Night Blackout
    accentHex: '#F2C230',
    location: 'The Cloister & Night Sky Power Lines',
    characters: ['Mook', 'Dale', 'Nova', 'Shelby', 'Kingpin', 'Finley', 'Barbarossa'],
    synopsis:
      'Tortimer is away for the night and leaves Mook in charge of the orphans. Bedtime spirals, Dale tells a ghost story about the Lantern Man, and every light in the Cloister dies — because across town, Finley’s first midnight flying lesson in the Groove Machine just hooked the town’s power line.',
    artifactTitle: 'The Lantern Man’s Beacon',
    artifactNote: 'Glowing amber-gold Cloister lantern suspended from an iron crook, crackling with cyan power-line sparks.',
    mookQuote:
      'Episode 13: I had bedtime completely under control until Dale started the Lantern Man story and Finley snagged the town power line!',
    geoHandle: {
      id: 'ep-13-lights-out',
      seed: 113,
      solids: [
        // Lantern base & cap
        { pos: [0, 0.42, 0], size: [0.20, 0.06, 0.20], shape: SHAPE.CYL, col: '#221C29', col2: '#B98E62', fine: 1.15 },
        { pos: [0, 0.94, 0], size: [0.22, 0.08, 0.22], shape: SHAPE.BELL, col: '#221C29', col2: '#B98E62', fine: 1.15 },
        // Glowing golden lantern core
        { pos: [0, 0.68, 0], size: [0.16, 0.20, 0.16], shape: SHAPE.CYL, col: '#FFFF00', col2: '#FF8000', noink: true, fine: 1.45 },
        // Crackling blue-cyan power line spark orbs
        { pos: [-0.36, 1.18, 0.08], size: [0.06, 0.06, 0.06], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFFFF', noink: true, fine: 1.4 },
        { pos: [0.34, 1.06, -0.06], size: [0.055, 0.055, 0.055], shape: SHAPE.BALL, col: '#00FFFF', col2: '#8000FF', noink: true, fine: 1.4 },
      ],
      limbs: [
        // Iron lantern post & curved shepherd hook
        { points: [[-0.36, 0.05, 0], [-0.36, 1.24, 0], [-0.18, 1.38, 0], [0, 1.26, 0], [0, 1.02, 0]], rad: 0.028, col: '#3B4252' },
        // Snapped power wire
        { points: [[0.44, 1.30, -0.12], [0.28, 1.04, -0.04], [0.46, 0.78, 0.10]], rad: 0.016, col: '#00FFFF' },
      ],
    },
  },
  {
    ep: 14,
    id: 'ep-14-draft-night',
    videoId: 'Ua-E4a9w9eI',
    thumbnail: './episodes/ep14.jpg',
    title: 'DRAFT NIGHT',
    subtitle: 'or; Never Play the Polite One',
    runtime: '10:15',
    publishedAt: '2026-11-10',
    stateCode: 3, // Yellow — Booster Gold
    accentHex: '#E8B93A',
    location: 'Tortimer’s Card Bazaar & Mowersville',
    characters: ['Mook', 'Mush', 'Dale', 'Tortimer', 'Rose', 'Finley', 'Fianna', 'The Fhat'],
    synopsis:
      'Three booster packs each, no trades. Mook pulls absolute junk while first-timer Dale apologizes before every move and plays like a ruthless card shark. Meanwhile Tortimer hands Fianna an overdue slip for the grav-drive cards the Fhat borrowed, sparking a town-wide chase.',
    artifactTitle: 'Three-Pack Booster Fan & Maple Jar',
    artifactNote: 'Fanned metallic Halo booster packs, an overdue library slip, and a glowing amber jar of maple syrup.',
    mookQuote:
      'Episode 14: Dale said "sorry" before every single move and completely demolished my draft deck. Never play the polite one!',
    geoHandle: {
      id: 'ep-14-draft-night',
      seed: 114,
      solids: [
        // Three fanned booster packs
        { pos: [-0.26, 0.82, 0], size: [0.16, 0.28, 0.03], rot: [0, 0, 0.34], shape: SHAPE.BOX, col: '#FF69B4', col2: '#8000FF', fine: 1.25 },
        { pos: [0, 0.90, 0.04], size: [0.16, 0.28, 0.03], rot: [0, 0, 0], shape: SHAPE.BOX, col: '#F2C230', col2: '#FF8000', fine: 1.3 },
        { pos: [0.26, 0.82, 0], size: [0.16, 0.28, 0.03], rot: [0, 0, -0.34], shape: SHAPE.BOX, col: '#00FFFF', col2: '#2E5BE6', fine: 1.25 },
        // Maple syrup jar at base
        { pos: [0, 0.26, 0.22], size: [0.15, 0.20, 0.15], shape: SHAPE.CYL, col: '#C86D1F', col2: '#F2C230', fine: 1.2 },
        { pos: [0, 0.48, 0.22], size: [0.11, 0.05, 0.11], shape: SHAPE.CYL, col: '#D7263D', col2: '#EFE9E0', fine: 1.15 },
      ],
      limbs: [
        // Sparkle arcs over the mythic pull
        { points: [[-0.42, 1.18, 0], [0, 1.36, 0.04], [0.42, 1.18, 0]], rad: 0.018, col: '#FFFF00' },
      ],
    },
  },
  {
    ep: 15,
    id: 'ep-15-the-bowl',
    videoId: 'ibtiBrn1qFM',
    thumbnail: './episodes/ep15.jpg',
    title: 'THE BOWL',
    subtitle: 'or; Somebody Pulled the Plug',
    runtime: '11:38',
    publishedAt: '2026-11-13',
    stateCode: 0, // Cyan — Drained Lake / Water
    accentHex: '#00FFFF',
    location: 'The Drained Lake Basin',
    characters: ['Finley', 'Puff', 'Mook', 'Bronconius', 'Rose', 'Gil', 'Fianna', 'Barbarossa', 'Tortimer'],
    synopsis:
      'Overnight, the only lake on Dwarf vanishes, leaving a colossal dry skate-bowl with a warm, humming hatch at the bottom. Tortimer forbids anyone from going down — so Finley drops in immediately and the whole town follows. Mook just wants to know where the water went before it comes back tonight.',
    artifactTitle: 'The Drained Lake Skate-Bowl',
    artifactNote: 'Concave stone lake-basin dish with a warm glowing bottom drain hatch and Finley’s skateboard mid-carve on the rim.',
    mookQuote:
      'Episode 15: The entire lake disappeared overnight and left a humming hatch at the bottom. Everybody skated in it while I worried about the return tide!',
    geoHandle: {
      id: 'ep-15-the-bowl',
      seed: 115,
      solids: [
        // Concave drained lake bowl (SHAPE.DISH!)
        { pos: [0, 0.62, 0], size: [0.58, 0.42, 0.58], shape: SHAPE.DISH, col: '#5C6F82', col2: '#3A4A5A', fine: 1.25 },
        // Warm humming hatch at the bottom of the bowl
        { pos: [0, 0.24, 0], size: [0.18, 0.05, 0.18], shape: SHAPE.CYL, col: '#FF8000', col2: '#FFFF00', noink: true, fine: 1.4 },
        // Rim whirlpool ring
        { pos: [0, 0.64, 0], size: [0.27, 0.03, 0.27], shape: SHAPE.RING, col: '#00FFFF', col2: '#2E5BE6', noink: true, fine: 1.1 },
        // Skateboard carving the lip
        { pos: [0.42, 0.82, 0.12], size: [0.12, 0.03, 0.34], rot: [0.25, 0.4, -0.55], shape: SHAPE.BOX, col: '#FF69B4', col2: '#FFFF00', fine: 1.3 },
      ],
      limbs: [
        // Rising steam/hum wisps from the hatch
        { points: [[0, 0.30, 0], [-0.06, 0.66, 0.04], [0.05, 1.04, -0.02]], rad: 0.02, col: '#FF8000' },
      ],
    },
  },
  {
    ep: 16,
    id: 'ep-16-grwm',
    videoId: 'TXBdDmkvKaw',
    thumbnail: './episodes/ep16.jpg',
    title: 'GET READY WITH ME',
    subtitle: 'or; #GRWM #StrutDay',
    runtime: '08:46',
    publishedAt: '2026-11-17',
    stateCode: 7, // Pink — Glam / Strut Day
    accentHex: '#FF69B4',
    location: 'The Playhouse Theatre',
    characters: ['Finley', 'Puff', 'Leo', 'TV Gurl', 'Rose', 'Fianna', 'The Fhat', 'Big TV'],
    synopsis:
      'It’s Strut Day — opening night at the Playhouse, Mowersville’s first theatre! Finley, Puff, and Leo style TV Gurl for the runway, Rose helps the boys (badly), Fianna preps the orphans under the Fhat’s ruthless critique, and the Big TV hosts. Puff was not invited onto the runway.',
    artifactTitle: 'The Playhouse Runway Arch',
    artifactNote: 'Velvet-pink Strut Day catwalk, marquee spotlight arch, and a glittering runway crown for TV Gurl’s big debut.',
    mookQuote:
      'Episode 16: Opening night at the Playhouse! Strut Day was pure chaos — and Puff definitely crashed the runway anyway.',
    geoHandle: {
      id: 'ep-16-grwm',
      seed: 116,
      solids: [
        // Pink velvet runway catwalk
        { pos: [0, 0.14, 0.06], size: [0.28, 0.08, 0.56], shape: SHAPE.BOX, col: '#FF69B4', col2: '#D7263D', fine: 1.2 },
        // Spotlight marquee halo arch
        { pos: [0, 0.78, -0.26], size: [0.24, 0.05, 0.24], rot: [Math.PI / 2, 0, 0], shape: SHAPE.RING, col: '#F2C230', col2: '#FF69B4', noink: true, fine: 1.3 },
        // Styled glam star / tiara centerpiece
        { pos: [0, 0.78, 0.08], size: [0.20, 0.16, 0.16], shape: SHAPE.BALL, col: '#FF85C0', col2: '#FFFFFF', fine: 1.3 },
        // Stage spotlights
        { pos: [-0.38, 1.18, -0.22], size: [0.08, 0.08, 0.08], shape: SHAPE.BALL, col: '#FFFF00', col2: '#FFFFFF', noink: true, fine: 1.4 },
        { pos: [0.38, 1.18, -0.22], size: [0.08, 0.08, 0.08], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFFFF', noink: true, fine: 1.4 },
      ],
      limbs: [
        // Playhouse arch pillars
        { points: [[-0.44, 0.14, -0.26], [-0.44, 1.14, -0.26]], rad: 0.032, col: '#B98E62' },
        { points: [[0.44, 0.14, -0.26], [0.44, 1.14, -0.26]], rad: 0.032, col: '#B98E62' },
      ],
    },
  },
  {
    ep: 17,
    id: 'ep-17-cloud-sheep',
    videoId: 'K-tYYCfPAAk',
    thumbnail: './episodes/ep17.jpg',
    title: 'THE CLOUD SHEEP',
    subtitle: 'or; Somebody Followed Me Here',
    runtime: '11:24',
    publishedAt: '2026-11-21',
    stateCode: 8, // White — Canon / Finale
    accentHex: '#FFFFFF',
    location: 'Main Street, Mushroom Meadow & The Stars',
    characters: ['Mook', 'Mush', 'Finley', 'Puff', 'TV Gurl', 'Barbarossa', 'Tortimer', 'Otis', 'The Forager'],
    synopsis:
      'The cloud sheep from Strut Day followed someone home and stood under the lamp outside the Cloister all night staring at TV Gurl’s window. Mook, Mush, and Finley trail it up the long stair — Mush ties a scarf around its leg, Barbarossa throws a net, and then it stands on two legs, shakes off the wool, and reveals the Forager. Everyone piles into the Groove Machine for a dogfight straight into the stars.',
    artifactTitle: 'The Cloud Sheep / Forager Reveal',
    artifactNote: 'Billowing white wool-cloud fleece parting around the tall dark bipedal Forager silhouette, tied with Mush’s crimson scarf.',
    mookQuote:
      'Episode 17 — our Season Finale! That cloud sheep stood outside TV Gurl’s window all night... then shook off its wool and revealed the Forager!',
    geoHandle: {
      id: 'ep-17-cloud-sheep',
      seed: 117,
      solids: [
        // Tall dark Forager core revealed beneath the wool
        { pos: [0, 0.72, 0], size: [0.16, 0.42, 0.16], shape: SHAPE.CYL, col: '#1C1526', col2: '#4C1D95', fine: 1.25 },
        // Glowing Forager eyes
        { pos: [-0.07, 1.06, 0.15], size: [0.04, 0.04, 0.03], shape: SHAPE.BALL, col: '#00FF00', col2: '#FFFFFF', noink: true, fine: 1.5 },
        { pos: [0.07, 1.06, 0.15], size: [0.04, 0.04, 0.03], shape: SHAPE.BALL, col: '#00FF00', col2: '#FFFFFF', noink: true, fine: 1.5 },
        // Billowing white cloud-sheep wool puffs shedding outward
        { pos: [-0.30, 0.80, 0.10], size: [0.22, 0.20, 0.22], shape: SHAPE.BALL, col: '#FFFFFF', col2: '#E2E8F0', fine: 1.3 },
        { pos: [0.30, 0.82, -0.08], size: [0.22, 0.20, 0.22], shape: SHAPE.BALL, col: '#FFFFFF', col2: '#E2E8F0', fine: 1.3 },
        { pos: [0, 0.62, -0.26], size: [0.24, 0.20, 0.20], shape: SHAPE.BALL, col: '#FFFFFF', col2: '#CBD5E1', fine: 1.25 },
        { pos: [0, 1.28, -0.06], size: [0.20, 0.16, 0.20], shape: SHAPE.BALL, col: '#FFFFFF', col2: '#F8FAFC', fine: 1.25 },
        // Starfield halo ring
        { pos: [0, 1.38, 0], size: [0.24, 0.03, 0.24], rot: [0.2, 0, -0.15], shape: SHAPE.RING, col: '#00FFFF', col2: '#FFFFFF', noink: true, fine: 1.2 },
      ],
      limbs: [
        // Two standing legs
        { points: [[-0.10, 0.34, 0], [-0.12, 0.04, 0.04]], rad: 0.042, col: '#1C1526' },
        { points: [[0.10, 0.34, 0], [0.12, 0.04, -0.04]], rad: 0.042, col: '#1C1526' },
        // Mush's red scarf wrapped around the leg and trailing!
        { points: [[0.12, 0.16, 0], [0.32, 0.18, 0.18], [0.46, 0.10, 0.30]], rad: 0.032, col: '#D7263D' },
      ],
    },
  },
];

export function getEpisodeByNumber(epNum) {
  return EPISODES_1_17.find((e) => e.ep === Number(epNum)) || null;
}
