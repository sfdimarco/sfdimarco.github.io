# Mook and Mush website

The show’s home at https://sfdimarco.github.io/: Home, Episodes, Films, HALO, Shop, Breakdowns, About and Work with Mook, with Faulty Tolerance and First Road linked from Home and the footer. Built with the existing React + Vite + HashRouter stack.

YouTube: [@MookandMush](https://www.youtube.com/@MookandMush). The shared links (channel, email, GitHub, LinkedIn, GeoV) live in `src/content/show.js`.

GeoV has two addresses: `/geov/` is the page that says what it is (`public/geov/`), and `/GeoV-Studio/` is the studio itself, from its own repo.

## Work locally

Use a Node version supported by the locked Vite version (Node 20.19+ or 22.12+).

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production output is `dist/`. GitHub Pages builds and deploys **pushes to `main`**, through `.github/workflows/pages.yml`. Work on a feature branch until the result is approved for publication.

## Add a cartoon

Edit `src/content/episodes.js`. Add a record at the top of the array with a unique `id`, the YouTube `videoId`, `title`, `publishedAt` in `YYYY-MM-DD` form, and a short `description`. Array order controls the archive and Home’s latest episode. Use the upload’s actual title and date; production episode numbering may differ. The player uses the matching YouTube thumbnail. Every player has a separate direct watch link.

## Change what's for sale

Everything the site sells is in `src/content/shop.js`. `PRINTS` and `PATTERNS` are the designs on Redbubble; each needs its Redbubble number and a picture in `public/images/shop/`. A new shop goes in `MORE_SHOPS` (`name`, `url`, `image`, `line`) and gets its own wall on the Shop page. `PATREON.now` says what is really on Patreon today; fill in `PATREON.paid` when members get something, and it takes over. `HIRE.offer` puts a priced offer on the Work with Mook page; while it is `null` the page only invites people to write. A painting in `src/content/work.js` with a `print` id links to its own prints from Home.

The shelf at the foot of every page (`src/components/Shelf.jsx`) leads to the shop, Patreon and Work with Mook.

## Add a film

The films page (`/#/films`) plays files from this site. Put the film in `public/films/` as an H.264 MP4 at 1280 × 720 with fast start, and its picture (16:9) in `public/images/films/`. Then add a record to `FILMS` in `src/content/films.js`; Home shows it too. An episode of a season goes in `SEASONS`; `up` says which episodes of Carry the One are on the site. Set `flashing: true` if the film has fast flashing pictures.

GitHub refuses a file over 100 MB, and a Pages site can be up to 1 GB in all. The thirteen films of December 2026 use about 380 MB of it, so full HD copies go on YouTube, unlisted. Put the id of the YouTube copy in `YOUTUBE` in `src/content/films.js` and the page plays that one instead of the file.

## Add a breakdown

Edit `src/content/breakdowns.js`. Add a record at the top with `slug`, `title`, `publishedAt`, `category`, `summary`, `image`, `imageAlt`, and `body`. Set `episodeId` to an episode’s `id` to add a related watch link, or `film` to a film’s title to link to Films. Set `clip` to lead with a silent loop.

`body` is a list of blocks: a paragraph (plain text), `{ h }` a sub-heading, `{ list }`, `{ img, alt }`, `{ clip, alt }`, `{ pair: [{ src, label }, { src, label }] }` for two pictures side by side (`tall: true` stacks them on a phone), `{ script, see, who, say }` for a line of script, `{ facts: [[number, name]] }` and `{ credits: [[who, what]] }`. New pictures go in `public/images/breakdowns/`.

Articles appear in the archive, its search, and the recent posts on Home. Routes use `/#/breakdowns/your-slug`, so GitHub Pages can load shared links directly.

## Change what Home leads with

Home is a stack of wide bands, one for each kind of work, and somebody from the show lives on most of them. Edit `src/content/work.js`: `FILM_LEAD` is the big moving picture, `PAINTINGS` the paintings that turn into each other, and `HOME_BREAKDOWNS` which posts show (each with an optional picture). The latest cartoon and the row of films fill themselves in.

The characters are the show's own GeoV rigs in `public/mush/cast.js`, drawn live. `src/components/MushYard.jsx` is Mush, `src/lib/actors.js` decides what Puff, Finley, Leo and Mook do, and `src/components/Actor.jsx` is the stage under them: it stops off screen, stays at 30 frames a second or less, and holds one still pose when the visitor asks for reduced motion. `JumpTitle.jsx`, `RubPainting.jsx` and `HaloTable.jsx` are the title, the paintings and the cards.

A moving picture is a silent loop: `public/clips/<name>.mp4` (960 × 540, H.264, no sound, under about 2 MB) with its first picture beside it as `<name>.jpg`. It plays while it is on screen and has its own pause button.

## The letters and characters on the other pages

`src/components/PageTitle.jsx` writes a page's name in Mook's hand. `act` picks what the letters do when touched, one for each page. The characters on these pages are in `src/lib/actors2.js` and use `public/mush/cast2.js` as well, which only loads when one of them comes on screen. Their styles are in `src/styles/town.css`.

## Visual sources

The flat five-colour palette and original artwork come from the show bible. `src/lib/haloHand.js` preserves the custom `mm_uncial7.js` glyph paths with only their required deterministic helpers from `mm_core.js`. `HaloLettering.jsx` keeps equivalent HTML text, provides a text fallback, and freezes the boil for reduced motion. There are no external font dependencies.

Source references for the initial article drafts and artwork are recorded in [docs/content-sources.md](docs/content-sources.md).

Legacy portfolio pages and standalone tools remain in Git history/source, but the new application’s navigation and routes centre on the show. The old `/work` and `/lab` hash routes redirect to Home; any other unknown address gets the Lost page.
