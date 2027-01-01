# Notes: careers links and facts, auto (wave 73, 2027-01-01)

## What was done
All 137 firms in targets.tsv were visited. 112 have a careers line; 25 are in rejected.tsv.
- Method: homepage links taken from each firm's own HTML, then the linked careers, history, profile and products pages,
  all through tools/t.py, one domain per thread. Redirects were never auto-followed: a target on the same domain was requested
  explicitly, once each (up to three hops).
- Where the English site has no careers link, its own link to the Japanese homepage was used and the careers link taken
  from there. The `evidence` field names the page.
- Open-role totals are the figures printed on the firms' own results pages (AGCO, Lear, Scania, BorgWarner, Avis Budget, Nokian,
  Deutz, Aston Martin, Mahindra, Hero, JLR), plus Greenhouse (Harbinger) and Lever (Verkor). All are a snapshot of 2027-01-01.

## Sources
- Firms' own sites: reliable for product and brand names and most founding facts.
- English Wikipedia infoboxes (71 pages, 3 s apart, no 429): founders or founding year where the firm's page did not name them.
  Wikipedia headcounts were not used.
- BYD, CATL, Sailun and Dongfeng product names are our English renderings of the Chinese brand names on their pages
  (e.g. Denza = 腾势, Shenxing = 神行, Liquid Gold = 液体黄金). The pages themselves print the Chinese.

## Borderline, for a human
- Regional careers pages: the link redirected or defaulted to a US page for Mahle, Sixt, Liebherr, CLAAS, Hankook and Volvo Group.
  A browser elsewhere may land on another country. Liebherr's 56 roles are US only, so no count is given.
- JLR: 32 roles come from jaguarlandrovercareers.com, the search page careers.jlr.com links to. It lists several countries.
- Mahindra & Mahindra: 379 roles; the board is titled Mahindra & Mahindra Limited but may include group companies.
- Verkor: 43 roles; one lists both Grenoble and Bourbourg and is counted in each city.
- Scania's 674 includes dealer and workshop roles worldwide.
- SAF-Holland's board shows 6 roles and Pirelli's 47 (Europe only; US roles are elsewhere). No count given for either.
- Founding facts left out because the present firm came from a merger or spin-off: JLR, Audi, Scania, JTEKT, CIE Automotive,
  SAF-Holland, ElringKlinger (own page: Paul Lechler, 1879), Autoliv (own page: Lennart Lindblad, 1953), BorgWarner, Autoneum,
  Wacker Neuson (Johann Christian Wacker, 1848), GS Yuasa, H-One, Avis Budget, Daimler Truck.
- Bajaj Mobility: its history page starts with Hans Trunkenpolz's 1934 workshop (KTM). Left out, as the listed holding is younger.
- Daihatsu: Wikipedia names five founders, but the firm is held as a division, so none are given.
- Sany Heavy Industry: founders given; founding year left out (Wikipedia 1989, own milestones 1994 for the heavy-machinery move).
- Nokian Tyres: 1988 is the company's own stated year; its roots go back to 1898.
- Grammer: 1954 is Georg Grammer's company; GRAMMER AG dates from 1989.
- NSK: Wikipedia lists Takahashi Korekiyo as a founder with Takehiko Yamaguchi.
- Lear 1917 is from Wikipedia's infobox (as American Metal Products in Detroit).
- Headcounts seen but not used (rounded, approximate or undated): Pirelli "about 29,680", Lear 164,300, Autoneum about 16,400,
  LG Energy Solution 32,760 (no date), Traton, Continental, Deutz, Magna, GM.

## Refused or blocked
- jtekt.co.jp: 403 on the Japanese site. Nothing from JTEKT is used.
- byd.com: job.byd.com returned an empty script shell, treated as near-empty. bydglobal.com is a separate domain and was read before.
- mrfindia.net: the MRF careers link (mrfconnect.mrfindia.net) returned a loading shell, treated as near-empty.
- jobs.bosch.com and jpn.pioneer: barred by robots.txt. app.mokahr.com (Dongfeng): on the barred list.
- One timeout each: volkswagen-group.com/en/career-16057 (the sibling careers page was used), a Dongfeng profile page.

## Not reached
- Products for suppliers whose pages show only generic part names, and careers links for the 25 firms in rejected.tsv.
