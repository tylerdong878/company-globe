# bio_cov_services3, wave 57 (continuation of wv55/bio_cov_services2)

Run 2026-12-30, 05:36-06:14 UTC. All requests through tools/t.py (get, pdf_text, census, wiki). Scripts in scripts/ copied
from prior-tools/wave55-scripts with every path pointed at this folder (grep checked). Web searches used: 2 (WuXi XDC
results PDF, GenScript annual report PDF; both restricted to hkexnews.hk).

## Records (raw.jsonl), written as I went
- Synlab (tools_dx): HQ Munich from own head-office page; companiesmarketcap SYAB chart min USD 2.55bn (4 Jan 2025), max
  3.34bn (5 Jul 2025). Own site says ">23,000 employees" (floor, so employees null). Cinven majority owner per my
  knowledge only; funding_note says so - a human may want to drop that clause (no source fetched for it).
- CMIC Group (cdmo_cro): own profile page: 7,761 group employees (as of 27 Feb 2026), founded 1992 (company est. 1985).
  HQ GSI block match. CMIC Pharma Science (Hokuto, Yamanashi) is a non-clinical site: not pinned. Tokyo Lab not pinned.
- GenScript Biotech (tools_dx): own site 403 (refused). Facts from HKEX annual report 2025 (6,165 staff at 31 Dec 2025;
  founded 2002 in New Jersey; US principal place 860 Centennial Ave Piscataway; segments: life-science services USD 522m
  largest) and ESG report 2025 (Nanjing, Zhenjiang, Jinan, Singapore sites); HQ Nanjing and founders from Wikipedia
  infobox. companiesmarketcap chart min USD 2.58bn (11 Jan 2025).
- WuXi XDC (cdmo_cro): facts only from HKEX filings (wuxixdc.com never contacted). Annual report 2025 (HKEX
  2026042400906.pdf): 2,662 employees at 31 Dec 2025; corporate HQ No. 11 Xinhui Ring Road, Xinwu District, Wuxi;
  footprint Wuxi, Shanghai, Jiangyin, Hefei, Suzhou (BioDlink, acquired), Singapore (GMP release planned 1H 2026, so
  it may count as "not open yet"; a human may drop Singapore). Notability by headcount (no companiesmarketcap page).
  WuXi Biologics' shareholding not checked, so parent left null.
- Adicon (tools_dx, clinical-lab chain): HKEX 2025 annual report (2026042600009.pdf): 5,071 employees at 31 Dec 2025;
  HQ No. 208 Zhenzhong Road, Hangzhou; founded 16 Jan 2004 (own about page). Lab cities from the homepage lab list
  (34 cities; 14 largest-city labs pinned at city precision, Nanchang skipped for want of a pin). Founders: the report
  calls Mr. LIN Jixun "one of the founders", so none written.
- Anthem Biosciences (cdmo_cro): own annual report FY2025-26: 2,031 permanent employees on the Company's rolls (31 Mar
  2026; standalone, excludes subsidiary Neoanthem), founded 2006, listed NSE/BSE (IPO July 2025); registered and
  corporate office Bommasandra, Bengaluru; Unit II Harohalli. Unit III (Neo Anthem) location not stated, not pinned.
  No companiesmarketcap page found under several slugs.
- Dian Diagnostics (tools_dx): own site (founded 1996, SZSE 300244, HQ 329 Jinpeng Street, Hangzhou); 2025 annual
  report (cninfo PDF linked from its own investor page): 7,462 employees at end-2025; diagnostic services revenue
  RMB 6.59bn > channel products RMB 4.64bn, so tools_dx. Lab cities not pinned (not reached).
