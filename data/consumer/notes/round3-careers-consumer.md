# careers_consumer, wave 73 (2027-01-01)

Method: tools/crawl.py read each firm's homepage, careers page, one openings page and up to three about/history pages (all 334 targets visited). pass2.py tried
the next careers link, or the Japanese edition the English page links to. pass3.py loaded careers links picked by hand.
tools/build.py writes careers_consumer.jsonl and rejected.tsv; tools/rev.py writes review_consumer.jsonl.
Redirects: one same-firm target per link. Homepages or careers links that redirected a second time were left (see rejected.tsv).

## Sources
- Firms' own pages: good for careers links and for founders and founding years on Japanese history pages.
- Wikipedia infoboxes: founders and years where the firm's page names nobody. Titles came from Wikipedia's lists of companies.
- No Greenhouse, Lever or Ashby board of a whole firm was linked from any page (FEMSA links one for its Spin unit only). All open-role
  totals are the figure printed on the firm's own results page on 2027-01-01. Those totals give no early-career or city split, so both are null.

## Borderline calls for a human
- Product names put in Latin script by us: Life, Megmilk Snow Brand, Kohnan, Tokyu Store, Descente, Kosé. Goldwin's list mixes own and licensed brands.
- Fast Retailing 60,935 counts full-time employees only. Mowi 1964 is the firm's own start; Wikipedia gives 2006 for the merged group.
- Names romanised by us from Japanese history pages: Royal Holdings (Kyoichi Egashira), Tomy (Eiichiro Tomiyama), Kokuyo (Zentaro Kuroda), Sazaby League (Rikuzo
  Suzuki), Goldwin (Tosaku Nishida), Saizeriya (Yasuhiko Shogaki), H.I.S. (Hideo Sawada).
- Founding year against incorporation: Asahi 1889 (company established 1949), JTB 1912 (joint-stock company 1963), Acecook 1948
  (incorporated 1954), Kirin 1907 (took over a brewery from 1885), Anta 1991 (listed company later).
- Zensho 20,626 staff counts regular employees (社員) only.
- Darden: Bill Darden opened his first restaurant in 1938; no founding year set.
- Open-role totals include shop or restaurant jobs at J D Wetherspoon, Lululemon, SSP, Kering and Richemont. Domino's Pizza Group
  (11) covers the UK and Ireland, which is its whole market. Fonterra (28) and Wyndham (27) look low for their size.
- Coca-Cola Consolidated: www.work4coke.com loaded; robots.txt of the bare work4coke.com did not answer, so only the www host was used.
- Tchibo: its careers link redirects to tchibo-karriere.de, the firm's own careers site, loaded once.
- ATS: Bunge (links Viterra boards), JDE Peet's (links Peet's US board), Puig (brand boards) and FEMSA (unit boards) have no ATS set.
- Students links were read on the careers page, not loaded.

## Held back
- Counts: Tereos ("+56 offres" is a floor), Group 1 Automotive (US board; it also runs UK dealers), Dollarama (head-office jobs only),
  Sainsbury's ("latest roles" list), Lotus Bakeries and M&S (totals by team only), Chobani ("160+").
- Headcounts that are rounded, full-time equivalents or undated: Lindt, Pandora, ADM, Kroger, LVMH, Essity, Pernod Ricard, US Foods,
  Dr. Oetker (16,784 FTE), Koshidaka (6,485 on an 8-hour basis), Seven & i (86,362 with converted part-timers), Bidcorp (30,581, no date).
- Founders: Lidl (has a parent), Kirin (predecessor's founders), Lawson (the US chain's founder), Knaus Tabbert and Mondelez (mergers),
  Rank Group (predecessor's founder), Valor Holdings (伊藤喜美, reading not confirmed).

## Refusals
See refused_hosts.txt. hm.com, inditexpeople.com and lambweston.com cost those firms their careers line; saiyo-job.jp (Yellow Hat),
stripe-intl.com and ulta.com (apology page, entered by hand) too. ihg.com and jobstreet.com refused only a follow-up link: the lines for IHG (ihgplc.com)
and Indofood CBP (career.indofood.com) use hosts that answered.

## Not reached
Every row of targets.tsv was visited once. 51 firms have no careers line (rejected.tsv). Most missing headcounts are still missing,
because firms print rounded figures.
