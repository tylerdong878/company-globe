# NOTES careers_energy, wave 73 (2027-01-01, 21:02-21:24 UTC)

**Method.** `tools/crawl.py` fetched all 259 homepages in targets.tsv, then the careers, about, history and facts pages they link to
(at most one request at a time per domain, 1.2 s apart; no guessed URLs; redirects requested by hand once, same site only).
`tools/second.py`, `fourth.py` and `fifth.py` fetched further linked pages. Results were read before writing. The whole of targets.tsv was visited.

**Careers sources.** Firms' own pages. Every line's `evidence` names the link. Counts come from Greenhouse (TerraPower, EQT), Lever (Octopus Energy)
or a total printed on the firm's own page (`jobs_early` is null there: those pages don't split it).
Workday, SmartRecruiters, Dayforce, ADP and Rippling boards were never contacted; they have `ats` and no count.

**Fact sources.** Firms' own about/history pages first. Wikipedia infobox or lead for the rest (see each `reason`), reached from links on its
S&P 500, S&P 400, FTSE MIB, S&P/TSX Composite, NIFTY Next 50, CAC 40, PSI-20, S&P/NZX 50, FTSE 250, S&P/ASX 200, WIG20, OMX Copenhagen 25 and largest-oil-companies pages (those list titles were typed in, not linked). Wikipedia headcounts were not used (many cite SEC filings).

**Borderline, for a human**
- Adani Energy Solutions and Adani Total Gas: careers link is the Adani Group's shared site. Hyosung Heavy Industries: the Hyosung Group's shared portal.
- Edison International, Pinnacle West, PG&E: careers link and count are the operating utility's site (SCE, APS, Pacific Gas and Electric).
- Italgas: the homepage links only its graduate page. SDIC Power: the page is its talent-development section; the job portal (iguopin.com) is a script-only shell.
- CEZ Group: the career site is on jobs.cz. Con Edison: the homepage links straight to its Oracle board (Con Edison of New York).
- PSEG: "founded in 1903" is its own wording, though the 1903 company combined over 400 utilities. IDACORP: 1998 is the holding company (Idaho Power dates from 1916).
- Legrand: 1904 is the firm's own date; other references give 1865. Phillips 66: 2012 is the standalone company; its roots are 1917.
- EDF: "since 1946" is its own wording. Founded by nationalising many utilities.
- Expand Energy: founders are Chesapeake Energy's (renamed 2024 after buying Southwestern). Duke Energy: 1904 and the Duke brothers come from Wikipedia only.
- TerraPower: 2008 and three founders come from John Gilleland's biography on its site. ARC Resources: page calls John Dielwart "founder".
- DCC Energy: 1976 and Jim Flavin are for DCC, the group it grew out of. Helion: 2013 is read from the site's timeline.
- Hyosung Heavy Industries headcount is old (December 2023). Reliance's 419,911 is FY2025-26 and includes retail and Jio.
- Octopus Energy's Lever board lists many countries; only London is given in jobs_by_city. EQT: no posting names Pittsburgh, so no city counts.

**Left out on purpose**
- Merged firms (no founding year or founders): Mainova, EWE, NPPD, Cameco, MOL, Engie, TechnipFMC, Saipem, Ameren, Exelon, Evergy, Xcel, ConocoPhillips, HF Sinclair, Inpex, A2A, Chord, EDP, Talen.
- Conflicting dates: Contact Energy (1995 or 1996), Noble (1921 or 1985), Prysmian, CMS Energy, CenterPoint, NiSource, NextEra, SK Innovation, DTE. Conflicting founders: ONEOK, Motor Oil Hellas, EQT.
- Undated or rounded headcounts: Inpex 3,720, Gaon Cable 498, DTE "more than 13,877", Nexans 12,830 (site-page figure, date unclear), Adani Energy Solutions 1,881, Equinor 24,600, Fortis 9,900. Acea gives Italy and Latin America only (7,583 and 1,437 at 31 December 2025), no total.
- Counts not taken: LONGi (10 jobs, international site only), N-ERGIE (42, page had a filter on), NextEra (325, link had a filter on), Aalo ("5 roles" looks like template text).
- Intersect: its site names Sheldon Kimber as founder and says Google acquired it in March 2026; the checker treats it as a unit, so no founders. Its `parent` may need checking.

**Refused:** see refused_hosts.txt. The api.ashbyhq.com robots.txt answered 401, so Helion's board was not read and has no count.
**No careers link:** see rejected.tsv; many of those sites build their menus with scripts.
- Prior candidates on Wikipedia not used: CNX Resources (roots only), TXNM Energy (its own site refuses us).
- Founders and founding years missing from the review file: the pages read did not state them.
- Schneider Electric 1836 and Portland General 1888 are the founding dates of the original firms (Schneider & Cie, Willamette Falls Electric).
