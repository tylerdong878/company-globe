# bio_cov_services7, wave 61 (continuation of wv60/bio_cov_services6)

Run 2026-12-31 from 17:27 UTC. Every request went through tools/t.py (get, pdf_text). Scripts in scripts/ (cn.py, pdf.py, ar.py, pg.py copied from prior-tools/wave60-scripts with paths pointed at this folder and checked with grep; ctx.py, ar3.py, w*.py new). Web searches used: 0. Background processes: none.

## Records (written as I went)
- Novogene (tools_dx, sequencing services): 2,225 employees at end-2025 (2025 annual report on cninfo, finalpage/2026-04-15/1225103513.PDF: parent 293 + main subsidiaries 1,932 = 2,225; the professional breakdown 874+753+393+56+149 also sums to 2,225). Office address Building 301, Yard 10 Jiuxianqiao North Road, Chaoyang, Beijing (report); registered address is in Changping. Labs: the report says it has laboratories in Tianjin, Shanghai and Guangzhou in China and local labs in the US, UK, Singapore, Germany and Japan; the US site (novogeneusa.com, where novogene.com redirects from here) names the Sacramento and Beaverton labs. UK, German and Japanese labs name no city and are not pinned. All city pins from ../known_pins.tsv. Founded year and founders left empty (no source read).
- Beijing Wantai Biological Pharmacy (tools_dx): 4,116 employees at end-2025 (2025 annual report on cninfo, finalpage/2026-04-21/1225130754.PDF: parent 964 + subsidiaries 3,152; the professional breakdown sums to 4,116). Category: the report's 2025 main-business revenue by industry gives diagnostic reagents RMB 1,308.6m against vaccines RMB 457.1m, so diagnostics is the largest line (tools_dx; borderline because Wantai is known for its HPV vaccine). Founded 1991 (own about page). Registered and contact address 31 Kexueyuan Road, Changping, Beijing (report). Xiamen and Hangzhou pins: wholly owned operating subsidiaries named in the report's definitions (Xiamen Wantai Canghai, Xiamen Wantai Kairui, Hangzhou Wantai). Products left empty (brand names not read from a source).
- Shin Nippon Biomedical Laboratories (cdmo_cro, preclinical CRO: HQ city only per the TASK): own company-profile page (snbl.com/about/company-profile/) gives 創業 September 1957 (incorporated May 1973), head offices in Kagoshima and Tokyo, and staff "新日本科学 1,436名 (2025年3月31日現在) / グループ全体 3,001名 (持分法適用会社などを含む)". I used the group 3,001 for employees and notability; a human should note it includes equity-method affiliates. HQ pinned as the Kagoshima city centre only, with no address (the Kagoshima address is its research site). The Tokyo head office was not pinned (HQ city only).
- SMO ClinPlus (普蕊斯, cdmo_cro): own homepage states 创立于 2009 年, 全国员工人数 4,807 (数据截至 2026年9月30日), stock code 301257.SZ and 总部地址 上海市黄浦区外马路1012号普蕊斯大楼. Cross-checked with its 2025 annual report on cninfo (finalpage/2026-04-29/1225226898.PDF): 4,372 staff at end-2025 (parent 3,767 + subsidiaries 605). A site management organisation (clinical research coordinators for trial sites): put in cdmo_cro as clinical contract research, like EPS Holdings. City pin for Shanghai with the street address kept.

## Sources and reliability
- cninfo (www.cninfo.com.cn full-text search and static.cninfo.com.cn PDFs) answered every request. I read headcounts only where the parent and subsidiary figures add up to the total and a second breakdown (R&D share or professional split) agrees with it.
- Firms' own sites answered with full pages: ystwt.com, novogeneusa.com (www.novogene.com sent a 301 there, which I followed only after checking it), snbl.com (www.snbl.co.jp sent a 301 to snbl.com), smo-clinplus.com, biogroup.fr, sarstedt.com, sciex.com, altasciences.com, evidentscientific.com, simtra.com and cytel.com.
- en.wikipedia.org/wiki/Novogene returned 404 (no such article). I sent no other Wikipedia requests.

## Blocked
- www.fapon.com gave no robots.txt answer (status 0), so I stayed away and did not write it.
- gbo.com (Greiner Bio-One) only redirected between its en-int and en-us paths. It did not refuse us, but no page came back.
- I added nothing to refused_hosts.txt.

## Borderline calls for a human
- Wantai: tools_dx, because diagnostics earned more revenue than vaccines in 2025 (RMB 1.31bn vs 0.46bn). It is best known for its HPV vaccine, so biotech is the other choice.
- SNBL: the 3,001 group headcount includes equity-method affiliates. The parent alone has 1,436. I gave the HQ city only (Kagoshima), with no address.
- SMO ClinPlus: a site management organisation, which I put in cdmo_cro. Its employees figure is the homepage's 4,807 as of 30 Sep 2026, which is newer than the 4,372 in its 2025 report.
- Wantai's Xiamen and Hangzhou pins rest only on the report's list of wholly owned subsidiaries. The report does not describe what kind of site each one is.
- The HQs rest on the reports' office or registered addresses (Novogene, Wantai) or on a page that says headquarters: SMO ClinPlus 总部地址 and SNBL 本社所在地.

## Not reached (told to wrap up at about 17:40 UTC)
- Sinopep (诺泰生物), Tianyu (天宇股份), BrightGene (博瑞医药) and Menovo (美诺华): their cninfo searches ran, but I did not read the results or the reports.
- ChemPartner (睿智医药, 300149): its 2025 report (finalpage/2026-04-29/1225249500.PDF) was fetched, but the staff table did not extract. Its headcount is unread.
- Greiner Bio-One (site not served); Agilus Diagnostics; Danaher units other than SCIEX (Abcam, IDT, Molecular Devices).
- Novogene's founding year and founders, and Wantai's product brands (Cecolin, Hecolin), were not read from a source and are left empty.

## Output
- raw.jsonl: 4 records (tools_dx 2, cdmo_cro 2). rejected.tsv: 13 rows plus the header line. Raw downloads deleted; dl/robots kept (the t.py cache).
