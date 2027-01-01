# profiles_semi_l, wave 38 - notes

Started 12:31 UTC against a 13:00 deadline (about 29 minutes). Reused wave-37 scripts (sm.py sitemap collector, title.py page-title reader, status.py) with paths changed to this folder. work/status.txt = targets.tsv minus fields already written by waves 22-37 (206 firms still need something).
Wave-37's work/sm sitemap lists did not carry over (prior-tools/wave37-work/sm is empty), so sitemaps were re-collected for 18 hosts in three background processes (PIDs in work/pids.txt), sitemap depth cut from 12 to 7 files per host for time.

## Sources and reliability (all read 2026-12-22; firms' own pages)
- Sitemaps (robots.txt Sitemap: lines, scripts/sm.py) again were the useful lead: they expose product-list pages,
  part pages and news releases that menus and script-rendered homepages hide. Names were then confirmed from each
  page's title/h1 or static text (scripts/title.py; scripts/models.py lists model-number tokens with short context).
- Pages used: openlightphotonics.com newsroom; airoha.com/en/products; 3peak.com news; anpec.com.tw product-list
  tables; egistec.com technology page and news; panjit.com.tw/en/Product pages; asmedia.com.tw product lists;
  upi-semi.com (homepage, QZ news, controller list); ictk.com product pages (Korean); ampleon.com homepage;
  novosns.com/en/product pages; scientech.com.tw/en/Products; skywatertechnology.com posts; guc-asic.com IP page;
  bpsemi.com homepage featured block (Chinese); ablic.com/en/semicon homepage. All good.
- No Wikipedia requests and no web searches used.

## Blocked / dead ends (don't repeat)
- www.tfme.com (Tongfu) homepage answered HTTP 430 (treated as a refusal; its sitemap list was not used).
- Sitemaps with 0 URLs: xintec, nepes, hermes-testing, sigurd, theil (Tong Hsing), belling, bestechnic, vanchip,
  bpsemi, mke, nemstek, chipmore, nexchip, zinitix, techwing, kyec, teledynedalsa.
- Homepages with no part numbers in static text: vanchip, bestechnic, zinitix, irondevice, belling, mke, alcormicro,
  hermes-testing, nemstek; SUMCO lineup page; rad-ic.com (Raydium) product pages are script-rendered.
- PANJIT news pages name families only; its sitemap holds thousands of datasheet PDFs (part numbers) if a human wants more.
- Dynex About page timeline starts "1956 Dynex Lincoln operations started" (a site start, not a company founding).
- celero.inc (Celero Communications) answered 403 with a Cloudflare check: refusal, not retried.
- No sitemap: edgeq.io, lumilens.com, powersemi.com (StarPower), hzcctech.com (Changchuan). Tera Probe sitemap
  (630 URLs) collected, not worked (test services).
- No founding year found: Blaize (company page, OrionVM release), Eliyan (three news releases), Retym (launch release).

## Web searches (2 of 2 used)
- "Chain Reaction" (Israeli chip firm, no website in known_semi.tsv): found chain-reaction.io; products and founder
  then taken from its own pages. Search results mention an insolvency filing about a week ago (not verified;
  a human may want to check whether the firm still operates).
- "Celero Communications": found celero.inc, which refused us (403); nothing written.

## Borderline calls for a human
- Acconeer: own 2017 release names founders "Dr. Mikael Egard and Dr. Mats Ärlelid, together with Mårten Öbrink,
  Professor Lars-Erik Wernersson and Lund University". Written as four people (Lund University left out), replacing
  wave 37's "Mikael Egard, and others"; also founded 2011.
- Chain Reaction: website set to chain-reaction.io (ours was empty); founders "Alon Webman, and others" (about page:
  "Co-founder and CEO", no other co-founder named).
- SkyWater: products are process platforms (SKY130, RH90). RH90 is a rad-hard process (a product, not a site).
- Egis: ET300/ET320/ET510 are older fingerprint sensors (the site names no newer model).
- OpenLight: product names written as "3.2T DR8 PIC" and "1.6T DR8 PIC" from its release title.
- ABLIC: "S-19760/1 Series" and "S-19222xxxA Series" kept exactly as the homepage writes them.
- PANJIT: PM30003V-0405 and PS1101-D32 come from a featured block that appears on its product pages.
- Teledyne DALSA: cameras now live on teledynevisionsolutions.com (not used); names taken from DALSA's own pages.
- Process slip: one extra background sitemap collector (PID 2871, techwing/bpsemi) was started without recording its
  PID first; recorded afterwards in work/pids.txt and left to finish on its own (it did). All collectors have exited.

## Not reached
- Founders for the big firms (ASML, ST, Broadcom, etc.) stay unset: earlier waves found none to name (mergers/spin-offs).
- Products still missing for service-type OSAT/test firms (UTAC, KYEC, Sigurd, Tong Hsing, XinTec, Ardentec, Tera
  Probe), materials firms (SUMCO, GlobalWafers, Resonac, RS Technologies, Stella Chemifa, MK Electron, Toyo Tanso),
  script-rendered sites (Raydium, Sanken, StarPower, Changchuan, Everbright, Dynex part lists), and refusing sites.
- Firms with no website in known_semi.tsv (Halo Industries, Polaris Electro-Optics, CanSemi, APACT, ISTE, Pro2000,
  ENF Technology): need a web search to find a site first.
- Founded years for Etched, EdgeQ, Retym, Lumilens, Blaize, Eliyan, Efficient Computer, Tensordyne, Neurophos, SEALSQ.

## Outcome (stopped 12:44 UTC, ahead of the 13:00 deadline)
- review.jsonl: 19 records, checker 0 issues. products 18 (Airoha, 3PEAK, OpenLight, Anpec, Egis, PANJIT, ASMedia,
  uPI, ICTK, Ampleon, Novosense, Scientech, SkyWater, Global Unichip, Bright Power, ABLIC, Teledyne DALSA,
  Chain Reaction); founders 2 (Acconeer, Chain Reaction); founded 1 (Acconeer); website 1 (Chain Reaction).
- rejected.tsv: 20 rows. work/sm/: sitemap URL lists (text only); dl/ holds only the robots cache.
