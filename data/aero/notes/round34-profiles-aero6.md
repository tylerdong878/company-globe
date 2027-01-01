# profiles_aero6, wave 34: notes

I started at 05:14 UTC on 2026-12-21 and finished at about 05:26, before the 05:50 deadline. Every fetch went through tools/t.py, which is robots-aware. I used 1 of my 3 web searches. Its results were aggregator profiles (Grokipedia, Tracxn, ZoomInfo), so I used nothing from it. Four background scripts ran, each launched once with its Windows PID recorded in work/*.winpid. All of them have finished.

## What ran (scripts in work/)
- `pd.py`, `pd3.py`: each reads a firm's homepage plus up to 5 same-host product, solution or platform links. They check candidate product names case-sensitively as whole words, and they record headings and links so new names can be found. Output is in pd.jsonl and pd3.jsonl.
- `pd2.py`: a follow-up that reads product-list pages (GomSpace, Meteksan, Spacety, Turion, Hypersonica) and extracts product anchors.
- `fy.py`, `fy2.py`: each reads a firm's homepage, about/team pages, newsroom and 2–3 press releases. They grep for "founded in YYYY", "co-founder" and JSON-LD foundingDate/founder. Press-release boilerplate ("Founded in 2020 and headquartered in ...") was the most productive source.
- `wk.py`: reads non-English Wikipedia `/wiki/` pages (ja, fr, pl, sv, uk, en) with requests spaced 3.2 s apart. No 429s came back.
- `v.py`, `v2.py`: verification reads of the CHAOS, Zeno, Venus and Fortem team or about pages.

## Mistake caught and fixed
targets.tsv is older than the merged prior outputs. My first records repeated 9 firms whose fields were already in `prior-output-*`: ThinKom, Astronics, Loft Orbital, GomSpace, Meteksan, Air Industries Group, EagleNXT, Parry Labs and Allen Control Systems, plus Zeno's founders and BlackSky's products. I removed them, so review.jsonl now only sets fields that no prior output set. Future rounds should filter targets against the `prior-output-*` names (work/prior_names.txt has the 39 names).

## Sources and reliability
- **Firms' own pages (high):** Kepler (/connect/ and /compute/ product pages), Turion (Tactical Space and Mission Software pages), ICEYE (Sovereign missions menu), ELT Group (Space page), B-SAT (its satellites page), Xona (CEO blog post), CHAOS (newsroom boilerplate and Team page), Zeno (About timeline), Venus (newsroom boilerplate and Team page), Fortem (Leadership page), Hubble Network (news release), Northwood (blog).
- **Wikipedia (medium-high):** Terra Drone founder from the ja infobox and lead ("2016年に徳重徹によって設立"); Elixir Aircraft founders and Unseenlabs founders from the fr infoboxes.

## Borderline calls for a human
- **B-SAT products:** these are the four broadcasting satellites it operates (BSAT-3b, BSAT-3c, BSAT-4a, BSAT-4b), not products it sells. A human may prefer to leave products empty.
- **ELT Group products:** SCORPIO is called a "Space program" (hosted payload → satellite → SIGINT constellation), and SHARP is a passive RF monitoring system on HAPS. Only 2 names are kept.
- **ICEYE products:** Gen5 (satellite), ISR Cell and Federate are product pages in the sovereign-missions menu. The imaging modes (Dwell, Spot, Strip, Scan) were left out.
- **Terra Drone founder:** romanised as "Toru Tokushige" from 徳重徹 on the ja Wikipedia page. The romanisation is mine, and the Japanese name is in reason.
- **Unseenlabs:** fr Wikipedia writes "Clement Galic"; I wrote "Clément Galic". Check which spelling you want.
- **Zeno founded 2018:** the timeline says the co-founders came together in January 2017 and the firm was "officially incorporated" in April 2018. I used 2018.
- **"and others" founders:** Fortem (only Adam Robertson is named as a co-founder), Hubble (Alex Haro) and Northwood (Bridgit Mendler). Each source calls the person "co-founder" without naming the rest.
- **Cowboy Space:** "Big Iron Express" is now clearly its launch offering, but "Trailhead" reads as a ground site, so only one product name and nothing written.

## Blocked / dead ends
- **Robots ban:** skyeton.com and grupapgz.pl.
- **Robots.txt answered HTTP 522:** mahindraaerospace.com, so I stayed away.
- **Script-rendered shells:** KT SAT, Lumir, Reliable Robotics, Firehawk, Firestorm Labs and Agon (homepage has only a "Mission" heading).
- **Wikipedia 404:** pl Scanway, sv Invisio, uk Скайетон, en Machina_Labs.
- **Category-only product pages:** Mercury Systems, Indra, Sonaca, Spacety, Unseenlabs, Hubble, ArkEdge and Zeno.

## Results
- `review.jsonl`: 15 records, and the checker reports 0 issues. They cover products 5 (Kepler Communications, Turion Space, ICEYE, B-SAT, ELT Group), founded 5 (Xona 2019, CHAOS 2022, Zeno 2018, Venus 2020, Fortem 2016) and founders 8 (CHAOS, Venus, Fortem, Terra Drone, Elixir Aircraft, Unseenlabs, Hubble Network, Northwood Space).
- `rejected.tsv`: 42 rows plus the header. Machina Labs has two rows, one for founders and one for founded.

## Not reached
- **Founded years:** Scout AI, Smack, Blue Water Autonomy, Havoc AI, Electra.aero, Red Cat, Unusual Machines, Sidus Space, AutoFlight, Aalyria, constellr, Heaviside, Singularity, Stark, Uforce and Agon. None of the own pages I read stated a year. SEC-only figures are barred, so IR 10-K text was not tried.
- **Founders:** Machina Labs and Firestorm Labs (no own-site or Wikipedia source), plus Hubble and Northwood's other co-founders.
- **Products:** I did not retry the big groups behind 403s or script-rendered pages (TransDigm, HEICO, Teledyne, Parker, Woodward, Curtiss-Wright, Howmet). SKY Perfect JSAT's English product pages were not found; its homepage served Japanese news only.
