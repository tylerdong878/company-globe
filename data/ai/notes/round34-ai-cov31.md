# ai_cov31, wave 31 (2026-12-20, 08:28-08:36 UTC)

Output: `raw.jsonl` (5 records: doubleAI, Zest AI, AppZen, Mithril, Sycamore), `rejected.tsv` (34 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 1 of 4 (Doctronic funding). No barred hosts used;
no raw pages kept (only robots files in dl/robots; work/lsvp.md is Lightspeed's public list). Scripts in `work/`:
l.py/l2.py (fetch lsvp.com/companies.md and diff against ../known_*.tsv and prior rejects; 415 private/no-status
names not in our data), m.py/m2.py (read Website/Stage/Founded/Founders from lsvp.com/companies/<slug>.md),
g.py (keyword snippets), f.py (page text), k.py (page links), b.py (Greenhouse/Lever/Ashby location counts),
geo2.py (US Census geocoder), w*.py (record writers).

## Sources and reliability
- lsvp.com/companies/<slug>.md (Lightspeed's own markdown pages): reliable for website, founded year, stage and
  founders, but its "Founders" list sometimes names a later CEO (Zest AI lists Mike de Vere; People.ai lists Jason
  Ambrose), so founders were taken from it only where the firm's own page agrees or nothing contradicts it.
- doubleAI: doubleai.com/about (founding team: Amnon Shashua, Shai Shalev-Shwartz, Gal Beniamini, Yoav Levine,
  Or Sharir, Noam Wies, all "Co-founder"); doubleai.com/news (Globes item, 2025-11-18: "$200 million financing round
  led by Lightspeed, with participation from Nvidia"); doubleai.com/careers (4 roles, all Ramat Gan, hybrid).
  Founded 2023 from lsvp.com.
- Zest AI: zest.ai/about-us ("headquartered in Burbank, California"; 2009 "Founded as ZestFinance Inc. by executives
  from CapitalOne and Google"; 1,500+ active models; Zest Protect 2024, LuLu 2025); zest.ai press release
  2024-12-13 (BURBANK dateline): "$200 million growth investment" from Insight Partners.
- AppZen: appzen.com/contact (HQ 4655 Great America Pkwy Suite 450 Santa Clara; Phoenix 1801 E Camelback Road;
  London 69 Turnmill Street EC1M 5RR; Pune P. V. House, Law College Road); SiliconANGLE 2025-09-22 ("raised $180
  million in a Series D growth funding round led by Riverwood Capital", "Founded in 2012", "more than 200 specialized
  ZenLM finance models"). Santa Clara and Phoenix geocoded by the US Census geocoder (street-number matches);
  London and Pune are city pins from ../known_pins.tsv with the street address kept. Lever board `appzen` (14 roles:
  London 3, Santa Clara 3, Pune 2, San Jose 2) agrees.
- Mithril: mithril.ai/blog/introducing-foundry (2024-03-21, Jared Quincy Davis: "$80 million in Seed and Series A
  funding"); mithril.ai/blog/foundry-is-now-mithril (2025-08-04); Greenhouse board `mithril` (board name "Mithril",
  3 roles, all "Palo Alto / San Francisco Bay Area"); founded 2022 and founder from lsvp.com.
- Sycamore: sycamore.so/press ("HQ Palo Alto, CA", "Funding $65M seed", founded by Sri Viswanath, former CTO of
  Atlassian); sycamore.so/about ("headquartered in Palo Alto, California"); founded 2025 from lsvp.com.

## Borderline calls for a human
- Zest AI: founders left empty. The 2024 press release calls Mike de Vere "Founder and CEO", while the about page
  says ZestFinance was founded in 2009 "by executives from CapitalOne and Google" without names. The two disagree,
  so no founder was written. en.wikipedia.org/wiki/Zest_AI is 404.
- doubleAI: HQ set to Ramat Gan because all 4 careers postings are there; the site does not say "headquarters".
  Category model_builder (Maxwell code execution model, verification research); the firm calls itself a "deep
  frontier lab", but it does not describe a general-purpose LLM. funding_usd_bn null (a $200M round, no stated
  total).
- Mithril: HQ Palo Alto from the job board only (3 roles at one location); the site has no about page (404).
  funding_usd_bn 0.08 from the firm's own "$80 million in Seed and Series A funding" (a stated combined figure,
  not our sum).
- Sycamore: funding_usd_bn 0.065 from the press page's "Funding $65M seed".
- Beacon Software (rejected): beaconholdings.com, Toronto (footer TOR LDN SF; Ashby `beaconholdings` 46 roles:
  Toronto 20, San Francisco 14, New York 7). Its news page lists a $250M Series B (Nov 2025), $225M (June 2026) and
  a $50M CPPIB investment (Nov 2026); founder Nilam Ganenthiran ("Founder & CEO"), co-founder Divya Gupta per
  lsvp.com; founded 2024. It buys and runs vertical software businesses and gives them AI agents (Arc); acquired
  Haize Labs (Sept 2026). Rejected as a roll-up of existing software firms; a ready record if the owner counts it.
- Innovaccer (rejected): innovaccer.com/about now redirects to innovaccer.ai: "1.2K+ Employees Worldwide", "$375M
  Raised", HQ 201 Mission Street Suite 2900 San Francisco; founded 2014; co-founders Abhinav Shashank, Sandeep
  Gupta, Kanav Hasija (lsvp.com). A healthcare data platform that rebranded around AI; rejected under "established
  software companies that added AI features". Human call.
- Doctronic (rejected): $20M Series A (Sept 2025) plus $5M seed, below the $50M total bar; no headcount stated.
- Virtue AI (rejected): virtueai.com now redirects to fortinet.com (acquired); Fortinet is robots-barred.

## Not reached
- Lightspeed list names not probed: TreeX Robotics, Nuance Labs,
  Sphinx, Zo Computer, Holo, Kyber, Harmony, Sentio, Schematik, Tana, Bridgetown Research, Shapes Inc, Elementum AI,
  Marqo AI (Series A $12.5M reported, likely below bar), Radiant Security, Almanac Health, Personetics, Manex AI,
  Neoflo.ai, Handshake (its Handshake AI unit is a separate lead from wave 15).
- Earlier leads still open (from wave 30 notes): Radical Ventures slugs, Kleiner Perkins AI-looking domains, Lux
  (valthos, nominal, aera), Index/General Catalyst/Bessemer portfolios (JS-built), Greylock/Accel (robots-barred).
