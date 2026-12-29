// The films page (/#/films). Unlike the episodes, these play from files on this site, in public/films/.
// Pictures are 16:9, in public/images/films/.
// Set `flashing: true` when a film has fast flashing pictures; the page then says so.
const mp4 = (name) => [{ src: `/films/${name}.mp4`, type: "video/mp4" }];

export const SEASON = {
  id: "long-division",
  title: "Long Division",
  length: "Ten episodes, 41 minutes",
  description: "In the city of Tally, people pay with days they’ve lived. Then somebody steals one from the most dangerous family in town, and she’s eight years old.",
  image: "/images/films/long-division.jpg",
  episodes: [
    ["Zero", "4:17", "The thief is under Pike’s own bed."],
    ["Two", "3:52", "Sunday dinner, seen from under the table."],
    ["Three", "3:56", "Never tell a singer a secret."],
    ["Four", "3:48", "A day off at the docks. Then they come for the child."],
    ["Five", "3:51", "A forger paints a day that never happened."],
    ["Six", "3:35", "Mudge gets in the ring."],
    ["Seven", "4:13", "The whole city falls asleep, except one."],
    ["Eight", "4:21", "The surgeon says what he did."],
    ["Nine", "3:48", "Mama Nine, alone with the child."],
    ["One", "5:21", "The one that was missing."],
  ].map(([title, length, line], i) => {
    const number = String(i + 1).padStart(2, "0");
    return { title, length, line, image: `/images/films/long-division-${number}.jpg`, files: mp4(`long-division-${number}`) };
  }),
};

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
];
