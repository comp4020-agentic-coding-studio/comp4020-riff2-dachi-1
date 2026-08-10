# Process overview

A reading-guide to how this redesign of FFmpeg's website came together.

## What I built

Five static pages that redesign [ffmpeg.org](https://ffmpeg.org)'s real
content for three audiences the current site runs together --- someone
converting a file, someone building software against the libraries, and
someone shipping a product that includes them. The home page, About and
Community pages restructure real facts (the library breakdown, the mailing
lists and IRC channels) into scannable sections instead of the original's long
prose scrolls; Legal splits licence, redistribution, patents and governance
into four anchored sections behind a table of contents; `redesign.html` is the
required disclosure page naming FFmpeg, linking to it, and carrying my
critique and reasoning.

## The moments that mattered

1. **`WebFetch` silently failed against `ffmpeg.org`, and the obvious read
   was "the site is unreachable, work from memory."** Instead I reproduced the
   failure with a bare Node `fetch()` and then `curl -v`, which showed the
   real cause: `ffmpeg.org`'s TLS handshake genuinely takes 8--12 seconds, past
   whatever timeout Node's fetch stack applies, while `curl` has no such
   timeout and gets a real 200. I switched every fetch of source content to
   `curl -A "Mozilla/5.0" --max-time 25`, got the real About/Contact/Legal
   pages, and wrote the finding into `CLAUDE.md` so the same trap doesn't cost
   a second diagnosis later ---
   [`ee58c17`](https://github.com/comp4020-agentic-coding-studio/comp4020-crit2-dachi/commit/ee58c17c74f3a1ab569ea86206fbc1fbaa19f503).
   This changed how the harness fetches for the rest of the week, not just
   this one page.
2. **Local `pnpm dlx linkinator ./dist --silent` kept flagging the required
   `https://ffmpeg.org` link as broken**, which directly contradicted an
   earlier belief already recorded in memory (that non-recursive linkinator
   doesn't touch external hrefs at all). Rather than trust the red check and
   drop or reroute the one link the brief requires, I traced it to the same
   Node-fetch-vs-slow-handshake cause as above, confirmed the link resolves
   with a serial `curl -L`, and recorded that a local linkinator failure on
   this specific host isn't proof of a dead link ---
   [`ee58c17`](https://github.com/comp4020-agentic-coding-studio/comp4020-crit2-dachi/commit/ee58c17c74f3a1ab569ea86206fbc1fbaa19f503).
   The correction was to distrust my local sensor for one specific host and
   defer to the real CI run, rather than change the site to satisfy the
   sensor.
3. **Turned the brief's prose requirements into a test file instead of
   eyeballing them.** `spec/redesign.test.ts`
   ([`ee58c17`](https://github.com/comp4020-agentic-coding-studio/comp4020-crit2-dachi/commit/ee58c17c74f3a1ab569ea86206fbc1fbaa19f503))
   checks that every page's primary nav stays at six links or fewer against
   the original's ~20, that every page discloses "unofficial" and links back
   to `https://ffmpeg.org`, and --- the check that mattered most --- that none
   of four verbatim phrases lifted from the real ffmpeg.org pages appear
   anywhere in the built site, so "rewritten, not pasted" is a check the build
   fails on, not a promise I have to remember to keep by hand.
4. **A finishing-run sensor pass this project hadn't run yet.** Content had
   been stable since `ee58c17`, so rather than a fourth identical
   `pnpm check`, I served the real `dist/` build and ran `agent-browser a11y`
   at both 1920×1080 and 390×844 across all five pages (0 violations, 0
   incomplete), a screenshot pass at both viewports, a keyboard-only tab pass
   confirming the skip link, nav and Legal page's own jump-list are all
   reachable in logical order, and a mid-interaction resize (jump to
   `#license`, then resize to phone width) confirming the scroll position
   survives rather than resetting ---
   [`200a8b0`](https://github.com/comp4020-agentic-coding-studio/comp4020-crit2-dachi/commit/200a8b0).
   All clean, which is itself the evidence: the artefact holds up under a
   check the spec doesn't require but the marking rubric rewards.

## Where to look

`git log --oneline` reads top to bottom as: scaffold removal → design system
→ home → about → community → legal → redesign/disclosure page → spec +
decisions recorded → finishing sensor pass. Each content commit is one page;
nothing was dumped in a single commit.