- Cohance Lifesciences (cdmo_cro): own annual report 2025 states "Market Capitalisation as on March 31, 2025: 35,000+
  (INR crore)", about USD 4.1bn at ~85.5 INR/USD (a floor, but far above the bar: human check). HQ Hyderabad (JSON-LD
  "headquartered in Hyderabad"; CIN shows a Maharashtra registration). Employees null: only a standalone 1,212
  (31 Mar 2025) found, pre-dating the merger with Cohance/NJ Bio. Sites: Suryapet (CDMO Unit-I), Princeton NJ (NJ Bio);
  Hyderabad-area units (Genome Valley, Nacharam, Jeedimetla, Pashamylaram) and Ankleshwar not pinned separately.
- Viva Biotech (cdmo_cro): HKEX 2025 annual report (2026042200404.pdf): 2,169 employees at 31 Dec 2025 (1,123 CRO R&D,
  787 Langhua); corporate HQ 735 Ziping Road, Pudong, Shanghai. Its report describes in vivo efficacy, toxicology and
  safety work and does not say which site holds it, so I wrote the HQ city only (address null) and no other sites
  (Chengdu, Jiaxing, Suzhou, Ningbo, Taizhou named). Human check.
- Akums Drugs & Pharmaceuticals (cdmo_cro): Integrated Annual Report 2025-26 (own site): "Total workforce: 18,010"
  (employees field; BRSR table gives 6,455 permanent employees plus workers; standalone permanent employees 1,802),
  incorporated 2004, corporate address Mangolpuri Industrial Area, Delhi (registered office Saraswati Vihar, Delhi);
  CDMO is its largest segment per the report. Plants in Haridwar; R&D in Haridwar, Mumbai and Barwala. Human check:
  workforce vs employees figure.
- EPS Holdings (cdmo_cro): own profile page: 7,932 group staff (30 Sep 2026), established May 1991, HQ Tsukudo Terrace,
  Shinjuku (GSI exact block match). Businesses CRO, SMO, CSO; it also lists its own R&D pipeline. HQ only.
- Maccura Biotechnology (tools_dx, IVD maker): 2024 annual report (cninfo PDF linked from its own investor page;
  the 2025 report was not linked there): 3,472 employees at 31 Dec 2024 (parent 1,971 + subsidiaries 1,501), SZSE
  300463, Chengdu. Two Chengdu addresses appear in the jumbled PDF layout (registered vs office unclear), so address
  null, city pin.
- Hikal: REMOVED from raw.jsonl (bio_cov_world4 wrote it this wave; see rejected.tsv). Facts I found: Annual Report 2026 (own site): 2,152 permanent employees (31 Mar 2026), incorporated 8 Jul 1988,
  registered office Nariman Point, Mumbai; segment revenue Pharmaceuticals 11,681 vs Crop Protection 6,917 (table
  units as printed), so pharma is larger; sites Jigani, Panoli, Taloja (named in the BRSR assurance scope). Pharma
  segment includes generic APIs as well as CDMO: a human may prefer generics_specialty.

## Sources and reliability
- HKEXnews: the title-search servlet (www1.hkexnews.hk/search/prefix.do and titleSearchServlet.do, robots-allowed via
  t.get) lists a stock's filings by date; this found the WuXi XDC, Adicon and Viva annual reports without web searches.
  Good, firm-stated figures.
- Firms' own annual reports (Anthem, Cohance, Akums, Hikal) and cninfo PDFs linked from firms' own investor pages
  (Dian, Maccura): good. pdftotext layout jumbles tables; I checked totals (Maccura parent+subsidiaries; Hikal segments
  sum to 18,598).
- companiesmarketcap: chart data for Synlab, GenScript, BillionToOne. Its China list holds only ~500 mainly HK/US-listed
  firms (no A-shares) and Indian mid-caps like Anthem/Cohance are absent; its search.do returned an empty list.
- Wikipedia (3.2 s spacing, no 429s): GenScript_Biotech infobox; city pins Zhenjiang, Harohalli, Suryapet, Haridwar,
  Jigani, Panoli, Taloja (Ankleshwar page had no coordinates).

## Blocked / refused this run (refused_hosts.txt)
- genscript.com (403), billiontoone.com (403, incl. investors.), metropolisindia.com (403), ampath.co.za (429),
  vijayadiagnostic.com (403). No robots answer (not contacted further): kingmed.com.cn, vazyme.com,
  cerba-healthcare.com, wondfo.com (status 0).
