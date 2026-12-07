# The living museum

The main museum combines the authored galleries with a persistent browser visit. Mook and Mush share a meadow workshop, food and material counters, and gallery upkeep. Their eyes and splat-brain activity feed the same decision loop. The main museum continues reading its existing collection archive.

The public watch page follows one separate autonomous museum. The Pages workflow runs both artists in a fresh, network-isolated Chromium session once an hour and on site releases. Each run resumes from the last published workshop state. The browser session lasts long enough for both artists to make new choices, then Pages publishes the latest scene and activity. Visitors cannot write to this shared session. The public feed does not use the live Cloudflare namespace or browser memories.

## How the artists work

Each Splat Brain owns a studio cortex. It receives the artist's live retina, access to its own experience log, body signals, and the museum's available tools. It chooses the action and prepares the artwork's plan. The museum resolves movement and support, applies the selected tool, and reports the outcome to the same brain.

For painting, the brain uses a new camera sample of the chosen subject from the easel position. The live drawing session deposits the marks before the museum hangs the work. For sculpture, the brain can use the distribution of foreground across the sampled image to shape a GEO_SPLAT profile. It can check the result through its own eyes. Storing an obstructing sculpture keeps the original pieces and their dependent supports together in storage.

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
