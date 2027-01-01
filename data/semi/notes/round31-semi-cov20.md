# semi_cov20 wave 35: remaining semiconductor leads

Started 05:48 UTC (deadline first 06:18, extended to 09:55; paused for a usage-limit reset 05:54-09:21). All fetches through tools/t.py (robots-aware, UA company-globe-research/0.1). Scripts in work/ (b.py batch fetcher, f.py, gp.py from wave 34). Web searches used: 2 of 3 (Advanced Energy Q3 2026 results, figures then read from the firm's own IR PDF; PSK Holdings' domain, since www.pskholdings.com is an unrelated Australian mortgage broker).

## raw.jsonl
- **Mirae Corporation** (equipment; semiconductor test handlers). Own pages www.mirae.com/en/page/overview (founded 27 Jan 1983; business areas ATE semiconductor handlers, MAI odd-form inserters, LMT linear motors; HQ Cheonan, Asan plant), /history (founded in Bucheon 1983; listed on the Korea Stock Exchange 1996; NASDAQ listing 1999), /location, /overseas (Suzhou and Bac Ninh subsidiaries), /ate (distributor network, left out). Read 2026-12-21 05:52 UTC. Exchange: the site's disclosure rules cite the "KOSPI Market Disclosure Regulations", so funding_note says KOSPI; no ticker read. Employees null (no figure found; stockanalysis /quote/kosdaq/025560 was 404). native_name null (only English pages read). City pins from known_pins.tsv. Confidence medium: the firm also sells non-chip MAI inserters and linear motors; revenue split not read.