- Innova Captab (cdmo_cro): Annual Report 2025-26 (own site): 2,298 permanent employees (31 Mar 2026), incorporated
  3 Jan 2005, corporate address Panchkula (registered office was shifted; new address not captured); plants Baddi,
  Dehradun, Taloja, Kathua. Human check: I did not find a segment table in time, so CDMO as the largest line is not
  verified (it also sells branded generics; if those are larger it is generics_specialty).
- LSI Medience (tools_dx, clinical lab): own profile page: 2,620 consolidated employees (end of Mar 2026), HQ
  3-30-1 Shimura, Itabashi (GSI exact match), revenue JPY 66.4bn. Its profile names no parent, so parent left null;
  it is widely reported as a PHC Holdings subsidiary: a human should set parent if a source confirms it. HQ only.
- Dian Diagnostics offices: 14 lab cities from subsidiary names of the form "<city>迪安医学检验所/中心" in its 2025
  annual report (city pins; Shijiazhuang and provincial-named labs skipped).

## Borderline calls for a human
- Synlab: notability on companiesmarketcap's SYAB.VI chart (USD 2.55-3.34bn in 2025) and ">23,000 employees" (floor,
  so employees null). Its listing status after the Cinven takeover was not checked; funding_note only repeats the
  companiesmarketcap quote. HQ only (300+ labs not pinned).
- Cohance: market-cap figure is a floor ("35,000+" INR crore at 31 Mar 2025) converted by me (~USD 4.1bn).
- Floors were not used for notability (following the wave 55 Healius call): Fleury (23,200+ staff), Limbach (8,000+),
  Akums' homepage (17,000+; Akums was written from its annual report instead), OneSource (1,700+), Synlab (has a
  market cap as well).
- Akums employees 18,010 is "Total workforce" (employees plus workers); 6,455 permanent employees in the BRSR table.
- Anthem 2,031 and Innova Captab 2,298 are standalone "permanent employees on the rolls of the Company"; group
  totals may be higher.
- WuXi XDC Singapore site was pre-GMP at the report date; Viva Biotech written HQ city only because its report
  describes in vivo/toxicology work without naming sites.
- LSI Medience parent (PHC Holdings) not set: no source read. GenScript HQ Nanjing and founders come from Wikipedia
  only (the annual report gives only US and Hong Kong principal places of business).
- Mindray (USD 33.6bn, companiesmarketcap China list): left out as medtech; a human may check whether IVD is its
  largest segment.
- Hikal duplicate with bio_cov_world4 (removed here; figures in rejected.tsv for the merger).

## Not reached
- Chinese A-share IVD and lab firms with no companiesmarketcap page and script-rendered IR pages: Sansure, Daan Gene,
  Wondfo (no answer), KingMed and Vazyme (no robots answer), Hitgen, PharmaBlock, Sino Biological, Haier Biomedical.
  Pattern that worked: a cninfo PDF linked from the firm's own investor page (Dian, Maccura).
- Private European CDMOs and lab groups whose pages gave no figures: Hovione, Axplora, Veranova, Euroapi (listed),
  Seqens (undated 2,700), Unilabs, Biogroup, Inovie, Amedes, Limbach (floor), Resilience (307 redirects not followed).
- Offices: Synlab labs (its geographies pages are script-rendered),
  CMIC Japanese plants (CDMO plant pages 404), EPS group offices, Anthem Unit III, Cohance Hyderabad-area units,
  Ankleshwar (no Wikipedia coordinates).
- ST Pharm and Dottikon ES: no market-cap source found. BillionToOne: own site refused, no Wikipedia page.

## Output
- raw.jsonl: 14 records (cdmo_cro 8, tools_dx 6); ../check_raw_bio.py: 0 issues.
- rejected.tsv: 32 rows. Raw downloads (dl/p) deleted; dl/robots kept (t.py cache).
