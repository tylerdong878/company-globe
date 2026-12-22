# ai_cov14, wave 24 (2026-12-19, 12:03-12:06 UTC; started at 12:03 with 6 minutes left)

Output: `raw.jsonl` (1 record: Tractian), `rejected.tsv` (header only). No web searches used.

## Tractian (written, confidence medium)
- tractian.com/en/about (robots OK): footer "Tractian Technologies Inc." at 756 W Peachtree St NW, Atlanta (HQ
  taken from that); "Where Tractian is located": Atlanta, São Paulo (R. Amaro Guerra, 415), Monterrey (Av Lázaro
  Cárdenas 2424, Zona Loma Larga Oriente, 66266 Monterrey, N.L.). Leadership: Igor Marinelli (CEO and Founder),
  Gabriel Lameirinhas (Co-Founder and COO), Leonardo Vieira (Co-Founder and CCO). Press list on the page: "$130M
  Series D Values the Company at $1.4B" and "$120M Series C" (notability bar 3, via the firm's own press list).
- Calls for a human: Monterrey office left out (no pin in known_pins.tsv; add it). founded and employees null (not
  on the page). HQ Atlanta is inferred from the US entity's footer address, not stated as "headquarters". The
  category (applied_ai: AI predictive maintenance with its own sensors) is a judgement call; check the Series C/D
  dates and amounts against the press articles themselves.

## Findings (partial; not enough for a record)
- Aqemia (not held in any known_*.tsv): aqemia.com (robots OK) footer lists "1 Boulevard Pasteur Paris, France"
  and "29-31 Euston Road London, NW1 2SD". aqemia.com/who-we-are: co-founded in 2019 by Maximilien Levesque (CEO)
  and Emmanuelle Martiano-Rolland (COO). Drug discovery (physics + AI engines; likely model_builder or applied_ai).
  NOT written: the notability bar (50+ employees or $50m+ raised with a round since 2023) was not shown by any
  page read; /news and /careers HTML carry no funding or headcount text (script-rendered). Next: find a solid
  news report of its funding rounds or a staff count, then write the record (Paris HQ pin
  Paris/Île-de-France/FR 48.8567,2.3522; London/England/GB 51.507222,-0.1275 from known_pins.tsv).
  /about and /company are 404.

- SpotDraft (not held): spotdraft.com/about-us (robots OK) names Shashank Bijapur (CEO and Co-Founder) and Madhav
  Bhagat (CTO and Co-Founder); "Our office locations": New York (447 Broadway, 2nd Floor, 1410, NY 10013), Cambridge
  UK (Salisbury House, Station Road...), list continues past what was read (likely India too). Notability (50+
  staff or $50m+) not yet shown; founded year not read. Not written.

## Dead ends (don't repeat)
- rossum.ai/about-us/ returns 403 to our fetcher; try another source for Rossum.
- en.wikipedia.org/api/rest_v1/... is barred by Wikipedia's robots.txt for our agent (t.py ROBOTS_DENY); use
  /wiki/<Title> pages instead.
- No en.wikipedia page for Tractian, Prewave or Aqemia (404).
- prewave.com/about-us/ is 404.

## Not reached (start here next time)
- Aqemia and SpotDraft notability (above), then: Shift Technology (see prior-notes-wave23.md), Flexion Robotics, Prewave
  (try its site's sitemap or careers page), Tractian, Trax, VUNO, Domyn, Rossum, SpotDraft, Nota AI, Makinarocks,
  Liner, then Torq, HyperVerge, Northern Data, Mentee Robotics, Kognic, Ada Health, Huma, LegalOn Technologies,
  StradVision, VinAI, Yalo; and all wave 15 leftovers listed in TASK.md.
