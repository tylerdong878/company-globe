# ai_figures, wave 6a: notes (2026-12-09)

Output: `review.jsonl` (20 update records, one per firm), `rejected.tsv` (33 firms checked and left out), this file.
Evidence extracts are in `work/` (`x_ch.jsonl`, `x_ixbrl.jsonl`, `x_gleif.jsonl`, `x_yc.jsonl`, `x_wiki.jsonl`,
`x_wikiml.jsonl`, `x_sitejk.jsonl`, `x_probe.jsonl`, `x_pdf.jsonl`) and logs `work/log_*.txt`. Scripts are in `tools/`
(`fx.py` wraps t.py's robots check for header/binary fetches; `ch6.py`, `ixbrl.py`, `gleif6.py`, `yc6.py`, `wiki6.py`,
`wikiml.py`, `sitejk.py`, `probe.py`, `pdfgrep.py`, `add.py`, `batch1.py`, `batch2.py`). PDFs were deleted right after
pdftotext; the yc-oss all.json was parsed in memory, never saved.

## Counts
- `employees`: 9 (Tessl 30, Wordsmith 30, Lawhive 28, Dexory 148, Signal AI 187, Conduct 14, Konan Technology 190,
  Giga 30, Tenstorrent 1,000)
- `founded`: 12 (Conduct, Callosum, Ultromics, Boltz, DataSnipper, Typeface, BigHat Biosciences, Euclyd, Scintil
  Photonics, D-Robotics, Ollama, Playground)
- `founders`: 1 (Tenstorrent, replacing 'Milos Trajkovic, and others' with the three BetaKit names)
- Anduril skipped: known_aero.tsv already holds 7,000.
- Budget: about 50 tool calls and all 3 web searches.

## Sources and reliability
- **Companies House iXBRL (new route, best yield).** Every accounts PDF is an image with no text layer (25 tried),
  but e-filed accounts have a `format=xhtml&download=1` link on the filing-history page; it returned 200 with
  `AverageNumberEmployeesDuringPeriod` facts for Runware, Conduct, Tessl, Wordsmith, Metaview, Signal Media, Lawhive,
  Lawhive Legal and Dexory. Audited group accounts filed as PDF (PolyAI, Orbital Witness, Ultromics) have no xhtml
  (HTTP 500). Each entity was matched by directors against our founders or by the firm's own footer.
- **GLEIF** (182 queries, legal-name prefix plus country): 7 usable creation dates.
- **YC** (yc-oss all.json by domain, plus company pages): 6 matches, 3 used.
- **Konan Technology** company-introduction PDF (2026-05-18) on konantech.com: exact dated headcount.
- **BetaKit** (2026-10-19): Tenstorrent's 1,000 employees, found with web search 1 of 3.
- **Wikipedia** (English pass reached about row 180 of 508; non-English pass reached 47 firms): no employee cell for
  a target carries a citation, so nothing was used. Both passes were slow and were stopped to stay in budget.
- **JP/KR/CN company-profile pass** (native headcount words): no hits on the 10 sites it reached before I stopped it.

## Decisions for a human
- **Company-only UK averages.** Tessl, Wordsmith, Lawhive and Conduct are single-company figures (Lawhive's law firm,
  Lawhive Legal Ltd, reports 4 more). Lawhive's is for 2024, so it is older than the rest. Runware (6) and Metaview (9)
  were left out because they look far below each firm's size; see rejected.tsv.
- **Founded from incorporation:** Conduct 2024, Callosum 2024 (the earlier Callosum Ltd, 2024-11-13, with the same
  two directors as the site's Callosum Technologies Ltd, 2025-08-13), Ultromics 2017 and Boltz 2024. For Boltz, the
  only check is its director, Saro Passaro: boltz.com bars us, and a US entity could be older.
- **D-Robotics 2023** is the creation date of the Hong Kong holding company (GLEIF). The operating spin-out from
  Horizon Robotics may date from 2024.
- **Playground 2022** comes from its YC page; its YC batch, Summer 2019, predates the Playground name.
- **Giga 30** is YC's undated team size.
- **Tenstorrent** BetaKit gives '1,000 employees' as a round figure.
- **Heidi Health:** news (2026-11) says 108 layoffs were 18% of staff. Both articles that state it bar us in robots.txt.

## Blocked or skipped
- robots.txt bars us at startupdaily.net and smartcompany.com.au (Heidi articles) and boltz.com (as before).
- Barred and refusing hosts were skipped in code (upstage.ai, insilico.com, preferred.jp, rinna, telexistence,
  cloudwalk, dp.tech, xtalpi, galbot, enflame, wenge). Nothing was sent to sec.gov, so no SEC-only figure (Kodiak,
  Cerebras, Agility) was used.
- I killed my own three background scripts (`wiki6.py`, `wikiml.py`, `sitejk.py`) at the end. A first attempt to
  stop every python process was refused by the sandbox and did not run.
- The robots cache is still in `dl/robots/`.

## Not reached
- Wikipedia passes past row ~180 (English) and the remaining CN sites in the profile pass. Neither looks productive.
- Appier's annual securities report (EDINET or HubSpot IR library not found). Saltlux's DART filing.
- OCR for image-only group accounts (PolyAI, Orbital Witness, Ultromics, Isomorphic Labs, InstaDeep).
- US founding years: 129 of the targets missing `founded` are US firms with no free register. GLEIF covered only a few.
