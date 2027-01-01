# aero_cov37 (wave 53) notes

Run from 19:22 UTC (by `date -u`). Every web request went through tools/t.py's get() (barred_hosts.txt check, robots.txt
per RFC 9309, no automatic redirects, refusal memory). Scratch scripts are in work/ (w1.py, g.py, raw.py, links.py,
cat.py, coord.py, damen.py, dlinks.py, screen.py, rec_*.py); none saves downloads to disk. No background processes.
Web searches used: 0.

## Progress log
- 19:23 Read BRIEF (incl. wave 53 additions), TASK and prior-notes-wave52; screened the wave 52 "Not reached" leads.
- 19:25 Wikipedia infoboxes and own sites for ShinMaywa, Showa Aircraft Industry, PD AeroSpace, Black Sky Aerospace, Loft
  Dynamics, Hyundai WIA, Nurol Teknoloji, Maskpol; Telespazio Germany screened against earlier rejections. All left out.
- 19:28 Wikipedia category screen (defence/aerospace companies of France, UK, Netherlands, Belgium, Ukraine, Croatia,
  Bulgaria, Greece, Portugal, Singapore, Taiwan, Pakistan, South Africa, UAE; Israel, Austria, Indonesia, Mexico, Hungary,
  Slovakia, Estonia categories are 404).
- 19:31 Written: Damen Shipyards Group.
- 19:36 Written: Innovative Aerosystems (the former Innovative Solutions & Support; its old domain redirects to iascorp.com).
- 19:40 Written: HD Hyundai Heavy Industries (Fincantieri/Hanwha Ocean precedent for shipbuilders with naval lines).
- 19:41 Checked Japan Marine United (own profile and locations pages, ja Wikipedia): no headcount anywhere; rejected.
- 19:44 Written: Krušik and Sloboda Čačak (Serbian state munitions makers; HQ city only per the munitions rule, street
  addresses left out).
- 19:45 Written: Opticoelectron (own site states 650 employees; Prvi Partizan put to rejected as firearms: held).
- 19:48 Written: TiSPACE (Wikipedia 104 staff (2019), own site for the current Miaoli City HQ). Rejected Vantage Group (airport operator), Pulsar Fusion, Turksat and others.
- 19:50 Further category screens (Ukraine/South Africa aerospace, Lithuania, Malaysia, Thailand, Egypt, Saudi Arabia defence)
  and checks of Hartron, Aerosud, Weststar, SME Aerospace, ATSC: all left out. Wrapped up.

## Records
- raw.jsonl: 7 (Damen Shipyards Group, Innovative Aerosystems, HD Hyundai Heavy Industries, Krušik, Sloboda Čačak,
  Opticoelectron, TiSPACE). check_raw_aero.py: 0 issues. Names and aliases screened against every ../known_*.tsv: no hits
  (the alias "IA" was dropped from Innovative Aerosystems because IHI Aerospace already uses it).
- rejected.tsv: 38 rows.
- No review.jsonl.

## Sources and reliability
- damen.com /about, /contact (page JSON holds the visiting address), /companies/naval (own site, high): HQ Avelingen-West 20,
  4202 MS Gorinchem; brothers Jan and Rien Damen opened the first yard in 1927; Royal Schelde (Vlissingen, 1875) joined in
  2000 and builds naval vessels as Damen Naval (SIGMA, F126, ASWF, Combat Support Ship). en Wikipedia (medium): 12,500
  employees (2022), private. Netherlands has no allowed geocoder (PDOK is barred): city pins (Gorinchem from its en
  Wikipedia page, Vlissingen from known_pins.tsv).
- iascorp.com (own site, high; innovative-ss.com 301-redirects there): avionics, all products built in Exton, PA; founder
  Geoffrey S. M. Hedrick, February 1988. presscenter.iascorp.com's public press-release JSON feed (the page's own feed, no
  key): "Innovative Solutions & Support, Inc. d/b/a Innovative Aerosystems (NASDAQ: IA)", dateline Exton, Pa. (2026-12-04).
- hd-hhi.com (own site, high): founding date 23 March 1972, HQ 1000 Bangeojinsunhwan-doro, Dong-gu, Ulsan; naval unit
  (Aegis destroyers, KDDX); domestic contact page gives the Seongnam Global R&D Center; overseas branches page gives nine
  branch addresses. en Wikipedia (medium): 15,000 employees (2025), parent HD KSOE, KRX 329180, founder Chung Ju-yung.
  US Census geocoder (high): 300 Sylvan Ave, Englewood Cliffs and 1400 Broadfield Blvd, Houston matched to street number.
