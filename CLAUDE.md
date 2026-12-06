# Project notes

Requirements from the original "Workout Generator" planning doc:

- Phone app (target: Android).
- Timer: 40 on & 20 off, with 3-second countdown (done in `index.html`).
- The user enters exercises into a database. On demand, Claude generates a mix or a plan from them (not built yet; the Generator tab currently builds workouts from fixed templates).

Code layout: everything lives in `index.html` (plain HTML, CSS and JavaScript, with no dependencies apart from Google Fonts and the YouTube IFrame API, which loads only when a clip preview is opened).
localStorage keys: `repTimer` (timer settings), `repTimerExercises` (exercise list), `repTimerSeeded` (IDs of starter exercises already added, so a deleted one doesn't come back), `repTimerWorkout` (last generated workout: `{ tpl, slots: [exercise id or null] }`).
Exercise shape: `{ id, name, tags[], video (YouTube ID), start, end }`, with times in seconds.

Generator templates live in the `TEMPLATES` array in `index.html`. Each section has `count`, `any` (the exercise needs at least one of these tags), optional `none` (excluded tags) and optional `min` (`[{ tag, n }]`).
- Template 1, "Upper Body": 3 warm-up slots (Dynamic-Stretch or Static-Stretch), then 8 main slots (Back, Upper-Body, Full-Body or Core, no stretches, at least 3 Upper-Body). No exercise repeats within a workout. Swap rerolls one slot and keeps the rules.
- Template 2: not defined yet.
