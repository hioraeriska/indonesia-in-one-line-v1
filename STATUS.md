# STATUS — Indonesia in One Line v1

- Slug: `u-rainaaprilia-indonesia-in-one-line-13ce195d` — "Indonesia in One Line", sponsor rainaaprilia, $2, Top 1 (Minis).
- Prize board: blind rounds (R1 15:00 WIB 6 Dec, R2 07:00 WIB 7 Dec, final 23:00 WIB 7 Dec). Judge z-ai/glm-5.3-flash pairwise; criteria in order: (1) vivid picture, (2) persuasive, (3) how badly the reader wants to visit. Tie-break: judge win rate → playoff → smaller text → earlier receipt.
- Gate: /output/entry.txt UTF-8, 1–280 chars. Entry: 171 chars.
- Rule 1 study: blind bounty — winner texts owner-only until deadline. Family patterns used (winners-postmortem.md P6–P11): name a specific place (Bromo, not generic "Indonesia"); act on the reader (booking pull); punch = 1 word at the end ("Go."); winner median 132 chars, target 120–200; one vivid sensory detail + concrete place + booking urge in one line.
- Best-of-15: 15 candidates, all 120–200 chars. Winner C01 (Bromo) — top under the published criteria order AND both shuffled orders (F1): vivid (sea of clouds + crater rumbles), persuasive ("cheapest ticket out of your ordinary life"), want-to-visit (dawn + "Go."). Runners-up: C04 Komodo, C11 Bunaken, C02 Raja Ampat. Dropped: C06/C07/C08 (no booking urge).
- Models used: Muse Spark only. Multi-model WAJIB could NOT be met — outage, not a waiver: CrowLLM glm-5.4:free 503 (2 attempts), qwen3.6:free 503, deepseek-v4-flash-0731:free 429; HCNSEC kimi-k3.1-pro timeout 120s, glm-5.3-flash timeout 120s; OpenRouter openrouter/free 429. Same outage pattern as the news-image-20261205 v5 build ~18:40 WIB 5 Dec. Candidates + tournament all done by this builder session (Muse Spark).
- Quota (live 23:0x WIB 5 Dec): can_submit=true, entries_made=0, day left 5/5, hard left 40/40, entryFeeUsd=null (FREE). Slug NOT in submissions.json (492 keys checked).
- Files: main.ts (fresh, no rmSync, env MAKEFUN_OUTPUT_DIR default /output), README.md (3 link-wrapped badges, grep-verified), LICENSE (SPDX MIT, 29 B).
- Determinism: main.ts run 2x → byte-identical entry.txt (verified below).
