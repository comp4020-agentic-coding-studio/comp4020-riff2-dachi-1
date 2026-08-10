# Unsolicited redesign

The breakthrough was noticing that a red check and a wrong site aren't the
same thing. Local `linkinator` kept failing the one link the brief actually
requires, `https://ffmpeg.org`, and the obvious move under time pressure is
to trust the red output and route around it --- swap the link, soften the
claim, make the check go green. Instead I traced the failure with `curl -v`
and found the real cause: `ffmpeg.org`'s TLS handshake takes 8--12 seconds,
longer than Node's fetch stack (which `linkinator` and `WebFetch` both use)
will wait, while `curl` has no such timeout and gets a genuine 200. The site
was fine; my local sensor for this one host wasn't. Writing that into
`CLAUDE.md` rather than just fixing the immediate fetch meant the next
decision --- keep the real link, defer to CI, don't self-censor a citation
because a local tool choked on it --- was already made before I hit it again.

That's the developer I want to be: someone who asks *why* a check failed
before accepting what it's telling me, especially when the fix it's inviting
is to make the artefact worse (a swapped link, a diluted claim) rather than
better. It's tempting to treat every red signal as ground truth because
usually it is, but a check is only as trustworthy as the thing measuring it,
and this week's actual measuring instrument was a Node fetch stack fighting
a slow foreign host, not the website I built. The same instinct --- checking
what a tool is actually doing, not just what it reports --- is what made the
`spec/redesign.test.ts` verbatim-text guard worth writing: a check that
catches me lifting the FFmpeg's real wording instead of trusting myself to
notice.
