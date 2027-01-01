# consulting_cov_1, wave 65 (consulting dataset, first round)

Short run (21:30-21:50 UTC). 7 records in raw.jsonl, checker run (hints on Jacobs and AECOM, see below).

## Records
- Accenture: employees 815,000 "as of November 30, 2026" (newsroom.accenture.com/fact-sheet); NYSE/ACN from the same
  page; market cap $168.11bn end-2025 (companiesmarketcap). HQ: Accenture's own ISO 14001 certificate PDF on
  accenture.com lists "Accenture 1 Grand Canal Square HQ, Grand Canal Harbour, Dublin 2" (found with web search 1 of 2).
  Borderline for a human: the HQ statement is a certificate's site list, not an about page. Ireland has no allowed
  geocoder, so a Dublin city pin with the address kept.
- Capgemini: head office 11 rue de Tilsitt, 75017 Paris (capgemini.com/contact-us), geocoded with IGN Géoplateforme
  (housenumber match). "Creation of the Group in 1967" (who-we-are page). Market cap $27.69bn end-2025. No dated
  headcount found, employees null. Products: Capgemini Invent and Capgemini Engineering (branded units on its site).
- Wipro: "Corporate Office Address ... Doddakannelli, Sarjapur Road, Bengaluru" (contact page), city pin. Headcount
  on its site is a floor ("240K+"), so null. Market cap $30.80bn end-2025.
- HCLTech: "HCLTech's Global HQ in Noida" (about page), city pin. Headcount is a floor ("230K+"): null. Market cap
  $50.09bn end-2025. Ticker HCLTECH.NS (NSE) from companiesmarketcap.
- Cognizant: "Our global headquarters in Teaneck, NJ" (careers.cognizant.com/us-en/locations/, found with web search
  2 of 2), Hudson Yards NYC office from the same page. Employees "Approximately 359,900 as of Q3 2026" (its Q3 2026
  corporate factsheet PDF). Nasdaq CTSH from the factsheet. Market cap $27.51bn (companiesmarketcap competitor list
  dated Dec 30, 2026). The code-of-ethics PDF's street address (300 Frank W. Burr Blvd) came only from a search
  snippet, so the HQ is a city pin.
- Jacobs: "Jacobs Global Headquarters 1999 Bryan Street Suite 3500 Dallas, TX 75201" (jacobs.com/contact), US Census
  geocoder street match. Market cap $16.06bn end-2025 (companiesmarketcap, "Jacobs Engineering (J)"). The checker
  hint ("no bar shown") is because no page I read named the exchange, so funding_note says "Publicly listed (ticker J)";
  a human may change it to "Listed on NYSE (J)" with a source. "Nearly 50,000 people" is approximate and undated: null.

- AECOM: "Dallas (Global Headquarters) 13355 Noel Rd #400 Dallas, Texas 75240" (aecom.com/contact-us/), US Census
  street match. Market cap $12.90bn end-2025 (companiesmarketcap). Exchange not read on any page, so funding_note is
  "Publicly listed company" (checker hint); no dated headcount found. aecom.com/about/ redirected to an odd path
  (/talismansaber2017/about/), not followed. Regional offices not reached.

## Sources and reliability
- Firms' own about/contact/fact-sheet pages: reliable. companiesmarketcap.com: dated end-of-year market caps, used
  for bar 1 only (its "based in" lines were not used as HQ statements).
- Refused us this run (in refused_hosts.txt): infosys.com, epam.com, tcs.com, bcg.com, pwc.com (all HTTP 403).
  mckinsey.com robots.txt denies us.

## Not reached (leads for the next round)
- FTI Consulting: "more than 8,200 employees" (fticonsulting.com/about; bar 4 floor) and market cap $5.67bn end-2025;
  no own-site HQ statement found yet (contact-us URL 404).
- WSP Global: market cap $24.65bn end-2025; "Employees worldwide 85,000" undated; HQ statement not found on contact page.
- EY: about page gives "400,000 people" (undated) and Ernst & Young Global Limited (UK); no network revenue or HQ city.
- KPMG: about page names KPMG International Limited (English company); no revenue or HQ city found.
- Bain & Company: about page lists offices (Boston etc.) but no HQ or notability figure found.
- Korn Ferry: market cap $3.44bn end-2025 (below bar 1); needs a dated headcount from its own site.
- Arcadis: market cap $3.59bn end-2025, $4.61bn end-2026 (below bar 1 at those dates); needs a dated headcount.
- Tech Mahindra: market cap $15.69bn end-2025 (companiesmarketcap, TECHM.NS); techmahindra.com/contact-us/ lists
  many Indian offices with street addresses (Pune Hinjawadi, Mumbai Chandivali, Noida SEZ, Kolkata, Mysuru...) but
  labels none as headquarters; needs an HQ statement.
- FTI Consulting /locations page has no HQ label; /locations/washington-dc is 404.
- Not started: Deloitte, BDO, Grant Thornton, Oliver Wyman, Kearney, and the schema's other examples.
- Offices beyond HQ were not added for most records (time); Accenture's ISO certificate PDF lists many sites with
  street addresses and is a good office source.
