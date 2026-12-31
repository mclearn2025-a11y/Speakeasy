# SayEveryWay institutional readiness audit — December 30, 2026
Owner: McLearn Media LLC | Product: SayEveryWay (Communara/Speakeasy) | RC 2.2.0-rc.6

## Evidence and limits
- Public origin https://communara.mclearn2025.workers.dev/ showed the earlier Communara interface. A live browser selected I, want, drink and displayed all three; large tiles, key actions and caregiver menu were observed. Actual audio output, genuine offline use, emergency calls, user outcomes and native store builds were not verified in that live session.
- GitHub branch sayeveryway/release-candidate-2.2 was anchored to commit 3435e56be18927e63d527d4785d34479afd7a5f8. Cloudflare version 11 was uploaded at that commit but production remained version 10 (189550eb-96cf-4793-94e9-272ecee1ad0c). Do not present a staged build as live.
- Source review of HTML, app logic, web manifest, public policies, worker, backup tests, CI, build allowlist, documentation and repository asset inventory. No clinical study or accessibility conformance audit performed.
- Scope: web review candidate. No billing, legal commitments, secrets, real user data, production traffic, original asset deletion, profile-key/schema migration or new data collection.

## Findings and actions
| Area | Risk / deficiency | Action / exit criterion |
| --- | --- | --- |
| User workflow | Large color-coded core communication board is strong; earlier live menu places birds/games next to communication, and the message area did not reliably expose composed words in accessible name. | Preserve motor-plan vocabulary and user preferences. RC adds dynamic accessible message name, separate live status and Back-to-Undo without nested button. Keep play optional; perform end-user co-design before changing defaults. |
| Keyboard, switch, eye gaze | Existing tab selection can lose focus when the DOM rebuilds. Long-press controls can remain armed on cancelled gestures. | RC adds roving focus/arrow/Home/End, named tabpanel, pointercancel. Test keyboard, focus trapping, dwell and assistive technologies on every target device. A caregiver PIN/hold is not institutional security. |
| User autonomy | Child-centric imagery and age/level labels may not fit adults; level selection must not restrict communication. | RC already exposes 84 core words at starter level and editable media. Validate adult and age-neutral symbols; maintain stable IDs and order, allow age-neutral options and personal vocabulary. Do not remove words or assume skill from diagnosis/age. |
| Speech / reliability | Browser or device voice may not be available; online voice may transmit messages; audio routing and offline depend on platform. | Keep Show fallback, Stop, local voice preference and explicit Help location action. Correct support claims. Verify actual device audio including offline and headphones; keep alternative communication method. |
| Emergency / help | Cannot guarantee calls or message delivery. Device/location limitations and shared devices create risk. | Test with synthetic contacts only; keep explicit location opt-in and clear no-guarantee disclosures; retain emergency alternatives. |
| Design and discoverability | Live app offers board but not an obvious institutional buying route. Source RC includes clearer primary controls but dense caregiver settings. | RC adds responsive print-friendly bilingual institutional guide reachable through Menu and Support. Keep procurement content separate from communication board. Next: usability testing and simplify settings only after workflow validation. |
| Backups and storage | Local-first is beneficial; browser storage is not an encrypted managed student record store and can be cleared. Exports can contain identifying sensitive data. | Preserve ZIP validation and restore-as-new profile. Verify on managed devices; document backups, deletion and retention; use synthetic profiles in demos. |
| Privacy | Hosting logs, chosen external shares and online voices are exceptions to device-local behavior. No evidence of district DPA, COPPA/FERPA assessment or contract. | RC guide clarifies information flows, shared-device risk and privacy review. Obtain legal/privacy assessment for actual distribution, vendor agreements and voice controls. Do not claim compliance or accept student/patient records. |
| Security | Existing app CSP and static asset headers; static policy pages and app need consistent hardening and refresh. | RC adds SAMEORIGIN framing rule and no-cache app/policy JS/HTML rules; verify headers on preview, browser compatibility, external navigation and offline cache. Conduct threat model and security review; managed devices for institutional use. |
| Performance | ~818 KB app JS plus words, symbols/photo packs; large media graph; no measured cold-start outcome in this audit. | Preserve assets; test cold/slow network, cache/storage quota, offline first-start, low-end Chromebook, memory and audio latency. Split lazy modules only after regression measurements. |
| Brand / IP | Production Communara, staged SayEveryWay, GitHub Speakeasy; possible confusion and third-party asset obligations. | Guide explicitly identifies legacy names, canonical origin unchanged. Verify trademark clearance; copyright/licensing inventory for code, MIT Fluent Emoji, CC BY-SA Mulberry, photo attributions, SIL fonts and custom assets; do not claim third-party works as exclusive IP. |
| Sales and procurement | No institutional pricing, purchase order process, SLA, ACR or pilot evidence. | RC adds evaluation and contact path, procurement worksheet and status disclosure. Prepare owner-reviewed pricing, support and training scope, DPA, security questionnaire, accessibility conformance report, invoice/W-9/vendor onboarding as requested. No purchase or pricing commitment. |
| Funding / grants | No evidence of eligible entity status, measurable pilot outcomes or partners. | Pilot worksheet and draft work plan below. Verify solicitation, SAM/UEI status, eligibility and deadlines before applying. No grant awards or approvals implied. |

## Business positioning
An inclusive communication-access tool for schools, adult education, employers, libraries, public service, families and community organizations. Lead with participation and autonomy rather than a diagnostic or treatment promise. For healthcare environments, obtain regulatory and privacy review before clinical claims or patient-data workflows. Offer evaluations through existing contact, not a new data-collection form.

