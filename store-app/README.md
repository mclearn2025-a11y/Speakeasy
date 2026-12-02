# Communara store app (App Store and Google Play)

This folder turns the Communara web app into real iPhone/iPad and Android apps with Capacitor.
Every screen, word and picture is packed inside the app, so it works with no internet from the first launch.

## What the store app adds
- **SpeakerVoice:** with headphones connected, games and practice stay in the headphones, but the **Speak**
  button talks through the phone's own speaker so people nearby can hear. Afterward sound goes back to the
  headphones. Caregivers can turn this off in Settings → Language and voice.
- Uses the phone's built-in voices (iOS AVSpeechSynthesizer, Android TextToSpeech).

## Build it (needs a computer; iPhone builds need a Mac with Xcode, or a cloud Mac service such as Codemagic)
1. Install Node.js 20+, then in this folder: `npm install`
2. `npm run copy-web` — copies the app from the repository into `www/`
3. `npm run add-platforms` — creates `ios/` and `android/` and adds SpeakerVoice
4. `npm run open:ios` (Xcode) or `npm run open:android` (Android Studio), then run on a real device
5. After any change to the web app: `npm run sync`

App ID: `com.mclearnmedia.communara` · Name: Communara · Seller: McLearn Media LLC

## Test on real devices before submitting
- Wired headphones, Bluetooth headphones, and none: games play in headphones; Speak plays from the phone speaker.
- iPhone: iOS may ask once for the microphone. Communara never listens on its own; it needs this setting for sound in filmed sign videos and to pick
  the speaker while headphones are in. If someone taps **Don't Allow**, Speak still works, in the headphones.
- Airplane mode: everything still works (Apple checks this).
- Backups: Save backup file and Restore from file still work in the app.

## Status
Builds in the cloud on every change (`.github/workflows/store-apps.yml`): iOS compiles for the simulator, Android makes a
test APK you can download from the Actions run ("communara-android-test"). Icon, splash screens, permissions and version
numbers are applied automatically. Store listing: `docs/STORE-LISTING.md`. Remaining steps (accounts, signing, a real-device
check): `docs/LAUNCH-CHECKLIST.md`.

© 2026 McLearn Media LLC.
