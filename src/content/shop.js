// Everything for sale, and every place it's sold. This is the only file to change when something new goes up.
import { SHOP_URL } from "./show.js";

const at = (id) => `https://www.redbubble.com/shop/ap/${id}`; // one design, on everything it can be printed on
const art = (n, id, name) => ({ n, id, name, image: `/images/shop/${n}.jpg`, url: at(id) });

// Mook's paintings. [picture in public/images/shop, Redbubble's number for it, its name there]. Checked against the shop Dec 29, 2026.
export const PRINTS = [
  art("18", 186927571, "Golden City"), art("23", 186926494, "Golden Squares in Blue Outline"), art("14", 186927717, "Orange Island"),
  art("19", 186927575, "Floating Circles"), art("17", 186927577, "Mosaic Burst"), art("12", 186927722, "Palm Jungle"),
  art("27", 186926371, "Linked Navy Squares"), art("24", 186926453, "Yellow Squares over Cobalt Blue"), art("25", 186926420, "Red and Blue Plaid Patchwork"),
  art("15", 186926341, "Gold Squares on Deep Blue"), art("22", 186926501, "Blue and Green Tiles"), art("13", 186927718, "Orange Square in a Storm"),
  art("16", 186927582, "Green and Gold"), art("26", 186926391, "Lilac Field"), art("21", 186927164, "Bold Primary Waves"),
  art("20", 186927206, "White Abstract"), art("01", 186927710, "Electric Cyan"),
];
// Made with the pattern generator that was built from those paintings. Keep the two lists apart: these aren't painted by hand.
export const PATTERNS = [
  art("11", 186927919, "Teal Stained Glass"), art("06", 186927968, "Cobalt Blue"), art("04", 186927987, "Mustard and Olive Stripes"),
  art("03", 186928032, "Sage Green"), art("09", 186927920, "Maroon and Blue Plaid"), art("07", 186927971, "Blue and Gold"),
  art("10", 186927914, "Teal Confetti"), art("05", 186927986, "Navy and Rust"), art("02", 186928060, "Rust and Olive"), art("08", 186927922, "Blue Mosaic Waves"),
];
export const printOf = (n) => PRINTS.find(p => p.n === n);

// Other places to buy, like another print shop or a texture pack: { name, line, url, image }. The shelf on the Shop page shows
// itself as soon as there's one here. List only what somebody can buy today.
export const MORE_SHOPS = [];

export const REDBUBBLE = { name: "MookSquares on Redbubble", url: SHOP_URL };

// PATREON. `now` says only what a visitor finds there today. When paid membership is running again, set `paid` and it takes over.
export const PATREON = {
  url: "https://www.patreon.com/mookandmush",
  now: "Join up there to hear when something new goes up.",
  paid: "",
  button: "Go to Patreon",
};

// HIRE. The page stays a plain hello while `offer` is null: { title, points: [[big, small]], note }.
export const HIRE = { offer: {
  title: "A small film, made for your story",
  points: [["30 to 45 seconds", "One finished animated film."], ["One round of changes", "You watch it, you say what to fix."], ["$850", "One price for all of it."], ["Widescreen MP4", "Ready to post, or to play in a room."]],
  note: "You hear whether your date works before you pay. Who owns the finished film is agreed in writing before work begins.",
} };
