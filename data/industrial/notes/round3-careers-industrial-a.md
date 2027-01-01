# careers_industrial_a, wave 73 (checked 2027-01-01)

All 300 rows of targets.tsv were visited or attempted, except Hecla Mining (long crawl delay).

## Method
- Homepage, its own careers link, then the about and history pages it links, all through tools/t.py. Evidence in each
  careers line names the anchor text that linked the page.
- Open-role counts are totals printed on the firm's own results page. No Greenhouse, Lever or Ashby board turned up.
  No count has city figures, because those pages print a total only. `jobs_early` is null everywhere (not printed).
- No line or count comes from Workday, SmartRecruiters, Workable, Personio, Dayforce or ADP: those boards were not loaded.
- Founders and years come from the firm's own pages. Wikipedia infoboxes (en) filled some gaps; each reason says so.

## Borderline calls
- Austrian Post 446: the all-jobs page of the Austrian careers site; foreign subsidiaries may not be on it.
- Salzgitter 256: the group careers page's own search button ("256 Jobs anzeigen").
- SCA 27 and Kemira 25: totals on the firm's own results pages, low for the size of the firm (summer jobs are most of SCA's).
- Outokumpu founded 1910: the page dates its history from the 1910 ore discovery; the copper mill followed in 1914.
- Wanhua 1998 (restructured company; plant 1978), Jiaozuo Wanfang 1993 (plant 1966), EM Technology 1994 (plant 1966),
  Freeport-McMoRan 1988 (predecessor 1912), OC Oerlikon 1906 (direct predecessor), NewMarket 1887 (as Albemarle Paper).
- Shaanxi Construction 1950: the page describes the holding group of the same name.
- Morgan: the page says "the Morgan brothers" without naming them, so founders stay empty.
- JSW Steel: its about page says "founded by Shri O.P. Jindal", the group founder; left out.
- Posti 1638: the checker refuses it, so it is in rejected.tsv, not the review file.
- Sumitomo, Toshiba, LIXIL, AkzoNobel, Nutrien, DSM-Firmenich, Smurfit Westrock, SCA, CRH: formed by merger or named for an older
  group, so no founders.
- Nippon Sanso Holdings and Kingspan: the holding company's domain redirects to another domain of the same group.
- Kingspan's line uses its "Experienced Professionals" page: the site links no top careers page in its HTML.
- Headcounts found but undated or rounded, so left out: KION 42,325, Newmont 45,653, Pidilite 8,835.

## Refused, blocked, not loaded
- chinalco.com.cn: near-empty reply; the domain was dropped (Yunnan Aluminium, Yunnan Chihong).
- app.mokahr.com is on the barred list (Han's Laser; Supcon keeps its own join page). See rejected.tsv for the rest.
- Redirect handling: for the first 75 firms the homepage script requested up to three same-site redirects one after
  another, each checked against robots.txt first; I cut that to one from firm 76 on.
- I requested heraeus.com/en/ once without the www that the redirect named (my typing slip), then the right address.

## Not reached
- Firms whose site redirects twice: Albemarle, Clariant, Fortescue, Singapore Airlines, Yang Ming.
- Products for many miners and contractors: none had named product lines on the pages read.
- iberia.com answered 403 (a brand board linked from IAG's careers page): domain dropped.
- EMCOR, Honeywell: formed by a merger or reorganisation, so no founders. Sacmi: Wikipedia lists nine founders, over the checker's
  limit of eight, so left out. JSW Steel: Wikipedia names Sajjan Jindal, its own page O.P. Jindal, so left out.
- Product names came from trademarks on the firms' own pages; a few are from history pages (Saran Wrap, Hebel, ZAM, DryCool,
  Hedione) and should still be current, but the pages do not say so.
- Amcor 1896 / Samuel Ramsden and Teck 1913 (as Teck-Hughes) rest on Wikipedia only.
- Fortune Brands and Dangote Cement: the ATS name comes from a link or script on their own pages; the boards were not loaded.
