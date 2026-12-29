// What the sections of Home lead with. Pictures are 16:9 unless a comment says otherwise.
import { HALO_CARDS } from "./haloCards.js";

// The film at the top of the Films section. `clip` is a silent loop in public/clips/. The row under it comes from films.js.
export const FILM_LEAD = {
  title: "Long Division", length: "Ten episodes, 41 minutes",
  line: "In the city of Tally, people pay with days they’ve lived. Then somebody steals one.",
  clip: "long-division-fall", alt: "A child jumps from the edge of a city at night with a dog in her arms, and her coat fills like a sail",
};

// Paintings, 4:5, in public/images/paintings/.
export const PAINTINGS = [
  { src: "/images/paintings/blueyel.jpg", alt: "Yellow squares outlined in blue" },
  { src: "/images/paintings/goldcity.jpg", alt: "A city of small squares under a gold sky" },
  { src: "/images/paintings/circles.jpg", alt: "Red, white and blue circles on teal" },
  { src: "/images/paintings/palms.jpg", alt: "Palm trees scattered with small squares" },
  { src: "/images/paintings/island.jpg", alt: "An orange island in blue dots" },
  { src: "/images/paintings/burst.jpg", alt: "A burst of tiny squares in every colour" },
];

// Games and other worlds. A card: { title, line, image, alt } plus one link: `to` for a page of this site, `href` for anything else.
// `art: "halo"` draws real HALO cards and `art: "harbor"` draws First Road’s harbour, in place of an image.
export const GAMES = [
  { title: "HALO", line: `The card game from the show. Playtest it in your browser. ${HALO_CARDS.length} cards.`, to: "/halo", art: "halo", alt: "Three HALO cards: KICKFLIP, Barbarossa and Toadstool Guard" },
  { title: "First Road", tag: "IN DEV", line: "A playable RPG. Set out with a familiar and get to know the towns that keep the road alive.", to: "/first-road", art: "harbor", alt: "" },
];

// The breakdowns on Home, by slug, in this order.
export const HOME_BREAKDOWNS = ["room-for-everyone", "nothing-comes-after-nine", "long-division", "kindling"];
