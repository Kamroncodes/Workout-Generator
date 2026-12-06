# Project notes

Requirements from the original "Workout Generator" planning doc:

- Phone app (target: Android).
- Timer: 40 on & 20 off, with 3-second countdown (done in `index.html`).
- The user enters exercises into a database. On demand, Claude generates a mix or a plan from them (not built yet).

Code layout: everything lives in `index.html` (plain HTML, CSS and JavaScript, with no dependencies apart from Google Fonts and the YouTube IFrame API, which loads only when a clip preview is opened).
localStorage keys: `repTimer` (timer settings), `repTimerExercises` (exercise list), `repTimerSeeded` (IDs of starter exercises already added, so a deleted one doesn't come back).
Exercise shape: `{ id, name, tags[], video (YouTube ID), start, end }`, with times in seconds.
