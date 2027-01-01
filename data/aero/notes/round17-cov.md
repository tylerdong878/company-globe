# aero_cov5 (wave 17) notes

Started 05:19 UTC; the coordinator moved the deadline to 05:31. I fetched everything through tools/t.py on 2026-12-19 and used 1 of 4 web searches.

## Records (raw.jsonl)
- Parrot: en Wikipedia Parrot_SA gives 542 staff (2022), Euronext PARRO and HQ Paris. Products come from the parrot.com/en menu.
  The infobox says founded 2006-01-18 (likely the SA's incorporation), and it names founders Seydoux and Talvard. The article prose says
  "founded in 1994 by Henri Seydoux, Christine de Tourvel and Jean-Pierre Talvard", and I used the prose. A human should check this. I kept the
  2022 headcount (4 years old).
- VMZ Sopot: bg Wikipedia gives 4,576 staff (2017), founded 1936, owner the State Consolidation Company. I left employees null because the figure is old.
  The HQ is the munitions plant (bul. Ivan Vazov 1, per r14's read of vmz.bg/en/contacts), so I pinned only the Sopot city centre with
  address null. That's deliberate (no-munitions-plant rule).
- Aircraft Industries (Let Kunovice): en Wikipedia gives 1,085 staff (2020), owned by Omnipol since 2022, makes the L 410 NG and UVP-E20. Employees null (2020 figure).
  The parent is Omnipol, an arms trader that isn't in our data.
- Evektor-Aerotechnik: en Wikipedia gives 102 staff (2020), founded 1970, Kunovice. Employees null (2020 figure).
- Van's Aircraft: en Wikipedia gives 110 staff (2023), founded 1973 by Richard VanGrunsven, factory at Aurora State Airport OR. It filed for Chapter 11 on
  2023-12-04, and the page as read doesn't say it emerged. A human should confirm it's still active.
- Every office is city precision from en Wikipedia city coordinates (Paris, Sopot, Kunovice, Aurora OR). I geocoded no addresses.

## Sources and reliability
- Wikipedia (en, bg) /wiki/ pages: reliable for infobox figures, though most are dated 2017-2023. No 429s this time.
- The DroneLife WP REST search worked but gave nothing useful. ynetnews is robots-denied to us.
- The search found Fortem, PDW, Cambridge Aerospace, Firestorm and Neros, all already held. XTEND was rejected in r1 for scope, but its $70M Series B
  may make it qualify now. It needs a readable source that states a total.

## Not reached
- Dedrone (Axon), Condor, Extra, Vulcanair and magniX: no new sources beyond r14's.
- STM Turkey: en and tr Wikipedia titles both 404. Try "Savunma Teknolojileri Mühendislik" titles.
- Unusual Machines (NYSE American UMAC), AgEagle, Easy Aerial, Darkhive, XTEND, Mooney: need firm sites or IR pages.
- Rounds of USD 50m+ since 2024 in space and defense tech: mostly not reached.
- The background check of Flight Design, Enstrom, Sonex and Magni Gyro may not have finished. I wrote no records from it.
