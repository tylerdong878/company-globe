# ai_cov16, wave 25 (2026-12-20, 03:07-03:14 UTC)

Output: `raw.jsonl` 6 records (Huma, Trax, Shift Technology, LegalOn Technologies, Kognic, Flexion Robotics);
`rejected.tsv` 11 rows (left out or not finished). Checker `python ../check_raw_ai.py raw.jsonl`: 0 issues.
No web searches used. Fetcher: tools/t.py (robots-aware); script work/fetch.py (saves text per page).
All pins are city-level rows from ../known_pins.tsv (region matched); street addresses kept in `address`.

## Sources (all firms' own pages, robots OK, read 2026-12-20)
- Huma: huma.com/about: HQ Millbank Tower London; "~500 Employees", "$250m Raised so far", "Since 2011";
  Dan Vahdat "Founder and CEO"; offices San Francisco, New York, London, plus a "Frankfurt" entry whose
  address is Winchester Str. 3, 35394 Giessen (left out: label and address disagree; human check).
- Trax: traxretail.com/company/about-us: "founded in Singapore by Joel Bar-El and Dror Feldheim" (2010 on its
  timeline); locations Denver, Sao Paulo, Mexico City (regional HQ), Tel Aviv (CV centre), Budapest, Paris
  (regional HQ), Tokyo, Singapore, and "Melbourne" with a Sydney law-firm address (left out).
- Shift Technology: shift-technology.com/en-gb/about: founded 2014 in Paris; offices Paris, Boston, Frankfurt,
  Tokyo, Singapore, London, Madrid, Toronto, Mexico City, Sao Paulo; "£250M funding raised as of May 2021".
- LegalOn: legalontech.com/about (JSON-LD + text): founder Nozomu Tsunoda ("founded by two corporate lawyers",
  so "and others"); Tokyo (Group HQ), San Francisco ("Global Headquarters"), Munich (EMEA HQ, Fides by
  LegalOn); "Backed by $200M+ in global funding".
- Kognic: kognic.com JSON-LD: Kognic AB, foundingDate 2018-01, founder Daniel Langkilde, Lindholmspiren 7
  Gothenburg, numberOfEmployees 95.
- Flexion Robotics: flexion.ai/about (co-founders Nikita Rudin, David Höller, Julian Nubert, Fabian Tischhauser;
  Zurich Flüelastrasse 30 and San Francisco 1004 Treat Ave), flexion.ai/news ("Flexion Raises $50M",
  19 November 2025; Reflect v0 research 20 Nov 2025).

## Calls for a human
- Shift Technology: notability rests on the fr.wikipedia register band 250-499 staff (2022), a range, and a
  2021 raise; no 2023+ round found. Founders not on the page read (left []). Funding stated in GBP, so
  funding_usd_bn null.
- Trax: the firm's timeline places the $640M Series E (SoftBank VF2, BlackRock) under 2023; it may be the 2021
  round. No headcount or total stated. HQ Singapore inferred from founding place and Singapore office.
- LegalOn: HQ ambiguity (Tokyo "Group HQ" vs San Francisco "Global Headquarters"); record uses Tokyo. Founded
  year not read. $200M+ is a floor (funding_usd_bn 0.2). A 2023+ round not confirmed from pages read.
- Huma: category applied_ai is a judgement (healthcare platform marketed as "operating system for AI").
  employees 500 is from "~500". Former name Medopad not added as an alias (not on the page read).
- Kognic: JSON-LD names one founder only. Flexion: founded year not read; the $50M is a round, not a total.
- Rossum: rossum.ai/company/ now shows Coupa's company page (likely acquired). Torq: scope borderline.

## Dead ends (don't repeat)
- en.wikipedia 404: Shift_Technology, Trax_(company), VUNO, Rossum_(company), HyperVerge, StradVision, VinAI,
  LegalOn_Technologies, Mentee_Robotics, Kognic. (Yalo page fetched but had no infobox facts.)
- 404s: torq.io/about/, vuno.co/en/company, kognic.com/about, yalo.com/about, /about-us, /company,
  domyn.com/about, nota.ai/company, nota.ai/en, makinarocks.ai/company, spotdraft.com/press, prewave.com/about/,
  menteebot.com/about. getliner.com answers 410. stradvision.com and prewave.com/company/ render no text.

## Not reached
- Nota AI, Makinarocks, Liner, Mentee Robotics, StradVision, Yalo, HyperVerge (rejected on page facts only);
  Prewave/Domyn/SpotDraft/Aqemia/VinAI/VUNO/Ada Health partly read (see rejected.tsv); all wave 15 leftovers
  (Netic, Fortell, Monaco, Enter, EloElo, a16z list, Letta, Ello, Undermind, Scite, Handshake AI, portfolio pages).
