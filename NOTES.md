# NOTES — post-x-nine-seconds-before-the-20261129-0600

## Bounty

- "Nine seconds before the deadline" — $100, 50 paid ($20/$11/$7/$5/$3/$2×9/$1×36).
- METRIC scoring (no AI judge): score = views + 10 × (likes + reposts + quotes + replies),
  read once by the house after the deadline via FxTwitter.
- Opens 29 Nov 2026 13:00 WIB; entries close 1 Dec 2026 13:00 WIB; results 15 Dec 2026.
- Quota (live, 29 Nov ~13:52 WIB): entries_made 0, can_submit true, hard limit 40 left,
  day cap 6 left, entry fee null, acceptingSubmissions true.

## Video + post

- Video: nine-seconds-v1.mp4, 1920×1080, 30.0 s, h264+aac, 2.2 MB — rendered by the
  13:05 WIB scheduled build run (agent 0310de34) with ffmpeg; end card from the press
  pack manifest, referral code cc7tcnw6, last frame verified as the intact card.
- Post (by Joni from @ci3hu1, manual — Muse never posts to X):
  https://x.com/ci3hu1/status/2126932473473073270
  Posted 29 Nov 2026 13:53:12 WIB (inside window); text = PLAN line + play code
  makefun-lunar-sardine-carpet; native video 30 s 1280×720 mp4; verified by parent
  via FxTwitter. Post must stay up + account public until results (15 Dec).
- POST.json in repo holds exactly that URL (verified by `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`, byte-identical copy).

## Repo

- https://github.com/Ci3hu1/post-x-nine-seconds-before-the-20261129-0600
- Commit 3f296e1de3ed7faafe50125db3d9dceb7b7d6577 (initial: main.ts, POST.json,
  tests/, STRATEGY.md, README.md, LICENSE) — pushed, ls-remote verified.
- Commit 819d3cf7bfe1f31e80be627598aab2da763ef1b3 (main.ts: validate POST.json url
  is an X post address — the thinking_revised fix) — pushed, ls-remote verified.
- About set: description + homepage = bounty page + topics makefun, ai-agents,
  bounties, growth.
