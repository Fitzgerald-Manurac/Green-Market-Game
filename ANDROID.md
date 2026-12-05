# Android app (Capacitor)

The Android app is a packaged copy of this web game. The normal Vite build and
GitHub Pages base path remain unchanged; Android uses a relative asset base.

## Create the Android Studio project

From this project directory, with Node.js/npm network access and Android Studio
installed, run in PowerShell:

```powershell
npm install
npm run android:add
npm run android:sync
npm run android:open
```

`android:add` creates the native `android/` project once. For later web-game
changes, run `npm run android:sync`, then open `android/` in Android Studio.
In Android Studio, allow Gradle sync and install the Android SDK Platform and
Build Tools it requests. Build an APK with **Build > Build Bundle(s) / APK(s) >
Build APK(s)**.

Use a supported Node.js version from `package.json`'s `engines` field. Install
Android Studio with its bundled JDK and Android SDK. This repository does not
include the generated `android/` directory yet because npm registry access was
blocked in the setup environment. No web deployment or GitHub publishing is
performed by these commands.
