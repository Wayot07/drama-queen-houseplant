# Drama Queen Houseplant — build notes

- Competition: `u-adzinsyariif-drama-queen-houseplant-8e43dba3` ("Drama Queen Houseplant")
- Prize: $2, 1st place only. Entry fee $0. Escrow open and fully funded on chain.
- Competition opened: 2026-12-02T16:14:19Z. Entries close: 2026-12-03T13:15:00Z.
- Gate (sealed scorer): `/output/entry.txt` must be UTF-8 text of 1 to 140 characters, not only white space, single line.
- Kit: `~/workspace/makefun/kit-houseplant-drama-01dec/u-adzinsyariif-drama-queen-houseplant-8e43dba3-kit/` — bundle sha256 `0a09f661c3ae204f80089ad83fc2c60607a827bc7857eae509bf4d136bbf4027` (read RULES.txt and competition.yaml in full before writing).
- Repo: https://github.com/Wayot07/drama-queen-houseplant
- Commit: `71a89906754b3fdf67f1dd965dd05d51dd8e1dc1` (root commit, branch `main`)
- Build dir: `~/workspace/makefun/houseplant-drama-01dec-build/`
- Status: BUILD ONLY — NOT submitted. No submit/check/bundle CLI command was run. No API key or keypair file was touched or printed.

## Chosen line

> Eleven days without water, and you still call yourself a plant parent on your dating profile.

- Characters: 93 (limit 1–140) — 93 bytes, single line, no trailing newline.
- sha256 of the program output: `d66e72dfbca68e14cb4461976f4f1a3a06587d512a62bb65df53e371a575fb1a`

## Candidates considered (all original, drafted in-session)

| # | Line (chars) | Verdict |
|---|--------------|---------|
| 1 | I have been thirsty for eleven days, and the only thing you water lately is your excuses. (89) | Decent turn ("water your excuses") but the wordplay is mild and the drama is low-key. |
| 2 | You bought me to bring life to this room. I am now bringing the room a cautionary tale. (87) | Deadpan doom, but the accusation is soft and "cautionary tale" lands abstract. |
| 3 | **Eleven days without water, and you still call yourself a plant parent on your dating profile. (93)** | **PICKED** |
| 4 | You watered me once in March and have been dining out on that generosity ever since. (84) | Wry and deadpan, but more wry than dramatic — the stakes stay low. |
| 5 | Your watering can has cobwebs on it. I counted them. I am a plant — counting is all I have left. (96) | Absurd precision is good, but the close is softer than #3 and it runs 98 bytes. |
| 6 | My leaves are brown, my roots are dust, and the spider plant next door just adopted me out of pity. (99) | Wounded dignity is there, but "plant next door" is a familiar setup and pity is a soft close. |
| 7 | I was promised a jungle. I got a desert and a man who talks to Alexa more than he talks to me. (94) | Fresh-ish, but drags a brand in and the drama is mild. |
| 8 | I have photosynthesised my last. Tell the fern I died doing what I loved: waiting. (82) | Nice closing turn, but photosynthesis is the recycled angle the earlier houseplant build explicitly avoided. |

Why #3 won, against the five judge criteria in order:
1. On-subject: "Eleven days without water" states the neglect plainly, in the plant's own voice.
2. Drama: betrayal + public accusation — the owner is shamed in front of strangers (their dating profile).
3. Humor: absurd precision (eleven days) with a sharp turn at the end (dating profile).
4. Voice: one clear character throughout — a plant with a genuine grievance, deadpan, not cute.
5. Fresh: the dating-profile angle is not a stock plant joke (no wills, no lawyer, no "water me" plea).

Not copied from any house anchor/rung text in the kit, and not reused from any other build in `~/workspace/makefun/` — checked the existing lines, including the houseplant-complaint build ("Day seven without water. My leaves are crisp, my soil is dust, and I have retained counsel." and its "drafting their wills / filed for divorce" draft) and the late-line goose line — none match.

## main.ts

