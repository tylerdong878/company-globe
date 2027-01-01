# hqaddr_tech2, wave 23 (started 11:45 UTC, deadline 11:55 UTC)

- Only ~10 minutes were available, so one batch of German/Austrian imprint pages was fetched through tools/t.py (robots obeyed); script work/scan.py.
- Written: HelloFresh (Prinzenstraße 89, 10969 Berlin, from hellofreshgroup.com/en/imprint/), precision "city" because no German geocoder is on the allowed list.
- Failed: SAP (robots disallow), Delivery Hero (403), Contentful and Personio (429), Zalando, Bitpanda and Flix (404 at the guessed imprint URLs; the right URL may differ).
- Not reached: every other non-US target (CN, SE, NL, GB via postcodes.io, FR via IGN, ES via CartoCiudad, CH via geo.admin.ch, CA via NRCan, HK via ALS, IN and others), and the big US firms with no address on their pages (Cisco, HP, Arista, Garmin, Meta, Adobe, Visa, MongoDB, Fortinet, ADP, Akamai, NetApp). Zscaler and Oura skipped (pending human calls).

## Update 11:49 UTC
- After the first batch, a two-hop scan (homepage -> imprint/legal/contact links, work/scan3.py) and guessed legal URLs (work/scan4.py, scan5.py) found addresses for Zalando (legal notice), Bitpanda (legal notice; the page runs "17" and "1020" together), Back Market (mentions légales of Jung SAS), Sage Group (privacy notice postal address) and Lalamove (HK terms and conditions, registered office of Easy Mobile Logistics Hong Kong Limited). Zalando and Bitpanda moved from rejected to written.
- Geocoders: IGN Géoplateforme (Back Market, housenumber match, score 0.98), postcodes.io (Sage, NE28 9EJ centroid), Hong Kong ALS (Lalamove, Innocentre, score 88.75). Zalando, Bitpanda and HelloFresh stay at city precision (no allowed DE/AT geocoder).
- Human check: Sage's address is in North Tyneside (Cobalt Business Park, ~9 km from Newcastle centre) though written as Newcastle upon Tyne. Lalamove's address is its Hong Kong operating company's registered office (Innocentre is an incubator building); check it is the group HQ. Back Market's address is the registered office of Jung SAS.
- Left out: Rapyd's UK contact address is a business centre in Takeley, Essex (not London). Adyen's contact page gives only a PO Box.
- Blocked: robots.txt denies SAP's impressum, CompuGroup Medical's imprint and legal.ubisoft.com; 403 from Delivery Hero, Flink and Clio; 429 from Contentful, Personio and IFS.
- Still not reached: Wise, Temenos, Amadeus, Glovo, Doctolib, Ubisoft, Veepee, Zepz, Blockchain.com, Flix (pages fetched, no address found), the NL, SE, IN, TR, CN and other non-US firms, and the big US firms with no address (Cisco, HP, Arista, Garmin, Meta, Adobe, Visa, MongoDB, Fortinet, ADP, Akamai, NetApp).
- Final batch (11:49 UTC): Temenos about/IR pages say only 'headquartered in Geneva'; Amadeus aviso-legal and investors pages, Doctolib and Glovo about pages gave no street address; owners.wise.com 403. Stopped at 11:50 UTC.
