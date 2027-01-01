# bio_cov_services6, wave 60 (continuation of wv59/bio_cov_services5)

Run 2026-12-31 from 17:02 UTC. Every request went through tools/t.py (get, pdf_text). Scripts in scripts/ (cn.py and ar.py copied from prior-tools/wave59-scripts with paths pointed at this folder; wk.py, pg.py, w*.py new). Web searches used: 0. Background processes: none.

## Records
- Zhejiang Orient Gene Biotech (tools_dx): 2,283 employees at end-2025 (2025 annual report on cninfo, finalpage/2026-04-29/1225245235.PDF, parent 1,260 + subsidiaries 1,023, read by wave 59). Founded 1 December 2005 (own about and history pages). HQ: the about page places the company at 3787 Yangguang Avenue East, Dipu, Anji (the report's registered and office address); city pin from English Wikipedia's Anji County page (30.63, 119.6714). The about page's "2100+ employees" floor was not used. Ticker 688298 from the cninfo listing.
- Kindstar Globalgene Technology (tools_dx, specialty clinical testing; clinical-lab firms are tools_dx per the wave 55 merge): 3,100 employees at 31 December 2025, "Head Office and Principal Place of Business in the PRC" Biolake D2-1, 666 Gaoxin Road, East Lake High Tech Zone, Wuhan, and "Dr. Huang founded our Group in 2003" (Dr. Huang Shiang, chairman and CEO), all from its 2025 annual report on HKEXnews (www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042401150.pdf, dated 24 April 2026). The report also names the "Group's Wuhan headquarter" and laboratory facilities in Beijing, Shanghai, Wuhan, Xinjiang, Chengdu and Guangzhou; those are city pins from ../known_pins.tsv (Xinjiang names no city, so it is not pinned). These are clinical testing laboratories, not animal or high-containment sites as far as the report says. Website www.kindstar.com.cn is the one the report gives.
- Apeloa Pharmaceutical (cdmo_cro, borderline: APIs and intermediates may be its largest line; Divi's Laboratories, also API-led, is cdmo_cro in known_bio.tsv, so I followed that): 6,787 employees at end-2025 (2025 annual report on cninfo, finalpage/2026-03-20/1225019234.PDF: parent 912 + main subsidiaries 5,875 = 6,787; 1,326 R&D staff = 19.54% confirms). Office address 399 Jiangnan Road, Hengdian, Dongyang (report); its homepage's global-presence block names "普洛药业总部" (headquarters) in Hengdian, Zhejiang, and lists the Shanghai Pudong and Boston CDMO R&D platforms, a Hangzhou business office and Tokyo and Frankfurt business offices (all city pins; Dongyang from English Wikipedia, others from ../known_pins.tsv). Founding year left null (the listed company was a Qingdao retailer restructured in 2001; no founding year found for the business).
- Zhejiang Jiuzhou Pharmaceutical (cdmo_cro): 4,791 employees at end-2025 (2025 annual report on cninfo, finalpage/2026-04-24/1225161686.PDF: parent 1,441 + subsidiaries 3,350 = 4,791; 964 R&D staff = 20.12% confirms). Its homepage says "总部位于浙江台州" (headquartered in Taizhou, Zhejiang); registered address 99 Waisha Road, Jiaojiang, Taizhou (report). History page: "1998年 九洲药业成立". Offices from its BusinessPresence page: production bases in Taizhou (two, inside the HQ city pin), Changshu, Hangzhou (Qiantang), Yancheng (Dafeng) and Zhongshan; R&D centres in Taizhou, Nanjing, Hangzhou and a synthetic-chemistry lab in Konstanz. The Kanagawa (Japan) CRO lab and the North Carolina R&D centre name no city and are not pinned. All city pins.

## Sources and reliability
- cninfo (www.cninfo.com.cn full-text search and static.cninfo.com.cn PDFs, the CSRC-designated disclosure platform) answered every request. Headcounts were read only where parent + subsidiary figures add up to the total and the R&D-staff ratio confirms it (pdftotext jumbles A-share report columns).
- HKEXnews (www1.hkexnews.hk prefix.do and titleSearchServlet.do, then the PDF) worked for Kindstar.
- Firms' own sites (orientgene.com, apeloa.com, jiuzhoupharma.com, abzena.com, imdcal.com) answered with full pages.
- English Wikipedia city pages (Anji County, Dongyang, Taizhou, Konstanz, Linhai, Changshu), at least 3.2 s apart, no 429s.

## Borderline calls for a human
- Apeloa: called cdmo_cro after the Divi's precedent, though APIs and intermediates may be its largest line (generics_specialty is the other choice).
- Kindstar: a clinical testing laboratory firm, put in tools_dx as the wave 55 merge decided for clinical-lab chains.
- None of the HQs is from a page that uses the word "headquarters" in English. Orient Gene's and Kindstar's rest on report addresses (Kindstar's report says "Head Office"); Apeloa's homepage says 总部 (headquarters) in Hengdian; Jiuzhou's homepage says 总部位于浙江台州.
- cninfo used directly as an exchange source (as wave 59 did).

## Blocked
- www.nseindia.com answered a 301 to www.nseindia.in, which I did not follow. No domain was added to refused_hosts.txt.

## Not reached (stopped when told to wrap up at 17:13 UTC)
- Hybribio (凯普生物, 300639, cninfo finalpage/2026-04-29/1225226866.PDF) and Medicalsystem (美康生物, 300439, finalpage/2026-04-29/1225224391.PDF): their 2025 annual reports were fetched but I did not read the staff blocks.
- Other leads: Biogroup (French lab group, no headcount read yet), Shin Nippon Biomedical Labs (a preclinical CRO, so HQ city only), Fapon Biotech, Sarstedt and Greiner Bio-One (both may count as medtech), Tofflon and Truking (pharma machinery; scope unclear).
- Offices not pinned: Jiuzhou's Kanagawa and North Carolina sites (no city given) and Kindstar's Xinjiang lab.

## Output
- raw.jsonl: 4 records (tools_dx 2, cdmo_cro 2). rejected.tsv: 4 rows. ../check_raw_bio.py: 0 issues. Raw downloads deleted; dl/robots kept (the t.py cache).
