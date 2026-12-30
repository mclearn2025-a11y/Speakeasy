# SayEveryWay (formerly Communara / Speakeasy)

**Current web release candidate: 2.2.0-rc.4.** The live Communara origin may still serve an older production version. Do not confuse a preview with a production release.

- [Institutional evaluation guide](institutions.html): product overview, pilot worksheet, privacy, accessibility and procurement readiness.
- [Institutional audit and release gates](docs/INSTITUTIONAL-READINESS.md).
- Target: deploy an isolated version to the existing Communara Worker only after CI; preserve existing profile origin, local keys, backups and asset licenses.
- Cached media and a compatible downloaded speech voice are prerequisites for offline use. Real-device and independent accessibility testing remain release gates.

Historical project notes follow.

— installable app (v1.9)

**Public app:** https://communara.mclearn2025.workers.dev (Cloudflare; releases require verification and promotion)
McLearn Media LLC · Brandon, MS

This folder is the full Speakeasy app. Put it on any web address and it becomes a real app:
it can be installed on supported browsers, subject to platform capabilities. Speech offline requires a compatible downloaded voice.

## New in 2.0.0-rc.3

- **Renamed to Communara.** Saved data, backups and the web address are unchanged.

## New in 2.0.0-rc.1 (release candidate, not released)

- **Level names say what each level shows** (Level 1 · 12 big words, Level 2 · 24 words, Level 3 · 48 words), not Beginner or Advanced.
- **Replace someone with a backup**, a deliberate step with a restore point saved first.
- Full status, tests and what's left before release: `docs/STATUS.md`.

## New in 2.0.0-dev.3

- **Old backups are safe too.** Old `.json` backup files and pasted backup text get the same strict check and are added as a new person.
- **Unfinished messages are kept** through reloads and switching people. Clearing can be undone.
- **Optional caregiver PIN** for settings and caregiver tools. Talking and the Help card never ask for it.
- Full status and tests: `docs/STATUS.md`.

## New in 2.0.0-dev.2

- **ZIP backup files.** Save backup file now makes a `.zip` with the person's profile and every photo and filmed sign as real files, each with a fingerprint. Old `.json` backups still restore.
- **Strict check before restoring.** A damaged, changed or unsafe backup is refused before anything is saved, and the screen says plainly that nobody on the device was changed.
- **Restore never overwrites anyone.** A restored backup is added as a new person. The caregiver reviews it and chooses when to switch.
- Details, tests and what is still to do: `docs/STATUS.md`. The 2.0 plan: `docs/`.

## New in v1.9

- **2,306 words, up from 548.** About 1,750 new words, each with its own talking-app symbol from the free Mulberry Symbols library (CC BY-SA 4.0), in English and Spanish. 20 new word groups (Fruits and vegetables, Meals and snacks, Sweets and drinks, Kitchen, Home, Getting ready, Jobs, More actions, Shapes, Where, Sports, Phones and computers, Tools, Going places, Nature, Science, Holidays and parties, Art and music, Countries, Pet care), and more words in 14 existing groups. New words were added at the end of each group, so no word that was already there moved.
- The symbols for the new words load in three files in symbols/ (more-1.json to more-3.json, about 8 MB together) and are kept for offline use.
- How the list was chosen is in tools/words/: British words were changed to American ones, duplicates and look-alike drawings were removed, and symbols not right for children were left out.

## New in v1.8

- **Languages.** Each profile picks English or Español. Words, phrases, word groups, topic pages, fun facts, games, the Help card, the How to talk with me card, the guide, the questions and the screens switch to that language, and Speakeasy speaks it with the device's own voice for that language. Words a caregiver types stay as typed. Spanish word endings (the ± button) are not built yet. Translations live in tools/i18n/translations.json and should be checked by a native speaker.
- **Save to this device.** A banner and a Menu item give step-by-step directions for iPhone and iPad, Android, Windows, Mac and Chromebook. The welcome setup now ends with this step.
- **This device.** A check of what works on the phone, tablet or computer in use: a voice in their language, working offline, saved to the home screen, storage, screen staying on, voice control and switches, with steps to add anything missing.
- Privacy policy updated, and now also in Spanish (privacy-es.html).

