# profiles_aero9, wave 40: notes

Started 07:56 UTC on 2026-12-23 (deadline 08:30). The coordinator told me to wrap up at about 08:04. No web searches were used.
Every fetch went through tools/t.py (robots-aware, 1.1 s per host, User-Agent company-globe-research/0.1). I added a per-host
refusal memory to t.py (refused_hosts.tsv in this folder, checked before every request; 403/429/430, an empty 202 or a bot-check page
marks a host). Wikipedia requests were spaced 3.5 s apart. The scripts were work/crawl.py, crawl2.py, crawl3.py (own sites, one thread per
host), and work/wk.py and wk2.py (Wikipedia). The coordinator's stop arrived while wk2.py was running in the background. I stopped that task
(ID bvc116iwf) by its ID. All 18 of its titles had already been fetched. No process of mine is still running. PID 36000 (work/run40.py)
belongs to another agent, so I left it alone.

## Outcome
- `review.jsonl`: 14 records (checker: 0 issues; founders 7, founded 4, products 5).
  - From wave 37's extract (prior-data/os2a.jsonl and os2b.jsonl), each fact checked against the extract text:
    Turion Space founders (Ryan Westerdahl, and others), Machina Labs founders (Edward Mehr, and others),
    Firehawk founded 2019 and founders (Will Edwards, and others).
  - From own sites: Sensofusion founders (Tuomas Rasila), REGENT founded 2020, MyDefence products (5), Elsight founded 2009 (JSON-LD),
    EDePro founders (Branislav Jojić), Pearson Engineering products (BEACON, Threat-Sense, RCV-Pioneer), Wingtra founders
    (Maximilian Boosfeld, Elias Kleimann), Uforce products (Magura V7, Nemesis, R-18, LIUT, D21), Optics11 products (5).
  - From fr Wikipedia infoboxes: Flying Whales founders (Sébastien Bougon). Exosens got founded 1937 from Wikipedia, and its products
    (Ocelot, Neutronis, Kaleo Kit) come from the own site.
- `rejected.tsv`: 72 rows (firm and field checked, with the reason it was left out).

## Sources and reliability
- Firms' own pages (high): about, company, team, products pages and news releases. Elsight's year comes from the JSON-LD on its own site.
- Wikipedia (medium-high): fr Flying_Whales (Fondateurs, cited), fr Exosens (Création 1937).
- The wave-37 extract holds snippets of the firms' own news releases. I used it without re-fetching the pages.

## Borderline calls for a human
- "and others" for Turion, Machina Labs and Firehawk: each source calls the person a "co-founder" and names no other founder.
  Firehawk's Series D release says "CEO and Founder" instead.
- Exosens founded 1937: this is the Photonis heritage date in the fr infobox. Exosens took its current name later (SIREN 895395101 is recent).
  Drop it if founded should be the date of the renamed entity.
- Exosens products come from the homepage menu and resource-centre brochures, not from a single product list.
- Elsight founded 2009 comes only from the site's JSON-LD foundingDate.
- The Uforce products include Magura V7. Uforce's own Sea page presents it as Uforce's USV.
- Pearson Engineering: the own site says "Since 1985, we have delivered equipment". I did not write that as a founding year.

## Refusals and blocks met
- No real refusals. No 403, 429, 430, bot-check page or empty 202 came back from any host.
- A false positive: my first refusal check matched a keyword on en.wikipedia.org's ordinary 404 page (Pearson_Engineering). It marked the
  host as refused, so 9 en titles in wk.py were skipped. I fixed the check: keywords now count only on non-200/404 answers or short bodies.
  I removed that one line from refused_hosts.tsv. Some of the skipped en titles were retried in wk2.py and were real 404s.
- Wikipedia 404s: en Pearson_Engineering, Satellite_Vu, XTEND_(company), Hydrosat, Radionor_Communications, TYTAN_Technologies,
  Kencoa_Aerospace, ReOrbit; de Schiebel_(Unternehmen), Wingtra, Tytan_Technologies; fr Groupe_Etienne_Lacroix, Etienne_Lacroix;
  sv Unibap; it Mecaer_Aviation_Group. en Wingtra is an aircraft article with no company year.
- Not tried in wave 40, because they are skipped by brief or wave 37: en Optics11, Elsight, Unibap, Exosens, Schiebel, Bittium,
  Hadrian_Automation, Etienne_Lacroix (skipped by the false positive above).

## Not reached
- The wave-37 extract covers only 11 firms, not ~40. The rest of wave 37's list was never crawled: Vatn, Reliable Robotics (founders),
  Draganfly, EagleNXT, Red Cat, Unusual Machines, Volatus, Quickstep, Aalyria, Sidus Space, Scanway, constellr, AutoFlight, Electra.aero,
  Scout AI, Griffon, UVision, Mercury, INVISIO, Epic Aircraft, Axelspace, Karman, Beyond Gravity, MD Helicopters and BlackSky.
- Products are still missing for: Star Catcher, Hypersonica, DCX Systems, Spacety, Cowboy Space, Blue Water Autonomy, Raphe mPhibr, Kela,
  TYTAN, Gallatin AI, ArkEdge, Hubble, Vannevar, Firestorm, Reliable, Volatus, Agon, Summa Defence, Zeno Power, Machina Labs, Hadrian,
  LeoLabs, Unseenlabs, OMA, MilDef, Secondo Mona, Contec, Elixir, Teledyne, Curtiss-Wright, HEICO, TransDigm, Melrose, Howmet.
  Several of these sites are rendered by script (no headings in the HTML).
- Founders are still missing for: Optics11, Hydrosat, ReOrbit, Unibap, Radionor, Bittium, Schiebel, Mecaer, Kinéis (the fr infobox lists only
  shareholders CLS, CNES and Bpifrance), Creotech (the pl infobox names only the current Prezes), AeroEdge (Japanese pages only), SASMOS
  and Kencoa.
- Founded is still missing for: Wingtra, Pearson Engineering, SatVu, XTEND, Hydrosat, Allen Control Systems, Smack, Scout AI, Gallatin,
  Blue Water Autonomy, Agon, Tiberius, Rivet, NewSpace Research, Summa Defence and FFG.
- State-owned or merged primes (AVIC, CETC, Norinco, CSSC, RTX, Airbus, etc.) correctly have no founders and were not touched.
- I used none of my 2 allowed web searches. The official domains of Kraken Technology Group, Heaviside Industries and Singularity are still
  unknown.
