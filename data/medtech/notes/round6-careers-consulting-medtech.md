# NOTES: careers_consulting_medtech, wave 73 (2027-01-01)

## Method
- All 127 firms in targets.tsv were visited (whole list reached). Homepages fetched once through tools/t.py; careers, about, history and product links taken from page HTML, then loaded. No web searches.
- careers_* lines: 110 firms. Japanese firms: English homepage -> Japanese homepage link -> recruiting link. Smith & Nephew: via the linked sitemap page. Abbott and NTT DATA: the link sits in the homepage's HTML data, not in an anchor tag.
- Founders and founding years: the firm's own page where it states them, else English Wikipedia (rule in TASK.md). Products: names found on the firm's own pages; each name was matched in the page text.

## Refused or barred
- coforge.com HTTP 403 (careers host); jacobs.com HTTP 202 (jobs page). The Jacobs careers page itself had loaded with 200 just before, but the domain refused, so no line. The founding facts given for both come from Wikipedia only.
- Happiest Minds careers host and Reply's job search: robots.txt. Yuwell, Weigao Blood Purification, B-Soft: robots.txt unreachable. ResMed careers: HTTP 504 twice. medical.jms.cc is down for maintenance until 2027-01-05.

## Open-role counts taken (13)
Ashby: Hinge Health. Lever: Penumbra. Printed on the firm's results page: Stryker, Lyra Health, Demant, GFT, Getinge, WS Audiology, Teleflex, Arjo, CMR Surgical, IBA. Level counts: Roland Berger (see below).

## Borderline, for a human
- Roland Berger: 177 is the sum of the eight per-level counts printed on the page; 177 listed entries confirm it. jobs_early 63 = graduate hires + internships.
- SuccessFactors boards (Arjo, Getinge, GFT, Teleflex, IBA, Demant) can hide roles that are posted only in another language; the ones taken list several countries on page one. Lyra's 443 includes provider roles.
- Counts seen but NOT used: Cognizant 1,692 (page one only US and Canada), Capgemini 1,510 (board linked beside other country boards), LTM 52 ("everywhere else" board), Ottobock 27 (English-locale view), Zimmer Biomet 356 and Siemens Healthineers 947 (only in page data, not printed), Tata Elxsi (country counts only, no total), Mölnlycke (department counts, no total).
- Careers pages with a limited scope: Carl Zeiss Meditec (ZEISS Group site), Olympus (titled Asia Pacific), Philips (North America edition), JMS and Fukuda Denshi (new graduates), AtkinsRéalis students link (Asia), BDO (working at BDO page).
- Philips founders: Wikipedia's text says Gerard and Frederik Philips, its infobox Gerard and Anton. Text used.
- Cognizant, Genpact, Convatec and Cochlear began as units of another company. Tech Mahindra's founder is Wikipedia's infobox only.
- HCLTech: firm page dates itself to 1976, Wikipedia to 1991; founded left out. Netcompany: firm page says 2000, Wikipedia 1999; founding year is not a listed gap.
- Nagarro, Bain, Ottobock, Lyra Health, Science Corporation end in "and others": the source names some founders only.
- Founders from Wikipedia biographies or other-language articles: Wavestone (fr), GFT (de), Embla Medical (article on Ossur, its former name), Transcarent (Glen Tullman's article), Lyra Health (David Ebersman's article).
- AFRY 1895 is the firm's own start date; Pöyry joined in 2019. Birlasoft 1990 is Wikipedia's.
- No founded or founders for firms formed by mergers: WSP, AECOM, Sopra Steria, Mphasis, Sweco, WS Audiology, Lohmann & Rauscher, Carl Zeiss Meditec, Fresenius Medical Care, Tieto, Zimmer Biomet.
- Left out by the checker rule (firm has a parent): founders of Mölnlycke (Gustaf Ferdinand Hennig, Wikipedia) and Bausch + Lomb (John Jacob Bausch, Henry Lomb).
- Japanese founder names seen only in kanji, not romanised by me: JMS, Mani, Nakanishi.
- Service firms' products are the service names on their own menus (RSM, Sopra Steria, Inetum, Sweco, Ankura, Analysis Group, Huron are the most generic).
- Products for Genpact and Booz Allen come from menus; Nipro's single product is from a homepage news item.

## Employees
No exact, dated group headcount was found on the visited pages for firms lacking one (only rounded figures or floors), so none added.

## Not reached
Founders for most medtech firms without a Wikipedia article under the expected title (Penumbra, Glaukos, Insulet, Merit, iRhythm, Hinge Health and others), annual reports for headcounts.
