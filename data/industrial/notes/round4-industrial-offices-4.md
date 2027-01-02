# Industrial offices 4 (wave 74)

Result: 44 firms, 443 offices in review.jsonl (checker: 0 issues, 2027-01-02). The other 153 targets are in rejected.tsv.

Method: each firm's own pages, fetched with tools/t.py (scripts/crawl.py, r2.py, sm.py, sub.py); offices picked by hand in recs/*.txt; scripts/build.py writes review.jsonl. Pins are city centres from ../known_pins.tsv or English Wikipedia (mypins.tsv). No web searches used. Caps follow the staff number held (15, or 25 for Mainfreight).

## Rule slip, please note
- I typed three domains from memory in sitemap checks on 2027-01-02, against the no-guessing rule: www.hifil.cn (robots, sitemap, one page; it is an unrelated music site), www.erdosresources.com and www.ck-hutchison.com.hk (robots/sitemap check only). Nothing from them was used.

## Judgement call: list loaded by script
- PERI: the locations page loads its list from www.peri.com/.rest/subsidiaries-nx/en. I read that path from the page's own script (served from cdn.peri.cloud) and requested it once; no key needed, robots allowed it. Drop PERI if only addresses printed on a page should count.
- SIG, Bekaert, Ambuja and AF Gruppen addresses were inside the data embedded in the page itself.

## Needs a decision
- Sinoma Science & Technology: its contact page calls the Beijing address its headquarters; we hold Nanjing. Beijing added as an office only.
- Shandong Hi-Speed Road & Bridge, Central Japan Railway, GMR Airports: held websites do not answer, return 404 or redirect to another domain.

## Borderline
- Alpla: Toluca, McDonough, Hwaseong, St. Margrethen, Vlotho may share a site with a plant; Sao Paulo address is in Barueri; Dubai (business centre) left out.
- Ardagh: Germiston may adjoin a glassworks; Indianapolis is listed as Fishers; Stellenbosch and Fairfield CA cut for the cap.
- Moon (15 of 29 domestic offices), Billerud, Aptar, Shanghai Tunnel, Wanhua, Vale, Klöckner (Alpharetta), Carrier (Riyadh): no street address given.
- Aptar: Le Vaudreuil, Val-de-Reuil, Suzhou combine R&D with manufacturing; Gibsonia is a lab.
- Wates: North Shields kept; Finsbury Park (Spaces) and Coventry left out.
- Yara: Dülmen is a research site; Kyiv left out. Holcim: Casablanca and Nivelles are country companies. SOL: offices are subsidiaries'.
- Deutsche Bahn, Morgan Sindall, AF Gruppen, Transdev, Heidelberg Materials: offices belong to group companies.
- International Paper Singapore: page prints "101 Thomas Road", recorded as "101 Thomson Road".
- Implenia: some offices also host works units.
- Larsen & Toubro: Johannesburg is Greenstone Hill. Manitou: several on industrial estates; Dubai is in Jebel Ali.
- Rockwool: its Asian pages disagree on Jakarta, Ho Chi Minh City and Klang/Subang Jaya addresses; newest-looking used.
- Blum: sales companies may hold stock or showrooms; Sydney is Liverpool NSW, Johannesburg is Sandton.
- Atlas Copco: Barueri may adjoin production; Sydney is Blacktown; Montreal is Saint-Laurent.
- Mainfreight: Hong Kong office is in an industrial building; Jakarta is BSD Serpong; Mumbai has no building named; airport sites left out.
- GEA: Søborg may have test facilities, Milton Keynes a workshop. Carrier: UAE offices are "UTS Carrier".
- Heidelberg Materials: Cairo headquarters is on the Maadi/Ein Sokhna road and may adjoin works; Varna is the administration of the Devnya company; Istanbul, Singapore and Coral Gables are its trading arm; the trading office in Dubai airport free zone was left out.
- SIG: 15 of about 35; Shanghai, Beijing and Guangzhou are offices of its Suzhou company; Santiago is Providencia.
- Bekaert: Pune (IndiQube), Mexico City, Seoul, Lisbon look like serviced offices and were left out, as were Moscow and care-of addresses; Klang left out for want of a pin; Lima is Santiago de Surco; Brussels is Haren.
- PERI: only offices in office buildings kept; the US, UK and other companies sit at yards and were left out.
- AF Gruppen: Råde and Nässjö may have yards; Stockholm is Hägersten. Transdev: Stockholm is Bromma.
- Georg Fischer: Helsinki is the former Uponor headquarters.
- Keshun: page labels are regional offices; production bases left out.

## Refused or unreachable
- Refused: sherwin-williams.com (near-empty reply).
- Blocked by robots.txt, not fetched: Interpump global presence page, DMG Mori list, MM Group ?type=2, Hempel dictionary, BAM paged sitemap, Codelco sitemap, mycemco.com.
- robots.txt unreachable: era.com.cn, jdcmoly.com, stl-chem.com, jiuli.com. No answer: gem.com.cn, sdlqgf.com contact page, dongnanwangjia.com sales network page.

## Not exhausted
- Every target had at least a first look, except those unreachable above. Sika, Hilti and Kärcher country sites, and Maersk's script-loaded office finder, could be worth another pass.