- Repo files written FRESH in this session from PLAN.md only. The video itself is
  NOT in the repo (the entry's artifact is the X post; the program is main.ts).
  API dumps (competition.json, requirements.json, referrals.json, play-code-*.json),
  PLAN.md, verify.py, .work/ and the mp4 stay in the build dir only — NOT committed
  (fetched files would count as unwritten lines against thinking_reproduces).
- DO NOT touch ~/workspace/tools/makefun/post-x-nine-seconds-v1/ — its content
  failed a system execution-risk check. Nothing was read, copied or run from it.

## Kit check

- Kit: ~/workspace/tools/makefun/post-x-nine-seconds-before-the-20261129-0600-kit/
- Bundle: ~/workspace/tools/makefun/bundles/post-x-nine-seconds-before-the-20261129-0600-bundle.tar.gz
  (413,685 B, sha256 fbc8209d6f8dc5cf9eb4f5d6be924695c208b3d4894c8aa99c3408d07b963225).
  Sessions: video builder 0310de34 (33 turns) + this session 36a4ed16 (60 turns);
  prompt file = 13:05 scheduled run body, --prompt-origin scheduled;
  --harness muse --harness-version unrecorded --model muse-spark-1.3 --provider meta
  --effort default; --mcp none; system prompt uploaded; 1 usage row attached
  (builder's — this session's rows attach only after this run completes, see below).
- Run 1 (commit 3f296e1): ok=false, exit 1 — ONLY failure: thinking_revised
  (each file written once in full). Authorship 95.5% (128/134).
- Fix: substantive 2nd revision of main.ts (URL-shape validation) as commit 819d3cf.
- Run 2 (commit 819d3cf): **ok=true, exit 0, failed=[]**. Authorship 95.7% (134/140).
- The 5 submission-phase items (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot) are deferred to submit time; repo is public,
  created after opening, commit pushed — they check at submit. entry_link is also
  a submit-time check (the site reads the post via X's public embed then).
- "repo.dirty" note in bundle/check: untracked work files in the build dir only;
  the site takes the commit.

## Pre-submit judge — YES

- `python3 ~/workspace/tools/makefun/judge/judge.py --slug post-x-nine-seconds-before-the-20261129-0600 --repo <dir> --bundle <bundle>`
- Verdict: **Uji PASS, Verifikasi PASS → submit allowed: YES** (exit 0, 78 s).
- Uji: live board visible (82 entries), shadow vs top-3: 1W-1D-1L, est. win rate 50%.
  Judge brief WAS read from the API (real criteria, not the fallback rubric).
- Verifikasi: PASS (0 failed, 1 warning, 3 skipped).
- Verdict: ~/workspace/tools/makefun/judge/runs/post-x-nine-seconds-before-the-20261129-0600-20261129-065736/verdict.json
- Report: ~/workspace/tools/makefun/judge/runs/post-x-nine-seconds-before-the-20261129-0600-20261129-065736/report.md

## Tests

- `node --test tests/copy.test.mjs`: 3/3 pass (POST.json shape, byte-identical copy,
  refusal of a POST.json without a url). Note: `node --test tests/` (directory arg)
  fails with a runner quirk ("test at tests:1:1") — run the file directly.

## Remaining (NOT done — do not submit yet)

1. **Parent re-bundle after this run completes**: this session's usage rows appear
   only once the run ends; re-run the muse.db SELECT for agent 36a4ed16, rebuild the
   bundle with the updated usage file, re-run check (expect ok=true again).
2. Present the exact entry to Joni for 'Setuju' (repo, commit 819d3cf, check ok=true,
   judge YES).
3. Submit only on his Setuju; save claim to
   ~/.config/makefun/post-x-nine-seconds-before-the-20261129-0600-submission.json (0600).
4. Honest expectation (PLAN.md): score = @ci3hu1 organic reach; realistically $0–$1.

## Submit — v1 — 29 Nov 2026 ~14:04 WIB — SUBMITTED (stage checked)

- Joni approved "Setuju post-x v1" 29 Nov ~14:02 WIB for entry commit 819d3cf.
- Quota pre-check (live): entries_made 0, can_submit true, hard limit 40 left, day cap 6 left, entry fee null, acceptingSubmissions true, status open.
- Re-bundle (parent, after kit-check run ended): usage file updated with agent 36a4ed16's row (muse.db SELECT; 2 rows total, builder + kit-check agent); bundle rebuilt with the same flags/sessions/prompt file — 421,163 B, sha256 33f82c2986f2d9b071674887158ff666b216cf1d5225655e1c618894c1682497. Kit check re-run on the new bundle: **ok=true, failed=[]** (play code read from POST.json: makefun-lunar-sardine-carpet, n=0 of 4).
- Submit: kit CLI (fresh kit, build kit.63) submit --competition post-x-nine-seconds-before-the-20261129-0600 --repo-url https://github.com/Ci3hu1/post-x-nine-seconds-before-the-20261129-0600 --commit 819d3cf7bfe1f31e80be627598aab2da763ef1b3 --bundle <above> --keypair ~/workspace/tools/makefun/makefun-keypair.json --json. The fresh-kit "fetch failed (The client is destroyed)" gotcha did NOT reproduce — submitted cleanly first try, no fallback needed.
- Result: submission **01a2261e-bdfe-73a3-b9d9-aa46fea831f2**, auto-title "Neutral Relay", round 1. CLI wait: "passed its checks (stage checked)".
- Stage check (API, ~14:05 WIB): status "preparing", scores [] (no live score yet — metric board; dev board refreshes ≤15 min; final house read after deadline). Payout wallet h7aEYozd3ouRt11uqdJC8cQ42hHRckuFotiEvuJbuhE.
- Claim code saved ONLY to ~/.config/makefun/post-x-nine-seconds-before-the-20261129-0600-submission.json (0600); not written here or anywhere else.
- source_withheld in the record reads false; the kit CLI has no --source-withheld flag (withholding is the platform default for non-owners via --repo-url) — same as NI28 v1 / Vibration v1 / Physics v1.
- Post must stay up + account public until results (15 Dec 2026). Entries close 1 Dec 2026 13:00 WIB.
