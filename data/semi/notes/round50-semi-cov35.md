# semi_cov35 wave 55: remaining semiconductor leads (continuation of wv52/semi_cov34)

Started 10:09 UTC; wrapped at 10:31 UTC on the coordinator's instruction. Every request went through tools/t.py
(get(), census(), wiki()), called from small scripts in scripts/ (f.py, g.py, gp.py, links.py for pages; fin.py and
fin2.py for FinSMEs REST titles; sa_ind.py for stockanalysis industry lists; geo.py/geo2.py for the US Census
geocoder; w_*.py to write records). All script paths point at this folder (checked). Page-text extracts in
work/pg.jsonl; the one saved HTML page (dl/sa_semis.html) was deleted. Web searches: 2 of 2 used (one combined search
for Kosem/Tokyo Cathode/Hanwha Semitech/Semi Sysco/SK enpulse found nothing; one for Hanwha Semitech's domain).
Background processes: one Bash-tool background job (links.py on www.komico.com, wrapped in `timeout 60`) was still
running at wrap-up; it finished (exit 0, no links printed) at 10:30 UTC. No other processes.

## Sources and reliability
- Firms' own sites (contact, about, company-profile pages): reliable for addresses, founding years, products.
- stockanalysis.com company profiles and US industry lists: used for listings (exchange and ticker), founding year
  and websites, and to find unheld listed names. Its employee figures carry no date, so they were not used.
- FinSMEs WordPress REST titles (wp-json, titles only; article pages are barred): used only to find chip rounds.
- PR Newswire (Mueon release): reliable for the funding figure and HQ statement.
- US Census geocoder: street-and-number matches for Guerrilla RF, AXT and TSE's Sunnyvale office. Mueon's Hillsboro
  address did not match on any benchmark (city pin). Other pins: ../known_pins.tsv; Weihai from en Wikipedia.

## Records written (raw.jsonl, 6)
- Mueon (fabless, Hillsboro OR). Criterion 3: own news page and PR Newswire (15 Oct 2026): USD 65m Series A,
  "bringing capital raised to over $80M". funding_usd_bn left null (floor wording); funding_note states it.
  HUMAN CHECKS: (1) HQ: the release says "Headquartered in Portland, Oregon" while the own contact page gives
  3600 NE Huffman St, Hillsboro, OR 97124; I used Hillsboro. (2) Category fabless chosen for 3D compute+memory
  modules ("a semiconductor systems company"). Founders left empty: only Wilfred Gomes is named, as "co-founder".
- Duksan Hi-Metal (materials, Ulsan). Earlier waves left it out only for the old USD 1bn market-cap task bar; under
  the schema it qualifies on criterion 1 (KOSDAQ 077360, solder balls for chip packaging). Own Korean overview and
  contact pages (dshm.co.kr): founded May 1999, HQ 66 Muryong 1-ro, Buk-gu, Ulsan; sales office in Hwaseong
  (The First Tower 1). A Shanghai office appears on the contact page inside what looks like commented-out HTML, so
  I left it out. The site now brands the firm "DS HiMetal" (kept as an alias). stockanalysis gives 229 employees
  (undated; not used).
- Guerrilla RF (fabless, Greensboro NC). Nasdaq GUER (stockanalysis; own home page news "Uplisting to The Nasdaq
  Stock Market"). Founded 2013 (own about page "since our inception in 2013"). Founder: Ryan Pratt ("Founder & CEO"
  on the home page).
- AXT (materials, Fremont CA). Nasdaq AXTI; InP, GaAs and Ge substrates. Founded 1986 (stockanalysis "incorporated
  in 1986"). Only the HQ is listed: its China crystal-growth and wafer plants are not named on the pages read.
  Founders empty (Morris Young is named "Co-Founder" only).
- Inter Action (equipment, Yokohama). TSE Prime 7725; own company profile: established 25 June 1992, founder Hideo
  Kiji, 123 employees (group, end of May 2026), Kumamoto office in Koshi. HUMAN CHECK: main business is its "IoT
  related" segment (light sources and pupil lens modules for image-sensor testing); I took that as semiconductor test
  equipment but did not read a segment split.
- TSE Co. (equipment, Cheonan). KOSDAQ 131290 (stockanalysis). Own about page: founded 1994, HQ 189 Gunsu 1-gil,
  Jiksan-eup, Cheonan; own offices in Sunnyvale (TSEWorks), Suzhou (TSEChina), Weihai and Zhubei. Left out: the
  Malaysia "TSE SE Asia" address (a house in a housing estate) and every listed "local representative" (agents).
  "1,100+ employees" is a floor, so employees stay null. Group companies (MegTouch, TigerElec, MegaElec, GM TEST)
  are not added.

## Refusals and no-answers met
- sparkmicro.com: HTTP 202 on the first request (now in refused_hosts.txt).
- robots.txt gave no answer (status 0): hanwhasemitech.com, www.hanwhasemitech.com, www.hanwhasemitech.co.kr,
  www.skenpulse.com, skenpulse.com, www.skenpulse.co.kr, www.semisysco.com, www.semisysco.co.kr, www.kosem.co.kr,
  www.kosem.com (most are guesses and may simply not exist).
- businesswire.com is barred (Mojo Vision's releases live there).

## Not reached
- Komico (KoMiCo Ltd., KOSDAQ 183300; semiconductor equipment-part cleaning and coating; HQ Anseong per
  stockanalysis, founded 1996; website komico.com): a strong lead; its own pages were not read before wrap-up.
- Other Korean listed leads found unheld: Point Engineering, CoAsia (main business may be distribution), Hanyang
  Digitech; Japanese: Techno Quartz, Nippon Pillar Packing (segment check needed).
- Tokyo Cathode Laboratory, Kosem, Semi Sysco, SK enpulse: domains still unknown. Hanwha Semitech: robots no answer.
- Fujifilm Electronic Materials: Fujifilm's US semiconductor-materials page lists no sites or unit HQ; not resolved.
- FinSMEs leads below the bar or unresolved: GSME (USD 35m Series B; no total or headcount found on its about page),
  IceMOS, TYLsemi, EPG (held in known_ai), Rigaku (listed; semiconductor share of sales not checked).
- stockanalysis lists cover US listings only; non-US exchange lists were not walked.