- krusik.rs/en (own site, high): HK "Krušik" a.d., Vladike Nikolaja 59, Valjevo; mortar shells, rockets, guided missiles.
  en Wikipedia (medium, cited to 2018 accounts): 3,025 employees (2018), founded 1939 by Nikola Stanković, 100% state.
- sloboda.co.rs (own site; the home page is mostly a shell but names "SLOBODA AD Cacak, Serbia"); en Wikipedia (medium,
  cited): ammunition, 2,121 employees (2018), founded 1948, 52.1% state.
- opticoel.com home and /contact/ (own site, high): "Opticoelectron Group JSCo has 650 employees", since 1971, address
  industrial park Opticoelectron, 4500 Panagyurishte; product menu is military sights, night vision, thermal imaging.
- tispace.com/en (own site, high): HQ No. 31, Pingdingdong, Miaoli City; HAPITH I and HAPITH V. en Wikipedia (medium):
  104 employees (2019, cited), founded 2016 by Yen-Sen Chen.

## For a human to check
- Damen and HD Hyundai Heavy Industries: largest lines are commercial shipbuilding; written as defense_prime with naval and
  shipbuilding tags following the Fincantieri and Hanwha Ocean precedent in known_aero.tsv. Drop them if shipbuilders
  should qualify only when naval work is the largest line. Damen's yards outside Gorinchem and Vlissingen were not listed
  in readable page data (the companies directory renders client-side), so only two sites are in. Vlissingen rests on the
  naval page saying Royal Schelde started in Vlissingen and still builds naval vessels as Damen Naval.
- HD Hyundai Heavy Industries: its own home page shows "No. of Employees 34,815" (undated, likely including in-house
  subcontractor staff); I used en Wikipedia's 15,000 (2025) instead. Pick one.
- Innovative Aerosystems: no street address on readable pages (the contact page renders client-side), so the HQ is a city
  pin with address null; employees null (no stated figure read). Notable by criterion 1 (Nasdaq-listed avionics maker).
- Krušik and Sloboda Čačak: munitions makers, so HQ city only with street addresses left out; headcounts are 2018 figures
  from Wikipedia's citations of the Serbian business register accounts.
- Opticoelectron: category defense_prime is arguable (it also sells optical components; propulsion_systems would be the
  supplier reading). Tag "optronics" is not in the schema's example list.
- TiSPACE: headcount is from 2019; the current HQ address differs from Wikipedia's Chunan. It builds hybrid rocket motors
  for its own launchers; I treated it as a launch firm (not a defence rocket-motor maker) and kept the address with a city pin.
- Prvi Partizan (small-arms and sporting ammunition) and Rippel Effect went to rejected.tsv as "firearms: held"; a human may
  prefer to treat Prvi Partizan as a munitions maker (HQ city only, 1,596 staff in 2018).
- Japan Marine United and CSBC Corporation, Taiwan are large naval builders that would qualify by the shipbuilder precedent
  but neither their sites nor Wikipedia state a headcount.

## Not reached
- Category leads not checked: Damen's other yards; HJ Shipbuilding & Construction (Busan; construction may be its largest
  line), Jong Shyn Shipbuilding (site redirected, not read), Swiftships and Metal Shark (sites read, no headcount found),
  Eastern Shipbuilding, Vigor, Birdon, Boustead Heavy Industries, Hellenic Shipyards, Fassmer, Abeking & Rasmussen
  (yachts may be largest, as with Lürssen); CTA International (munitions JV), HyPrSpace, ThrustMe, Dark (France); X-RIS
  (Belgium); Mildef International, Destini (Malaysia); Thai Aviation Industries; Arab British Helicopter Company and the
  Egyptian AOI/NAMP factories; Abdallah Al Faris (Saudi); Milan Blagojević - Namenska and other Serbian munitions plants;
  Indian listed defence firms (Solar Industries, NIBE, HBL Engineering, SMPP, Sigma Advanced Systems).
- The two allowed web searches were not used.

## Refusals and blocks met
- No robots.txt answer (status 0, stayed away): www.hit.gov.pk, www.geosat.com.tw, www.lts.com.tw, www.chaiseri.com.
- No 403/429/bot-check refusals met. No barred host contacted.
- 19:51 Zastava Arms seen again (already held for a human as a firearms maker); nothing written. Finished 19:51.
