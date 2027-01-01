# profiles_aero11, wave 42: notes

Started 04:24 UTC on 2026-12-25 (deadline 05:05). Every fetch goes through tools/t.py (robots-aware, 1.1 s per host,
User-Agent company-globe-research/0.1). I added a per-host refusal memory to t.py (refused_hosts.tsv in this folder, checked
before every request; HTTP 403/429/430, an empty 202 or a short bot-check page marks a host; a DENY set holds the hosts the
brief bars). Script work/ab.py: home page + sitemap + up to 2 about pages + up to 3 press releases per firm, extracting the
"About <firm>" boilerplate, founded/founder lines and product-page paths from the sitemap.
Other scripts: work/pg.py (targeted pages), work/pr.py (product links with URLs). Both came from wave 41 and were changed only to
keep longer JSON-LD and the link URLs. The coordinator told me to wrap up at about 04:31 UTC. I sent no web request after that and
did not start the queued Wikipedia pass (work/wl.txt). All my scripts (ab1 PID 4286 and ab2 PID 5414) finished on their own, and
no process of mine is running. I deleted the raw robots.txt copies in dl/robots. work/*.jsonl hold only short extracts.
No web searches were used.

## Outcome
- `review.jsonl`: 8 records, checker 0 issues (employees 3, products 2, founders 2, founded 1).
  - Employees: Curtiss-Wright 9100 (release of 11 Feb 2026), Redwire 1300 (own About page), Quickstep 200 (release of 26 Feb 2026).
  - Products: ARQUIMEA (Q-SLAM-40, Q-SLAM-100, Kronos Naval Loitering System, SkyBlock, TECHFIRE); Prodrone (PD6B-Type 3,
    PD4B-M, GT-M, PDH-GS120, PD Rescue).
  - Founders: ReOrbit (Sethu Saveda Suvanam), Draganfly (Zenon Dragan).
  - Founded: AutoFlight 2017.
- `rejected.tsv`: 33 rows (firm, field and why it was left out, including refusals).

## Sources and reliability
- Firms' own pages (high). The "About <firm>" boilerplate in own press releases worked again: AutoFlight's year, Curtiss-Wright's
  headcount and Quickstep's headcount. Sitemap product paths led to the ARQUIMEA and Prodrone product pages. I checked their headings
  before writing.
- I did no new Wikipedia reads. The extracts wave 41 left unreviewed in wk1 add nothing new (Vannevar Labs already has its
  founded year and founders; the others were 404s).

## Borderline calls for a human
- Redwire 1300: the current About page says approximately 1,300. An older release on the same site says 750. Our 1400 source is unknown.
- ReOrbit: the releases call Suvanam "CEO and Founder". I added no "and others" because no source calls anyone a co-founder.
- Draganfly: "founder Zenon Dragan" comes from an award line on the own timeline.
- ARQUIMEA: I picked five of about ten named products (I left out the ARQ-JP turbojets and the HDRM REACT space mechanisms).
- Chemring: the own site says about 2,500 employees and we have 2822. I did not change it (it may be a rounded or stale figure).
- Beyond Gravity: the About page says about 1,600; RUAG International's end-2025 workforce was 1,926; we have 1900. Not changed.
- Leads I did not write: Hadrian JSON-LD founder "Chris Power" (Hadrian already has founders); Figeac Aéro JSON-LD founder
  Jean-Claude Maillard, 1989 (both fields already present); Kela "founded in 2024 by Alon Dror, Hamutal Merid..." (already present);
  OMA "1948 Umberto Tonti Founded OMA" (already present).

## Refusals and blocks met
- www.melroseplc.net: HTTP 403 at 04:26:48Z. www.transdigm.com: HTTP 403 at 04:26:55Z. www.iridium.com: HTTP 403 at 04:26:55Z.
  The refusal memory marked each one, and nothing more was sent to them.
- www.plasan.com: its robots.txt bars us. Nothing fetched.
- www.heico.com: HTTP 202 with a non-empty body (not empty, so the helper did not flag it). It was fetched once in ab1 and once
  more in pr3. I treat it as a refusal and added it to refused_hosts.tsv after the fact. Mistake: the second request should not have gone out.
- www.firsteccom.co.kr /sub/solution.jsp: 404 (not a refusal).

## Not reached
- Wikipedia pass queued but not run (work/wl.txt): Epic Aircraft, Ducommun, Tekever, AAC Clyde Space, ThinKom, Electro Optic Systems,
  Red Cat Holdings, AutoFlight, XTEND, Stark, Wingtra, Sidus Space, BlackSky, Griffon, UVision, GomSpace, INVISIO (sv), Bittium (fi),
  ORBCOMM, Globalstar, Aalyria, Scanway (pl), Creotech (pl), Radionor (no).
- Founded still missing: Beyond Gravity, Karman, Unusual Machines, Quickstep, Aalyria, BlackSky, constellr, MD Helicopters, Red Cat,
  Scanway, Sidus Space, Volatus (barred), Wingtra, XTEND, Allen Control Systems, Blue Water Autonomy, Agon, Rivet, Smack, Gallatin,
  Foundry Robotics, NewSpace Research, Stark, PDW, IMBEL, Skyeton (barred).
- Founders still missing: Karman, Unusual Machines, Quickstep, Aalyria, AutoFlight, BlackSky, constellr, MD Helicopters, Red Cat,
  Scanway, Axelspace (names only in Japanese), INVISIO, Epic Aircraft, Griffon, UVision, KP Labs, GomSpace, Creotech, Unibap, Bittium,
  Schiebel, Radionor, Kinéis, Mecaer, SASMOS, Kencoa, Raphe mPhibr, Unimech, Paras, Stark, Ducommun, Redwire, ORBCOMM, Tekever.
- Products still missing (pages checked and found generic, or not reached): Indra, Howmet, Curtiss-Wright, Sonaca, Aernnova, Senior plc,
  Mercury, Melrose (403), Teledyne (no sitemap, empty home links), Woodward, Latécoère, Figeac Aéro, CBC, Beyond Gravity, Etienne Lacroix,
  SKY Perfect JSAT, SSC Space, Data Patterns, MilDef, Kencoa, Paras, Secondo Mona, OMA, Air Industries, ArkEdge (Japanese only),
  Elixir (one model), Kela, TYTAN (interceptor names not in the headings), Unseenlabs, DCX, Spacebel, Cowboy Space ("Big Iron
  Express" heading only), B-SAT (BSAT-3/4 satellites, Japanese page), Spacety, Zeno Power, Blue Water Autonomy, Firestorm, Hypersonica,
  Star Catcher, Hubble, Vannevar, Gallatin, Firehawk, Vector, Lumir, Huneed, Contec, Asia Pacific Satellite, Nilesat, HEICO (refused),
  TransDigm (403), Hadrian, Machina Labs, KSAT, Mishra Dhatu Nigam, Romarm and the Chinese state groups.
