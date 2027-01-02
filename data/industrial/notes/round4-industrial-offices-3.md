# wv74 industrial_offices_3

Started 21:50 UTC. Method: homepage plus up to five location or contact pages linked from it, one thread per firm, all through tools/t.py get(); same-site redirects requested once by hand.

Later sessions (2 January 2027, to 16:25 UTC): sites of subsidiaries and country companies linked from each firm's own pages; imprint, contact and location pages read. Web searches used: 0.

## Result
59 firms, 423 offices in review.jsonl; `python ../check.py review.jsonl industrial` gives 0 issues. Every other target is in rejected.tsv with a reason. Office wording "Read ... January 2027" gives the day each page was read.

## Things that went against the brief
- scripts/r2.py (1 January) had a link filter that was not same-site: t.get asked twitter.com and www.facebook.com for robots.txt only (pages denied). linkedin.com was blocked as barred.
- https://www.bunzl.com/contact/ was typed from a guess, not taken from a link. It gave 404.
- Syngenta country sites, all linked from syngenta.com, were fetched in parallel, so its sister domains (see refused_hosts.txt) each returned one 403. Each got one page request (plus robots.txt) and nothing more; treat all syngenta.* country sites as refused except .ca, .ru and syngenta-us.com.
- cs.py followed dachser.cl to dachser.ar (same firm).

## Judgement calls to check
- Syngenta: five of its 30 or so Russian branches listed. Russian firms are out, but this is a Swiss-based group's office; drop them if Russian offices are unwanted. Novosibirsk had no pin.
- Gates: Japanese offices belong to Gates Unitta Asia, a joint venture with Nitta. Seoul is Gates Unitta Korea and may be a works.
- ESAB: ten offices are Eddyfi Technologies. Quebec City may share a works. Karben, Masate, Dongio, Deer Park, Swansea, Lewistown, Cape Town, Dubai, Perth, Nanaimo and Jundiai left out.
- CRH: addresses come from the CRH Ventures contact page.
- SIASUN: Bang Chalong joint venture left out. Jack Technology: Vi.Be.Mac in Verona and Bergamo left out as likely works.
- Spirax: Watson-Marlow offices. Tokyo (Ukima), Barendrecht, Concord, Cork, Pune and Singapore (TechPlace) may share a store. Stockholm (co-working) and Dubai JAFZA left out; Cali left out as a possible shared office.
- Donaldson Nivelles and Durham are laboratories with offices. Carlisle's former brake unit (now CentroMotion) not used.
- Bane NOR: offices are those of Bane NOR Eiendom; some are beside stations.
- RPM: at the cap. Lysaght Singapore (Benoi Sector) left out as industrial.
- Dachser: only offices in office buildings or labelled "Regional Office"; companies registered at logistics centres left out. Hoersching is labelled Regional Office Austria but is at a logistics site.
- Jungheinrich: country head offices; over the cap Hungary, Latvia, Ukraine, Serbia, Romania. Warehouse units in Brazil, Colombia, Ecuador, Peru left out. Denmark: contact page says Broendby, imprint Horsens. Some sites may share a workshop.
- UltraTech: combined "Regional & Depot Offices" left out; Solapur removed (bad pin). Hangcha and Anhui Heli subsidiaries may share warehouses. Jintian: two addresses in residential blocks left out.
- Fortune Brands: Merchandise Mart is office plus store; Pine Grove is labelled Regional Office, may share a plant. Sacmi: Hanoi, Melville, Cairo and others over the cap.
- BESIX: Wust, Franki, LuxTP, Infra Herten, Port Macquarie, Cairns left out. AD Ports (Noatum): Kolkata hot desk, Atlanta Regus, Algeciras business centre left out; more offices over the cap.
- EMCOR: unit offices in office suites only, from unit sites linked on emcorbuilding.com; at the cap, with dozens more branches. Alexandria VA (Walker Lane) lies just outside the city. Its company directory needs a form post with a token: not used. Sterling: Winter Garden, CEC Montana, Pocatello, Texas Sterling yards, Petillo not added. Eiffage: French agencies load by script.
- Wieland Korea is listed as Anyang but the address is in Goyang (pinned Goyang). Knorr-Bremse's list has no site types. Bodycote offices have no street. Stihl companies may share a warehouse.
- DFDS terminals, warehouses and agents left out; Oslo and Klaipeda are near ports. Heijmans: Heerenveen, Ede, Schiphol left out, several over the cap. Oerlikon over the cap: Bangkok, Johannesburg, Ho Chi Minh City, Stockholm, Nuneaton; Dubai left out.
- Capchem Houston and Riyadh, Axalta Tlalnepantla, Wuppertal and Guarulhos, Clariant Palazzolo, Posti Baltic, and Kiewit yards, mines, nuclear offices and training centres left out. International Seaways' The Woodlands office is its Lightering unit.
- Shengyi's Hong Kong address keeps the building name in Chinese.

## No pin found (not added)
Jungheinrich Rosate (IT) and Hirschthal (CH); BESIX Sharjah; RPM Cinisello Balsamo; UltraTech/FACT Solapur; Stihl Cambiago; Gates Rochester Hills MI; Syngenta Novosibirsk.

## Denied by robots or unreachable
zjgold.chinagoldgroup.com, nonfemet.com, hangyang.com, ronbaymat.com contact pages, heliforklift.com, carlisleit.com, carlisleft.com, eiffage.ca, zetec.com, cfsbrands.com, sanjamar.com, huhtamaki.com.au, donaldson.cn, jp.carlisle.com, en.qdgon.com, gonchemistry.com, en.san-huan.com.cn, syngenta.mn, syngenta.lk, and others in the run logs; bowayalloy.com, senior798.com, oupaigroup.com gave no answer; penoles.com.mx 503; 3treesgroup.com contact page 500.
