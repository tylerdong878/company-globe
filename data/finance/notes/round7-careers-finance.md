# careers_finance, wave 73 notes
Started 20:45 UTC 2027-01-01. tools/crawl.py fetches homepage, linked careers, about, history pages through t.get; results read by hand before writing.

## Results (all 356 targets tried once, in file order)
- careers_finance.jsonl: 267 lines, 14 with open-role counts. rejected.tsv: 89 firms with no usable careers page.
- review_finance.jsonl: products, founders, founding years, 4 dated headcounts. check.py: 0 issues.

## Sources
- Firms' own homepages, careers, about, history and products pages (reliable). Wikipedia infobox or lead for founders and some founding years.
- Counts: Greenhouse (8 firms), Lever (Harrison Street), totals printed on own results pages (Macquarie, Societe Generale, Wells Fargo, Zions, Synchrony).
- Greenhouse counts include "talent community" type postings where the board has them (General Atlantic, Harris, Adams Street).

## Borderline, for a human
- Four homepages link straight to an off-limits board (Cerberus, Lloyds, TA Realty, Pinnacle): no line, link kept in rejected.tsv.
- Redirects: for 12 firms (T. Rowe Price, Macquarie, Candriam, Fiera, PATRIZIA, ANZ, TD, Bank Muscat, China Zheshang, Commercial Bank of Qatar, Invesco, Citigroup) a second same-site redirect was requested by hand, once per hop.
- https://www.smfg.co.jp/ (Japanese root) was requested without a link to it on the English page; nothing from it is used.
- BGO's linked openings page on recruiting.ultipro.ca was loaded once; recruiting.ultipro.com is barred, so treat .ca the same next time. Only the ats name is used.
- AEW (Peter Aldrich, Tom Eastman, Mark Waltch) and Clarion (Steve Furnary): own pages name founders, left out because the checker treats both as divisions.
- Synchrony's printed total is only 12 roles, low for its size. Societe Generale's 943 is the group site's figure; its country cover was not confirmed.
- Standard Bank prints 162 roles but its filters list only South Africa: no count. KKR's page embeds a Greenhouse board called "stage": not used.
- CI Financial (Wikipedia: G. Raymond Chang) and DigitalBridge (Tom Barrack): founder claims doubtful, left out. Cullen/Frost: merger, left out. ODDO BHF, SIX, IDFC FIRST: mergers, no founding facts.
- Undated headcounts left out: 3i 223, Kennedy Wilson 324, Union Bancaire Privee 2,667, Perceptive 51. Wikipedia headcounts never used.
- Webster: Wikipedia covers the bank, the record is the holding company. Zions: founder unclear (Brigham Young or the LDS Church), left out.
- Students links were read on the careers page and not loaded.
- Guggenheim and Pretium link two boards each; the slug is the first one. EQT's board is on Greenhouse EU, which is barred: no count.

## Refused
- See refused_hosts.txt: gqg.com, cbre.com, b3.com.br, jyskebank.dk, columbiabank.com. CBRE IM's own site (cbreim.com) was fine; only its openings link on cbre.com refused.

## Not done
- Sites whose homepage has no HTML links (script-only), such as Franklin Templeton, UOB, VPBank, China Merchants Bank. Most firms still lack dated headcounts.
- Banca Monte dei Paschi di Siena: founded 1472 (Wikipedia) left out because check.py rejects years that early.
