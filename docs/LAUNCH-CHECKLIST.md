# Communara 2.1.2 — launch checklist

What is done in the code, and the steps only McLearn Media can do (accounts, signing, people). In order.

## Done and checked (Dec 2, 2026)
- [x] Name and brand: Communara, "Your thoughts. Your choices. Your way." on every screen, page, icon and store file.
- [x] Website live at https://communara.mclearn2025.workers.dev, with privacy, terms and support pages in English and Spanish.
- [x] Old address (speakeasy.mclearn2025.workers.dev) still works and gets every update. It shows a one-time note with the new address and how to bring words over (backup file → Restore from file). It no longer offers to install itself.
- [x] Store app for iPhone/iPad and Android builds in the cloud on every change (GitHub Actions, "Store apps"): iOS compiles for the simulator, Android makes a test APK.
- [x] Speak works in the store app through the phone's own voices (Android has no web voices), and Speak can use the phone speaker while headphones are in.
- [x] Save backup, cards and reports use the phone's Share sheet in the store app.
- [x] iOS permission explanations: camera (film a sign, take a photo), microphone (sound in sign videos, speaker routing), photos. Without the camera one, iOS would close the app when a caregiver films a sign.
- [x] Export-compliance setting (no special encryption) so App Store Connect doesn't ask on each upload.
- [x] App icon, Android adaptive icon, splash screens (light and dark), version 2.1.2 / build 20102 stamped automatically.
- [x] Store screenshots (iPhone 6.9", iPad 13", Android phone) and Google Play feature graphic.
- [x] Listing text in English and Spanish, privacy answers, age rating answers, App Review notes: see STORE-LISTING.md.
- [x] Tests: 24/24 unit, 43/43 backup, UI speak test, Back-after-Clear, new-address note, top bar fits every width from 320 to 1024 px, all pages load with no errors or security-policy problems.

## Steps only McLearn Media can do
1. **Developer accounts** (in the company name; needs the LLC's D-U-N-S number, free from Dun & Bradstreet, takes up to 2 weeks)
   - Apple Developer Program, organization: $99/year — developer.apple.com/programs/enroll
   - Google Play Console, organization: $25 once — play.google.com/console. New personal accounts must run a 14-day closed test with 12 testers before going public; organization accounts skip that.
2. **Signing**
   - Android: create an upload key once (Android Studio → Build → Generate Signed Bundle) and keep it backed up in two safe places. Turn on Play App Signing.
   - iOS: a Mac with Xcode, or a cloud Mac service (Codemagic free tier works), with the Apple account signed in. Archive → Distribute → App Store Connect.
3. **Real-device test** (1 hour, one iPhone and one Android phone): first launch in airplane mode; Speak with and without headphones; film a sign; save and restore a backup; Help card Call/Text buttons; Spanish; large text setting.
4. **Upload for testing:** TestFlight (iOS) and Internal testing (Play). Send to 3–5 families or an SLP for one week.
5. **Fill in the store pages** from STORE-LISTING.md and upload the screenshots and feature graphic.
6. **Submit for review.** Apple usually answers in 1–3 days; Google in a few days for a new app.

## Recommended before or soon after launch (not blocking)
- **Trademark:** a Mississippi trademark attorney should clear "Communara" (USPTO search, classes 9 and 42) before spending on marketing.
- **SLP review:** a speech-language pathologist's short letter on the word set and levels strengthens grant applications and school adoption.
- **Pricing:** this release is free with no purchases. A paid unlock can be added later in an update once that decision is made.
- **Website lock:** the web version can be locked as the private admin version (Cloudflare Access) once the store apps are live. Do this only after families on the website have been told to move to the store app.
- **Own domain** (for example communara.app) instead of the workers.dev address: update APP_URL in app.js and the URLs in STORE-LISTING.md at the same time.
