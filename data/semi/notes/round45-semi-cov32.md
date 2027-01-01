# semi_cov32 wave 50: remaining semiconductor leads (continuation of wv49/semi_cov31)

Started 11:34 UTC. All fetches went through work/r.py (wave 49's wrapper over tools/t.py: robots-aware, per-domain refusal memory in refused.json checked before every request, redirects never followed automatically, each hop checked against BANNED, refusal memory and robots first). Its BANNED list was extended with every wave-50 never-contact host and firm domain in BRIEF.md, the TASK's robots-barred firms, and wave 49's no-answer guesses (tscc.com.tw, kosem.co.kr). UA company-globe-research/0.1. No background processes. work/pg.jsonl holds page-text extracts, work/geo.jsonl geocoder answers. Web searches: 0 used.

## Sources and reliability
- Firms' own sites (about, profile, contact, locations, IR pages): primary source for every record; reliable for their own facts. Some WordPress sites (idealpower.com, ensilica.com) render content only in JS; their public wp-json pages API (robots allowed) gave the page text.
- Geocoders: US Census (street-and-number matches), Japan GSI (block-number matches), postcodes.io (UK postcode centroids). City pins from ../known_pins.tsv or the town's English Wikipedia page (Yusui, Yehud-Monosson, Kfar Saba).

## Log (records written)
- GCT Semiconductor: own home (NYSE: GCTS), corporate page (founded 1998 by Dr. K.H. Lee; "more than 200 employees": a floor, so employees null), contact page (San Jose HQ, Seoul office/R&D, Shanghai sales office; distributors left out).
- Peraso: own about/home ("since its inception in 2008"), contact page (San Jose HQ, Toronto Canadian HQ, Markham office at 50 Minthorn Blvd, Thornhill), IR site (NASDAQ: PRSO).
- Ideal Power: own contact page (5508 Highway 290 West #120, Austin; Census geocoder found no match, so city precision), about-us page via wp-json ("Ideal Power (NASDAQ: IPWR)"). Founded not found. Category fabless is my reading (B-TRAN devices; no source read says whether it owns a fab): HUMAN CHECK. Confidence medium.
- Phenitec Semiconductor: own overview (founded Oct 1968, 694 employees, undated on the page; HQ and Plant 1 in Ibara, Plant 2 in Ibara, Kagoshima Plant in Yusui, Kyoto sales office). Category foundry_osat: its home page leads with foundry services in Japan and also sells own products (SiC); the larger line is not stated: HUMAN CHECK. Kagoshima plant at Yusui town centre (GSI matched only the district). Group company Seibitec not added.
- Seiko NPC: own profile (founded 27 Feb 1975, 193 employees, unlisted, 100% owned by Seiko Group; HQ Taito-ku Tokyo, Nasushiobara site, Kansai sales office Suita, Taiwan office Taipei). All Japanese addresses GSI-matched.
- Kojundo Chemical Laboratory: own outline (創業 Feb 1956, 設立 7 Sep 1962: founded written as 1962, the incorporation year; 230 employees; business: electronic materials first) and offices page (HQ Sakado, Higashimatsuyama and Kawagoe plants). Confidence medium: semiconductor share of its electronic materials not stated.
- Silicon Mitus: own Korean intro page (fabless PMIC company founded 2007 by Dr. 허염, named only in Korean, so founders left empty; "200명이 넘는" analog experts: a floor, so employees null but criterion 2 met) and contact page (Pangyo HQ in Seongnam, Shanghai and Shenzhen sales and support centres; Taipei and Tokyo agencies left out).
- United Semiconductor Japan: own profile (established 1 Dec 2014 as Mie Fujitsu Semiconductor; 1,225 employees at 1 Apr 2026; 100% owned by UMC) and locations page (Yokohama HQ, Mie fab in Kuwana). usjpc.com is its own host; umc.com was not contacted.
- Minebea Power Semiconductor Device: own profile (established 1 Oct 2013, renamed 2 May 2024; 1,102 employees at March 2026). HQ is its registered head office (本店) in Hitachi, Ibaraki (Rinkai Plant). Its "Tokyo head office" is inside MinebeaMitsumi's Tokyo Cross-Tech Garden (the parent's building), so it was NOT added. Plants: Haramachi (Minamisoma), Yamanashi (Chuo). HUMAN CHECK: Hitachi vs Tokyo as HQ.
- Davicom Semiconductor: own Chinese about page (founded 1996 by a UMC networking team and US experts; HQ Hsinchu Science Park; TWSE listing 6 Aug 2007). No street address or headcount found: city precision. Confidence medium.
- NVE Corporation: own company info (founded 1989 by Dr. James M. Daughton), contact page (11409 Valley View Road, Eden Prairie; clean room production), investor FAQ (NASDAQ: NVEC). Category idm (it manufactures in its own facility).
- Japan Semiconductor: own about page (established 1 Apr 2016, registered 1973; 2,100 employees, undated; 100% owned by Toshiba Electronic Devices & Storage), access page (head office at the Iwate site, Kitakami; Oita site; Kawasaki branch office at city precision only, in case it shares a parent building), introduction page (foundry services, process porting, special processes, silicon photonics). Precedent for a held parent: Lapis Semiconductor (Rohm) is held.
- EnSilica: own locations page (HQ Milton Park, Abingdon "Oxford, UK (HQ)"; Bristol, Cambridge, Sheffield, Budapest, Bengaluru, Porto Alegre, Campinas, Munich), about timeline (established 2001; AIM IPO 2022), AIM trading-platform page. Employee counters are JS-filled (0), so no headcount.
- CML Microsystems: own history (founded 1968, "UK's first fabless semiconductor company"), contact page (Langford HQ, Ickleton design services centre, Shepton Mallet systems engineering centre, Winston-Salem NA HQ, Fremont production facility, Singapore APAC HQ), AIM Rule 26 page on cmlmicroplc.com (AIM since 3 Sep 2021; registered office Oval Park, Hatfield Road, Langford).
- Vayyar: own about page (founded 2011; HQ Yehud; offices Haifa, Kfar Saba, Chicago, Tokyo, Stockholm; three named co-founders; counters in the page HTML: "330 +" employees, a floor, and "$300 m" in funding, used as the funding total). The China entity (a JV, per its timeline) was left out. HUMAN CHECK: scope (radar chips plus sensing products) and whether the $300m counter is a reliable total. Confidence medium.
- Nippon Micrometal: own English and Japanese company overviews (established 1987; 70% Nippon Steel Chemical & Material, 30% Matsuda Sangyo; head office and Iruma Factory, Yorii Manufacturing Plant; subsidiaries in the Philippines, Hangzhou and Malaysia named without cities, so not pinned). The domain came from web search 1 of 2. No headcount on either page: written under criterion 4 (a named semiconductor-materials unit of a non-semiconductor group). HUMAN CHECK on notability. Confidence medium.
- Fintek (Feature Integration Technology): own Chinese about page (founded 2002; TPEx listing 3 Nov 2022, code 4951; HQ Zhubei, Taiyuan 2nd St.) and contact page (Hsinchu HQ, Taipei office without a readable address). Zhubei pin from known_pins.
- Shanghai Sinyang Semiconductor Materials: own Chinese home and about pages (founded July 1999 as Shanghai Sinyang Chemical; ChiNext listing 2011, code 300236; HQ No. 3600 Sixian Road, Songjiang, Shanghai; production bases Songjiang and Hefei; a third base in the Shanghai Chemical Industry Park started construction in 2026 and was not added). The employee counter is script-filled. HUMAN CHECK: the English name is built from its own "sinyang" domain and email plus a translation of its Chinese name; no Latin-script company name appears on the pages read. Confidence medium.

## Output (stopped at the coordinator's wrap-up, about 12:01 UTC)
- raw.jsonl: 18 records (check_raw_semi: 0 issues): GCT Semiconductor, Peraso, Ideal Power, Phenitec Semiconductor, Seiko NPC, Kojundo Chemical Laboratory, Silicon Mitus, United Semiconductor Japan, Minebea Power Semiconductor Device, Davicom Semiconductor, NVE Corporation, Japan Semiconductor, EnSilica, CML Microsystems, Vayyar, Nippon Micrometal, Fintek, Shanghai Sinyang Semiconductor Materials.
- rejected.tsv: 26 rows.
- Web searches: 1 of 2 used (Nippon Micrometal's domain). One background command (homepage probe of Phytium, Fullhan, Macmic, X-Epic, task by3vye1r5) was stopped by its ID at the wrap-up; its output was not read or used.

## Refusals met (none of these should be contacted again this wave)
- HTTP 403: merckgroup.com (reached through the redirect from www.unity-sc.com); aionsilicon.com (reached through the redirect from www.sondrel.com).
- HTTP 429: www.4dsmemory.com.
- Empty HTTP 202: www.pliops.com.
- Near-empty HTTP 200 HTML: www.netsol.co.kr.
- robots.txt disallows us: www.silexmicrosystems.com, www.nyquest.com.tw.
- No robots.txt answer (status 0), so stayed away: www.ilitek.com, princeton.com.tw (www.princeton.com.tw looped redirects), www.tpsemico.com, www.sktrichem.com, www.xmos.com, www.pharrowtech.com, www.wavetek.com.tw.
- Wrong or unrelated domain: prema.com now shows a gambling/spam page (not Prema Semiconductor).

## Human calls (summary)
- Ideal Power's category (fabless assumed); Phenitec's category (foundry vs own products); Minebea PSD's HQ (registered head office in Hitachi vs Tokyo office in the parent's building); Vayyar's scope and its $300m counter as a total; Nippon Micrometal's notability under criterion 4 (no headcount); Sinyang's English name; Swissbit (rejected as a storage-product maker, borderline); Canaan (rejected as a mining-machine maker; Ebang is held, so check consistency).
- Undated headcounts from own pages: Phenitec 694, Seiko NPC 193, Kojundo 230, Japan Semiconductor 2,100 (dated ones: USJC 1,225 at 1 Apr 2026, Minebea PSD 1,102 at March 2026).
- Kojundo founded: 1962 (incorporation) written; 創業 was February 1956.

## Not reached
- Phytium (phytium.com.cn), Fullhan Microelectronics (fullhan.com), Macmic Science & Technology (macmicst.com), X-Epic (x-epic.com): probe was stopped at wrap-up; no data used.
- Other unheld Chinese names (not checked): Wanye/Kingstone, BYD Semiconductor (criterion 4), SICC/Tianyue, TanKeBlue, Hangzhou Lion Microelectronics, Hubei Dinglong, Jinhong Gas, Yoke Technology, Nuclei System, UniVista, Lisuan, Sietium, StarFive (its site is script-rendered; no about or contact links in the HTML).
- Kosem, Tokyo Cathode Laboratory, Hanwha Semitech, Shih Her Technologies, SDI Corporation, Semi Sysco, SK enpulse: right domains still needed (earlier guesses gave no answer).
- Fujifilm Electronic Materials (criterion 4): needs a city-level site list. Riber USA and Riber China addresses (a review item for the held Riber record).
- Alpes Lasers, Conemtech, Innatera, Oriole Networks, Dolphin-style small European IP and photonics firms: likely under the bar, not checked.
