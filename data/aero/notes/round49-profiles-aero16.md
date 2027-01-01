# profiles_aero16, wave 49: notes

Started 10:59 UTC on 2026-12-26 (deadline 11:55). Every fetch goes through work/rf.py (copied from wave 46's
wrapper): curl without -L, each redirect hop re-checked against the DENY list (barred and refusing domains from BRIEF
waves 26-48; the old bare "ashbyhq.com" entry narrowed to jobs.ashbyhq.com as BRIEF wave 49 says; Red Cat's and Sidus
Space's whole domains added because their IR hosts refused earlier waves), the per-domain refusal memory
(work/refused_hosts.tsv, seeded with wave 46's six entries) and the target host's robots.txt (tools/t.py). HTTP 200
HTML pages under 200 characters of text count as refusals. Redirect code tested on one URL first
(http://teledyne.com/ -> https://www.teledyne.com/en-us, 200). UA company-globe-research/0.1, 1.1 s per host.

Nearly every row of targets.tsv was tried by earlier waves (see work/tried.txt); only 8 were untried, and most of
those are state-owned groups with no founders or firms with no website in our data. So this wave re-reads firms'
own sitemaps (which earlier waves mostly skipped) for product detail pages, about pages and press releases.

## Processes
- 11:03 UTC: work/sm.py batch c1 (50 firms, work/j1.txt), timeout 480 wrapper PID 5328, python PID 5330.
- c1 ended on its own before 11:10 UTC (PID 5328 gone when checked with ps -p).
- 11:10 UTC: work/sm.py batch c2 (34 firms, work/j2.txt), timeout 420 wrapper PID 8591, python PID 8593.

## Refusal memory: over-flagging to check (c1)
The copied wrapper's near-empty rule also caught XML sitemaps (it only exempted JSON and PDF bodies), so c1 put 14
domains into work/refused_hosts.tsv after a short sitemap reply: teledyne.com, reliable.co, raphe.com, huneed.com,
lumir-inc.com, scoutco.ai, aalyria.com, hydrosat.com, unusualmachines.com, rivet.us, quickstep.com.au, spacebel.com,
aeroedge.co.jp, xtend.me. Several were child sitemaps listed by an index the same host had just served (rivet.us,
spacebel.com, aeroedge.co.jp, xtend.me), so they were almost surely small XML files, not refusals. As BRIEF says to
do when unsure, they were left in the refusal memory and not contacted again this wave; a human may clear them.
The wrapper was patched at about 11:06 UTC to exempt XML bodies (<?xml, <urlset, <sitemapindex) for later batches.
Real HTML near-empty or refusal answers in c1: launchfirestorm.com and vannevarlabs.com homepages (script shells),
victek.co.kr homepage (5 characters), agon.com /wp-sitemap.xml HTTP 403. www.kineis.com/en/ redirected to
naju3124.odns.fr, whose robots.txt gave no answer, so nothing was fetched there.
- c2 ended on its own by 11:13 UTC (PID 8591 gone when checked).
- 11:18 UTC: work/cf.py batch c3 (21 firms' press/about pages, co-founder sentences; work/j3.txt), timeout 330 wrapper
  PID 12589, python PID 12591.
- Single fetches between batches went through work/peek.py or short inline scripts using work/rf.py.

## Web searches (2 of 2 used)
- "Performance Drone Works founded in" limited to pdw.ai: led to the Fast Company article reposted on pdw.ai; the page
  was then fetched and read (PDW founders record).
- "STARK Defence founded 2024 founders" limited to stark-defence.com: the search summary called Dr. André Schneider
  'Co-Founder and Board Member of STARK', but none of the four Stark pages fetched afterwards held that text, so nothing
  was written (a human may look for the page).
- 11:20 UTC: work/cf.py batch c4 (20 firms, work/j4.txt), timeout 330 wrapper PID 13190, python PID 13193.
- 11:21 UTC: wrap-up order received. c3 (12589) had ended on its own. c4 was still running and was stopped by PID
  (kill 13193 13190; ps confirmed both gone, no other crawler running). No web request was sent after that; the WB
  Group record and the c4 rejected rows come from pages c4 had already read. Background shell task bhk3yhr04 was only
  a sleep plus a local file read (no web requests). Raw page bodies were never saved (only short extracts in
  work/c*.jsonl); robots.txt copies stay in dl/robots.

## Outcome
- review.jsonl: 15 records (checker: 0 issues). Products: Cowboy Space Corporation, TYTAN Technologies, Vector,
  Machina Labs, Blue Water Autonomy, Elixir Aircraft, constellr, Gallatin AI, Indra. Founders: TYTAN Technologies,
  Scanway (+ and others), PDW (two added), constellr (+ and others), ThinKom Solutions (+ and others), AutoFlight,
  WB Group. Founded: Wingtra 2017, Gallatin AI 2024.
- rejected.tsv: 104 rows. Web searches: 2 of 2 used. Wikipedia: none used.

## Sources and reliability
- Firms' own sites (product pages, news posts, release boilerplates) for every record: reliable, each quoted in reason.
- PDW's founders come from a Fast Company article reposted on pdw.ai (the firm's own site).

## Borderline calls for a human
- Single-product records (TASK allows one): Machina Labs (RoboCraftsman), Blue Water Autonomy (Liberty Class),
  Cowboy Space (Big Iron, a rocket in development), constellr (SkyBee satellites; the firm sells thermal data),
  Gallatin AI (Gallatin Navigator).
- Elixir Aircraft: the five entries are configurations of one aircraft family plus the Elixir Turbine programme.
- TYTAN founders: the source names two co-founders without saying they are the only ones; written without "and others".
- PDW: Nicholas Horbaczewski also sits on PDW's board labelled 'Co-founder and CEO, Drone Racing League'; the Fast
  Company text names him as a PDW co-founder.
- Summa Defence: own news says 'founded in 2025' while our record holds 2024 (fi Wikipedia); not changed.
- Asia Pacific Satellite: Contec's group page says AP Satellite was 'established in June 2000'; our record has 2011
  (ko Wikipedia 창립). Not changed; same firm not confirmed.
- Star Catcher Network, Hubble Network, Hypersonica HS-1, DCX SEEFAR, Summa's ZEUS FPV drones and MilDef OneCIS were
  not written as products (service network, test vehicle, or a niche line of a larger range).
- Refusal memory over-flagging (see above): 14 domains to clear if a human agrees they were XML sitemaps.

## Refusals and blocks met (wave 49)
- Counted as refusals by the wrapper (short sitemap replies, probably XML): teledyne.com, reliable.co, raphe.com,
  huneed.com, lumir-inc.com, scoutco.ai, aalyria.com, hydrosat.com, unusualmachines.com, rivet.us, quickstep.com.au,
  spacebel.com, aeroedge.co.jp, xtend.me.
- Real refusals: launchfirestorm.com (homepage 29 characters), vannevarlabs.com (53 characters), victek.co.kr
  (5 characters), agon.com (/wp-sitemap.xml HTTP 403).
- No robots answer: naju3124.odns.fr (where www.kineis.com/en/ redirects).
- indragroup.com robots.txt sets Crawl-delay 10 for ClaudeBot (honoured).

## Not reached
- c4 was stopped mid-run: Mercury Systems, SRC, Vantor, Ducommun, Exosens, Bittium, Chemring, Patria, Magellan,
  Jamco, Epic Aircraft and Air Industries Group had only part of their selected pages read.
- Founded years still missing: PDW (timeline not tied to years), Allen Control Systems, Stark, BlackSky, Maris-Tech,
  NewSpace, Smack, Karman, Beyond Gravity, Scanway, MD Helicopters, and the firms behind the 14 over-flagged domains.
- Products for parts makers (Aernnova, Latécoère, Senior, Secondo Mona, OMA, Figeac, Aequs, Data Patterns, Paras):
  own pages give categories only. Teledyne was cut off by the over-flag. CETC, CSSC, Norinco, PGZ not tried (no
  answer, barred or firearms).
- Stark's co-founder lead (André Schneider) from the search summary was not found on any fetched page.