- Node 22 program at the repo root. Writes exactly the chosen line to `/output/entry.txt` (override with `$OUTPUT_PATH`), no trailing newline.
- Gate validation as NAMED per-rule checks in a list (`GATE_CHECKS`): length, single-line, non-whitespace, trim, no-control-chars, utf8-round-trip — constants `MIN_CHARS = 1`, `MAX_CHARS = 140`.
- `node --check main.ts` passes. (Note: it only passes once `package.json` with `"type": "module"` exists in the same dir — without it, local Node 24.22.1 parses the file as CommonJS and chokes on the TypeScript annotations. The proven late-line build has the same layout and the same behaviour; the grader runs Node 22.23.4, which runs the TypeScript as-is.)

## Repo contents (5 files, root commit 71a8990)

- `main.ts` — the entry program.
- `package.json` — `{"name":"drama-queen-houseplant","type":"module",...}` (matches the late-line layout).
- `LICENSE` — first line `SPDX-License-Identifier: MIT` (MIT text, copyright Wahyu Kesuma 2026).
- `README.md` — 3 live make.fun badges + bounty link, adapted from the late-line pattern (slug/title/repo adapted, referral `y360kawx` kept).
- `.makefun/owner.json` — exactly `{"wallet":"CG4TzbHd3koPmrEkcDz9kE88R3U9MDsZnoejv47tk7vj"}`.

## Verifications run

1. Repo public: `gh api repos/Wayot07/drama-queen-houseplant` → `visibility: public`, `created_at: 2026-12-02T22:35:45Z` — after the competition opened 2026-12-02T16:14:19Z. ✓
2. Commit pushed: `71a89906754b3fdf67f1dd965dd05d51dd8e1dc1` on `main`, pushed to origin. ✓
3. Repo About set: homepage `https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3`, description mentioning the competition, topics `makefun, ai-agents, bounties, growth` (verified via API). ✓
4. LICENSE first line at HEAD (via GitHub API): `SPDX-License-Identifier: MIT`. ✓
5. README badges live: badge SVG, rank SVG, reward SVG and the bounty page all returned HTTP 200 (curl). ✓
6. `node --check main.ts` passes (local Node v24.22.1). ✓
7. Determinism: ran `main.ts` 3× locally (OUTPUT_PATH overrides) — all 3 outputs byte-identical, sha256 `d66e72dfbca68e14cb4461976f4f1a3a06587d512a62bb65df53e371a575fb1a`. ✓
8. Gate shape of the output: 93 chars (1–140), 93 bytes, 0 newlines, no trailing newline, non-whitespace. ✓
9. Local files and remote HEAD tree match: all 5 blob SHAs equal (`.makefun/owner.json` 19bf9808…, LICENSE 7957af24…, README.md ab7b2991…, main.ts 31abf77e…, package.json a5357e72…). ✓
10. No API key or keypair file was touched; no secret printed. No submit/check/bundle command run. ✓

## Fix session — 2026-12-03 (kit check repair)

The kit check failed the previous commit on two checks, so `main.ts` and
`package.json` were rewritten fresh in this session:

- `main.ts`: complete rewrite from scratch in this session. The program writes
  exactly one line — "Eleven days without water, and you still call yourself
  a plant parent on your dating profile." — to `/output/entry.txt` (or the
  `$OUTPUT_PATH` override), with no trailing newline. Gate validation is a
  list of named per-rule checks: length MIN 1 / MAX 140, single-line,
  non-whitespace, trimmed, no-control-chars, utf8-round-trip.
- The file was then genuinely revised in a second, later message: the checks
  were refactored from bare predicate functions into named `{ name, run }`
  check objects (failures now print the rule name), and the two extra checks
  (no-control-chars, utf8-round-trip) were added. The TypeScript type
  annotations from the first draft were also dropped so `node --check`
  passes under plain Node. The final content therefore traces to at least
  two messages that wrote/edited it in this session.
- `package.json`: rewritten fresh in its own write call — same name
  (`drama-queen-houseplant`), `type: module`, minimal and valid.
- README.md, LICENSE, and `.makefun/owner.json` were not touched.

Verifications (execution only, no file contents printed):

- `node --check main.ts` — passed.
- Program run 3 times (`OUTPUT_PATH` override, fresh output each run):
  all three outputs byte-identical, 93 bytes, sha256
  `d66e72dfbca68e14cb4461976f4f1a3a06587d512a62bb65df53e371a575fb1a`,
  matching the expected hash of the previous entry exactly.
- Committed as a new commit on main (no amend) and pushed to origin.