## New in v1.7

- **How to talk with me card.** A one-page card for teachers, sitters, doctors and anyone new. It explains the talking app, gives six tips for helping them talk (fitted to their level), and shows how they say yes and no, what upsets them, what helps them calm down, their favorite things, the words they use most and who to call. Open it from Menu → How to talk with me, the Dashboard, the caregiver guide or the Questions tab. Print it, or save it as a file to print or email. Each person has their own card.

## New in v1.6
- **32 new symbols drawn by McLearn Media** in the same style as Mulberry: every feeling word (tired, bored, silly, nervous, proud, lonely…), yes, no, like, love, and the people words I, me, you, he, she, we, they, my, your, plus that and here. 390 of 548 words now have a matching symbol.
- **Privacy policy**: in the app (Settings → About) and at `privacy.html` for the website and app stores.
- **No outside requests**: fonts are stored with the app (`fonts/`, SIL Open Font License) and the online photo lookup is off. Tested: the hosted app contacts no other company.

## New in v1.5
- **Clear word pictures**: 353 words now use symbols drawn for talking apps (Mulberry Symbols), matched to each word by hand and checked by eye. Confusing matches were left out (British pants, Christmas crackers, a British police helmet).
- **Better emoji** for the rest: stop 🛑, you 🫵, here 👇, please 🥺, and more. Small words like *it*, *is* and *do* show just the word, as speech therapists often do.
- **Settings → Word pictures**: switch between talking-app symbols and emoji.
- Symbols are stored with the app and work offline. Credit: Mulberry Symbols © Steve Lee, CC BY-SA 4.0 (see `symbols/LICENSE.txt`).

## New in v1.4
- **Three emergency contacts** with name, who they are, phone, email and a video call link (FaceTime or Zoom). The red Help card shows each one with one-tap Call, Text, Video and Email buttons, and says who to call out loud, reading phone numbers digit by digit.
- **Home address** stays hidden unless a caregiver turns it on. **Location** can be added to Help texts and emails, only if turned on and allowed by the device.
- **About me phrases**: "My name is…", "Mom's phone number is…", "Please call my mom." appear at the top of Phrases.
- **Help practice**: a short game that teaches what to do when lost — show the Help card, pick a safe helper, say your name and a phone number. It never really calls anyone.
- Old single emergency contacts move into Contact 1 automatically. Guides, Questions and the Dashboard cover the new features.
- `_headers` for Cloudflare Pages: the app shell is always checked for updates; photos are cached for 30 days.

## New in v1.3.2
- **Questions**: a third tab in How to use. Type a question ("no sound", "add a photo", "Nana") and get a ready-made answer with a button that goes straight to the fix. 47 answers covering every part of the app; works offline. If nothing matches, it shows every topic and the McLearn Media support email.
- **Guides updated** for profiles, levels, topic pages, family names, Show and hide, Big picture and games. Steps for hidden features stay out of the way.

## New in v1.3.1
- **Big picture**: on any topic page, choose what a tap does — just say the word, or say it and show the whole picture big on a clean screen. Tap anywhere to close.

## New in v1.3
- **12 topic pages to pick in each profile**, each with real photos, names, fun facts, groups and its own game: Birds, Dogs, Things that go, Trees, U.S. states, Houses and buildings, Dinosaurs, Sea animals, Space, Bugs, Sports and Musical instruments (440 items, 419 with real photos).
- **Their own topic**: type anything ("Tractors") in the profile and it gets its own page for your words and photos.
- **Family nicknames**: type what they call each family member (Nana, Paw Paw, Mommy). Speakeasy says that name, and the button can show it alone or with the usual word underneath.
- **Show and hide**: caregivers can turn off any page or tool, or keep only one thing, and turn everything back on anytime. The settings gear always stays.
- **Cleaner topic pages**: the button bar sits on its own row, so it never covers the pictures.
- Topic pack content lives in `tools/packs.txt`; photos are refreshed by the GitHub Action.

