# ai_cov34 (wave 32): vertical AI coverage, continuation: notes

## Output
- raw.jsonl: 5 records: Adaptive Security, ThetaRay, Solve Intelligence, Primer, Avathon. check_raw_ai.py: 0 issues.
- rejected.tsv: 13 rows plus header (Bright Machines, Socure, Art Recognition, Preamble, RAIC Labs, Spectre AI, NeuralGarage, Artisse AI, AI Foundation, Conversable, hyperexponential, Hunters, Iodine Software).
- Web searches used: 3 of 3 (ThetaRay funding x2, hyperexponential Series B, Avathon rename). They were used only to find article URLs. Every fact in a record comes from a page fetched with tools/t.py, which checks robots.txt first. No raw downloads kept: t.py stores only robots files in dl/robots/, and work/*.py are my scripts.
- Before writing, I checked every lead name against all ../known_*.tsv and the prior rejected files (work/miss.py): all were missing.

## Sources and reliability
- Adaptive Security: adaptivesecurity.com/about (2026-12-20). Its JSON-LD and FAQ give: founded 2024 in New York by Brian Long and Andrew Jones; legal entity TeamGuard AI, Inc.; HQ 120 Broadway, New York; offices in San Francisco, Los Angeles (9800 Wilshire Blvd, Beverly Hills), London (33 Queen Street EC4R 1AP) and Sydney (1 Sussex Street). Funding: $43M Series A (Apr 2025, extended to $55M) and $81M Series B (Dec 2025), "total funding to almost $150 million". Notability: criterion 3. Coordinates: NY and Beverly Hills from US Census street matches, London from the postcodes.io EC4R 1AP centroid. San Francisco and Sydney use the city pin because Census matched "2 The Embarcadero", not "2 Embarcadero Center". Confidence high.
- ThetaRay: thetaray.com/company and /careers (offices: New York 122 Grand Street, London 6-7 St John's Lane, Madrid Calle de María de Molina 39, and Hod HaSharon 8 Hanagar Street, which the firm calls "Tel Aviv (Hod HaSharon)"). en.wikipedia ThetaRay gives founded 2013, the founders Averbuch, Coifman and Gazit, and $31M Series C in May 2021. en.globes.co.il, Sept 2023: a $57M round led by Portage "brings to $148 million, the total amount raised by the company according to Start-Up Nation Central". Notability: criterion 3. funding_usd_bn is 0.148 from that stated total. Confidence high.
- Solve Intelligence: solveintelligence.com/about JSON-LD (founders Chris Parsonson, Angus Parsonson, Sanj Ahilan; foundingDate 2023; London and San Francisco addresses; 700+ law firms and IP teams). ycombinator.com/companies/solve-intelligence: Team Size 70, S23, London. Notability: criterion 2 via its YC profile. Both offices use city pins. Confidence medium.
- Primer: primer.ai/company/contact-us JSON-LD lists offices in San Francisco, Pasadena and Washington D.C. The primer.ai press release of June 14, 2023 announces a Series D with a $69M first close led by Addition with USIT, datelined San Francisco. Notability: criterion 3 (a round since 2023 of at least $50M). founded and founders are null because no page I read states them. Confidence medium.
- Avathon (formerly SparkCognition): avathon.com JSON-LD gives HQ 7901 Stoneridge Drive Suite 555, Pleasanton. The Census geocoder found no match, so the record uses the city pin. avathon.com press release of Oct 17, 2024 covers the rename and the HQ move to the Bay Area. americanbazaaronline.com (2024-11-11) says: founded 2013; founder and former CEO Amir Hussain; facilities in Austin and Bengaluru; "headcount in India from approximately 140 to 400", per CEO Pervinder Johar to The Economic Times. Notability: criterion 2, from the CEO's figure for the Indian staff alone. employees is null because no total is stated. Confidence medium.

## For a human to check
- Avathon: notability rests on a headcount the CEO gave to a newspaper (about 140 in India in Nov 2024), not on the firm's site or a register. Funding was left null; no source I fetched stated a total.
- Adaptive Security: the firm calls its Beverly Hills office "Los Angeles". The record uses city "Beverly Hills" to match the street address.
- Primer: its newsroom's newest items are from 2023 (the site is live and lists 2025-26 products). Founded and founders were not sourced: Wikipedia's Primer_(company) is a 404.
- ThetaRay: HQ is Hod HaSharon (per Wikipedia and the address). The firm's FAQ says "Tel Aviv (Hod HaSharon)".
- Solve Intelligence: funding_note lists backers from its JSON-LD. Any round sizes I saw came from search snippets only, so I did not use them.

## Blocked / dead ends
- robots.txt bars us on brightmachines.com, socure.com and kettle.re. hawk.ai returns 403 and uptake.com returns 202 with an empty body; I did not work around either.
- americanbanker.com gave no usable text. theweek.in and marcamoney.com returned no matching text.
- en.wikipedia 404s: Avathon, LandingAI (draft only), Ocrolus (no hits). The en.wikipedia Pindrop page has no infobox text.
- hyperexponential: now part of Guidewire (banner on its own site), so rejected.
- iodinesoftware.com redirects to waystar.com, so rejected.

## Not reached / partially checked leads (not rejected)
- Pindrop: pindrop.com/careers JSON-LD gives foundingDate 2011, founders Vijay A. Balasubramaniyan and Paul Judge (list truncated in my extract; Wikipedia says three founders), and HQ 1115 Howell Mill Road Suite 700, Atlanta GA 30318 (this differs from the address on Wikipedia). It has a Greenhouse board. Still needs a current headcount or a since-2023 equity round, and a call on whether it is AI-native.
- Landing AI (LandingAI): landing.ai/contact-us gives HQ 400 Castro St., Suite 600, Mountain View CA 94041. Founder Andrew Ng (Executive Chairman and Founder on landing.ai/about-us); products Agentic Document Extraction, DPT-3, Parse. No headcount or since-2023 round found.
- Ocrolus: ocrolus.com/company says "founded in 2014" and "Raised $110M in venture funding". ocrolus.com/careers says HQ is in the Financial District, NYC, with offices in Noida and Gurugram. It fails criterion 3 without a since-2023 round; it needs a stated headcount.
- Patlytics: patlytics.ai/about names co-founders Paul Lee (CEO) and Arthur Jen (CTO). Its site cites a "$40M Series B" and a new Tokyo office (Dec 2026). No stated total of $50M or more was found.
- CodaMetrix: JSON-LD gives 399 Boylston St, Suite 700, Boston MA 02116. No funding or headcount page found.
- Instrumental: co-founders Anna-Katrina Shedletsky and Samuel Weiss (instrumental.com/company); no figures.
- Liberate (liberate.ai): co-founders Amrish Singh, Ryan Eldridge and Jason St. Pierre; no figures on its site.
- Unchecked: Outtake, Freed, Fathom, Zesty.ai (no figures on its home or news pages), Roots Automation (now redirects to bevaya.ai), Digits, Cognite, Intezer, Simbian, Mindgard, Black Ore, Hawk AI (403), Kettle (robots), and investor portfolio pages.
