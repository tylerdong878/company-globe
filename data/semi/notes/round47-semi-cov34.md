# semi_cov34 wave 52: remaining semiconductor leads (continuation of wv51/semi_cov33)

Started 12:43 UTC (17 minutes before the 13:00 deadline). Every fetch went through tools/t.py's get() (barred list, per-domain refusal memory in refused_hosts.txt, robots.txt per RFC 9309, no redirect following), called from small scripts in work/ (f.py, g.py for pages; cmc.py for the companiesmarketcap list; sa.py for SiliconANGLE). Page-text extracts in work/pg.jsonl. Web searches: 2 of 2 used (Shih Her's domain, SDI's domain). No background processes. Stopped web requests at 12:48 UTC.

## Sources and reliability
- Firms' own sites (about, contact, corporate-profile pages): reliable for their own addresses and descriptions.
- companiesmarketcap.com semiconductor list (pages 1-2; page 3+ is 404): used only to find unheld listed names; robots.txt allowed us.
- US Census geocoder for the one US street address (street-and-number match: 16139 WYANDOTTE ST, VAN NUYS, CA 91406). Other pins are city centres from ../known_pins.tsv.

## Log
- Trio-Tech International (written): about and contact pages (read 12:47 UTC) state corporate headquarters at 16139 Wyandotte Street, Van Nuys, CA; founded 1958; principal executive office and regional HQ in Singapore (Toa Payoh North); offices/facilities in Petaling Jaya, Penang, Perai, Tianjin, Suzhou (two entities, same building), Chongqing, Bangkok. Perai left out (no city pin in known_pins.tsv and no time to take one from Wikipedia). HUMAN CHECKS: (1) category: I chose `equipment` (burn-in systems and boards); its testing services could make it `foundry_osat` if they are the larger segment (segment split not read). (2) Listing: notability rests on criterion 1 (listed, semiconductor back-end as main business). Its site has an Investor Relations section (Live Stock information, SEC filings) and it is on companiesmarketcap's semiconductor list, but no page I read names the exchange, so funding_note is null; a human can add "Listed on NYSE American (TRT)." after checking. (3) Employees not stated on the pages read. (4) Its "industrial electronics" segment includes distribution; the home page calls semiconductor back-end solutions its core.
- Malaysian Pacific Industries / Carsem: HELD for a human (rejected.tsv has the facts). Listed on Bursa Malaysia (3867.KL) as an investment holding company whose subsidiaries do OSAT (Carsem). Carsem's corporate overview says founded 1972 and "nearly 9,000 employees" (dateModified 2026-03-19; the same page says "three factories" while listing five sites, so it is partly stale). Sites: Ipoh M-Site and S-Site, Suzhou, Suzhou SuXiang (production from May 2025), Nonthaburi near Bangkok (acquired 2026). Not written because no page states an HQ; MPI's only corporate address is Level 31, Menara Hong Leong, Kuala Lumpur, the Hong Leong Group's tower (parent's head office). Also: carsem.com/about-us/corporate-overview/ carries injected spam text (replica-watch paragraphs) after its content; the site may be compromised, so treat its text with care. Domains: carsem.com (www redirects to bare), mpind.my (mpind.com is a parked hugedomains page; I did not follow that redirect).
- Forge Nano: rejected on scope (batteries lead its home page).
- Taiwan Specialty Chemicals: already held as "Taiwan Speciality Chemicals".

## Refusals and no-answers met (do not contact again this wave)
- robots.txt gave no answer (status 0): www.sht.com.tw (Shih Her Technologies, the right domain per web search), www.sdi.com.tw (SDI Corporation, right domain; second wave with no answer), www.mpind.com.my (wrong guess for MPI), www.centrotherm.world (guess).
- siliconangle.com: refused with HTTP 403 on my first REST search request (12:45 UTC); t.py now lists it as refused. No further requests sent. SiliconANGLE search for 2024+ chip rounds was therefore not done.
- Slip to report: I fetched www.triotech.com/ three times (two repeats from re-running a script); no harm, but noted.

## Not reached
- Kosem, Tokyo Cathode Laboratory, Hanwha Semitech, Semi Sysco, SK enpulse: right domains still unknown (search budget used on Shih Her and SDI, both of which turned out to give no robots answer).
- Fujifilm Electronic Materials (criterion-4 unit; needs a site list and a stated unit HQ).
- SiliconANGLE 2024+ chip rounds (403). Other news sources for chip rounds of USD 50m+ not tried.
- companiesmarketcap names not assessed: Coherent Corp. (optics/lasers; main business probably not semiconductors), San'an Optoelectronics (LED-led; probably out), centrotherm (no robots answer). All other names on the list's two pages are held or earlier rejections.
- Trio-Tech's Perai site (needs a pin).
