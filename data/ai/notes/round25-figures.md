# figures_ai, wave 22 (headcounts and founded for AI firms)

Deadline was moved to 11:35 UTC, so this is a short, partial run (about 15 tool calls).

## What was done
- `scripts/site.py`: robots-aware scan (tools/t.py) of each independent target's homepage, /about, /about-us, /company and
  /careers, looking for stated headcounts and schema.org JSON-LD `numberOfEmployees` / `foundingDate`. It covered about 231
  of ~400 independent firms before it was stopped (`site_out.jsonl`).
- `scripts/wiki.py`: English Wikipedia infobox scan (falls back to "Name (company)", then zh/ja/ko by native name). It covered 63
  targets before it was stopped (`wiki_out.jsonl`). The citation parser returned no references, so no Wikipedia headcount was used.
- `scripts/ch_search.py` + `scripts/ch_acc.py`: Companies House search and iXBRL accounts (average employees) for UK targets.

## Sources and reliability
- Firm JSON-LD `foundingDate`: the firm's own site; recorded as `founded` (39 records). Braintrust has two conflicting
  dates and was left out. VAST's site is tripo3d.ai (its product), JSON-LD there says 2023.
- Owkin: JSON-LD `numberOfEmployees` value 357 on owkin.com/about-us, no date on the page.
- Companies House entries found only for UK entities that look like subsidiaries or small operating units (Runware Ltd 6,
  Metaview Global Ltd 9, Causaly Ltd 37 in FY2022). Not recorded: likely not group headcount. A human could decide.
- Ineffable Intelligence (16865241, inc. 2025-11-19), Recursive Superintelligence (16937077, inc. 2025-12-31), Nscale PLC
  (16925886, inc. 2025-12-22) have no accounts with headcount yet.

## Borderline / for a human
- Wikipedia infobox figures seen but not verified against a dated allowed citation: Safe Superintelligence 50 (July 2025),
  Multiverse Computing 480 (2026), Baichuan AI 170 (2023), 01.AI 100+ (2023), Sakana AI 20 (2024), Runway 265.
- Founded values are from JSON-LD only; the checker reported no clash with stored values.

## Not reached
- ~170 independent firms' sites, ~400 Wikipedia lookups, all divisions, cninfo, Japanese yuho (Appier on TSE), Korean firms.
