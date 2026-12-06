# Workout Timer

An Android app for generating workouts.

You keep a library of exercises, each linked to a short YouTube clip that demonstrates it. The app builds workouts from that library and runs them with an interval timer.

## Current features

- **Workout generator (the default tab):** pick a template and get a random workout from your exercise library, with a Swap button on each slot. Template 1, "Upper Body": 3 warm-up stretches, then 8 main exercises with at least 3 upper-body ones.
- **Interval timer:** on and off intervals with a set number of rounds (40 s on, 20 s off and 8 rounds by default), a 3-second get-ready countdown, a beep at the halfway point, and beeps and vibration at each change. The screen stays awake while the timer runs.
- **Exercise library:** add, edit and delete exercises (tap Preview to watch the clip muted and on loop, right in the list), each with a YouTube clip and its start and end times, and filter them by type (Upper-Body, Lower-Body, Core, Back, HIIT, Full-Body, Dynamic-Stretch, Static-Stretch). The app comes with a starter set of 53 exercises.

Settings and exercises are saved on the device.

## Status

The app is currently a single-page web app (`index.html`), with no build step needed. It hasn't been packaged for Android yet.

## Roadmap

- Package the app for Android.
- Have Claude generate a workout mix or plan from the exercise library on demand.
