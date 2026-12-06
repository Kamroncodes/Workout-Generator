# Workout Generator

An Android app for generating workouts.

You keep a library of exercises, each linked to a short YouTube clip that demonstrates it. The app builds workouts from that library and runs them with an interval timer.

## Current features

The app moves one step at a time, sliding from screen to screen:

1. **Home:** a big Generate button, plus small links to the Timer and Exercises screens.
2. **Pick a template:**
   - **Upper body:** 3 warm-up stretches, then 8 exercises with at least 3 upper-body ones.
   - **Full body:** 3 warm-up stretches, then 8 exercises with at least 3 full-body, 1 lower-body, 1 upper-body and 1 core.
3. **Your workout:** a random workout from your exercise library. **Go** starts it right away with your saved timer settings. Each exercise has preview (video icon) and swap (shuffle icon) buttons, and at the bottom are **Reshuffle** and **Set timers**.
4. **Warm-up timer:** 50 s on, 10 s off by default, with one round per warm-up.
5. **Exercise timer:** 40 s on, 20 s off by default, with one round per exercise.
6. **Workout:** runs the warm-up, then the exercises, without stopping. Under the countdown ring, the current exercise plays as a muted, looping clip, and the card slides to the next exercise during each rest.

The standalone **Timer** and the **Exercises** library (add, edit and delete exercises, each linked to a YouTube clip, and filter by type) are still available from the home screen.

Settings, exercises and the last workout are saved on the device.

## Status

The app is currently a single-page web app (`index.html`), with no build step needed. It hasn't been packaged for Android yet.

## Roadmap

- Package the app for Android.
- Have Claude generate a workout mix or plan from the exercise library on demand.
