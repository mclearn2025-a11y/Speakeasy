# Communara 2.2.0 RC1 — preservation-first upgrade

Base: Communara 2.1.2, commit ac2c56dd5d6353fcaffb227ad4ac795ede05f20d. This is a release candidate on an isolated branch. No production deployment, secrets, billing, native signing, data migrations, or asset replacement are part of this change.

## What changed

- New calm teal/neutral application chrome, clearer actions, large text display and responsive message controls. Existing AAC color categories and word ordering are kept.
- Keep original photo packs, credits, personal pictures, 3D/symbol/emoji/text settings, games, backup, contact and profile functionality. No images deleted or replaced.
- New profiles default to calm visuals and grammar smoothing disabled. Explicit settings in persisted profiles are merged over new defaults. Previously implicit values for smoothing/topic selection use the new defaults.
- Users can reach Find and the keyboard at the 12-word starting level unless individually disabled.
- Rapid distinct selections are accepted; repeated identical actions respect the chosen repeat interval.
- Dedicated Show and browser Stop speech controls. Literal composed messages are the default; optional smoothing remains. The browser prefers a downloaded voice, respects a compatible explicit online voice, attempts a second suitable local voice on failure, and offers visual text for an unsuccessful full speech request. A native plugin is still used in store apps; native stop is not implemented, and native audio must be validated on a device.
- Phrases can add to a composed message or speak without modifying the draft. Ten bilingual self-advocacy/communication phrases are appended with stable new IDs. Existing phrase IDs are unmodified.
- Modal focus isolation, Tab containment, focus restoration, and existing safe Close/Cancel handling.
- New first-run Start talking or Personalize choice. Full existing editor and caregiver guide remain.
- Offline cache navigation separates app shell from privacy/support/terms, and worker updates retain unrelated origin caches and existing image caches. Diagnostics no longer claim that the speech engine or all media are confirmed offline solely because the app has a service worker.

## Verification

- Syntax checked for app, worker, and new test.
- Local test suite: 24 backup tests + 2 new offline worker regression tests + 1 release-version test passed.
- The initial GitHub browser suite passed 12/12 new regressions, but existing ZIP download timed out. The cause was an invalid release-candidate version string incompatible with the existing ZIP manifest schema. The version has been corrected to 2.2.0-rc.1 and tested against the manifest version format. A complete-checkout browser suite runs on the public repository's standard Linux GitHub-hosted runner. The simulated speech engine verifies requested voice and error paths, not actual audio quality; the real photographs are loaded from the repository in browser tests.
- Browser suite covers 84 starter-accessible core words, tap debounce, level 1 keyboard/Find, literal voice request, Stop, visual fallback, modal/tab focus, phrase modes, real bundled photo, screen widths, offline navigation, and existing backup/restore.
- Release gate: review passing browser runs; run manual iPhone/iPad, Android, Chromebook/desktop, switch/eye-gaze, screen-reader, native audio, offline media, and backup/restore checks with real devices and representative users. Confirm all photos/symbols/credits, Spanish language UI, existing profile migration and native builds. Do not represent RC1 as A+ or clinically verified until those checks are complete.

## Next work, without scope loss

- Review remaining guide/FAQ offline claims and level wording; validate language content with AAC users and speech-language professionals.
- Device-specific voice selection and error/latency testing; native Stop support and notification when speaking completes.
- Further graphics and photo-chooser discoverability, optional body/pain communication board with user testing, and detailed accessibility validation.
- No production replacement until release gate is met and approved.

### Follow-up fixes
- Direct Pictures menu and one settings section for the existing photo/drawing and symbol choices. Retains an explicitly selected style instead of migrating it to 3D.
- Fixed the existing 84-word normalization error on reload.
- Optional Help-card location lookup now requires a separate user action rather than happening on open. Both standalone and in-app privacy notices reflect that choice.
- The guide and Settings no longer imply physical tap locations never shift with layout changes. Offline FAQ distinguishes cached media and downloaded voices.
