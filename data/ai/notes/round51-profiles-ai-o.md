# profiles_ai_o, wave 49 (products / founders / founded, AI list B; continues wv47/profiles_ai_n)

Started 10:59 UTC. Fetch helper tools/g.py (wave 47's: never-contact list, per-domain refusal log dl/refusals.log,
robots.txt via t.py, no automatic redirects; every hop checked). Redirect handling tested on http://definely.com
before the batches. Background processes (each launched once, PIDs in dl/pids.txt): o.py 4744 (finished),
wk.py 4749 (Wikipedia name scan, stopped by PID at 11:05: no usable hits), ats.py 5408 (finished), ats.py rerun 5959 (finished).

## Fix to the copied helper
- g.py's "tiny body" refusal rule fired on short JSON replies from api.ashbyhq.com and boards-api.greenhouse.io
  (empty job boards), against the wave 47 rule (HTML pages only). Fixed in tools/g.py (JSON bodies exempt), the two
  false entries removed from my own dl/refusals.log, and the skipped firms re-run.
- The 404 "botcheck" entries for delosdata.com, dust.tt and legalontech.com (404 pages whose script mentions a
  challenge) were left in the refusal log (treated as refusals when unsure, per wave 41).

## Methods and sources (read 2026-12-26)
- Products: omilia.com platform pages; tacto.ai /de/produkt and /en/product; sardine.ai; sailresearch.com.
- tools/o.py (own-site homepage, about/company/team/press pages) on 145 founded/founders-gap firms not already
  rejected for those fields (dl/own.txt). Yield low: most hits were for the field already stored.
- tools/ats.py: the firms' own job boards (Greenhouse/Ashby/Lever posting APIs; slugs from the repo's
  data/ai/careers/careers.jsonl, where each board was linked from the firm's site) for 145 gap firms; grep for
  'founded in YYYY' / 'founded by' sentences in posting text. Reliable: firm-written boilerplate.
  Ashby postings are cited by posting id and the api.ashbyhq.com board URL (jobs.ashbyhq.com is barred, not fetched).
- Wikipedia: tools/wk.py name scan (generic titles; stopped, small startups have no pages); tools/wk3.py targeted
  titles (26: World_Labs is a redirect to Fei-Fei Li; Manus_(AI_agent) used; pl Infermedica names no founders).
- tools/fd.py (own-site pass 2): team pages with 'Name, Co-founder' patterns for founders-gap firms, and up to 4
  press/blog posts for founded-gap firms (279 firms). Many 'Co-founder' hits were customer or investor quotes
  (Matt Grimm on arda.ai, Gabe Pereyra on trajectory.ai, Anshu Sharma on ema.ai, Max Brunsfeld on inceptionlabs.ai):
  each checked by reading the page context; only the firm's own people written.
- tools/ats2.py: guessed Ashby/Greenhouse slugs for 95 gap firms without a known board; only same-name boards
  found (Essential Anesthesia Management on 'essential', a different Primer on 'primer'); nothing written.
- Web searches used: 2. (1) Etched founding year: results were third-party pages only; the MIT TR Innovators Under
  35 page is robots-denied; nothing written. (2) Fireworks AI: led to two fireworks.ai blog posts with the 2022
  founding text, which were then fetched and quoted.
- Unscanned product-gap firms (10, dl/psel.txt) read via homepage headings (tools/nav.py).

## Records (review.jsonl, 24; checker 0 issues)
- products (3): Omilia (TalkGuard, CSR CoPilot, Lexis), Recursive Superintelligence (Flint), Radical Numerics (Omnii-1).
- founded (12): Optimal Dynamics 2017, Saama 1997, Manus 2022, Cleerly 2017, Network Bio 2022, Recall.ai 2022,
  PhaseV 2023, Bay 2025, Lumilens 2024, Federato 2020, 8090 2024, Fireworks AI 2022.
- founders (11): OrionStar (Fu Sheng), Saama (Suresh Katta), Manus (Xiao Hong, Ji Yichao, Zhang Tao), and with
  'and others': Profound (Dylan Babbs), Xelix (Paul Roiter, Phil Watts), OpusClip (Young Zhao), Ema (Surojit
  Chatterjee), Magic (Eric Steinberger), Remedy Robotics (David Bell), Rylo (Tomer Aharoni), Aiforia (Johan Lundin).

## For a human
- Ema: ema.ai/about-us calls Surojit Chatterjee 'Founder & CEO' (not co-founder); 'and others' was added under the
  TASK rule (unsure whether co-founders exist). Drop 'and others' if he is the sole founder.
- 'and others' lists (Profound, Xelix, OpusClip, Magic, Remedy Robotics, Rylo, Aiforia): each source names one or
  two people as co-founders without listing all; fill in the rest if a source names them.
- Manus: founders and 2022 are Butterfly Effect's (the operating company) from Wikipedia; Ji Yichao is described as
  'a co-founder of the Manus product' who joined Butterfly Effect, and the article later says 'the three co-founders'.
- OrionStar: its page also says it was founded 'under Cheetah Mobile'; known_ai has no parent, so founders written.
- 8090: board name is '8090 Solutions Inc' (slug from the repo's careers data, linked from 8090's site).
- Radical Numerics: Omnii-1 is its genome language model; drop if a biology lab's models don't count as products.
- Recursive Superintelligence: Flint is a coding model; 'Eureka Machine' left out (described as in development).
- Ashby-sourced records cite the api.ashbyhq.com board URL and the posting id (jobs.ashbyhq.com is barred).

## Refusals and blocks met
- Robots-denied: www.innovatorsunder35.com (Etched founder page), and the homepages of 3 gap firms (o.py/fd.py logs).
- dl/refusals.log: delosdata.com, dust.tt, legalontech.com (404 pages with challenge scripts), modal.com (near-empty
  CSS asset reply; HTML rule applied conservatively).

## Not reached / dead ends
- Founders still missing: ExaWizards, AI inside (English pages give no founder text), Airdoc (/en 404), Luminance,
  Infermedica (pl Wikipedia names none), Neurotechnology (lt Wikipedia 404), Konan Technology (Korean script only),
  ModelBest (Wikipedia founder field empty), Arda Industries (names rendered as split letters), Monumental (first names).
- Founded still missing: Nebius, Etched, Tutor Intelligence, Definely, Atomicwork, Gray Swan AI, Subtle Medical,
  Alembic, Numerion Labs, Fish Audio, Valkai, World Labs and most small firms: no year on own pages, boards or Wikipedia.
- Wikipedia: generic-title scan stopped (small startups have no pages; matches were unrelated topics).

## Wrap-up
- Told to wrap up at ~11:21 UTC. A third own-site founded-year pass (tools/fy.py: news/press/blog posts for the
  ~170 founded-gap firms) was written but never launched. All background processes I started (o.py 4744,
  wk.py 4749, ats.py 5408 and 5959, fd.py 8375, ats2.py 10952) had finished or been stopped by PID; none is running.
- Product-gap firms: every remaining one in targets.tsv has now been scanned at least once (this wave or earlier);
  rejects for the 13 checked this wave are in rejected.tsv.