## New in v1.2
- **A profile for each person** — name, picture, age group and favorite things. Each person has their own words, voice, level, progress and backups. Tap the name at the top to switch people.
- **Three levels instead of Kids/Adults** — Level 1 Beginner (12 big words), Level 2 Middle (24 words, all groups, keyboard), Level 3 Advanced (48 words, every tool). Levels never delete words, and core words never move. Age group picks age-fitting everyday words.
- **Level check** — about 2 minutes: 3 picture games for the user and 4 questions for the caregiver. It suggests a starting level. It is not a test score or a diagnosis.
- **Real bird photos built in** — 120 of 124 birds, from Wikimedia Commons under free licenses, credited in `photos/CREDITS.md`. They work offline. A GitHub Action (`.github/workflows/bird-photos.yml`) can refresh them.
- **"Ready for more?"** — the Dashboard suggests moving up when someone uses most of their words.

## New in v1.1
- **☰ Menu** — every part of Speakeasy in one place: Talk, Play and learn, How to use, Help, and a Caregivers section.
- **How to use guide** — step-by-step instructions with two tabs: *For the user* (big text, each step can be read aloud, "Show me" points to the button) and *For caregivers* (setup, modeling, safety, with "Take me there" buttons). It opens once on the first visit and anytime from the Menu.
- **Caregiver Dashboard** — setup checklist with progress, words tapped and messages spoken this week, most used words, practice and bird game scores, backup and install status, and the current setup. All numbers stay on the device.
- **Settings shortcuts** — quick buttons at the top of Settings jump to each section.
- **"I" speaks as a word** — some voices said "capital I." Speakeasy now always says it as the word I.
- Caregiver tools in the Menu need a 2-second hold when the caregiver lock is on, just like the gear.

## What's in here
- `index.html` — the app
- `manifest.webmanifest` — app name, colors and icons (lets devices install it)
- `sw.js` — offline worker (stores the app so it works with no internet)
- `icons/` — home-screen icons

## Put it online (free, about 5 minutes)
Pick one:

**Cloudflare Pages (recommended — updates itself from GitHub)**
1. Sign in at dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git.
2. Pick the `Speakeasy` repository. Framework preset: **None**. Build command: leave empty. Build output directory: `/`.
3. Save and Deploy. Every new version pushed to GitHub goes live by itself.
4. Optional: Custom domains → add something like `speakeasy.mclearnmedia.com`.

**Netlify Drop (easiest)**
1. Go to app.netlify.com/drop
2. Drag this whole folder onto the page.
3. You get a web address right away. Sign up (free) to keep it and rename it, for example `speakeasy-mclearn.netlify.app`.

**GitHub Pages**
1. Make a new repository, upload everything in this folder.
2. Settings → Pages → deploy from the main branch.

**Your own site (McLearn Media Central)**
Upload the folder to a subfolder such as `yoursite.com/speakeasy/`. It must be served over https.

## Install it on a device
- **iPhone / iPad:** open the web address in Safari → Share → Add to Home Screen.
- **Android / Chromebook:** open it in Chrome → menu → Install app.
- **Windows / Mac:** open it in Chrome or Edge → install icon in the address bar.

Open it once while online. After that it works offline.

## Updating
When you change the app, also change the `VERSION` line at the top of `sw.js`
(for example `speakeasy-v1.0.1`). Devices pick up the new version the next time they open it online.

## Good to know
- Everyone's words, photos and settings stay on their own device. Nothing is sent to McLearn Media.
- Use Settings → backup file to move a person's words to a new device.
- Real bird photos come from Wikimedia Commons and need internet the first time each one is shown;
  after that they're stored for offline use. Drawings always work.
- The Claude preview link can't install or work offline. That's a limit of the preview, not the app.
  Families should use the web address from the steps above.
