# bio_cov_services5, wave 59 (continuation of wv58/bio_cov_services4)

Run 2026-12-31, 15:11-15:23 UTC. I stopped early when told to wrap up. Every request went through tools/t.py (get, pdf_text). My scripts are in scripts/: cmc.py, pg.py, f.py and geo.py were copied from prior-tools/wave58-scripts with their paths pointed at this folder (grep found no other wave's folder named in them). The new ones are cn.py (cninfo full-text search), ar.py, ar2.py and hc.py (annual-report greps), sg.py and ex.py (greps of saved pages), and w1.py and w2.py (record writers). Web searches used: 0. Background processes: none.

## Sources and reliability
- cninfo (www.cninfo.com.cn/new/fulltextSearch/full, a GET JSON search, and static.cninfo.com.cn PDFs) is the
  CSRC-designated disclosure platform. Its robots rules allowed these requests, and it answered every one. I used it
  directly as an exchange source, not only through links on the firms' own investor pages. A human may want to confirm
  that this counts as "an exchange".
- pdftotext jumbles the label and value columns in A-share reports. I took headcounts only where the parent and
  subsidiary figures add up to the total and the R&D-staff ratio confirms it: Sansure 1,306+822=2,128 (519 R&D =
  24.39%); PharmaBlock 1,488+1,105=2,593 (1,546 technical staff = 59.62%); Chemexpress 785+3,410=4,195 (504 R&D =
  12.01%). Addresses were read by aligning the jumbled label sequence. The value for each label sits two positions
  later in Chemexpress's text and one position later in Sansure's.
- companiesmarketcap has no page for any A-share, Indian mid-cap or HK firm I tried (23 slugs, all 404).

## Records (raw.jsonl, 3)
- Sansure Biotech (tools_dx): 2,128 employees at end-2025 (2025 annual report). The founding year (2008) comes from
  its own history page. The HQ city is Changsha: the report's office address, which also comes first in the site
  footer. The site has no page that uses the word headquarters (wave 57 Maccura precedent). Its Shanghai site comes
  from the footer and is a city pin.
- PharmaBlock (cdmo_cro): 2,593 employees at end-2025 (2025 annual report). The report gives www.pharmablock.com as
  the company website (that page is titled "PharmaBlock USA Inc" and has an undated "3,200 Employees" counter, which
  I did not use). The limited company was set up in December 2006. The HQ is the Nanjing office address. The Zhejiang
  Huishi production base is named in the report without a city, so it is not pinned.
- Chemexpress (cdmo_cro): 4,195 employees at end-2025 (2025 annual report, updated version). Its registered address
  is a Shanghai FTZ suite, so I used the office address (Lane 1999 Zhangheng Road, Pudong) with a city pin. Founding
  year is null because I did not find a source.

## Borderline calls for a human
- Qingdao Haier Biomedical: 2,945 employees, but its report books all revenue under medical devices (医疗器械). I
  left it in rejected.tsv rather than call it tools_dx.
- Chemexpress and PharmaBlock both sell catalogue building blocks as well as CDMO work. I put both in cdmo_cro.
- No HQ in these records is a page that says "headquarters". Each rests on the annual report's office address.

## Not written although qualifying
- Zhejiang Orient Gene Biotech (tools_dx, rapid diagnostic tests). Its 2025 annual report (cninfo
  finalpage/2026-04-29/1225245235.PDF) gives parent 1,260 + subsidiaries 1,023 = 2,283 employees (417 R&D = 18.27%).
  Its registered and office address is 3787 Yangguang Avenue East, Dipu Street, Anji County, Huzhou, Zhejiang, and
  its website is www.orientgene.com. It is unwritten only because I had no Anji County coordinates when I was told to
  wrap up. It is next in line.

## Rejected (rejected.tsv, 14 rows)
- Below 2,000 staff in their 2025 reports, with no market-cap source: Getein, YHLO, Kehua, Daan Gene, HitGen, Amoy,
  Hotgen, Sino Biological, ACROBiosystems.
- Blue Jet Healthcare: 581 employees and no market-cap source.
- WCG, Advarra, Celerion: no headcount or funding on their own pages.
- Haier Biomedical: possibly medtech (see above).

## Blocked
- None new. No domain was added to refused_hosts.txt.

## Not reached
- Orient Gene (above).
- Dishman Carbogen Amcis: imdcal.com's investor page links only to BSE (barred) and NSE. Its locations page names
  corporate headquarters in Ahmedabad. A headcount source is still needed.
- Acutaas (acutaas.com's homepage is script-rendered), Kindstar (kindstar.com.cn is a Nuxt shell; try an HKEX
  annual report), Abzena (its corporate info sheet PDF was not read).
- Dirui: the cninfo search found no 2025 report under 迪瑞医疗.
- Other A-share leads to try through the cninfo search: Tofflon or Truking (pharma equipment, scope unclear).
