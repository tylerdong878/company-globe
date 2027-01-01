# profiles_semi_o, wave 45 - notes

Started 08:59 UTC (deadline 09:40). Tools: tools/g.py (no automatic redirects; each hop checked against barred list, whole-domain refusal memory work/refusals.tsv, robots.txt), scripts/prod.py, scripts/pg.py, scripts/add.py (copied/adapted from wave 44).

Told to wrap up at about 09:10 UTC; no web requests after that. No web searches. No Wikipedia requests.

## Sources (all firms' own pages, read 2026-12-26)
- Fujimi: Japanese CMP and silicon-wafer lineup pages (PLANERLITE, GLANZOX, FO/PWA/GC series). Reliable: product tables.
- Sitronix: AIoT device DDI product page (ST77xx display driver part numbers). Reliable, but these are part numbers.
- Rambus: homepage product menu (DDR5 server/client DIMM chipsets) plus the Product Selector (CryptoManager, CryptoFirewall, RT-6xx Root of Trust).
- Lumotive: "Founded in 2018" from the About boilerplate in its own 2021-01-21 press release.

## Refusals met (none contacted again after the first)
- No answer: www.ydme.com (Yandong), www.jjwdz.com (Jiejie), www.sitronix.com.tw (an http:// product link timed out after
  3 good pages; the whole domain is now in the refusal memory).
- robots.txt gave no answer (status 0), so stayed away: www.hanamicron.com, www.unionsemicon.com.cn.
- Not contacted (on the barred list): www.tecorigin.com.

## Borderline calls for a human
- Sitronix: products are five display-driver part numbers from one product page (AIoT/wearable line); the industrial and
  automotive DDI pages were not read.
- Rambus: two products are product-line names from its own menu ("DDR5 Server DIMM Chipset", "DDR5 Client DIMM Chipset");
  "Root of Trust RT-630" is one of a family of RT-1xx/RT-6xx cores.
- Lumotive founded 2018 comes from a press-release boilerplate, not an About page.
- iPronics has only one named product (iPronics ONE), so it was left out.

## Not reached
- KLA and Tokyo Seimitsu sub-pages (wrap-up came first).
- VIGO detector model pages; Union Semiconductor and Hana Micron (robots no answer); the rest of the targets.tsv firms
  missing products (rows about 60 onward that no earlier wave rejected).
- Founded years for the 76 firms in targets.tsv without one, apart from the 16 scanned (only Lumotive found).
- Background processes: none started (every script ran in the foreground).