- **Global Standard Technology (GST)** (equipment; fab exhaust-gas scrubbers and chillers). Own pages www.gst-in.com/en/m11.php (milestones: "Founded GST" Oct 2001; "IPO on KOSDAQ" Feb 2006; "Decades of Expertise in the Semiconductor Equipment Market"), /en/m12.php (head office 15-13 Dongtansandan 6-gil, Hwaseong; domestic sites Seongnam (Pangyo), Pyeongtaek training center, Dongtan and Asan CS centers; subsidiaries Pflugerville TX, Xi'an, Wuxi, Hefei, Wuhan, Hsinchu, Singapore, Schlieren, Higashihiroshima), /en/m13.php (affiliates EST and Robocare, left out). Read 2026-12-21 09:23 UTC. Products from the site menu (scrubbers, chillers, liquid cooling). Pins: Pflugerville US Census street match; Schlieren geo.admin.ch street-and-number match (Wiesenstrasse 10a); Higashihiroshima GSI full match (鏡山三丁目13番26号); rest known_pins. Employees null (no figure read); no ticker read.
- **CVD Equipment** (equipment; CVD, PVT and thermal process systems, notably SiC crystal growth). Own page cvdequipment.com/company/about-cvd/ (NASDAQ CVV, founded 1982, HQ Central Islip NY, "EMPLOYEES 59"; page dated 1 Apr 2026; read 09:25 UTC). The global-operations page lists only third-party representatives, so HQ only. HQ US Census street match. Confidence medium: it serves SiC power electronics, battery materials, aerospace CMCs and research, not chips alone; in on criterion 2 (59 staff, firm-stated).
- **Advanced Energy** (equipment; power subsystems for chip tools). In by the project decision: its own Q3 2026 earnings release (ir.advancedenergy.com PDF AEIS_2026_Q3_Earnings_Press_Release.pdf, dated 2 Nov 2026; found with 1 web search, read from the firm's IR host) gives net revenue by market: Semiconductor Equipment $322.2m of $696.4m in Q3 and $819.9m of $1,781.5m in the nine months (Data Center Computing $641.9m), so semiconductor equipment is its largest market. About page www.advancedenergy.com/en-us/about/ (16,000 employees, 40 locations, 1981; full location list with addresses; read 09:27 UTC). Founder Doug Schatz from en.wikipedia /wiki/Advanced_Energy ("Founded in 1981 in Fort Collins ... by Doug Schatz"). 16 sites kept (checker cap: 15 plus HQ): HQ, US engineering and manufacturing sites, Cork, Metzingen, the volume plants (Mexicali, Simpang Ampat/Penang, Laem Chabang, Santa Rosa and Rosario in the Philippines, Shenzhen), Singapore, Taipei. Dropped for the cap: Eden Prairie, Geneva OH, Ronkonkoma, Littlehampton, Raunheim, Quezon City, Hong Kong, Seoul, Tokyo, and sales-only offices. Pins: 7 US Census street matches; Ronkonkoma missed (dropped anyway); others known_pins or en.wikipedia city pages.

- **PSK Holdings** (equipment; packaging tools). Own pages www.pskholding.com/aboutpsk/overview.php (PSK Holdings' main business "3D IC Packaging Equipment": plasma surface treatment (descum), reflow, hot DI and plasma sources; PSK Inc., which we hold, makes the wafer-fab tools), /history.php ("Since PSK Group's establishment in 1990"; "Listed on KOSDAQ (1997)"), /global_networks.php (PSKH Korea at 48 Samsung-1ro 4-gil, Hwaseong; PSKH manufacturing center, Pyeongtaek; SEMIgear, Round Rock TX), /producttech/products_overview.php (ECOLITE series). Read 2026-12-21 09:33 UTC. Founded 1990 is the group's founding year (PSK Holdings is, I believe, the original 1990 company renamed after the 2019 split, but no page read says so): **human check**. Only PSKH-labelled sites kept; the network page's other offices are not marked PSK or PSKH. Round Rock US Census street match; Korean pins known_pins. Employees null; ticker not read on a firm page.

## rejected.tsv (see file for facts and URLs)
- Qorvo: acquired by Skyworks (closed Oct 2026 per en.wikipedia; qorvo.com bot check, ir.qorvo.com 403).
- Plasma-Therm, Evatec, Trymax: no headcount, listing or funding total on their own pages.
- Pfeiffer Vacuum: HELD (Busch Group brand; vacuum pumps; semi share not read).
- inTEST: site 403. Shinkawa: robots.txt got no answer (stayed away).
- Ushio: out by the project decision (FY to Mar 2026 Visual Imaging JPY 83.9bn > Industrial Processes 77.1bn; own audited statements PDF).
- Nissan Chemical: out by the project decision (H1 FY2026 Trading 75.2bn, Performance Materials 67.0bn incl. display and inorganic; semis not broken out). Borderline.
- Hirata (diversified integrator), Chroma ATE (diversified test), Mycronic (HELD: PCB assembly plus mask writers; ~2,600 staff), Mitsui High-tec and Kanto Denka Kogyo (segment split not read), Japan Material and Duksan Hi-Metal (robots.txt no answer).
- Jenoptik (diversified photonics), Ebara (IR site 403), Xscape Photonics and xLight (no stated funding total), Akash Systems (robots.txt bars us).

## Items for a human
- Qorvo: en.wikipedia says the Skyworks combination closed in October 2026 and Qorvo operates under the Skyworks name; qorvo.com (Vercel bot check) and ir.qorvo.com (403) could not confirm it. The Skyworks record may need Qorvo's sites (Greensboro, Hillsboro, Richardson and others) as a review.
- Advanced Energy: category set to equipment like MKS, Ichor and UCT; 16,000 employees is an undated about-page figure; founders list has only Doug Schatz (as en.wikipedia states).
- Nissan Chemical: out by a narrow reading (Performance Materials is its largest manufacturing segment but mixes semiconductor, display and inorganic materials; Trading is larger by gross sales).
- CVD Equipment: in on its own "EMPLOYEES 59"; its markets go well beyond chips (SiC crystal growth is the semiconductor part).
- Mirae Corporation: KOSPI inferred from its disclosure rules page; Korean name not read. Also sells MAI inserters and linear motors.
- Pfeiffer Vacuum, Mycronic, Kanto Denka Kogyo: HELD; each needs a revenue split. Mitsui High-tec is out (motor cores JPY 133.9bn vs lead frames 56.7bn, FY to Jan 2024; newest English results on its site).
- Xscape Photonics: likely over USD 50m in total, but no source read states a total.
- PSK Holdings: founded 1990 is the PSK Group founding year; check whether PSK Holdings or PSK Inc. should carry it, and whether our PSK record lists PSKH sites (Pyeongtaek manufacturing center, SEMIgear Round Rock).
- Same-name trap: www.pskholdings.com is an Australian mortgage broker; the chip firm is www.pskholding.com.

## Source reliability / blocks
- Firms' own sites (mirae.com, gst-in.com, cvdequipment.com, advancedenergy.com and its IR PDF, ushio.co.jp PDF, nissanchem.co.jp PDF, plasmatherm.com, evatecnet.com, trymax-semiconductor.com, pfeiffervacuum.com, mycronic.com, chromaate.com, mitsui-high-tec.com, kantodenka.co.jp, jenoptik.com, xlight.com, xscapephotonics.com): high.
- en.wikipedia: medium (Qorvo deal close, AE founder, Pfeiffer basics; city pins).
- Blocked or refusing: qorvo.com (Vercel bot check 429), ir.qorvo.com (403), intest.com (403), ebara.com IR (403). robots.txt no answer (stayed away): shinkawa.com, j-material.jp, duksanhimetal.co.kr. robots.txt bars us: akashsystems.com.
- PDFs read with pdftotext (Ushio, Nissan Chemical, AE); raw PDFs deleted right after; Japanese-font PDFs from kantodenka.co.jp did not decode.

## Not reached (leads for the next wave)
- Segment checks: Pfeiffer Vacuum (Busch Group), Mycronic (division split), Kanto Denka Kogyo, Ebara, Chroma ATE.
- Muehlbauer, Nordson, Canon, Nikon, Trumpf, Thermo Fisher (diversified, likely out); Yamaha Motor's robotics (Shinkawa) unit.
- Startups without a stated funding total or headcount: Xscape Photonics, Lumai, Oxmiq Labs, Corintis, Extropic, Vaire, Finwave, Ubitium, Chipletz, Cornami (not assessed beyond a name check).
- Japan Material, Duksan Hi-Metal and YIK Corp: confirm their domains (robots.txt got no answer on the ones tried).
- Other unheld Korean names from a name sweep, not assessed: AP Systems (likely display equipment), Hanyang Digitech, Kosem; Canon Anelva (Canon unit) for criterion 4.

## Cleanup
- Page-text extracts in work/*.txt and downloaded PDFs deleted after parsing; dl/ holds only robots files; work/ holds only scripts. Finished 09:35 UTC.
