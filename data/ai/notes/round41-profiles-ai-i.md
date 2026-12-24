# profiles_ai_i, wave 39 (products / founders / founded, AI list B, continuation of wv37/profiles_ai_h)

Started 13:02 UTC (about 28 minutes to the 13:30 deadline). No web searches used. No Wikipedia requests.

## Method and sources
- prior-data/lnk.jsonl: the 18 firms with candidate about/news links were re-fetched (tools/ab.py, ab2.py) and
  scanned for founder and founding-year phrases. Most pages are JS-rendered (Webflow/Next/Framer); the visible text
  gives little, so tools/raw.py scans the raw page source (JSON-LD, Next.js payloads) instead. That surfaced
  founder lists for many firms whose founders we already store, but almost no founding years.
- tools/hs.py: homepage link scan (product links, about links) for 42 gap firms. Low yield.
- tools/smy.py / smy2.py: each Y-gap firm's /sitemap.xml (70 firms), up to 7 then 14 press/announcement/about
  posts per firm, scanned for "Founded in YYYY". One hit (Rox). Most press posts carry no founding-year boilerplate.
- Extracts (no raw pages) are in dl/*.jsonl and dl/*.out.

## Records (review.jsonl, 4)
- Krea founders ["Víctor Perez", "and others"]: krea.ai/blog/introducing-krea-3 quotes "Víctor Perez, co-founder and
  CEO of Krea"; no other co-founder named, so "and others".
- HiDream.ai products: HiHarness, HiBurst, Zhenzan, vivago, HiDreamFans (homepage product sections).
- Rox founded 2024: rox.com press release on the Databricks Ventures investment, "Founded in 2024 by Ishan Mukherjee,
  Shriram Sridharan and Diogo Ribeiro".
- Mirendil products: Lor (agent system, private beta) and Fern (first model), from the homepage.

## For a human
- Krea: only one co-founder is named on the page; the founders list ends with "and others".
- Skywork AI: skywork.ai nav lists Skywork Design, Skywork Video and Skypage plus generic tools (Slides, Documents,
  Images, Sheets). Left out as borderline; a human could accept Skywork Design / Skywork Video / Skypage.
- HiDream.ai also announces models HiDream-O1-Image-1.5 and HiDream-E1.1 (homepage news); not added, the five
  product lines already fill the cap.
- Regard: a press release says "Since 2020, Regard has successfully launched in more than 150 hospitals"; that is a
  rollout date, not a founding year, so not used.
- Sony AI: ai.sony/about says "Sony AI was established in April 2020"; it is a Sony unit, so no founders.
- inclusionAI: "founded by Ant Group" (a unit; no founders, no year).
- Field AI and Parallel Systems news pages answered 200 but our filter saw the word "captcha" in the first 5,000
  characters (probably a form's reCAPTCHA script, possibly a bot check). Treated as a refusal; hosts left alone.
  A human could check whether those press releases state a founding year.

## Blocked / refusals
- g42.ai/about answered 403 (refusal; not contacted again).
- stockmark.co.jp robots.txt answered 503 (stayed away).
- enflame-tech.com/sitemap.xml answered 403. An earlier wave had also met a 403 there; I should not have sent this
  request. Nothing more was sent.
- Reactor (reactor.inc): robots.txt denies us.

## Not reached / still missing
- Founded years remain missing for nearly all Y-gap firms (Modal, Cartesia, Weaviate, Listen Labs, Xaira, Suki,
  Periodic Labs, Gambit, Kai, Arcade, Regard, Neurophos, Monaco, GMI Cloud, World Labs, Brain Co., Alembic, Dream
  Labs, Scout AI, ForSight, Tacta, DatologyAI, Instinct, Gimlet Labs, Pano AI, Field AI ...): their own about pages
  and press posts state no year. Wikipedia /wiki/ pages were not tried this wave (most 404 in earlier waves).
- Founders still missing: Nous Research, Zyphra, Nixtla, Magic, Hume AI, Genesis AI, Normal Computing, Cohere Health,
  Galbot, GenRobot AI, Robotera, Acrab, OpenRouter, PixVerse, ShengShu, EFFYIC, and the Japanese/Chinese/Korean firms
  (KARAKURI, AI inside, Stockmark, Gausium, Airdoc, Minieye).
- Products: the large remaining gaps (Zoox, AMI Labs, Wayve, PhysicsX, Encord, Gatik ...) were rejected in earlier
  waves with generic platform names only; not retried. Fourier's sitemap.xml lists no URLs.
- Untried: job-board postings beyond wave 37's 75 boards; firms ranked below row 90 of targets.tsv with 2+ prior
  rejections.

## Outcome
- review.jsonl: 4 records (founders 1, products 2, founded 1); checker: 0 issues.
- rejected.tsv: 59 rows plus header.

## Last pass (13:11 UTC)
- pixverse.ai/about-us, nousresearch.com/about, magic.dev/blog, zyphra.com/team all 404; shengshu.com/about and
  /en/about answered 200 with no founder text in the source. Stopped here.
