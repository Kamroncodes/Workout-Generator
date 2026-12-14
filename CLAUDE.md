# Project notes

Requirements from the original "Workout Generator" planning doc:

- Phone app (target: Android).
- Timer: 40 on & 20 off, with 3-second countdown (done in `index.html`).
- The user enters exercises into a database. On demand, Claude generates a mix or a plan from them (not built yet; the Generator tab currently builds workouts from fixed templates).

Code layout: the app is `index.html` (plain HTML, CSS and JavaScript, no bundler). Fonts are bundled in `fonts/`; the only network dependency is the YouTube IFrame API, which loads only when a video is needed.
Android: Capacitor 9 (`android/`, `capacitor.config.json`, app id `com.workoutgenerator.app`). `npm run android:sync` copies `index.html` and `fonts/` into `www/` and syncs. The Capacitor CLI needs Node 24 (in a Node 22 container, run it with `npx -y node@24 node_modules/@capacitor/cli/bin/capacitor ...`). `.github/workflows/build-apk.yml` builds the debug APK on every push to `main`, signed with the committed `android/app/debug.keystore` so updates install over each other.
Native plugins are used through `window.Capacitor.Plugins` (no bundler): `App` for the Android back button (same as the on-screen Back, a second press to end a workout, exit at home) and `KeepAwake` in place of the browser's Wake Lock API.
Screens are `<section class="screen" id="s-...">` elements (home, templates, workout, warm, exset, run, timer, library), and `go(id)` / `back()` / `goHome()` slide between them.
localStorage keys: `repTimer` (standalone timer settings), `repTimerPlan` (warm-up and exercise on/off times; rounds always come from the template), `repTimerExercises` (exercise list), `repTimerSeeded` (IDs of starter exercises already added, so a deleted one doesn't come back), `repTimerWorkout` (last generated workout: `{ tpl, slots: [exercise id or null] }`). `repTimerTagFixes` (IDs of one-time tag corrections already applied; the corrections live in the `TAG_FIXES` list above `loadEx()`, e.g. Inch worms, Tabletop hold, Scapular push-up with knee drive and Plank up-downs became Full-Body).
Exercise shape: `{ id, name, tags[], video (YouTube ID), start, end }`, with times in seconds. Starter clips are 12 seconds (end = start + 12). `repTimerClip12` marks the one-time change of saved starter clips from 5 to 12 seconds (only clips still at their starter start and 5-second length).

Generator templates live in the `TEMPLATES` array in `index.html`. Each section has `count`, `any` (the exercise needs at least one of these tags), optional `none` (excluded tags), optional `min` (`[{ tag, n }]`), `timer` (`warm` or `ex`, which timer settings its rounds use) and `run` (its label on the workout screen).
The workout run (`buildSegs`) is: get ready (10 s, `RUN_READY_SECONDS`, so the first clip can load; the standalone timer keeps 3 s), then on/off for each round, with no pause between warm-up and exercises. Each rest shows the next exercise. If there are more rounds than template slots, `buildSegs` pulls fresh exercises that fit that section (`fits`) and aren't already in the workout (random each run, not saved to `repTimerWorkout`); only if the library runs out does the list loop.
Design: colours come from bumper plates (red on, blue off, yellow get ready, green done); Big Shoulders Display for titles and numbers, Barlow for everything else.
- Template 1, "Upper Body": 3 warm-up slots (Dynamic-Stretch or Static-Stretch), then 8 main slots (Back, Upper-Body, Full-Body or Core, no stretches, at least 3 Upper-Body). No exercise repeats within a workout. Swap rerolls one slot and keeps the rules.
- Template 2, "Full body": 3 warm-up slots (stretches), then 8 main slots (Full-Body, Upper-Body, Lower-Body, Core, Back or HIIT, no stretches), with at least 3 Full-Body, 1 Lower-Body, 1 Upper-Body and 1 Core.
- Template 3, "Mobility": 3 stretches, then 2 exercises (any, no stretches), then 3 more stretches. Both stretch sections use the `warm` timer, so changing its rounds changes both blocks.
- Template 4, "Head to toe": 3 warm-up stretches, then 2 each of Lower-Body, Core, Back, Upper-Body and Full-Body (no stretches), one section per body part, all on the `ex` timer, so its rounds setting is per section (changing it changes every body-part block).
- When the library can't meet a minimum, the app shows just "Not enough exercises." (the user's choice). Swap enforces each minimum up to the number of matching exercises in the library.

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
