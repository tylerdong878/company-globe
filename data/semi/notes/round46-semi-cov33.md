# semi_cov33 wave 51: remaining semiconductor leads (continuation of wv50/semi_cov32)

Started 12:18 UTC (22 minutes before the 12:40 deadline). All fetches went through work/r.py (wave 50's wrapper over tools/t.py), patched to load every host in ../barred_hosts.txt into its BANNED list (whole host or any subdomain) in addition to its own list; it checks refusal memory (refused.json), BANNED and robots.txt (via t.robots) before every request and every redirect hop, and never follows redirects automatically. UA company-globe-research/0.1. Page-text extracts in work/pg.jsonl, geocoder answers in work/geo.jsonl. Web searches: 0 of 4 used. No background processes.

## Starting point
- The TASK's round-9 leads were all handled by earlier waves (Openchip, Racyics, CG Semi held; Cambridge Mechatronics held for a human; Osaka Organic Chemical, SmartKem, Semron, Pulsic on the never-contact list). So I started from wave 50's "Not reached" list.
- A name check of ~200 Japanese, Korean, Taiwanese and Chinese semiconductor names against known_semi.tsv found almost all listed equipment/materials makers already held; unheld ones were either earlier rejections (Optorun, Kanto Denka, Lintec, Nissan Chemical, Hirata, JMicron, APEC, iST, Elite Advanced Laser), on the never-contact list (Japan Material's j-material.jp), or outside scope (distributors, diversified groups).

## Sources and reliability
- Firms' own sites only (about and contact pages). Chipone's about page gives a dated headcount ("截至2026年6月底，在职员工1111人"), reliable for its own facts.
- US Census geocoder for the one US street address (street-and-number match). Other pins are city centres from ../known_pins.tsv.

## Log (records written)
- Chipone (北京集创北方科技股份有限公司): own about page (display-chip design company founded 2008; 1,111 employees at end of June 2026; >59% R&D) and contact page (Beijing HQ in the Beijing Economic-Technological Development Area; Hefei, Zhuhai, Shenzhen, Shanghai subsidiary, Suzhou (phone only), Taipei, Seongnam, Milpitas). Chengdu, Hong Kong and Singapore are named on its business map but their listed address is a copied Shenzhen address, so they were left out. HUMAN CHECKS: (1) the English name "Chipone" comes from its domain chiponeic.com only; no Latin-script company name appears on the pages read; alias "Jichuang Beifang" is the pinyin of its short name. (2) Listing status not stated on the pages read, so funding_note is null (I did not check whether it is listed or has filed for a listing). (3) Founders not named on the pages read. (4) Scope: it designs display driver ICs (display makers are out, but driver-IC designers like Novatek and Himax are held). Confidence medium.

## Output (stopped 12:31 UTC; no web requests after that)
- raw.jsonl: 1 record (check_raw_semi: 0 issues): Chipone.
- rejected.tsv: 12 rows (Phytium, Fullhan, Macmic, X-Epic, Nuclei, TanKeBlue, Jinhong Gas, Yoke, BYD Semiconductor, SICC (already held), Hubei Dinglong, Wanye/Kingstone).

## Refusals and no-answers met (do not contact again this wave)
- robots.txt gave no answer (status 0): www.fullhan.com, www.macmicst.com, www.jinhonggroup.com, www.yokechem.com, www.bydmicro.com (guess), www.dl-ink.com (guess), www.wanye.com.cn (guess).
- Timed out after a first answer: www.phytium.com.cn (home answered, then about page and home timed out), www.nucleisys.com (about answered, then contact and the Chinese pages timed out).
- Slip to report: I sent one robots.txt request to www.a-power.com.tw (Advanced Power Electronics, rejected in wave 37 because its robots.txt bars us) before checking the earlier rejections; robots again denied us and no page was requested.
- Slip to report: I read SICC's about and contact pages (www.sicc.cc) before noticing SICC is already held (my first name check matched it, I misread the output). Nothing was written for it.

## Human calls
- Chipone: English name, listing status, scope (see log).
- TanKeBlue (SiC substrates, founded 2006, Beijing; bases in Shenyang, Beijing, Xuzhou, Shenzhen): rejected only because no headcount, listing or funding total was on its own pages (introduce, contact, join and history pages read 12:25-12:30 UTC); a register headcount or a dated article would qualify it.
- Nuclei System Technology (RISC-V IP, 2018, founder Bob Hu): same; notability not shown.

## Not reached
- Phytium, X-Epic, StarFive (script-rendered or timing out); Lisuan, Sietium, UniVista, Hangzhou Lion Microelectronics (domains not known).
- Kosem, Tokyo Cathode Laboratory, Hanwha Semitech, Shih Her, SDI Corporation, Semi Sysco, SK enpulse (earlier no-answers; right domains still needed).
- Fujifilm Electronic Materials (criterion 4; needs a site list); Taiwan Specialty Chemicals (TPEx 4772; domain not known).
- companiesmarketcap.com country pages and SiliconANGLE search for 2024+ chip rounds: not tried this wave (time).
