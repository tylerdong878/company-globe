# profiles_ai_p, wave 50 (products / founders / founded, AI list B; continues wv49/profiles_ai_o)

Started 11:34 UTC. Fetch helper tools/g.py (copied from wave 49) with fixes:
- Never-contact matching changed to whole host or dot-suffix for host entries and whole host label for firm-name
  entries (wave 50 rule: no substring matching); wave 49/50 refusals and firm names added; jobs.ashbyhq.com barred,
  api.ashbyhq.com allowed. Tested on 15 hosts (modal.com, wayve.ai, boards-api.eu.greenhouse.io blocked;
  api.ashbyhq.com, boards-api.greenhouse.io, sabine.com allowed).
- Near-empty and bot-check refusal rules no longer fire on XML (sitemaps) or JSON replies (wave 50 rule).
- No automatic redirects (each hop checked); tested on http://definely.com -> https://www.definely.com/.
Background processes (each launched once, PIDs in dl/pids.txt; each checked as the only copy): fy.py 2251, fd2.py 2739,
fz.py 4127, fp.py 5406, fw.py 7011, ll.py 8081, llp.py 8418. All finished on their own; none is running.

## Methods and sources (read 2026-12-27)
- tools/fy.py (the third founded-year pass the wave 49 notes planned; fy.py itself was not in prior-tools, so it was
  written new): each founded-gap firm's own /sitemap.xml (child sitemaps for posts/news/pages), up to 9 posts whose
  slugs say raise/funding/series/seed, about/story/history, or announce/launch; grep founded/established/started
  sentences. 200 firms: 22 with hits, 34 without a sitemap (about pages tried), 33 skipped (never-contact or held).
  Most hits were investors' or partners' boilerplate (Equinox, Fin Capital, Oak HC/FT, Celesta): each checked in context.
- tools/fd2.py: the 10 named founder gaps: homepage, seed URLs, up to 14 sitemap pages each (about/team/news/blog),
  plus Monumental's Ashby posting API; grep founder/co-founder text (and 创始人/創業者/창업).
- tools/fz.py: founders pass for 136 founders-gap firms (sitemap funding/about/team posts; grep 'co-founder',
  'founded by'). Many hits were investors, customers or partners quoted in releases (Flare Capital, Transformation
  Capital, Inception Labs' customer quotes, Factory's investor list): each read in context; only the firm's own people written.
- tools/fp.py: products pass for 285 product-gap firms: sitemap pages under /product(s)/, /platform/, /solutions/,
  /models/ with their <title>/<h1>. 18 firms had product/model slugs; all were module, use-case or hosted
  third-party model labels (Resolve AI, Numeric, Stuut, Reevo, Wordsmith, Charta Health, OpenScale...). No products written.
- tools/fw.py: pass 4 for 151 firms still missing founded/founders after fy/fz: up to 12 further sitemap posts
  per firm (skipping pages already read).
- tools/sm2.py: 5 firms whose robots.txt names a non-standard sitemap (sitemap-index.xml): nothing usable.
- tools/wk5.py: 22 targeted en.wikipedia titles (Etched, Standard AI, SmartMore, Verge Genomics, OpusClip,
  Atomicwork, Subtle Medical, Fish Audio, Tutor Intelligence, Luminance, AI Inside, Airdoc, ExaWizards, Konan
  Technology, Synyi, Silicon Intelligence, Pano AI, Aaru, Tage iDriver, Joinsilicon...): all 404 except Gray_Swan_AI,
  which serves the Zico Kolter article (no founding year). Plus one request for en ModelBest. No 429s.
- tools/ll.py and tools/llp.py: each gap firm's own /llms.txt (a firm-written site summary for AI tools; robots-
  checked like any page): 253 founded/founders-gap firms (86 had one) and 285 product-gap firms; grep founding
  sentences, founder bios and 'Products' sections. Best new source this wave (Definely, Accrual, Liberate, Learn
  Vector, LimX Dynamics, Method Security, Adaption Labs). g.py's near-empty rule now skips .txt files (plain text, not HTML).
- Web searches used: 0.

## Records (review.jsonl, 36 firms; checker 0 issues)
- founded (11): Eleos Health 2020, Goodfire 2024, Gradial 2023, HiddenLayer 2022, Tensordyne 2017 (as Recogni),
  Daloopa 2019, Definely 2017, Accrual 2024, Liberate 2022, Learn Vector 2026, LimX Dynamics 2022.
