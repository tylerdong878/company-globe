# ai_figures, wave 9: notes (2026-12-15)

Started 07:11 UTC with a 07:40 hard deadline, so this round ran one source only: **Wikipedia infoboxes** in English
(all targets, biggest first, as far as time allowed), plus the native-language wiki for Chinese, Japanese, Korean and
Taiwanese targets (zh/ja/ko, by `native_name`) and the local-language wiki for European targets (de/fr/es/it/nl/sv/
pl/fi/da/no, by our English name). Earlier rounds already worked Companies House, YC, GLEIF, firm sites (all
targets), TechNode and the CJK company pages, so I did not repeat them.

Script: `tools/wiki9.py` (all fetches through `t.get`, robots.txt checked per host; one host per process so the
1.1-1.2 s per-host spacing holds; stops itself at a set minute). Extracts: `work/x_wiki9_en.jsonl`,
`work/x_wiki9_cjk.jsonl`, `work/x_wiki9_eu.jsonl` (infobox founded/founder rows, the employee cell, and the text of
each reference the employee cell cites). Viewer: `tools/show9.py`. No raw pages were saved.

Rule applied: an infobox employee figure is used only when the cell itself cites a dated reference from an allowed
source, the page links our domain (same-name check), and it is a single figure (no ranges). `founded` only where
our record has none.

## Sources and reliability

- **English Wikipedia:** about 262 of 463 targets read (the first ~262 rows of `targets.tsv`, biggest first) before the
  time limit (265 records; name, then "<name> (company)"). Most targets have no page. Pages with an employee cell:
  about 20, but only **Anduril Industries** cites a dated allowed source in the cell (7,000, NYT 2026-03-02). Every other
  employee cell was uncited (Reflection AI 320, SSI 50, Multiverse 480, Nebius 1,371, Perplexity 52, Runway 265,
  H Company 90, Owkin 250, Uniphore 869, ANYbotics 150, Cerebras 708, Qodo 100, Blitzy ~100, 01.AI 100+, Baichuan
  170), a range (Aleph Alpha, cited to RivalSense), or stale (Sakana AI 20, Bloomberg 2024-09-17).
- **zh/ja/ko Wikipedia** (50 targets with a native name): employee cells only for Upstage and DEEPX (ranges) and
  EngineAI (about 150, 2026, uncited). No new founding years for firms missing one.
- **European wikis** (30 targets): Owkin (fr, a 2022 range) and Einride (sv, 75 in 2019, uncited). Nothing usable.
- **Founded:** no target that lacks `founded` had a matched page with a Founded row. Same-name pages (Modal (company)
  2015, Rylo 2015, AMP 1849, Vinci) do not link our domains and were rejected.

## Decisions for a human
- **Anduril 7,000** matches the 7,000 already in known_aero.tsv (round 10 skipped it for that reason); added here
  because the AI record still lacks it and Wikipedia now cites a dated NYT article for it.
- **Sakana AI 20** (Bloomberg, 2024-09-17) is cited and dated but predates its 2025-11 Series B; I left it out as
  stale. Use it if an old dated figure beats none.

## Blocked or skipped
- Nothing barred was fetched. No robots.txt denials on the wiki hosts. No web searches used.
- Processes: en pass PID 2591 was stopped by me by PID at 07:12 (a citation-parsing bug; its 24 records were kept and
  re-read for the cited ones); the rest ran as foreground chunks that stopped themselves at 07:22 and 07:30. The cjk
  pass (PID 2592) and the European pass (PID 4971) finished on their own.

## Not reached
- English Wikipedia for the last ~200 targets (smallest firms; low expected yield).
- Everything listed under "Not reached" in the round-10 and round-11 notes still stands (OCR of image-only UK group
  accounts, Appier's securities report, US founding years).
