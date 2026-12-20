# Eat the Boss's shit to promote

The playable game is in `static/play/eat-the-boss/`. Hugo copies this directory directly to `public/play/eat-the-boss/`; it does not need an iframe, Node.js runtime, or separate deployment workflow.

- Public game URL: https://shandelstudio.github.io/play/eat-the-boss/
- Game information page: `content/games/eat-the-boss/index.md`
- Homepage entry: `content/_index.md`
- The existing Games section automatically lists the information page.

Keep all the game's HTML, CSS, JavaScript and PNG assets together in this directory when updating it. Internal game resource URLs are relative. The existing stylesheet requests Google Fonts and has system fallbacks. Music and effects are synthesized in the browser.

The game uses `localStorage` for progress and mute preference. It does not use accounts, a backend, or a leaderboard. Fullscreen is requested after Play, with an immersive CSS layout when native fullscreen is unavailable.

Publish through the existing Hugo workflow in `.github/workflows/gh-pages.yml`. Do not replace that workflow with the standalone ZIP's `pages.yml`: that would publish the game over the whole studio site.

The September 21 update replaces coffee with cash, makes each middle manager the sole opponent and drop source, gives boss introductions seven seconds with a paused deadline, and cleans sprite matte residue without removing enclosed white clothing. Screenshots are page resources under `content/games/eat-the-boss/screenshots/`.

Run the regression tests with Node.js 24 from the repository root:

```sh
node --test tests/eat-the-boss/*.test.mjs
```

The homepage links to game information. The Games catalog gives each game the same card layout and a link to its own information page; the browser Play button appears on the game's information page. Catalog images, platform labels, and summaries are defined in each game's front matter. Keep the existing studio publishing workflow when updating the game.

The September 23 update adds automatic elevator rides between floors, four increasing body sizes with the outfit upgrades and a larger final CEO, persistent floor splats for missed poop, and a sinking animation before the retry screen. `career.js` holds the timing and career tiers, and `cinematics.js` draws the transitions. Boss instructions appear only before combat; the floor warning graphics and HUD remain visible during fights. Progress saves when a promotion is earned, and retry resets the current floor's dirt and score to the attempt's starting score.

The visual polish update replaces runtime body stretching with separately drawn transparent sprites in `assets/career-redrawn.png`, including three promotion outfits and three heavier final CEO poses. Every sprite preserves its original aspect ratio. `assets/elevator.png` supplies a matching walnut/brass cabin and textured sliding doors. Prompts and asset provenance are in [game-art-notes.md](game-art-notes.md).

Poop catches use brown particles and a matching mouth effect; gold catches use ochre, and cash retains its green healing effect. Floating score/damage/payday text is removed; the quota, health and boss HUD still show gameplay feedback. The final boss switches directly to its faster second round after hit four, without freezing the deadline, clearing airborne drops, or pausing input.

The September 27 update replaces every file hazard (including held items and manager attacks) with the shared `assets/email.svg` envelope. The landing screen's Challenge button opens a separate challenge catalog. Its first entry, Email Overload, is an endless survival mode with three hearts, a three-second countdown, aimed email throws, progressively faster flight/cadence and two- or three-email volleys after 30/90 seconds. Pausing or hiding the tab stops the survival clock. On defeat, an email pile animation leads into survived/best times and Retry/Challenges navigation.

Challenge records use the independent `eat-the-boss-challenges-v1` localStorage key, indexed by challenge ID, with seconds stored to millisecond precision. Results show minutes, seconds and tenths. Records are saved on defeat, pause, leaving the run and pagehide; no account or remote leaderboard is used. Career progress is not modified by challenge runs. `challenges.js` contains the catalog metadata, difficulty curve, time formatting, record normalization and swept email collision logic.

## Challenge hallway

The Challenge button opens a hallway with three independently selectable doors. Each room has a short rules dialog. Players can pause or finish a run and select Challenges to return to the hallway. The rooms leave the saved career intact.

- Email Overload keeps its survival record on this browser.
- Office Rivals is a 90-second race against May and Max. The closest eligible employee gets each catch. A tie with either bot starts a fresh round, even when the other bot is ahead. Otherwise only a clear first place wins.
- Poopminton is a 90-second duel against May. Move horizontally and tap Shoot or press Space. One touch can keep dragging while a second touch fires. Most hits wins. Each tie starts a fresh round with a quicker, more accurate opponent.

The two timed rooms show the previous scores on a tie, reset scores and projectiles, and start a full new clock after the countdown. Scores apply only to the current round. `competition.js` handles the two simulations. `competition-art.js` draws the players and match effects. `challenge-ui.js` and `hall.css` handle the doors, rules, controls, timers and results. Run `node --test tests/eat-the-boss/*.test.mjs` from the repository root.
