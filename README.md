# Workout Generator

An Android app for generating workouts.

You keep a library of exercises, each linked to a short YouTube clip that demonstrates it. The app builds workouts from that library and runs them with an interval timer.

## Current features

The app moves one step at a time, sliding from screen to screen:

1. **Home:** a big Generate button, plus small links to the Timer and Exercises screens.
2. **Pick a workout:** Full body, Mobility or Upper body.
3. **Pick a length:** 10, 15, 20, 25 or 30 minutes (rough guides). Each length has its own mix of stretches and tagged exercises:
   - **Full body:** a warm-up, then a mix of full-body, upper-body, lower-body, core, back and HIIT exercises. 25 min is a 9-exercise circuit done twice, then 3 HIIT; 30 min is an 8-exercise circuit done three times, then 1 HIIT.
   - **Mobility:** dynamic then static stretches, a few exercises, then cool-down stretches that end on static ones.
   - **Upper body:** a warm-up, then mostly upper-body and back exercises with core, full-body and HIIT.
   Each slot asks for one tag. If the library runs out of a tag, another exercise (or stretch) stands in.
4. **Your workout:** **Go** starts it right away with your saved timer settings. Each exercise has preview (video icon) and swap (shuffle icon) buttons; a swap picks another exercise for the same tag. At the bottom are **Reshuffle** and **Set timers**.
5. **Timers:** set on and off times for stretches (50 s on, 10 s off by default) and exercises (40 s on, 20 s off). Rounds come from the workout.
6. **Workout:** runs every stretch and exercise in order (circuits repeat), without stopping. Under the countdown ring, the current exercise plays as a muted, looping clip, and the card slides to the next exercise during each rest.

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
