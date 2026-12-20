# SayEveryWay — release candidate review, December 19, 2026

## Release identity
SayEveryWay 2.2.0-rc.3 (formerly Communara/Speakeasy). Web release candidate; not a clinical validation, App Store or Google Play release. No change to existing origin, profile storage keys, word IDs, backup format or picture choices. Production remains at its current Communara address unless a separately approved deployment is promoted.

## Critique (subjective review, not certification)
- Brand/design: A−. Teal graphics and clear Speak/Show controls are calmer; tile backgrounds retain category cues. Brand hidden in short landscape to protect space. Visual system is still constrained by legacy inline CSS, dense settings, and childlike artwork. Offer age-neutral/personal choices, larger labels, and an adult-oriented optional style without changing stable tile IDs.
- Communication: A−. 84 core words, quick phrases, keyboard, topic boards, personalized vocabulary, pictures, sign video and speech. Retain precision and self-advocacy phrases. Do not use level to gate vocabulary. Improve high-frequency everyday communication discovery and configurable quick access; use interest boards as optional.
- Graphics/photos: A. Validated all 419 referenced JPEGs and 11 JSON illustration/symbol packs with original attribution metadata; 3D/symbol/emoji and real-photo/drawing choice remains. Test photo meaning, licensing context, and content accuracy in representative users.
- Accessibility: B. Large starter tiles, focus management and switch/dwell options help; dense 84-word board can be too small on phones, long-press settings requires alternative input, and actual switch, eye-gaze, contrast, zoom and assistive technology require real-device review. Aim for 44px targets for primary touch actions; WCAG 2.2 AA target-size minimum 24px subject to exceptions. No WCAG conformance asserted.
- Speech reliability: B−. The app prefers local compatible voices and supports Show when speech fails; cloud-browser speech was unavailable in prior review. Browser/OS voice availability, headphone routing and offline speech differ. Native audio unverified. Device voice test is the first release requirement.
- Data safety: B+. Backups preserve existing format with checksum validation, restore as new profile, and recovery controls. Browser storage can be cleared; different origins do not share profile data. Verify real backup/restore on each device and disclose network voice transmission.
- Content accuracy: B. Scope is AAC support, not diagnosis, therapy or guaranteed emergency communication. No speech-language pathologist or AAC-user validation recorded; review everyday phrases, grammar, Spanish and image associations.
- Engineering/release: B+. Existing tests covered 85 checks before rebrand. New rebrand/wording tests must pass. Static release directory is allowlisted; no tests/documents/native sources uploaded. Verify real device, actual offline/online voices, all assistance flows, and old ZIP compatibility on the release candidate before promotion.
- Overall: B+ / promising release candidate; not A+ production-ready until observed user/device outcomes support it.

## Corrections in rc.3
- Fixed stable canonical address to the current Communara workers.dev origin; no storage migration or domain swap.
- Rebranded PWA and icon; retain old data keys/backup schema, original photos and native project.
- Corrected user-facing English/Spanish privacy clarifications for selected online speech providers and hosting logs, location opt-in, installation/offline claims, and native release caveats. No assurance of legal compliance; obtain qualified review before commercial distribution.
- Added allowlisted web build; config targets communara, not the legacy speakeasy Worker. Do not deploy the repository root as an asset directory.

## References and release gate
- https://www.asha.org/NJC/AAC/ — AAC supports multiple communication modes.
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum — pointer target requirements.
- https://www.w3.org/WAI/WCAG22/Techniques/css/C44 — enhanced target sizing.
- Test iPhone Safari/PWA and iPad first, then Android and desktop/Chromebook, screen reader, switch/dwell and user-selected downloaded voice with airplane mode. Confirm custom photos, backup migration and sign capture; confirm image/license and English/Spanish content review. Secure trademark clearance before public commercial brand launch.
