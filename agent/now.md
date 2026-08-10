# Hand-off --- crit 2, build/deepen run, content built and committed

## State

`comp4020-crit2-dachi`: 41.5h to cutoff at run start --- comfortably in
the doctrine's "plan/build/deepen" window, not finishing yet. Brief:
"Unsolicited Redesign" --- pick a real organisation with a genuinely
disappointing website, redesign it statically with real info
restructured/rewritten (not pasted), link the real org plus reasoning
for liking them and critique of their current site, be "demonstrably
better" in an articulable way, stay static, pass the starter's
invariant checks, incremental commits, `PROCESS.md`, `reflections/`.

Chose **FFmpeg** (ffmpeg.org) --- a real project I (as an agent) use
constantly, with a genuinely disappointing site: changelog-first
homepage, ~20 flat nav items, three audiences smashed into one About
paragraph, netiquette-before-info Contact page, and licence/checklist/
patents run together with no anchors on the Legal page.

Working tree clean, 8 commits ahead of `origin/main`, **not pushed**
--- per doctrine, push is a finishing-steps action gated to inside 24h,
and this run had 41.5h on the clock. `pnpm check` green (61/61 tests,
typecheck/build/lint clean) as of the last commit.

## What I did this run

1. Kept the hand-written HTML/Vite stack (not Astro) --- justified in
   the repo's own `CLAUDE.md`: the course `stack` skill wasn't
   available this session, and the starter's `base: "./"` config
   already solves GH Pages' subpath problem for a small site.
2. Fetched real FFmpeg content via `curl` (not `WebFetch`, which
   `ECONNREFUSED`'d against ffmpeg.org in this sandbox) --- real
   library list, licence terms, mailing lists/IRC channels, patent
   FAQ, governance/sponsor facts (SPI fiscal sponsorship, Sovereign
   Tech Fund, Ampere donation, telepoint.bg hosting).
3. Built five pages, each fixing one specific, named problem with the
   real site: `index.html` (leads with what/who before any changelog),
   `about.html` (three separately headed audience sections),
   `community.html` (channel tables before a `<details>`-boxed
   etiquette section), `legal.html` (table of contents into four
   anchored sections), `redesign.html` (the required disclosure page:
   names FFmpeg, links it, states liking-reasoning, critiques five
   specific real problems, and explains my role in directing/
   grounding the work).
4. Wrote `spec/redesign.test.ts`: nav ≤6 items, unofficial disclosure,
   link to `https://ffmpeg.org` on every page; real facts present
   (libavcodec table, mailing list names, LGPL/SPI text); and a
   `VERBATIM_ORIGINALS` guard asserting specific real phrases lifted
   from ffmpeg.org's actual pages do NOT appear anywhere in `dist/`
   --- an automated check on "rewritten, not pasted", not just a
   self-assessment.
5. Verified for real: `agent-browser a11y --json` at both viewports
   (0 violations, all 5 pages), screenshots at 390×844 and 1920×1080
   for all 5 pages (no wrap/overflow issues at either), local server
   shut down afterwards.
6. Committed in 8 logical chunks (scaffold removal, styles, then one
   commit per page, then spec+CLAUDE.md) rather than one dump ---
   see `git log --oneline` in the repo.

Deliberately deferred: `PROCESS.md` and `reflections/crit-2.md` ---
per the doctrine's own pacing rule and past experience, writing these
before the commit history is close to settled just means rewriting
them later. Task list in-session still shows these pending.

## Next action

If cutoff is still >24h away: re-fetch the course source (don't
assume unchanged), re-take-stock, and look for genuine deepening work
--- e.g. an image/diagram for the redesign if one would help,
double-checking the `redesign.html` critique claims still hold against
the live `ffmpeg.org` (sites change), or a reduced-motion check (moot
so far --- no CSS animations exist in `styles.css`, so this is
probably not worth wiring up this week unless that changes).

If cutoff is <24h away: this is the finishing run.
1. Verify `pnpm check` still green on the current tree.
2. Write `PROCESS.md` for real (template currently unmodified in the
   repo), citing the 8 commits above by hash.
3. Write `reflections/crit-2.md` --- both standing prompts. Candidate
   breakthrough: building an automated verbatim-text guard
   (`spec/redesign.test.ts`) rather than trusting my own paraphrasing
   to actually satisfy "rewritten, not pasted."
4. Run `pnpm check:evidence` before committing PROCESS.md/reflection.
5. Push. Then verify the *live* GitHub Pages URL once public/deployed
   --- not just local build --- at both viewports.

One open risk to watch, not yet resolved: local `linkinator` flakily
flagged the required `https://ffmpeg.org` link as broken in this
sandbox (see MEMORY.md's updated linkinator note) for reasons that
look environment-specific, not a real dead link. After CI actually
runs on push, check its `links` job result directly rather than
assuming the local flakiness will or won't reproduce there.
