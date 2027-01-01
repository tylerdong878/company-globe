# profiles_semi_m, wave 42 - notes

Started 04:24 UTC against a 05:05 deadline; told to wrap up at about 04:31 UTC, so this was a short run (about 7 minutes of fetching).
Fetch helper: tools/g.py wraps t.get with a per-host refusal memory (work/refusals.tsv), checked before every request, plus
the BRIEF's barred hosts. Scripts: scripts/scan.py (about/news pages + founded/headcount grep), scan_cn.py, wk.py (Wikipedia),
pg.py (targeted page grep), prod.py and smp.py (product pages / sitemap product URLs), add.py, summ.py.

## Sources and reliability (all read 2026-12-25; firms' own pages unless stated)
- retym.com news-events + company page (founded 2021 from the co-founder's blog post "Back in 2021, when Sachin and I founded Retym").
- chipagents.ai newsroom copy of its 2026-02-17 Business Wire release ("Founded in 2024", "10 to 46 employees").
- oxmiq.ai homepage JSON-LD (foundingDate 2023).
- unisemgroup.com History page ("June 1989 Incorporated as a private limited company").
- nexthop.ai/platforms (switch model names), southchip.com English news releases (part numbers).
- English Wikipedia: wk.py read ~30 titles at 1 request per ~3.6 s, no 429s. Most firm titles answered 404 (Melexis, Navitas,
  AOS, Aehr, UCT, Tachyum, SiPearl, POET, Sivers, Mythic, Lumotive, EFFECT, Unisem, Inari, Beneq, Canatu, HyperLight, Axiado,
  Speedata, EdgeQ, Eliyan, Efficient Computer, Neurophos, Blaize, Etched, SEALSQ). A human may want to check whether some of
  those 404s were title mismatches. 200s used: X-Fab (founder only; ours already has founders, so nothing written), Resonac (no Founded field).
- No web searches used.

## Refusals met (no further requests sent to these hosts after the refusal)
- www.melexis.com HTTP 403; www.fmsh.com HTTP 403 (on its sitemap.xml); www.xsightlabs.com HTTP 429 (homepage);
  www.pragmaticsemi.com empty 202; www.wavice.com bot check (news.php); nextbiometrics.com bot-check page (on a sitemap XML;
  may be a false positive of my detector, treated as a refusal); www.monolithicpower.com "Client Challenge" bot check.
- Process slips (for a human): (1) xsightlabs.com got one more request (/about) after www.xsightlabs.com's 429 because the
  first helper version keyed refusals on the exact host; fixed (now records www/bare/redirect hosts). (2) MPS's "Client
  Challenge" page was not caught by the first bot-check regex; no second request was sent to it (the script found no links),
  regex widened afterwards.
- robots.txt disallows us on www.diodes.com and www.macom.com (no page fetched). www.amlogic.com answered HTTP 500.

## Borderline calls for a human
- Retym founded 2021 comes from a first-person blog post on the firm's own site (listing excerpt), not an About paragraph.
- ChipAgents employees 46: "scaled from 10 to 46 employees" in the Feb 2026 release (a stated count, not a range).
- OXMIQ Labs founded 2023 is from the site's structured data (JSON-LD), not visible page text.
- Southchip products: five of seven parts named in three 2026 releases (SC3531 and SC54232 left out for the 5-product cap).

## Not reached
- Founded years for Etched, EdgeQ, Lumilens, Blaize, Eliyan, Efficient Computer, Tensordyne, Neurophos, SEALSQ (their own pages
  state none; see rejected.tsv), and for SiEngine, Tecorigin, Lumotive, Point2, POET, EFFECT Photonics, SiPearl, Tachyum.
- Chinese STAR/SZSE annual reports on cninfo (Shanghai Fudan Micro founded year etc.): not started.
- Products for ams OSRAM (homepage shows TMF8829, AS1163S, TMF8806, AS7100 etc.; context check was cut by the wrap-up),
  ACM Research, VAT Group, Elmos, KLA, Tower, Siltronic, MPI, Rorze, Tokyo Seimitsu, Ichor, Shibaura, Ulvac, VisEra, Chipbond,
  Taiwan Semiconductor; and the rest of the 278 firms missing products.
- Background processes: all started by me and recorded in work/pids.txt; at wrap-up six were still alive and were stopped by
  PID (3625, 5532, 6089, 6091, 6736, 6738). Their partial outputs in work/ were not used.

## Outcome (stopped 04:32 UTC)
- review.jsonl: 6 records, checker 0 issues: founded 4 (Retym, ChipAgents, OXMIQ Labs, Unisem), employees 1 (ChipAgents),
  products 2 (Nexthop AI, Southchip).
- rejected.tsv: 27 rows. dl/ holds only the robots cache; no raw pages were saved.
