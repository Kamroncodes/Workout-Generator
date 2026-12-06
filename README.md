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

On Android, the timer keeps beeping with the app in the background or the screen off, and shows a "Workout in progress" notification while it runs.

The standalone **Timer** and the **Exercises** library (add, edit and delete exercises, each linked to a YouTube clip, and filter by type) are still available from the home screen.

Settings, exercises and the last workout are saved on the device.

## Getting the Android app

Every push to `main` builds an APK with GitHub Actions:

1. Open the repo's **Actions** tab and click the latest **Build APK** run.
2. Under **Artifacts**, download **workout-generator-apk**, then unzip it to get `app-debug.apk`.
3. Copy it to your phone and open it. The first time, Android asks you to allow installs from that app (for example, your file manager or browser).

Each build is signed with the same key (`android/app/debug.keystore`), so a new build installs over the old one and keeps your saved exercises.

## Project layout

- `index.html`: the whole app (HTML, CSS and JavaScript).
- `fonts/`: Big Shoulders Display and Barlow, bundled so the app works offline (SIL Open Font License).
- `android/`: the Android project, made with [Capacitor](https://capacitorjs.com).
- `scripts/build-web.mjs`: copies the app into `www/`, which Capacitor packages.

To build locally, you need Node 24, JDK 21 and the Android SDK:

```bash
npm ci
```

```bash
npm run android:sync
```

```bash
cd android && ./gradlew assembleDebug
```

## Roadmap

- Have Claude generate a workout mix or plan from the exercise library on demand.
- An app icon and a splash screen of its own (it uses Capacitor's defaults for now).
