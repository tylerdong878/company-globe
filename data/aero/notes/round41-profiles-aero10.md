# profiles_aero10, wave 41: notes

Started 16:01 UTC on 2026-12-24 (deadline 16:40). The coordinator told me to wrap up at about 16:08; I sent no web request after that.
No web searches were used. Every fetch went through tools/t.py (robots-aware, 1.1 s per host, User-Agent company-globe-research/0.1).
I added a per-host refusal memory to t.py (refused_hosts.tsv, checked before every request; 403/429/430, an empty 202 or a short
bot-check page marks a host; a DENY set holds hosts the brief bars). Scripts (all in work/): sm.py (sitemap + about/press pages, founded/founder
grep), pr.py (product links and headings), pg.py (targeted pages), wk.py (Wikipedia, 3.6 s apart). All of them finished on their own;
no process of mine is running. The python processes I saw at wrap-up (another agent's w3.py, a pip install in another project) are not mine.
Raw robots.txt copies in dl/robots were deleted; work/*.jsonl hold only short extracts.

## Outcome
- `review.jsonl`: 14 records, checker 0 issues (founded 9, founders 6, products 2).
  - Founded: Electra.aero 2020, Summa Defence 2024, FFG 1980, Optics11 2011, SASMOS 2007, SatVu 2016, Pearson Engineering 1985,
    Aequs 2006, Tiberius Aerospace 2022.
  - Founders: Vatn (Nelson Mills, and others), Hydrosat (Royce Dalby, and others), Optics11 (Davide Iannuzzi, Hans Brouwer),
    Pearson Engineering (Alan Reece), Aequs (Aravind Melligeri, Rajeev Kaul), PDW (Matt Higgins, Ryan Gury).
  - Products: LeoLabs (Scout-S, SEEKER, RANGER), Jamco (Venture, Journey, Journey-B).
- `rejected.tsv`: 50 rows (firm, field and why it was left out).

## Sources and reliability
- Firms' own pages (high): news-release boilerplates were the new lever this wave ("Founded in 1985 by Dr Alan Reece", "founded by
  Prof. Davide Iannuzzi and Hans Brouwer in 2011", "Satellite Vu, founded in 2016"). Sitemaps found the release URLs.
- Wikipedia (medium-high): fi Summa_Defence infobox (Perustettu 2024); de Flensburger_Fahrzeugbau body text (agrees with FFG's own page).

## Borderline calls for a human
- Electra.aero 2020: the own timeline says "2020 The Idea: Electra was launched by ... Dr. John Langford"; I read "launched" as founded.
- Aequs: Rajeev Kaul's co-founder title was conferred later by the board (own release); Melligeri is "Founder". Founded 2006 comes from
  a news item reposted on Aequs's own newsroom (outlet not named in the extract) and the own journey page ("2006-07 QuEST Global
  Manufacturing started"). Another repost on the same site, from YourStory (barred), says 2016: not used.
- FFG 1980: the year FSG's vehicle unit became FFG (the unit dates from 1963, the shipyard from 1872).
- Vatn and Hydrosat get "and others": each source calls one person a co-founder and names no other.
- PDW: the Leadership page names two co-founders; no "and others" added.
- LeoLabs: SEEKER and RANGER are radar types/sites on the Radars page; RANGER is "In Development".
- Jamco products come from a Japanese page; the names are in Latin script there.
- Beyond Gravity's own about page says "Around 1,600 employees" (our value 1900; a news release says "Approximately 1700"). Not changed.
- Pearson Engineering "now employs more than 300" (floor; our value 100 looks stale). Not changed.

## Refusals and blocks met
- volatusaerospace.com: HTTP 403 on /insights/drones-disaster-management/ at 16:03:04Z. Marked refused; no further requests.
- arcadefense.com.tr (ARCA Savunma): robots.txt bars us. Nothing fetched.
- www.adaspace.com: no answer (status 0).
- Wikipedia: no 429s. 404s: en Mercury_Computer_Systems, Quickstep_Holdings, Optics11, Unibap, Firestorm_Labs, Electra_Aero,
  Draganfly, Kinéis. en BlackSky is a disambiguation page; en Bittium is a mollusc genus.

## Not reached
- Wikipedia titles queued after the first 14 were fetched but not reviewed (wk1.jsonl lines for Spacety onward were only partly read:
  Vannevar Labs, LeoLabs, Unseenlabs, Zeno Power, MilDef, Mecaer, Karman, fi Bittium, de MD Helicopters, en Red Cat).
- Founded still missing: Beyond Gravity, Karman, Unusual Machines, Quickstep, Aalyria, AutoFlight, BlackSky, constellr, MD Helicopters,
  Red Cat, Scanway, Sidus Space, Volatus, Wingtra, XTEND, Allen Control Systems, Blue Water Autonomy, Agon, Rivet, Smack, Gallatin,
  Foundry Robotics, NewSpace Research, Stark, PDW (timeline year unclear), IMBEL, Skyeton (barred).
- Founders still missing: Karman, Unusual Machines, Quickstep, Aalyria, AutoFlight, BlackSky, constellr, Draganfly, MD Helicopters,
  Red Cat, Scanway, Volatus, Axelspace, INVISIO, Epic Aircraft, Griffon, UVision, KP Labs, GomSpace, Creotech, Unibap, ReOrbit,
  Bittium, Schiebel, Radionor, Kinéis, Mecaer, SASMOS, Kencoa, Raphe mPhibr, Unimech, Paras, Stark, Ducommun, Redwire, ORBCOMM.
- Products still missing: Indra, Howmet, Curtiss-Wright, Sonaca, Aernnova, Senior plc, Mercury, Beyond Gravity, Karman, Quickstep,
  constellr, Reliable Robotics, Volatus, Etienne Lacroix, Unimech, Raphe mPhibr, SKY Perfect JSAT, SSC Space, Data Patterns, MilDef,
  Kencoa, Paras, ADASpace, Air Industries, ArkEdge, Elixir, Kela, TYTAN, Unseenlabs, DCX, Spacebel, Cowboy Space, Spacety, Zeno Power,
  Blue Water Autonomy, Firestorm, Hypersonica, Star Catcher, Hubble, Vannevar, Gallatin, Summa Defence, Contec, Asia Pacific Satellite,
  HEICO, TransDigm, Teledyne, Melrose, Hadrian, Machina Labs, KSAT, Nilesat, Romarm and the Chinese state groups.
- Candidate lead not written: Smack Technologies' $32M release says "Smack was co-founded by Andrew Markoff and Clint Alanis" (founders
  already present in our data); no year found.
