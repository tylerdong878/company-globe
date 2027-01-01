# profiles_semi_k, wave 37 - notes

Started 12:03 UTC against a 14:05 deadline. Built work/status.txt (targets.tsv minus fields written by waves 22-36, with their rejection reasons). New method this wave: scripts/sm.py reads each firm's sitemap(s) (via robots.txt Sitemap: lines) into work/sm/<host>.txt, so product/part pages and press releases that menus hide can be found; scripts/title.py reads <title>/h1/meta description of chosen pages.

## Sources and reliability (all read 2026-12-22; firms' own pages)
- Sitemaps (robots.txt Sitemap: lines) were the useful new lead: they expose part/product pages and press releases
  that menus and script-rendered homepages hide. Product names then confirmed from each page's <title>/h1.
- cirrus.com part pages; allegromicro.com/en homepage-featured parts; sg-micro.com English news pages; comet.tech
  (Comet PCT and Comet YXLON product pages); sic.co.th product pages; semidynamics.com press releases; paragraf.com
  press releases; sivers-semiconductors.com wireless product pages; upscale.com launch release; acconeer.com news
  post; indie.inc executive-team bios; cornelis.com/company/leadership. All good.
- No Wikipedia requests and no web searches used this wave.

## Borderline calls for a human
- Allegro: only the two homepage-featured parts (ACS37630, A81415); the sitemap holds hundreds more part pages.
- Cirrus: five parts chosen from those with product abstracts/product news (CS35L45, CS35L57, CS42L43B, CS42L45, CS40L50).
- Founders with "and others": Paragraf (Simon Thomas, "Co-Founder and CEO"), Acconeer (Mikael Egard, "COO and
  co-founder"), indie (Donald McClymont and Scott Kee, each "co-founder"; no count given). Cornelis: the leadership
  page lists exactly three co-founders, written without "and others".
- Paragraf founding year conflict on its own site: press releases say "Founded in 2015", the about page milestones say
  "2017 Company Founded" (spin-out). Not our field this wave (founded already set); worth a glance.
- Sivers Semiconductors founded/founders: own history page says Carl von Sivers founded Sivers Lab AB in 1951 and IMA AB
  was founded 1975 (predecessors); left out.
- Taalas: products page names only "Taalas HC1 Technology Demonstrator" (one name, under the 2-name bar); not written.
- uPI: QZ-series TVS named in own news page; with MIGHTY-TINY (homepage, wave 29) it would make two names; not written
  because MIGHTY-TINY was not re-read this wave.

## Blocked / dead ends (don't repeat)
- www.nordicsemi.com homepage answered 403 (refusal; not retried).
- Sitemaps with 0 URLs (none published or script-built): teledynedalsa, ampleon, irondevice, megachips, cscale, lumilens,
  edgeq, kyec, gcsincorp, asmedia, sanken-ele, screen, fujimiinc, mimasu, shindengen, jsr, inficon, aixtron.
- towersemi.com has Crawl-delay 10. Etched sitemap has only progress/media-kit pages (script-rendered).
- No founding year on own pages: Eliyan, Tensordyne, Efficient Computer, Blaize, SEALSQ, Neurophos, Upscale AI, Acconeer.

## Not reached
- Sitemap batches 3-4 (Taiwanese/Korean/Chinese and small firms: PSI, Hermes, Bright Power, Brite, Vanchip, Bestechnic,
  Scientech, Tong Hsing, Sigurd, XinTec, Ardentec, GUC, 3PEAK, PANJIT, Jih Lin, Alcor, MK Electron, Nepes, ASICLAND,
  GPTC, Generalplus, ITE, PixArt, AP Memory, Telechips, NEMStek, Obducat, IMS, GSI, Kalray, Amazing Micro, Dynex,
  Substrate, SilTerra, Silicon Box, Acrab, SkyWater, Airoha, Himax, Socionext, Everbright, NSIG, Tongfu, Nexchip,
  Chipmore, Belling) were prepared but not launched (wrap-up).
- Sitemaps collected but not worked: GlobalWafers, SUMCO, ABLIC (7,030 URLs, datasheet paths), Anpec, Micro-Mechanics,
  OpenLight (3.2T/1.6T DR8 PICs in news), Advantest (2,687 URLs), RS Technologies, Stella Chemifa (Japanese only), Egis (old
  ET320/ET510 sensor news only).
- Founded years for Etched, EdgeQ, Retym, Lumilens and the startups above; CJK-script founders (dropped at merge).

## Outcome (stopped about 12:14 UTC on the coordinator's wrap-up)
- review.jsonl: 14 records. products 9 (Cirrus Logic, Allegro MicroSystems, SG Micro, Comet, Silicon Craft Technology,
  Semidynamics, Paragraf, Sivers Semiconductors); founders 6 (Paragraf, Upscale AI, Acconeer, indie Semiconductor,
  Cornelis Networks). Paragraf carries both.
- rejected.tsv: firms checked and left out, with reasons. work/sm/: sitemap URL lists (text only); dl/ holds only robots cache.
