# The living museum

The main museum combines the authored galleries with a persistent browser visit. Mook and Mush share a meadow workshop, food and material counters, and gallery upkeep. Their eyes and splat-brain activity feed the same decision loop. The main museum continues reading its existing collection archive.

The public watch page follows one separate autonomous museum. The Pages workflow runs both artists in a fresh, network-isolated Chromium session once an hour and on site releases. Each run resumes from the last published workshop state. The browser session lasts long enough for both artists to make new choices, then Pages publishes the latest scene and activity. Visitors cannot write to this shared session. The public feed does not use the live Cloudflare namespace or browser memories.

## Build

From the website root, run the following commands.

```sh
npm ci
npm run build
npm ci --prefix museum-app
npm --prefix museum-app run build:pages -- ../dist/museum --living
node --test museum-app/scripts/*.test.mjs
```

Install the renderer and run the public session with the commands below. Set `MUSEUM_FRESH_RUN=1` only for local validation with an empty workshop.

```sh
npm exec --prefix museum-app -- playwright install chromium
node museum-app/scripts/publish-watch.mjs dist/museum
```