- founders (25): Monumental (Salar al Khafaji, Sebastiaan Visser), Arda Industries (Bob McGrew, Augustus Odena, Alex
  Mark, Jakob Frick), DataSnipper (Maarten Alblas, Jonas Ruyter, Kai Bakker), Hayden AI (Chris Carson, Bo Shen,
  Vaibhav Ghadiok, Michael Byrne), Gausium (Edward Cheng); with 'and others': Infermedica (Piotr Orzechowski),
  ExaWizards (Makoto Haruta), ModelBest (Li Dahai, Liu Zhiyuan), Cohere Health (Siva Namasivayam), CodaMetrix (Kevin
  Schmitt, Michael Mercurio), Goodfire (Eric Ho, Tom McGrath), Gradial (Doug Tallmadge, Anish Chadalavada), Partly
  (Levi Fawcett), Surf AI (Yair Grindlinger, Elad Horn), Snorkel AI (Alex Ratner), Nixtla (Cristian Challu), Rogo
  (Gabe Stengel, John Willett), Zyphra (Krithik Puthalath), RoboForce (Leo Ma), Elucid (Andrew Buckler), Commure
  (Tanay Tandon, Deepika Bodapati), Primer (Sean Gourley), Factory (Matan Grinberg), Shift Technology (Jérémy
  Jawish), ZeroEyes (Mike Lahiff), Accrual (Cosmin Nicolaescu, Siddarth Chandrasekaran).
- products (3): Definely (Draft, Proof, Vault, Cascade, Enhance), Method Security (Bastion, Reaper), Adaption Labs
  (AutoScientist).
- rejected.tsv: 337 rows (one per firm checked and left out, fields combined).

## For a human
- 'Founder' (not co-founder) titles given 'and others' under the TASK rule (unsure whether others exist): ExaWizards
  (Makoto Haruta; ExaWizards came from a merger of two firms), Zyphra, RoboForce, Elucid, Primer ('our founder' Sean
  Gourley). Drop 'and others' where the person is the sole founder.
- ModelBest: founder roles come from modelbest.cn's Chinese news items (李大海, 刘知远 called 联合创始人); the
  Latin-script names are the en.wikipedia infobox's key-people spellings. Co-founders 曾国洋 (CTO) and 雷升涛
  (president) have no Latin-script source here, so 'and others'.
- Arda Industries: names read from per-letter animated spans on arda.ai (each name appears three times letter by
  letter); Jakob Frick is titled 'Co-founder & Advisor'. 'Matt Grimm co-Founder & COO' on the page is a customer quote.
- Commure: Commure's own releases call Tanay Tandon 'Co-Founder and CEO' and Deepika Bodapati 'COO, co-founder'
  (both Athelas founders before the 2023 merger); Commure's original 2017 founders are not named; check.
- Rogo: Gabe Stengel is the author of the Series C post who calls John Willett 'my co-founder' (the post does not
  give Stengel's title).
- Gausium: source sentence 'Gausium was founded by Edward Cheng in 2013' (one page writes 'Edward CHENG').
- Shift Technology: releases spell the name both 'Jérémy Jawish' and 'Jeremy Jawish'; the accented form was used.
- Tensordyne: the founding sentence is in a Recogni-era release republished on tensordyne.ai.
- Zest AI: a zest.ai release calls Mike de Vere 'Founder and CEO'; not written (conflicts with the firm's history).
- Definely: 2017 written from definely.com/llms.txt ('founded in 2017') and the Series B post ('Founded in September
  2017'); an older Series A post says 'Founded in 2020' (the year its first product launched). Check.
- Bland AI (Norm, Bland Speech) and ai& (JapanFold) llms.txt product names left for a human (see rejected.tsv).
- Vapi: sitemap shows one product page, 'Vapi CX'; not written (main platform carries the firm's name only).
- Konan Technology: English overview shows 'Founder'/'Co-Founder' labels and 'Chairman Young-Sum Kim' in the
  timeline, but never pairs a name with the founder label in text; not written.

## Refusals and blocks met
- dl/refusals.log: astribot.com and cusp.ai: their /sitemap.xml redirected to /sitemap.xml/ and answered HTTP 200
  with a near-empty body (type unclear); treated as refusals when unsure (wave 41 rule) and not contacted again.
- Robots-denied: Town (all paths, already barred), Wenge AI (robots.txt gave no answer: stayed away),
  ir.exawizards.com (robots denied).
- Held or never-contact firms skipped in every pass (TJM Labs, UnifyApps, wave 49 held list, Saltlux, Manus, ...).

## Not reached / dead ends
- Founders still missing: Luminance ('Founded by researchers from the University of Cambridge', no names), Airdoc,
  AI inside, Neurotechnology (no Latin-script or any founder text on own pages), Konan Technology (see above), and
  ~100 smaller firms whose own sitemap pages name no founders.
- Founded still missing: Nebius, Etched, Pano AI, Tutor Intelligence, Atomicwork, OpusClip, Xelix, Gray Swan AI,
  Subtle Medical, Alembic, Numerion Labs, Fish Audio, Valkai and ~180 smaller firms: four own-site passes (waves
  49-50) and Wikipedia gave no year.
- Products: every product-gap firm has now been scanned again via its sitemap and /llms.txt; three written.
