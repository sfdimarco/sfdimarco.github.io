// The films page (/#/films). Unlike the episodes, these play from files on this site, in public/films/.
// Pictures are 16:9, in public/images/films/.
// Set `flashing: true` when a film or a season has fast flashing pictures; the page then says so.
// YOUTUBE holds the id of each film that is on YouTube (unlisted, full HD). A film with an id plays from there; one without plays its file.
const YOUTUBE = {
  "carry-the-one-01": "MYCDggmCpTQ",
  "carry-the-one-02": "RwJ3jcqiuns",
  "carry-the-one-04": "5C8NJTxVfrU",
  "carry-the-one-05": "MrhTAJmYRW4",
  "carry-the-one-06": "QCuIZFBxKDI",
  "carry-the-one-07": "bCHfFYnuf9w",
  "carry-the-one-09": "kls42L44cA4",
  "carry-the-one-10": "I5RfcYYzEHE",
};
const mp4 = (name) => [{ src: `/films/${name}.mp4`, type: "video/mp4" }];

export const SEASONS = [
  {
    id: "carry-the-one",
    title: "Carry the One",
    up: [3], // the episodes that play from public/films/; the others show up once YOUTUBE has their id
    length: "Nine episodes, 48 minutes",
    description: "Ten worlds are beads on a giant abacus, and the red One has gone missing. Mook, two dogs and a lantern called Carry fly out to put it back.",
    note: "Episode 8 comes later.",
    flashing: true,
    image: "/images/films/carry-the-one.jpg",
    episodes: [
      [1, "Carry the One", "6:29", "The One has gone missing, so they go and find it."],
      [2, "Borrow", "6:09", "A sea one inch deep, and a captain who stopped painting."],
      [3, "Remainder", "5:20", "Carry splits into hundreds, and one little piece likes it there."],
      [4, "Root", "5:03", "The forest eats names. This time it’s Mook who forgets."],
      [5, "Times", "4:34", "A thousand copies of Carry, and every one says yes."],
      [6, "Equals", "4:41", "Two moons at war, and a wall down the middle of a face."],
      [7, "Odds", "4:28", "A funfair full of every choice he didn’t make."],
      [9, "Nine", "3:58", "The Eraser takes everything. Carry stands in the way."],
      [10, "Ten", "6:59", "After nine there’s no next number, so you carry the one."],
    ],
  },
  {
    id: "long-division",
    title: "Long Division",
    length: "Ten episodes, 41 minutes",
    description: "In the city of Tally, people pay with days they’ve lived. Then somebody steals one from the most dangerous family in town, and she’s eight years old.",
    image: "/images/films/long-division.jpg",
    episodes: [
      [1, "Zero", "4:17", "The thief is under Pike’s own bed."],
      [2, "Two", "3:52", "Sunday dinner, seen from under the table."],
      [3, "Three", "3:56", "Never tell a singer a secret."],
      [4, "Four", "3:48", "A day off at the docks. Then they come for the child."],
      [5, "Five", "3:51", "A forger paints a day that never happened."],
      [6, "Six", "3:35", "Mudge gets in the ring."],
      [7, "Seven", "4:13", "The whole city falls asleep, except one."],
      [8, "Eight", "4:21", "The surgeon says what he did."],
      [9, "Nine", "3:48", "Mama Nine, alone with the child."],
      [10, "One", "5:21", "The one that was missing."],
    ],
  },
].map(({ up, ...season }) => ({
  ...season,
  episodes: season.episodes.filter(([number]) => !up || up.includes(number) || YOUTUBE[`${season.id}-${String(number).padStart(2, "0")}`]).map(([number, title, length, line]) => {
    const name = `${season.id}-${String(number).padStart(2, "0")}`;
    return { number, title, length, line, image: `/images/films/${name}.jpg`, files: mp4(name), youtube: YOUTUBE[name] };
  }),
}));

export const FILMS = [
  {
    id: "nothing-comes-after-nine", title: "Nothing Comes After Nine", length: "9:52", flashing: true,
    description: "A painted myth about ten number gods, and the one who carries the light.",
    image: "/images/films/nothing-comes-after-nine.jpg", files: mp4("nothing-comes-after-nine"),
  },
  {
    id: "kindling", title: "Kindling", length: "4:24", flashing: true,
    description: "Mook talks in squares. Everybody else talks in circles. Mush catches every piece.",
    image: "/images/films/kindling.jpg", files: mp4("kindling"),
  },
  {
    id: "book-of-scooter", title: "The Book of Scooter", length: "5:42", flashing: true,
    description: "A pop-up book that opens by itself, with words and paintings by Sean DiMarco.",
    image: "/images/films/book-of-scooter.jpg", files: mp4("book-of-scooter"),
  },
].map(film => ({ ...film, youtube: YOUTUBE[film.id] }));
