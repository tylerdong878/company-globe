# profiles_ai_g, wave 35 (products / founders / founded, AI list B, continuation)

Started 05:48 UTC; usage-limit pause; resumed 09:21 UTC. Deadline 09:55 UTC.

## Method
- tools/: t.py and wave-34 helpers (add.py, pg.py, bulk.py); new smap3.py (sitemap product-page finder), yc.py (YC
  company pages), hd.py (title/description/headings of a page list), ab.py (sitemap about/company pages, founded and
  founder snippets plus JSON-LD; extracts in dl/ab.jsonl).

## Log (appended as records are written)
- Labelbox products Alignerr, Horizon, Recursion Managed Agents, Terra (labelbox.com/products/* pages found via sitemap).
- Applied Compute products AC2, Ari, Shift-1 (appliedcompute.com/platform/* pages found via sitemap).
- Bunkerhill Health founded 2022 (YC company page, links bunkerhillhealth.com).
- Noxtua founders (Leif-Nissen Lundbæk, CEO & Co-Founder) found but removed: the checker treats Noxtua as a division of C.H.Beck (our parent field). See For a human.
- Intenseye products Sentinel, Intenseye Chief, Intenseye Connect, Intenseye Actions, EHS Suite (intenseye.com/products/* via sitemap).
- Xaira Therapeutics products X-Cell, X-Design, X-Patient, X-Scientist, X-Automate (xaira.com/platform, X-Suite modules).
- Walden Robotics founders: the seven people under waldenrobotics.com/company's Meet the Founders heading.
- Founded years from "About <firm>" press boilerplate on the firms' own news pages (pr.py): Overland AI 2022,
  Normal Computing 2022, Nexthop AI 2024 (blog: "started in 2024 by our Founder & CEO"), Zenity 2021, Mythic 2012.
- Walden Robotics founded 2026 (waldenrobotics.com/news/why-walden: launched January 2026 as a TRI spin-out).
- Founders from the firms' own blog and press pages (prf.py, "co-founder" phrases): Runpod (Zhen Lu, Pardeep Singh),
  Bear Robotics (John Ha and others), Inceptive (Jakob Uszkoreit and others), Viktor (Fryd Wiatrowski and others),
  Brain Co. (Eric Wu, Dan Ashton, Mircea Pasoi, Revant Kapoor and others), Intenseye (Sercan Esen and others, added to
  its products record), Mythic (Dave Fick, Laura Fick and others, added to its founded record).
- Suki products Suki OS, Suki for Clinicians, Suki for Partners (suki.ai/os/, /clinicians/, /partners/).

## Sources and reliability
- Firms' own pages: product pages found through /sitemap.xml (smap3.py) were the best route for products (Labelbox,
  Applied Compute, Intenseye, Xaira, Suki). "About <firm>: Founded in YYYY" boilerplate on the firms' own news pages
  (pr.py) gave founded years (Overland AI, Normal Computing, Zenity, Mythic; Nexthop AI and Walden from blog posts).
  Founder names came from the firms' blog posts quoting a "co-founder" (prf.py).
- Y Combinator company pages (ycombinator.com/companies/<slug>): 30 slugs tried, 5 found (Firecrawl, Outset,
  Bretton AI, Bunkerhill Health, Numerion Labs). Only Bunkerhill's year was needed. Note: the page's full_name list
  also includes the YC group partner (e.g. Garry Tan, Tom Blomfield, Nicolas Dessaigne, Ankit Gupta), so names from
  it must not be read as founders without checking.
- Wikipedia: en 12 requests, all 404 (Weaviate, Hume_AI, Zyphra, Periodic_Labs, Xaira_Therapeutics, Galbot,
  Physical_Intelligence_(company), Krea_AI, Magic_(AI_company), Pano_AI, Cartesia_AI, Nous_Research). zh 14 requests,
  no 429s: 旷视科技, 燧原科技, 乐聚机器人, 傅利叶智能 exist but add nothing we need; the rest 404.
- No web searches used.

## For a human
- Walden Robotics founders: the company page lists seven people (CEO through Head of AI) under "Meet the Founders"
  / "our founding team"; all seven were written. Founded 2026 comes from "Walden launched in January 2026 as a
  spin-out from TRI" (launch of the spin-out, taken as founding).
- Brain Co. founders: Eric Wu says he was "brought in as a co-founder"; Dan Ashton, Mircea Pasoi and Revant Kapoor
  "also joined as co-founders". Elad Gil proposed creating the company but is not called a founder, hence "and others".
- Nexthop AI founded 2024 is from "was started in 2024 by our Founder & CEO, Anshul Sadana" (blog post).
- Xaira products are the named modules of its X-Suite platform (X-Cell, X-Design, X-Patient, X-Scientist, X-Automate).
- Suki products: Suki for Clinicians and Suki for Partners are offering names from its own nav; earlier waves had
  rejected Suki for fragmentary names.
- Intenseye: Sentinel is its hardware suite; Chief, Connect, Actions and EHS Suite are software products. Its
  founders entry (Sercan Esen and others) comes from a blog byline "CEO & Co-founder".
- Noxtua: noxtua.com/company/about calls Dr. Leif-Nissen Lundbæk "CEO & Co-Founder" and says founded in Berlin in 2017
  (it grew out of Xayn). Not written because our parent field (C.H.Beck) makes the checker treat it as a division;
  if Noxtua is an independent company with C.H.Beck as investor, write founders ["Leif-Nissen Lundbæk", "and others"].
- Mythic founders Dave Fick (newsroom 2026-02-06, Co-Founder and CTO) and Laura Fick (mythic.ai/company, Co-founder)
  plus "and others"; the wave-30 reject had seen only Laura Fick. Other co-founders are not named on its pages.
- Bear Robotics, Inceptive, Viktor founders are a single named co-founder plus "and others".

## Blocked / dead ends
- robots.txt bars us: rinna.co.jp, xiaoi.com, metax-tech.com, joinsilicon.com, depthfirst.com, flappingairplanes.com.
- Bot-check / block: inceptionai.ai (Cloudflare 403), midjourney.com 403, lovable.dev 403,
  physicalintelligence.company 429, outrider.ai 202. lejurobot.com no answer.
- No sitemap (404 or empty): physicsx.ai, sesame.com, agon.com, marlowe.ai, theker.ai, anthrogen.com, magic.dev,
  mirendil.com, inherentlabs.ai, elorian.ai, forsightrobotics.com, discoveryloop.com, reliable.co, wenge.com.
- Kore.ai founded 2014 (kore.ai news boilerplate: since our founding in 2014; wider press scan pr2.py, 16 pages per firm).
- WisdomAI products Owls, Live Apps, Adaptive Context Engine (wisdom.ai/product/* pages).

## Not reached
- Founded years still missing: Bria, Weaviate, Neurophos, PrismML, Monaco, Armadin, Gimlet Labs, Instinct, Listen Labs,
  Brain Co., Field AI, Core42, Cartesia, Pano AI, Modal, Lightning AI, Nebius, Gambit Security, Kai, Regard, GMI
  Cloud, Hume AI, Krea, Nixtla, Zyphra, Galbot, Magic, Reliable Robotics, Aescape, and the rest of targets.tsv's
  Y column (their own news pages, scanned up to 16 per firm, state no year).
- Founders still missing: Acrab, Genesis AI, XCENA, AI inside, Astribot, Galbot, GenRobot AI, Krea, KARAKURI, Lyte,
  Nixtla, Nous Research, Robotera, Zyphra, Minieye, Xiaoduo AI, Hume AI, Magic, Reliable Robotics, Accrual (about
  page mentions "our co-founders" without names), Reactor, Reve, rinna (robots), Embo, Parallel Systems, RadixArk,
  PaXini, OpenRouter, and the Chinese firms named in prior notes.
- Products: most remaining firms name only one product or only feature/use-case pages (see rejected.tsv). Not tried
  this wave: Endra beyond /electrical, Cradle beyond /platform, Sanctuary AI product names (served HTML is CSS-heavy),
  Fourier (fftai.com serves 2.8 KB), Arcade, Aurascape (JS), Infinigence AI ("Agentic Infra", "Agentic MaaS" read as
  generic), HappyRobot (product pages are features: Northstars, Wayfinder).
- No-website rows (Prometheus, AIM, Anew Labs, China Mobile Jiutian, NC AI, Rednote hi lab, TeleAI, vivo AI lab) not tried.

## Counts
- review.jsonl: 19 records (19 firms). products 6 (Labelbox, Applied Compute, Intenseye, Xaira Therapeutics, Suki, WisdomAI);
  founded 8 (Bunkerhill Health 2022, Overland AI 2022, Normal Computing 2022, Nexthop AI 2024, Zenity 2021, Mythic
  2012, Walden Robotics 2026, Kore.ai 2014); founders 8 (Walden Robotics, Runpod, Bear Robotics, Inceptive, Viktor,
  Brain Co., Intenseye, Mythic). Checker: 0 issues.
- rejected.tsv: 33 rows plus header.
- Finished 09:38 UTC.
