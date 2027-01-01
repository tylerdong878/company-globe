# figures_aero2, wave 30: notes

Started 08:06 UTC with an 08:22 deadline (about 15 minutes).

## What ran
- `work/s2.py`: own-site scan of targets rows 21-219 (8 parallel processes, each host through `tools/t.py`, stopped at 08:15 UTC).
  For each firm: home page, then up to 3 same-host links whose path looks like about/company/profile/history pages.
  Greps headcount phrases in English, French, German, Spanish, Italian, Czech, Polish, Dutch, Danish, Portuguese,
  Japanese (従業員数), Korean (임직원) and Chinese (员工), plus JSON-LD numberOfEmployees/foundingDate.
  Output `work/s2_*.jsonl`.
  Finished all 193 firms with websites in rows 21-219 by 08:10 (401 page reads). Most headcount hits were parent,
  joint-venture, historical or JavaScript-counter figures (see `rejected.tsv`).
- `work/s3.py`: same scan with Turkish (çalışan/personel) and Traditional Chinese (員工) patterns on 10 rows-1-20 firms
  (KAI, INVISIO, Loar, AIDC, Hindustan Shipyard, Havelsan, MKE, ARCA, Gilat, Spacecom). Nothing usable.
- Companies House: Vertical Aerospace Group Ltd (12590994, UK subsidiary of the listed Vertical Aerospace Ltd.) 2025
  full accounts are a scanned PDF (no text layer; xhtml gives HTTP 500), same dead end as Martin-Baker. Uforce Global
  Ltd (16172901) has filed no accounts yet.
- 3 web searches (allowed 4), each used only to find the firm's own page, which was then fetched and read:
  Bombardier (site behind Incapsula: not used), TransDigm/Héroux-Devtek/Magellan (only Magellan's own AIF readable),
  Japanese company pages (SkyDrive news release used; Astroscale overview has no headcount; Synspective returns 403).
- `work/wemp.py` (prior agent's Wikipedia infobox reader, resumed from its `wemp2.jsonl`) on the targets it had not reached
  (rows 128+), one request per ~3.5 s, stopped by a 280 s timeout at about 08:16.

## Records written (review.jsonl)
- Norinco 223,000 (end 2024, own English Brief page); Carpenter Technology 4,500 (own About page, beside FY24 revenue);
  Unusual Machines 350 ('350 + People', own Overview page, undated); Space Pioneer 700 (员工700余人, own About page,
  undated); Magellan Aerospace 3,973 (own 2025 Annual Information Form, FY2025); Terma 2,500 (own news release
  5 Nov 2026, in OSL's boilerplate about the Terma Group); SkyDrive 400 (own news release 4 Dec 2023, 'members exceeded 400');
  Aero Engine Corporation of China 72,000 (在职员工7.2万人, own 集团简介 page, undated); Chang Guang Satellite Technology 930
  (员工总数930余人, own profile page, undated); CAS Space 700 (员工人数 counter on its own team page, value in data-num, undated).
- Chinese sites: following the home page's 集团简介/公司简介/关于我们 link (work/cn2.py) found AECC and Chang Guang; the
  English-path scan had missed them. Worth repeating for other Chinese targets (CASC's home page had no such text link).

## Borderline for a human
- Terma 2,500: the figure sits in the 'About OSL (A Terma Group Company)' paragraph of Terma's own release and describes
  'a worldwide support network of over 2,500 employees' of the Terma Group. Reads as the group total; check.
- SkyDrive 400: from December 2023 and counts 'members' (メンバー); may include non-employees and is three years old.
- Unusual Machines 350 and Space Pioneer 700: firm pages carry no as-of date.
- Carpenter Technology 4,500: the About page's 'Employees 4,500' sits beside 'Revenue (FY24)'; date inferred.
- Leads not used (only in search-result summaries; own pages blocked): Bombardier 18,900 (2025 AIF, Incapsula wall),
  TransDigm '18,000+' (own page 403), Héroux-Devtek ~1,960 (Incapsula wall), ACSL 70 (Integrated Report 2022, as of
  31 Dec 2021: too old), Synspective 185 (Feb 2023 news, site 403 to us).

- CAS Space 700: read from the counter's data-num attribute (the visible text is an animated 0); check it renders as 700.
- Wikipedia leads without a citation on the employees row (not used): AECC 72,000 (2025), Kacific 92 (2022), RFA 200 (2023,
  tagged 'not verified in body'), UVision Air 300 (2025), Gilmour Space 201. H55 founded 2017 per the uncited infobox
  (our row has no founded and no website; h55.ch home page states no year): left for a human.

## Blocked
- Incapsula bot walls: bombardier.com, herouxdevtek.com. HTTP 403: transdigm.com, iridium.com, synspective.com,
  leonardodrs.com, parker.com, subaru.co.jp, honda aircraft (hondajet.com), amos-spacecom.com, he360.com, motorsich.com.
- robots.txt denies or fails (stayed away): triumphgroup.com, chinasatnet.com.cn, mahindraaerospace.com, plasan.com,
  ovzon.com, divergent3d.com, orienspace.com, pixxel.space, dorbit.space, pal.co.id, romarm, yuzhnoye.com, sami.com.sa,
  ramon.space, havelsan.com, mke.gov.tr, arcadefense.com.tr.
- HTTP 202 (JS challenge, no content): vertical-aerospace.com, heico.com, tecnam.com, sierraspace.com.

## Wikipedia pass (work/wemp.py, resumed)
- Read 79 more targets (rows 128-207, through Lanteris Space Systems); no HTTP 429. As in wave 25, no infobox employees
  row carried a citation, so no Wikipedia headcount was used. Output appended to `work/wemp2.jsonl` (rows 129+).

## Not reached
- Wikipedia for the last 12 targets: Liebherr-Aerospace, Subaru Aerospace Company, Wisk Aero, Aircraft Industries,
  Honda Aircraft Company, Indonesian Aerospace, Mahindra Aerospace, Mitsubishi Electric Space Systems, Parker Aerospace,
  Pipistrel, Precision Castparts Corp., Sierra Space (most are divisions or subsidiaries whose figures are rarely separate).
- Annual-report PDFs for listed firms (KAI, AIDC, INVISIO, Figeac Aéro, Astroscale, iQPS, ACSL, Innospace, Lumir, APSI,
  Volatus, Draganfly): the INVISIO investors page links no annual-report PDF in its HTML. Canadian AIFs on the firm's own
  site worked for Magellan and are the best next source for Volatus and Draganfly.
- CASC and COMAC: no headcount on the pages reached (CASC's Chinese home page has no 集团简介 text link; COMAC's 公司简介 has none).
- Founded gaps: about 40 targets lack `founded`; the scan found only parent or ambiguous years (Barnes, MD Helicopters).
- Raw downloads deleted (dl/ holds only robots files).
