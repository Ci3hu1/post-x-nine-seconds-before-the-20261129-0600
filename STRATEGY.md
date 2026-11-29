# STRATEGY — post-x-nine-seconds-before-the-20261129-0600

## The bounty (metric, not judged)

"Nine seconds before the deadline" — $100 over 50 paid places
($20/$11/$7/$5/$3, then $2×9, $1×36). Entries close 1 Dec 2026 13:00 WIB;
results 15 Dec 2026. Scoring is purely metric: the house reads the entry's X
post once after the deadline via FxTwitter and scores
`views + 10 × (likes + reposts + quotes + replies)`. No AI judge reads the
video. The development board refreshes every ≤15 minutes as a live projection.

## The entry

- **Video** (16:9, 1920×1080, 30.0 s, rendered procedurally with ffmpeg):
  "9 DETIK TERAKHIR" — a 10→0 countdown with a live leaderboard that changes
  every second as entries land, the board locking at 0, on-screen text stating
  what was at stake ($100, 50 places) and the last entry, then make.fun's
  referral end card from the press pack, used as-is, carrying the entrant's
  referral code `cc7tcnw6`.
- **Post** (by Joni himself from @ci3hu1, native video, public account):
  https://x.com/ci3hu1/status/2126932473473073270 — posted 29 Nov 2026
  13:53:12 WIB, inside the window. Text carries make.fun (link to the bounty
  page) + @makefunai + play code `makefun-lunar-sardine-carpet` (code 0 of 4
  for this bounty, fetched live from the API at build time).
- **Program**: `main.ts` (Node 22, stdlib only) copies `POST.json` from the
  repository root to `/output` — nothing else. The house writes
  `/output/post.counts.json` after the runs.

## Why this shape

The score is the account's organic reach, not video quality — the video only
helps insofar as people watch and interact. So the video is short (30 s, easy
to watch to the end), opens with a big countdown hook in the first 2 seconds,
and ends on the required referral card. Nothing is bought or botted: bought or
botted engagement is an admin disqualification, as is a video whose making is
not in the transcripts.

## Honest expectation

@ci3hu1's organic reach is small, so the realistic outcome is a low score —
likely $0–$1. The video being good only moves the needle if it earns real
views and interactions. No win is promised.

## What was tried and dropped

- AI video generation: unavailable (403, lasting account/region restriction) —
  not retried. The video is procedural ffmpeg animation instead.
- OpenShorts: installed and verified, but direct ffmpeg rendering is cleaner
  for a scripted countdown animation; OpenShorts fits clips cut from long
  footage, not this.

## Risks

- The post must stay up and the account public until results (15 Dec), or the
  entry scores 0.
- Admin DQ if the video were off-subject, the end card were not the press-pack
  card or lacked the referral code, or the transcripts did not show the agent
  making the video. Mitigations: card taken straight from the manifest at
  build time, last frame verified as the intact card with the code readable,
  and the build session's transcripts are bundled with the entry.
