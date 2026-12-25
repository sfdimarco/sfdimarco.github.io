// The picture cards on Home.
// A card: { title, line, image, alt } plus one link: `to` for a page of this site ("/halo"), `href` for anything else ("/geov/", "https://…").
// Pictures are 16:9. `art: "halo"` draws real HALO cards in place of an image.
import { GEOV_URL } from "./show.js";
import { HALO_CARDS } from "./haloCards.js";

export const WORKING_ON = [
  { title: "GeoV Studio", line: "Make a cartoon in your browser. Free, no account.", href: GEOV_URL, image: "/geov/img/card-geov.jpg", alt: "GeoV Studio, the animation studio in the browser" },
  { title: "HALO", line: `The card game from the show. Playtest it in your browser. ${HALO_CARDS.length} cards.`, to: "/halo", art: "halo", alt: "Three HALO cards: KICKFLIP, Barbarossa and Toadstool Guard" },
  { title: "How the show gets made", line: "One producer, an AI production team, and every step from pitch to YouTube.", to: "/breakdowns/how-an-episode-gets-made", image: "/images/show/mook-turnaround-2020.jpg", alt: "Mook drawn from eight sides, under the show’s five colours" },
];

// Films and other work. Add a card and the row appears under “Working on now”.
export const MORE_WORK = [];
