// What the sections of Home lead with. Pictures are 16:9 unless a comment says otherwise.
import { HALO_CARDS } from "./haloCards.js";

// The film at the top of the Films section. `clip` is a silent loop in public/clips/. The row under it comes from films.js.
export const FILM_LEAD = {
  title: "Long Division", length: "Ten episodes, 41 minutes",
  line: "In the city of Tally, people pay with days they’ve lived. Then somebody steals one.",
  clip: "long-division-fall", wide: "long-division-fall-wide", alt: "A child jumps from the edge of a city at night with a dog in her arms, and her coat fills like a sail",
};

// Paintings, in public/images/paintings/: 4:5, and a bigger copy for big screens. The next one comes through when you rub the one on top.
// `print` is its number in shop.js, when that painting is for sale.
export const PAINTINGS = [
  { src: "/images/paintings/blueyel.jpg", big: "/images/paintings/blueyel-big.jpg", alt: "Yellow squares outlined in blue" },
  { src: "/images/paintings/goldcity.jpg", big: "/images/paintings/goldcity-big.jpg", alt: "A city of small squares under a gold sky", print: "18" },
  { src: "/images/paintings/circles.jpg", big: "/images/paintings/circles-big.jpg", alt: "Red, white and blue circles on teal", print: "19" },
  { src: "/images/paintings/palms.jpg", big: "/images/paintings/palms-big.jpg", alt: "Palm trees scattered with small squares", print: "12" },
  { src: "/images/paintings/island.jpg", big: "/images/paintings/island-big.jpg", alt: "An orange island in blue dots", print: "14" },
  { src: "/images/paintings/burst.jpg", big: "/images/paintings/burst-big.jpg", alt: "A burst of tiny squares in every colour", print: "17" },
];

export const HALO_COUNT = HALO_CARDS.length;

// The breakdowns on Home, in this order: [slug, a 16:9 picture if the post's own is already on the page].
export const HOME_BREAKDOWNS = [["room-for-everyone"], ["nothing-comes-after-nine", "/clips/nine-ten.jpg"], ["long-division"], ["kindling", "/images/breakdowns/kindling-book-2.jpg"]];