Proposed packages (owner decisions, no sales commitments): personal access; school/site license with training and offline deployment guide; multi-site business/public-sector license with documentation and agreed support. Retain a no-cost evaluation route; price after pilot cost and demand are understood. Define per-device/site terms, term length, renewal/cancellation, update support, and accessibility/safety escalation; do not gate indispensable communication on payment or internet access.

## Institutional acceptance gate
1. User/SLP advisory group: AAC users, children and adults with appropriate consent, family/caregivers, special educators, AT specialists, accessibility lead. Compensate or otherwise engage ethically when feasible. Test refusal, correction, questions and spontaneous communication, not only requesting.
2. Accessibility target: WCAG 2.2 AA engineering; ADA Title II web/mobile rule technical baseline WCAG 2.1 AA where applicable. Section 508/VPAT ACR for relevant procurement. Record criterion, evidence, pass/fail/not applicable and known exceptions; independent review before claims. Native devices: VoiceOver, TalkBack, ChromeVox, switch control, keyboard access, eye gaze/dwell, zoom/reflow, contrast, focus visibility, target size, reduced motion and bilingual speech.
3. Security/data: explicitly map localStorage/IndexedDB, browser/OS voice engine, hosting logs, backup export, feedback, help cards, media and location. Verify no undisclosed network transfers, encrypt managed devices, data retention/deletion and device exit, written school review. Determine FERPA, COPPA, state student privacy laws, ADA/504 and HIPAA applicability with counsel; a policy alone is not certification.
4. Regulatory: FDA intended-use assessment with qualified counsel if medical device, therapeutic, clinical or reimbursement claims are considered. Don't promise medical-device status or insurance reimbursement.
5. Reliability: use real iPhone/iPad/Chromebook/Android, offline after setup + downloaded voices, real backup/restore with synthetic data, migration of legacy profiles, all controls, graphics and content. Backup before origin/version changes. Do not use an unverified emergency call or speaker path as sole support.
6. Procurement: ACR/VPAT, accessibility statement, support and incident plan, pilot report, data flow, vendor contact, agreement reviewed by owner/legal counsel, license and IP inventory, compatibility list, training plan and documented support response expectations. No broad warranty or unsupported certification badges.
7. Release: complete-checkout tests, preview verification, independent/owner QA, and explicit approval of production promotion. Record old and new version, commit, rollback commands, asset manifest and test receipts. Never promote merely because unit tests pass.

## Proposed grant-ready pilot
Goal: evaluate practical expressive communication support and accessible participation using a device-local multimodal board. Recruit institution partners only with their agreement and appropriate consent; run a small four-week pilot (public guide worksheet). Record aggregated task completion, time/steps to an agreed expression, user preference/ease, accessibility failures and backup/offline reliability; compare to baseline without collecting message text or diagnosis. Do not infer clinical efficacy from uncontrolled results. Separate consent, participant access, withdrawal, retention, data management and review processes.

Suggested work packages: user-centered research and SLP consultation; accessibility remediation and independent verification; reliability and privacy testing; instruction/training; evaluation and analysis; documentation/dissemination. Budget categories: developer time, accessible research participation, specialist review, testing devices, training, evaluation, and permitted indirect costs. Set rates and totals after actual quotes and solicitation review, not invented awards.

Potential pathways to investigate:
- ED/IES Small Business Innovation Research, education technology product development and evaluation: https://ies.ed.gov/funding/research/programs/small-business-innovation-research-sbir. Eligibility, open solicitation and innovation requirements must be checked; existing app maintenance alone may not qualify.
- State assistive technology programs and local school/AT partnerships: explore demonstration, device access and pilot partnership rather than assume a direct company grant.
- Grants.gov / SAM.gov: confirm current opportunity, applicant eligibility, registration/UEI, deadline, allowable costs and submission authority. A government or nonprofit partner may be required depending on solicitation. Do not register, incur costs or submit without owner approval.
- Secure letters of collaboration from actual districts/SLPs and community organizations only after agreement. No unsupported testimonials.

## Official review references
- ASHA AAC Practice Portal: https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- DOJ Title II accessibility guide: https://www.ada.gov/resources/small-entity-compliance-guide/
- Section 508 ACR: https://www.section508.gov/sell/vpat/
- Department of Education student privacy: https://studentprivacy.ed.gov/
- FTC COPPA: https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy
- FDA software intended-use navigator: https://www.fda.gov/medical-devices/digital-health-center-excellence/digital-health-policy-navigator
- IES SBIR: https://ies.ed.gov/funding/research/programs/small-business-innovation-research-sbir
- Federal funding search: https://www.grants.gov/

These are readiness targets, not legal conclusions, grants awarded, clinical validation, or a certification.


## RC5: user experience and setup
- First use: immediate communication, optional four-step guided setup, or advanced profile options. Optional name/nickname; no diagnosis, age, account or email required. Steps offer language, age/context, full vocabulary at different board densities, symbols/illustrations/emoji/text, access preferences and review. A larger or smaller board is not a disability assessment.
- Caregiver/person setup: reversible draft; no new profile is created on cancellation. Accessibility preferences and existing individualized words remain local. Advanced editor remains for interests, custom vocabulary, family words, backups and safety. Declining setup does not prevent communication.
- Adult autonomy: adult vocabulary selection, neutral communication symbols/text and phrases for workplace, school, community, service and self-advocacy, including requests for written instructions, time, consent, privacy and direct communication.
- Audit and test with actual communicators: first-use comprehension; independent profile creation and revisiting setup; no accidental changes; keyboard and mobile screen reader navigation; actual switch, dwell/head pointer, low vision, hearing and sensory needs; motor challenges; literacy/linguistic and cognitive differences; partner-supported access. Ask the communicator what works; do not infer usability or clinical suitability from automated tests. Internal scanning does not extend into setup forms; keyboard/touch or partner setup is supported. Native real-device and external review still required.
