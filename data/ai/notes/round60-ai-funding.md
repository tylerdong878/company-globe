# wave 66 ai_funding notes

## Method
- `scripts/scan.py`: for each non-barred target, read robots.txt, then the site's sitemap(s); picked URLs whose path
  suggests funding (fund/series/raise/...), fetched up to 10 per firm and grepped for firm-stated totals
  ("total funding", "bringing total", "to date"). Output `scan.jsonl`.
- `scripts/crawl.py`: for 42 firms, homepage -> news/press index -> funding-looking links. Output `crawl.jsonl`.
- `scripts/pages.py`: fetched specific release pages (urls1-6.txt), output `pages.jsonl`/`pages1.jsonl`.
- All requests went through tools/t.py get() (robots, barred list, refusal memory; redirects checked, off-site hops not followed).
- Raw page text/HTML (dl/txt, dl/html) deleted after parsing.

## Sources and reliability
- Only firms' own newsrooms/blogs were used (fireworks.ai, legora.com, mercor.com, runway.com, rogo.com, lambda.com,
  reka.ai, neuralconcept.com, sakana.ai, mirendil.com, groq.com, shift-technology.com). High reliability for round
  sizes; totals are firm-stated only for Sakana (approximate, JPY 66bn / USD 412m), Shift (USD 320m as of 2021-05),
  Fireworks (USD 327m as of 2025-10) and Rogo (floor).
- No refusals, bot checks or 4xx blocks were hit in this run (refused_hosts.txt empty). 01.AI's robots.txt gave no answer: not contacted.
- Inception Labs' and Dataminr's funding posts redirect off-site (techcrunch.com, bloomberg.com, etc.): not followed.

## Records (12)
- Figures set (7): Fireworks AI 1.832 (firm total 327m + 1.505bn Series D), Legora 1.405 (sum of Series A-E),
  Mercor 1.2 (sum of Series B-D), Reka AI 0.17 (sum of 2023 and 2025 rounds), Sakana AI 0.412 (firm-stated cumulative),
  Mirendil 1.0 (only round), Groq 1.0 (new Groq LLC's stated 2026 raise).
- Floor notes, funding null (5): Runway (>849.5m), Rogo (>725m), Lambda (>2.3bn), Neural Concept (>=136.1m), Shift Technology (>320m).

## Borderline calls for a human
- Groq: groq.com (2026-08-17) says the prior Groq company "exited to NVIDIA for $17 billion in Q4 2025" and the new Groq LLC
  raised USD 1bn. I set 1.0 for the new company. The record's founded year, founders and history may belong to the prior
  company; a human should decide whether the record should describe the new Groq LLC.
- Legora and Mercor sums leave out rounds the firms did not post (any Legora seed; Mercor's seed and Series A). The notes say so.
- Fireworks' USD 327m total included secondary sales (its release says the Series C "includes primary and secondary funding").
- Sakana's total is the firm's approximate figure ("約660億円 (4億1,200万米ドル)").
- Shift Technology: the old note's "£250M as of May 2021" conflicts with the firm's own "$320 million" release; replaced.
- Airia: USD 100m announced 2025-09-16 is "$50 million invested to date and a further $50 million commitment" from its co-founder; not set.
- ExaWizards (TSE) and Recursion (Nasdaq) are listed companies but sit in the private targets list: their funding should be
  null with the listing in funding_note (not written; needs an IR-page source).
- CodeRabbit's newsroom Series A/B items summarise TechCrunch (barred) articles: not used.
- Dataminr: the Fortress USD 100m (2025-04) appears to be a convertible bond (debt) per the linked headline; the existing note calls it an investment.
- Legora's Series E release says "more than 1,000 employees" (a floor; employees not set). No dated exact headcounts found for any target.

## Not reached / no figure
- Barred domains (never contacted): G42, Reflection AI, Tenstorrent, Baichuan AI, Flapping Airplanes, Hark, Wayve, Sierra,
  Freetech, Perplexity, SmartMore, Turing.com, Synyi.
- No sitemap or funding posts, not reached further: Langboat, ModelBest, XVERSE Technology, Moonshot AI, StepFun, 01.AI,
  Safe Superintelligence, Thinking Machines Lab, Inflection AI, Essential AI, Krutrim, Sarvam AI, Quantexa, DeepL, Dataiku,
  Netradyne, Personetics, Pearl, Scale AI, Preferred Networks, Etched.
- Checked, no total derivable (see rejected.tsv): Databricks, Anduril, OpenAI, Writer, Shield AI, Crusoe, Applied Intuition,
  Harvey, Glean, NEURA, Cresta, LangChain, Figure AI, Nuro, Tractable, Saama, Trax, Dataminr, SambaNova, Leena AI, Poolside,
  Superhuman, Aleph Alpha, Cognite, Fetcherr, NestAI, Recursive Superintelligence, Inception Labs.
