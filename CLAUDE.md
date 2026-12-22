# Project notes

Requirements from the original "Workout Generator" planning doc:

- Phone app (target: Android).
- Timer: 40 on & 20 off, with 3-second countdown (done in `index.html`).
- The user enters exercises into a database. On demand, Claude generates a mix or a plan from them (not built yet; the Generator tab currently builds workouts from fixed templates).

Code layout: the app is `index.html` (plain HTML, CSS and JavaScript, no bundler). Fonts are bundled in `fonts/`; the only network dependency is the YouTube IFrame API, which loads only when a video is needed.
Android: Capacitor 9 (`android/`, `capacitor.config.json`, app id `com.workoutgenerator.app`). `npm run android:sync` copies `index.html` and `fonts/` into `www/` and syncs. The Capacitor CLI needs Node 24 (in a Node 22 container, run it with `npx -y node@24 node_modules/@capacitor/cli/bin/capacitor ...`). `.github/workflows/build-apk.yml` builds the debug APK on every push to `main`, signed with the committed `android/app/debug.keystore` so updates install over each other.
Native plugins are used through `window.Capacitor.Plugins` (no bundler): `App` for the Android back button (same as the on-screen Back, a second press to end a workout, exit at home) and `KeepAwake` in place of the browser's Wake Lock API.
Screens are `<section class="screen" id="s-...">` elements (home, templates (workout type), time, workout, warm, exset, run, timer, library), and `go(id)` / `back()` / `goHome()` slide between them.
localStorage keys: `repTimer` (standalone timer settings), `repTimerPlan` (stretch and exercise on/off times; rounds always come from the workout), `repTimerExercises` (exercise list), `repTimerSeeded` (IDs of starter exercises already added, so a deleted one doesn't come back), `repTimerWorkout` (last generated workout, see Generator). `repTimerTagFixes` (IDs of one-time tag corrections already applied; the corrections live in the `TAG_FIXES` list above `loadEx()`, e.g. Inch worms, Tabletop hold, Scapular push-up with knee drive and Plank up-downs became Full-Body).
Exercise shape: `{ id, name, tags[], video (YouTube ID), start, end }`, with times in seconds. Starter clips are 12 seconds (end = start + 12). `repTimerClip12` marks the one-time change of saved starter clips from 5 to 12 seconds (only clips still at their starter start and 5-second length).

Generator: `TYPES` in `index.html` (Full body, Mobility, Upper body), each with `times` for 10/15/20/25/30 minutes, taken from the user's "Workout Generator Rules" sheet (Claude Sheets artifact "Workout Generator"). The sheet is the source of truth for these rules.
Each time is a list of sections. A section has `label`, `run` (run-screen label), `timer` (`warm` or `ex`: which on/off times it uses), `kind` (`stretch` or `ex`), `slots` (one tag per slot: `S` = any stretch, `Dynamic-Stretch`, `Static-Stretch`, `any` = any non-stretch, or a tag), optional `shuffle` (main exercises are shuffled; stretch blocks keep their order: Mobility runs dynamic then static, and its cool-down ends static) and optional `repeat` (a circuit: the same exercises in the same order, `repeat` times).
- Full body 25 min: 4 stretches, a 9-exercise circuit ×2, then 3 HIIT. Full body 30 min: 5 stretches, an 8-exercise circuit ×3, then 1 HIIT.
- One exercise per slot, no repeats in a workout. `generate` fills the slot with the fewest candidates first (best of 12 tries), so scarce tags aren't used up elsewhere. When nothing with the slot's tag is left, a random exercise of the same kind stands in (the user's choice; labelled "(stand-in)" on the card). "Not enough exercises." only shows when a slot can't be filled at all.
- Swap picks another unused exercise for the same tag (stand-in if none).
- Rounds can't be changed: the timer screens show them (one per slot, circuits multiplied) and only on/off times are editable.
- `repTimerWorkout` is `{ type, mins, slots: [exercise id or null], want: [tag per slot] }`; anything else is dropped on load.
- The library is short on HIIT (4; Static-Stretch has 15, and Mobility 30 needs 10); the user plans to add more.
The workout run (`buildSegs`) is: get ready (10 s, `RUN_READY_SECONDS`, so the first clip can load; the standalone timer keeps 3 s), then on/off for each slot in order, with no pause between sections. Each rest shows the next exercise.
Design: colours come from bumper plates (red on, blue off, yellow get ready, green done); Big Shoulders Display for titles and numbers, Barlow for everything else.

Robustness notes:
- Saved exercises are validated on load (`cleanExercises`: 11-character YouTube ID, numbers for times, known tags). Unreadable data is copied to `repTimerExercisesBackup` before anything overwrites it.
- Cues: start tone, two quick halfway tones (and a double buzz) on work intervals of 4 s or more, 3-2-1 countdown. Tones peak at full gain and go through `audioOut` (gain 2) into a limiter (DynamicsCompressor) for loudness without distortion.
- Beeps are scheduled ahead on the Web Audio clock (`intervalCues`, `doneCues`, `scheduleRun`, `scheduleTimer`) whenever a timer starts, resumes or skips, and cancelled (`cancelTones`) on pause, reset or leaving. Ticks only redraw and vibrate. On Android, `bgOn`/`bgOff` start and stop a foreground service (`@capawesome-team/capacitor-android-foreground-service`, type mediaPlayback, low-importance "workout" channel, icon `ic_stat_workout`) so the app isn't frozen in the background; the plugin also holds a partial wake lock.
- Delete in the Exercises list needs a second tap within 3 seconds.
- Timers chain intervals from the previous end time (`enter(mode, startAt)`, `enterSeg(first, startAt)`), so after the app returns from the background they catch up to the right point without a burst of beeps.
- YouTube players: the iframe is 160px taller than its 16:9 box (`top: -80px`) so YouTube's title bar and controls fall outside the visible area, with `pointer-events: none`. Captions are off (`cc_load_policy: 0` plus `noCaptions()`, which unloads the captions module on ready, API change and each PLAYING).
- YouTube `onError` shows "YouTube wouldn't play this clip here." over the player.
- The workflow's actions are pinned to commit hashes (version in a comment).
- `package.json` overrides `tar` to ^8.1.3 (the Capacitor CLI pins a vulnerable 7.x; only used at build time).
