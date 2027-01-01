# profiles_semi_s, wave 50 - notes

Started 11:34 UTC (deadline 12:25). Tools: tools/g.py copied from wave 49 (no automatic redirects; each hop checked
against the barred list, whole-domain refusal memory in work/refusals.tsv and robots.txt). Its barred list now also has
every wave-50 never-contact host plus joulwatt.com, ko.wikipedia.org, sanan-e.com, sony-semicon.com, macom.com.
Scripts in scripts/: scan.py (wave-49 scan3.py plus founding-year phrases and product-link texts), wp2.py (wave-49
WordPress scan plus homepage product-link texts, skips firms wave 49 scanned), yr.py (founded-year probe via
sitemap.xml), smap.py (sitemap product URLs), wk.py (Wikipedia infobox reader, 3.3 s spacing), add.py.
Web searches used: 1 of 2 (Kulicke & Soffa founders; it found no founder source).

## Sources (all read 2026-12-27)
- Firms' own sites (primary, reliable): SiEngine about page, GPM group page, TOK English and Japanese history pages.
- Taiwanese governance/about pages (34 firms, the wave-49 "not reached" list): founding years all matched ours; not
  one named a founder. This lead is now used up for Taiwan.
- Wikipedia /wiki/ pages, one request per 3.3 s, no 429s: en AT&S, Everspin, Kokusai Electric, Lynred, Zhaoxin, Hygon,
  de PVA TePla gave infoboxes without founders; Kulicke_and_Soffa, Cohu,_Inc., Riber_(entreprise) (fr),
  Raith_(Unternehmen) (de), Magnachip, Leeno_Industrial, Sumitomo_Bakelite, Daeduck_Electronics, Sunplus answered 404.
  en Tokyo_Ohka_Kogyo returned an unrelated infobox in my parser (IBM's): not used.
- Southchip: the one other web search (Chinese query, limited to southchip.com and zh.wikipedia) returned a summary
  claiming the old about page (southchip.com/about.aspx?TypeId=1...) says the firm was founded at the end of 2015.
  That page gives 7 characters of static text to us, so this could not be checked; own news page
  southchip.com/news/1181 says only that it "began operations in 2016" (自2016年正式运营). Founded not written.

## Records (review.jsonl; checker: 0 issues)
- Founded (2): SiEngine Technology 2018 (own about page), Gallant Precision Machining 1978 (own group page).
- Founders (1): Tokyo Ohka Kogyo, Shigemasa Mukai (own English history page names "the founder, Shigemasa Mukai").

## Borderline calls for a human
- SiEngine: the about page names the company form 湖北芯擎科技股份有限公司 founded 2018 in Wuhan; ours is the same firm.
- GPM: the group page gives 成立年分 1978年; Gallant Micro Machining's page also says GPM was founded in ROC year 67
  (1978), so both agree.
- Southchip founded year (see above): end of 2015 per a search summary, operations from 2016 per its own news page.
- Lynred: its predecessor was founded by Thales, Sagem and CEA-Leti (organisations): no founders written.

## Refusals and problems met (refusal memory: work/refusals.tsv)
- BREACH to report: my product scan (scripts/wp2.py) sent ayarlabs.com a robots.txt request and one homepage request
  (answered HTTP 403). Ayar Labs is on the wave-40 never-contact list as a firm name; my copied barred list and
  name filter did not include it. I stopped the scan, added ayarlabs.com plus the other firm-name entries I could
  map to hosts (Akash Systems, Fractile, Quantum Motion, Low Noise Factory, Celestial AI, Bright Machines, E&R
  Engineering, Project Eleven, Unimicron, Mico Ceramics, Tempus) to g.py and to the scan's name filter, then resumed
  it. No data from Ayar Labs was used.
- New refusals this wave (none contacted again): www.allring-tech.com.tw (bot check), www.teraprobe.com (HTTP 403 on
  its WordPress API), www.alcormicro.com (no answer), www.actions-semi.com (no answer), www.v-test.com.cn (no answer),
  www.tekscend.com (near-empty page), navitassemi.com (1.1 KB shell on every URL, treated as a refusal to be safe).
- Robots.txt stops (no request beyond robots): weltrend.com.tw (HTTP 500), niko-sem.com, neosem.com,
  sapien-semicon.com, focaltech-systems.com, auros.co.kr, enplas.co.jp (no answer), richwave.com.tw, fatc.com.tw,
  hftc.com.cn, gritek.com, china-core.com (disallow).
- Up to four of my scans ran at once, each on a different list of hosts (no host was in two lists at the same time).
- Same-name trap: en.wikipedia Novatek is the Russian gas producer, not Novatek Microelectronics (nothing used).

## Scans run and what they gave (logs in work/)
- Governance/about scan (gA, gB: the 34 Taiwanese firms wave 49 did not reach): founding years matched ours (Raydium
  2003, PSI 1997, Fitipower 1995, Hermes 2004, GMT 1996, Grand Process 1993, MOSPEC 1987, ITE 1996, Generalplus 2004);
  no founder anywhere. IntelliEPI names its leader only in Chinese.
- Founding-year checks (gC, y1): SiEngine and GPM found; Southchip, Walton (script-loaded pages), Raith, Corintis,
  Axiado, Stathera, Sapien (robots no answer), Velaura AI not found.
- WordPress product scan (wp2.py): about 60 more firms read (Sanken through Velaura AI, the rest of the product-gap
  list after wave 49's 40). None had a usable product post type; homepage product menus give categories or part
  numbers only. That lead is now used up.
- Own-site founder scans of firms never tried before (gD, gE, gF, gG; 40 firms incl. Japanese English history
  pages): one founder (TOK).
- Third Wikipedia batch (18 en titles of founder-gap firms never looked up): Yangtze Memory, Unimicron, Hana Micron,
  Hua Hong infoboxes have no founder; the other 14 titles answered 404. No 429s in any Wikipedia batch.
- Headcount scan (hc.py, 50 of 143 firms with no employee figure, 3ALogics through Kulicke & Soffa): no stated
  headcount found; stopped at 11:56 to finish on time.

## Wrap-up
All my background processes finished or were stopped by PID (wp2 2322 stopped at the Ayar Labs fix; hc 7685 and
7687 stopped at 11:56; wk3 8396 finished at 11:58). No other process touched. Tool calls: about 65 (over the
~50 budget); finished at 11:59 UTC.

## Not reached
- Headcount scan for the other 93 firms with no employee figure (work/hA.tsv, hB.tsv from Kulicke & Soffa onward).
- Southchip founded year: needs a readable copy of its about page (or its prospectus on its own IR pages).
- Founders for Japanese firms with no English history page read: Stella Chemifa, Takatori (their /en/ paths 404).
- Still open from earlier waves: Etched, EdgeQ, Lumilens, Eridu, Raith, Beneq, Corintis, FMC founded years; ISC,
  Neosem (robots no answer), Exicon, KCTech, Techwing product names (menus give categories only).
