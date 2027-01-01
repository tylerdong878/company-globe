# profiles_semi_r, wave 49 - notes

Started 11:00 UTC (deadline 11:55). Tools: tools/g.py copied from wave 47 (no automatic redirects; each hop checked
against the barred list, the whole-domain refusal memory in work/refusals.tsv and robots.txt; barred list has
jobs.ashbyhq.com only, not api.ashbyhq.com). Redirect handling tested on one URL (gigavis.com -> /kr/main) before the
batch runs. Scripts in scripts/ (prod.py, scan.py, scan2.py = scan.py with founder patterns, pg.py, tx.py, f1.py,
add.py, wk.py = Wikipedia infobox reader, 3.3 s between requests). No web searches used.

## Sources (all read 2026-12-26)
- Firms' own sites (reliable, primary): product pages, about/management pages, press releases.
- Ulvac: the JSON its English/Japanese product-search pages load (https://www.ulvac.co.jp/products/products-search.json,
  found in /js/products-equipment-search.js; robots.txt allows it). Raw copy deleted after parsing.
- Wikipedia /wiki/ pages only (en, zh, ko), one request per 3.3 s: about 60 titles; most firm titles answered 404
  (no article). Hits used: Multibeam_Corporation (founded 2010), ko 제이아이테크 (JI Tech founded 2014), Horiba
  (founder), Shin-Etsu_Chemical (founder in key-people row).
- Rorze: its WordPress product listing (https://www.rorze.com/en/wp-json/wp/v2/products, titles and links only;
  robots.txt allows it), the data behind /en/products/.
- Governance and management pages of listed firms were the best founder source (Egis, Himax, Parade, Credo).

## Records (review.jsonl, 26 records; checker: 0 issues)
- Products (16): Nearfield Instruments, Avicena, HyperLight, Canatu, SiPearl, YEST, Salience Labs, SiEngine, YoungTek,
  Piotech, MegaChips, GigaVis, Ulvac, Sanken Electric, proteanTecs, Rorze.
- Founded (4): Canatu 2004, Multibeam 2010, JI Tech 2014, LandMark Optoelectronics 1997.
- Founders (8): Canatu, SiPearl, Horiba, Shin-Etsu Chemical, Credo, Parade, Egis, Himax.
- Employees (2): Canatu 185 (FTE), EV Group 1,800.

## Borderline calls for a human
- One product each, under the TASK rule for firms with one named product: Nearfield (QUADRA), Avicena (LightBundle),
  HyperLight (TFLN Chiplet, a trademarked platform; its Products menu items are category labels), Salience Labs
  (OC-32M), SiEngine (SE1000), MegaChips (Nessum), proteanTecs (AVS Pro, named in a case study on its homepage).
- Sanken: four product families (SAM4, SIM2, SAM2, SX68120M Series). These are series labels close to part-number
  series; earlier waves rejected Taiwanese firms' part-number series.
- Rorze and YoungTek: equipment model numbers (Tokyo Seimitsu precedent). Rorze's RR/RV201/RA items are one model
  each from larger series.
- Ulvac: five models picked from 49 in its product JSON (only ENTRON-EXX, ENTRON-EX W300 and RISE-300 are tagged
  for semiconductor devices; SOPHI-400 and NE-550EX are tagged for power devices, MEMS and so on).
- Shin-Etsu Chemical founder: taken from the en.wikipedia infobox key-people row "Juzaburo Koto (Founder)", not a
  Founder row.
- Canatu employees: 185 is "full-time equivalent employees" (13 July 2026 release).
- Egis founder written as "Lo Sen-Chou" from the page's "LO, SEN-CHOU" (case and order only, same romanisation).
- Credo and Parade founder lists end with "and others" (sources say co-founder / "founded by a seasoned team").
- JI Tech's founder is in Hangul only on ko.wikipedia, so it was not written.

## Refusals and problems met (refusal memory: work/refusals.tsv)
- New refusals this wave (no data used; none contacted again): ko.wikipedia.org (my fetcher flagged a page as a bot
  check, probably a false positive; ko.wikipedia left alone after that), www.intekplus.com (no answer),
  www.amtechsystems.com (bot check on an events page), www.andestech.com (no answer), www.kinik.com.tw (bot check),
  www.rock-chips.com (near-empty page), www.winbond.com (near-empty homepage), www.kyec.com.tw (bot check),
  www.yamaichi.co.jp (HTTP 403 on a WordPress xmlrpc link), www.powerchip.com (no answer), www.icatchtek.com
  (near-empty error page), www.semitronix.com (no answer), www.bestsemi.com (bot check), www.nepes.co.kr (no answer).
- BREACH to report: my WordPress product scan (scripts/wp.py) sent a robots.txt request and one homepage request to
  www.joulwatt.com. JoulWatt is on the wave-43 never-contact list; my copied g.py barred list did not include
  joulwatt.com, and the script did not check the brief's firm-name list. The homepage gave no answer; no data used.
- Up to three of my background scans ran at the same time (different firm lists); wp.py and the governance scan
  could reach the same Taiwanese host within the 1.1 s per-host spacing, since that spacing is per process.
- Same-name trap: en.wikipedia Ichor_Systems is a Francisco Partners page, not our Ichor.

## Wrap-up
Told to wrap up at about 11:21 UTC. No web requests after that. Background tasks stopped by ID: wp.py (bf51ve474),
governance scans f5a (bes8i9y3e) and f5b (bgpyk184h). The others (wk1, p1, wk2, f1-f4) had already finished.

## Not reached
- Governance-page founder scan (scripts/scan3.py, work/f5*.tsv): stopped after 23 of 59 Taiwanese firms. Not
  reached (from Global Mixed-mode Technology onward): Hermes Testing, Weltrend, Gallant
  Micro Machining, Jih Lin, Sensortek, SIS, Amazing Microelectronic, IntelliEPI, Generalplus, Genesys Logic, Global
  Unichip, Grand Process, ITE Tech, MOSPEC, Nan Ya PCB, NEMStek, Niko, OSE, PANJIT, PixArt, Sigurd, Sinopower,
  VIA Labs, VIA Technologies, Walton, WinWay, XinTec (and Fitipower, Taiwan Mask, ESMT, All Ring in the first half).
  This page type gave founders for Egis and Himax; it is the best lead for the next agent.
- WordPress product-type scan: stopped after 40 of about 200 product-gap firms; none of the 40 had a product post
  type (UTAC, GlobalWafers, Unisem, Inari are WordPress without one).
- Chinese founding-year check (成立) for Southchip, SiEngine, Gallant Precision Machining, Walton: queued, not sent.
- Changchuan: products load via script (ProductList/info.aspx?pid=...); the data endpoint was not found.
- Still open from earlier waves: Etched, EdgeQ, Lumilens, Eridu, Raith, Beneq, Corintis, FMC founded years;
  ISC, Neosem, Exicon, KCTech, Techwing product names.
