---
repo: krishanraja/OLD-ctrl-mindmake
product: CTRL by Mindmake (earlier app, retired)
as_of: 2026-12-22
head: cba7302
head_scope: canon sync after the OpenAI storage fix and the synthetic Brain lab
lifecycle: archived
production_url: none
state_doc: docs/current/release-state.md
history_log: docs/history/LOG.md
truth_files: [public/.well-known/product.json]
authority_order: [executable code, database readback, deployment readback, src/router.tsx, public/.well-known/product.json, docs/current/README.md, docs/current/commercial.md, project-documentation/DECISIONS_LOG.md, subsystem references and compliance records and runbooks, dated delivery notes and prototypes and roadmaps and Git history]
steward: https://github.com/krishanraja/ai-harness/blob/main/docs/steward/RUNBOOK.md
never_publish: [any login or credential or the address of the test account, the Supabase project id, secret names such as the cron secret and the video studio export token, the old $9 and $29 prices and any annual price or discount or bundle, customer counts or revenue or conversion or retention or ROI figures, any Personal Memory or briefing or decision or Blind Spot content, a security certification not named in the compliance records]
---
# CTRL by Mindmake (earlier app, retired): where it is right now

## What it is

This is the retired first version of CTRL, a calm AI briefing and decision partner for founders and small-team CEOs, kept as a record. It ran at `makeyourmindup.ai` until 16 November 2026 with a Free tier and a $49 a month Edge Pro tier. Make Your Mind Up was its public intake, one question at a time. Four surfaces did the work: Today (a small set of corroborated AI signals ranked against the leader's real priorities, as a short read or listen), Decide (a real call weighed against live evidence, with the judgement left to the leader), Blind Spot (one private, evidence-anchored read and one small experiment) and Memory (owner-scoped, correctable, portable context the leader can export to any AI tool). It was a Vite React app on Vercel with Supabase behind it, sharing one Supabase project with other Mindmake surfaces. The product contract was one person, one account: no seats, no admin console, no SSO, no meeting recording (`project-documentation/DECISIONS_LOG.md`, Decision 82). The repository's own docs still carry the earlier "Mindmaker" name.

## Who it is for and why it matters for Mindmake

This version's buyer was the AI-active founder or small-team CEO (`public/.well-known/product.json`, `icp`). For the room_face buyer in `control-center/docs/ICP.md`, a senior leader at a PE or VC backed media, adtech, publishing or data business who is quietly behind on what is coming, CTRL is not the pitch: the `mm_ctrl_buyer` lane is parked (ICP.md, 2026-09-07). CTRL is the proof. It shows that the person offering to help them run a business on AI built, shipped and ran a paid AI product alone, held other people's data carefully, and wrote down what broke.

Angles a writer can use without asking Krish, each with its pointer:

- **The dry run was the point.** On 2026-08-21 a backfill over 196 memory rows wanted to change exactly two, and both changes were wrong: "VP Eng" would have lost "Eng" as a surname, and the account holder's own name would have been deleted from a sentence about him. The same transform ran on the live path, so the fix went there first. After it, the applied run rewrote nothing (`CHANGELOG.md`, 2026-08-21; commit `bac02d3`).
- **A control recorded as dormant was broken.** Applying the retention schedule on 2026-08-20 exposed that production had never received the `retention_expires_at` column, so a leader changing their retention window got a database error instead of a saved setting (`docs/current/release-state.md`, "The partial migration this readback uncovered").
- **Enterprise exposure comes from the data, so the frame is held structurally.** The moment a leader voices an unannounced deal or a judgement about a colleague, the product holds confidential information. The answer was product contract, not positioning: no seats, no SSO, nothing an IT administrator has to approve (commit `962d0e8`, Decision 82).
- **The trust page names what is missing.** `/trust` lists controls in place, in progress and absent, and says there is no SOC 2 report and no ISO 27001 certificate (PR #370).

Objection it answers: "He talks about AI. Has he shipped anything a customer could pay for and kept it honest?" Here is the record, with its failures in the changelog. Never present it as a product someone can use today.

## Where it is right now (as of 2026-12-22)

<!-- north-star-state {"week_of":"2026-11-02","week_target":3,"current":0,"current_as_of":"2026-11-02","current_source":"Supabase ctrl: north_star_flywheel view (flywheel_users), read by Control Center","urgency":5,"urgency_reason":"under 40% of the week's target two weeks running (0% now)"} --> **North Star number: no push, because this product is retired.** The last reading was 0 flywheel leaders on 2 November 2026, against 3 for that week. It is kept as history. The number block still says `active`; only Krish can mark it paused.

- The nightly paid documentation run is off in this retired repository, pushes to main are still validated, and pull request #434 is closed as out of date. The retention job is fixed on main; the running copy still fails after its clean-up and writes no audit record until it is deployed again. (2026-12-22)
- **Retired.** The earlier CTRL stopped being served on 16 November 2026, and Krish excluded this repository from the fleet map on 24 November 2026. CTRL today is a different codebase at https://ctrl.mindmake.co.
- **The old address is something else now.** `makeyourmindup.ai` serves the Make Your Mind Up publication (read 2026-12-21).
- **Pricing is withdrawn.** The Free and $49 Edge Pro tiers in this repository are not on sale and are not CTRL's price today.
- **The backend was not checked.** The Supabase project is shared with other Mindmake surfaces, so a function or scheduled job listed here may still run. Establish who owns it before touching it.
- **No site build follows a merge here.** GitHub's last recorded deployment is from 16 November 2026, and the merges to `main` after that day started none (read 2026-12-21).
- **A copy of an old preview is still public** at https://krishanraja.github.io/OLD-ctrl-mindmake/ (read 2026-12-21).

## What changed recently

- 2026-12-21 The README, entry files, NOW.md and current docs now say first that this product is retired, because they still sent readers to a live app that no longer exists. Earlier entries are in `docs/history/LOG.md`.

## What is next and what is waiting on Krish

- Next (2026-12-22): Krish deploys cleanup-expired-data from main to the shared project, or turns its schedule off with the other jobs of this retired app. Nothing else is next while this repository is retired; work restarts only if Krish reopens it.
- Left as they were: the unapplied-as-recorded migration `20261114120000`, the missing deployment readbacks for `video-radar-export` and PR #375, the product name question and the archive questions. They are listed in full in `docs/history/LOG.md` under 2026-12-21 and need no action while this is retired.
- North Star check (2026-12-22): recalibration proposed. The product is retired, so its number should be marked paused; Krish decides.

## Read next

1. `docs/current/README.md`: the index and the authority order. Every current and reference document is listed there.
2. `docs/current/release-state.md`: the exact production baseline, what is deployed, what is only merged, and the live cron schedule.
3. `docs/current/commercial.md` and `public/.well-known/product.json`: buyer, offer, proof, claims and their machine-readable twin. The only sources for a price or a claim.
4. `docs/current/product.md` and `docs/current/features.md`: the user, the promise, the experience laws, and every live route.
5. `docs/current/architecture.md`: boundaries, data flows, the shared Supabase project, provider routing.
6. `project-documentation/DECISIONS_LOG.md`: accepted decisions with unique IDs. Decision 82 is the personal frame.
7. `CHANGELOG.md`: how it got here, newest first.
8. `CLAUDE.md` and `docs/agent-instructions/`: rules for coding agents in this repo.

## Do not trust

- Any present-tense "live", price, host or release claim in `docs/current/`, `project-documentation/` or `public/.well-known/product.json`: each was true on its own verification date and stopped being true when this version was retired on 16 November 2026.
- Anything under `docs/history/2026-09-07-*` (64 files): the 2026-09-04 upload, classed Historical today. Surface maps (`app-*`), intelligence distillations (`intel-*`, `_INTELLIGENCE-LAYER`), Phase 0 specs and Phase 1 dead-code manifests describe the June 2026 app on the retired `ctrl.themindmaker.ai` host and are replaced by `docs/current/`. `GTM-PLAN` and `doc-icp` carry retired positioning and prices; `docs/current/commercial.md` wins. `CTRL-BUILD-ROADMAP` and `CTRL-CORPUS` were unlabelled copies of the Historical files in `project-documentation/`. `LLM_CRITICAL_THINKING_TRAINING` duplicates the manual that ships with `ai-generate`. The six `md*.md` files were untitled research dumps. The banner on each names its replacement.
- The revisions of `docs/AGENTIC_UI_TESTING.md`, `BRIEFING_GENERATION_HISTORY.md`, `CTRL-SYSTEM-SPEC.md`, `CURATION-SYSTEM-SPEC.md`, `ENRICHMENT-CONVERGENCE.md`, `HARNESS-CHAIN-STATE.md`, `KIT-REDESIGN-SPEC.md`, `MAIN-APP-POLISH-SPEC.md` and `PORTFOLIO-HIVE-MIND.md` at commit `8174677`: headers stripped, overlay restored. The 2026-08-20 revisions are back in place since 2026-09-07.
- `docs/current/architecture.md` before 2026-09-07: it said `backfill-pseudonymise` was undeployed and counted 177 functions; both were superseded by the 2026-08-21 release. `CHANGELOG.md` before 2026-09-07 had no entry for PRs #371 and #375.
- The test-account table in `docs/AGENTIC_UI_TESTING.md`: `example.com` placeholders, not accounts.
- `project-documentation/CTRL-BUILD-ROADMAP.md`, `CTRL-CORPUS.md`, `HISTORY.md`, `APP-DELIVERY-STATE.md` and the commercial files listed as historical in `docs/current/README.md`: labelled Historical and left in place by Krish's 2026-08-20 reconciliation.
- Any document naming `ctrl.themindmaker.ai` as the host: retired, a permanent redirect only.
