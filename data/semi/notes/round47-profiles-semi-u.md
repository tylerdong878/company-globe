# profiles_semi_u, wave 52 - notes

Started 12:43 UTC (deadline 13:00). Every request went through tools/t.py get() (barred_hosts.txt, refusal memory
in refused_hosts.txt, no automatic redirects, RFC 9309 robots). Scripts in scripts/ (home.py, links.py, txt.py,
raw.py, exi.py, g.py, wiki.py, sm.py, add.py) are thin readers over t.get(). Web searches used: 2 of 2 (FMC founded
year, Southchip founding; both limited to the firm's own domain; FMC's answer was checked by reading the cited page
with t.py, Southchip's could not be).

## Records (review.jsonl; checker: 0 issues; 2 records)
- Products (1): ISC: iSC, iSB, iSP, iSTCU (test-socket lines from its static Product menu; page bodies are
  script-rendered, Next.js).
- Founded (1): Ferroelectric Memory Company 2016 (own press release of 2025-11-13: "based in Dresden, founded in 2016").

## Sources (all read 2026-12-27)
- isc21.kr/product/test-socket/{iSC,iSB,iSP,iSTCU}: menu reads "Product iSC iSB iSP iSTCU"; reliable for names, no
  descriptions in static HTML.
- exicon.co.kr/kr/product/product_list.php?part1_idx=1..4: names are model series and part numbers only (i1000 Series,
  i7000 Series, Gen5/Gen4 Tester Series, EX9000 Series, i2154, i2300) plus generic "Chamber type LF Tester": rejected.
- kctech.co.kr/page/product1.php: process categories only (CMP, Wet Cleaning System): rejected.
- ferroelectric-memory.com/new-standards-for-memory-chips/: reliable own release; About FMC page has no year.
- Wikipedia (404 for all): en Ferroelectric_Memory_Company, de Ferroelectric_Memory_Company, zh 南芯科技,
  en Southchip, en Corintis, en Lumilens. No 429s.

## Sitemap headcount pass (scripts/sm.py, work/emp.tsv -> work/sm.tsv)
- 241 target firms missing employees and having a website. Read /sitemap.xml (or /sitemap_index.xml, plus up to 3
  child sitemaps), kept URLs whose paths look like outline/gaiyo/overview/profile/company/about pages, read up to 3
  per firm, matched JA/KO/ZH/EN headcount phrases. Ran 174 s; all firms reached.
- Outcome: 45 barred by barred_hosts.txt, 2 robots-denied, 1 refused, 99 no sitemap or no matching URL, 87 pages
  read with no headcount, 7 with matches, none usable (floors: CML "150+", GCT "more than 200", Vayyar "0 +";
  Codasip "reaches 100 employees!" milestone; Southchip counter animated "0"; Mirae rules text; Sinopower history
  text, whose founding year 2008 we already hold).
- New refusals met: sigurd.com.tw (HTTP 403), stella-chemifa.co.jp (near-empty 75-character HTML on a sitemap-pass
  request; recorded by t.py; check whether that reply was an XML sitemap error page, which the rule exempts).

## Borderline calls for a human
- ISC: "iSC" matches the firm's own name (ISC). I kept it because it is one of four named socket lines in the menu;
  drop it if a product named like the firm should never be listed. The four names come from the menu and URL paths;
  the product pages' bodies (descriptions) are script-rendered and were not read.
- Southchip: a search summary says the old own about page gave "2015年底成立" and newer own news "2016年开始运营";
  neither could be read in static HTML, so nothing written.

## Not reached
- Founding years for Etched and EdgeQ (not retried: earlier waves exhausted own pages and Wikipedia), Lumilens,
  Corintis (about/company paths 404), Eridu (no year on its company page), Southchip (see above).
- Founders for ISC, Exicon, KCTech, Stella Chemifa, Takatori: need a source giving names in Latin script.
- Headcounts for the 99 firms with no sitemap hits (including many .kr/.tw/.jp sites: ABOV, Eugene Technology,
  Wonik IPS, ITE Tech, TESEC, etc.): a pass over their home-page outline links with Korean/Japanese path names
  (e.g. 회사개요, gaiyou) could still find stated figures.

## Follow-up: home-page outline links (scripts/home2.py, 12:51 UTC)
- The 30 .kr/.tw/.jp firms with no sitemap hits: read each home page, followed up to 2 same-site links whose text is
  회사개요/회사소개/会社概要/公司簡介/Overview/Company Profile/Outline, matched headcount phrases. 30 s run.
- Outcome: 11 outline pages read with no headcount, 12 home pages with no such link, 6 home pages gave no answer
  (status 0: Walton Advanced Engineering, Davicom, Fintek, Gallant Precision Machining, LandMark Optoelectronics, Taiwan Speciality Chemicals; not retried), 1 match not usable (nepes ark: a blood-drive news item, "34명의 임직원").
- New refusal: ips.co.kr (Wonik IPS; near-empty 37-character HTML home page).
- Finished 12:52 UTC. No background processes were started.
