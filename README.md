# UAMS Wayfinding

The UAMS campus wayfinding app for iPhone and Android. It is a web interface in a [Capacitor](https://capacitorjs.com/) shell, built on the shared engine from [`aether-campus-wayfinding-app`](https://github.com/UAMS-Web/aether-campus-wayfinding-app).

This version opens to a start screen, with or without a connection. It has no places or directions yet. The scope of the first release and the reasons behind it are in [`docs/DECISIONS.md`](docs/DECISIONS.md).

## What you need

| For                              | Needs                                                                    |
| -------------------------------- | ------------------------------------------------------------------------ |
| The web interface and its checks | Node 22.18 or later                                                      |
| Android                          | JDK 21, and the Android SDK with platform 36 and build tools 35 or later |
| iPhone                           | A Mac with Xcode 26 or later                                             |

## Build

```sh
npm ci --ignore-scripts
npm run sync
```

`npm run sync` builds the web interface into `dist/` and copies it into both phone projects.

**Android.** Set `JAVA_HOME` to the JDK and `ANDROID_HOME` to the Android SDK, then:

```sh
cd android
./gradlew assembleDebug
```

In Windows PowerShell, use `.\gradlew.bat assembleDebug`. The app is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

**iPhone simulator,** on a Mac:

```sh
cd ios/App
xcodebuild -project App.xcodeproj -scheme App -sdk iphonesimulator -configuration Debug -derivedDataPath build build
```

## Check

| Command                                                                  | Checks                                                                                                                                                         |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`                                                               | The code, the app settings and the phone projects' permissions                                                                                                 |
| `npm run test:browser`                                                   | The start screen in a phone-sized browser: branding, contrast, large text, and no request to another server. Run `npx playwright install chromium` once first. |
| `npm run lint`, `npm run types`, `npm run test:format`, `npm run unused` | Code quality                                                                                                                                                   |
| `npm run audit`, `npm run licenses`                                      | Known vulnerabilities and licenses of what ships                                                                                                               |

The **Checks** workflow runs all of these on every pull request.

The **Phone builds** workflow builds both apps on GitHub, opens them on an Android emulator with no connection and in the iOS simulator, and keeps a screenshot of each. It also opens the iPhone app at a larger text size and fails if the screen looks the same. It runs when `main` changes, and can be started from the Actions tab.

## The shared engine

`package.json` names one released file of `@aether/wayfinding`, and `package-lock.json` holds its checksum. To update it, read the release notes, then run `npm install --ignore-scripts` with the new file's address. npm 12 installs a package from an address only because `.npmrc` allows it.

## Icons and launch images

The icon and launch images are plain placeholders, not approved UAMS artwork. `node scripts/placeholder-art.js` draws them, and is needed only after a phone project is generated again.

## What stays out of this repository

No server address other than the public website, no key or password, and no facilities drawing.
