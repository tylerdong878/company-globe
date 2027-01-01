# Wave 29: tech_recheck14 (continuing wave 28's tech_recheck13)

## Result
- raw.jsonl: 3 records (PayFit, Ellucian, ActiveCampaign); check_raw_tech.py: 0 issues.
- rejected.tsv: 2 lines: Talabat (unsettled: meets the 5,000-employee bar, HQ city not confirmed), Picnic (out by project decision).
- 2 of 4 web searches used (ActiveCampaign Series C release; Talabat annual report). Started 07:49 UTC, deadline 07:59 UTC.

## Sources and reliability
- fr.wikipedia.org/wiki/PayFit (200): founded 14 Sep 2015, founders Firmin Zocchetto, Ghislain de Fontenay, Florian Fournier, HQ Paris; Jan 2022 EUR 254m round at EUR 1.82bn valuation; July 2026: about 700 staff, 22,000 client firms in France, Spain, UK. en.wikipedia.org/wiki/PayFit is 404.
- ellucian.com/about-us (robots allows): HQ Reston VA; Rochester NY, Malvern PA, San Jose CA; formed 2012 by the Datatel/SunGard Higher Education merger; '~3700+ Employees', '~3000 Higher ed customers'; Blackstone and Vista invested 2021. en.wikipedia.org/wiki/Ellucian and /Ellucian_(company) both answered 404 to our fetcher.
- ActiveCampaign: its own release on prnewswire.com (21 Apr 2021): valuation 'in excess of $3 billion', 'total financing raised to date to $360 million'. activecampaign.com/about: founded 2003 by Jason VandeBoom, HQ Chicago, '800+ global team members'. en.wikipedia.org/wiki/ActiveCampaign: offices Dublin, Florianopolis, Krakow, Heredia (its valuation ref is TechCrunch, not used).
- ir.talabat.com 2025 annual report PDF (parsed with pdftotext, deleted): 7,821 employees at 31 Dec 2025; DFM listing 10 Dec 2024.

## Borderline calls for a human
- PayFit: valuation EUR 1.82bn (about USD 2.0-2.1bn at Jan 2022 rates) is at the edge of the USD 2bn bar; written per the project decision. Only the Paris HQ office (no page read gave other office cities). employees 700 (July 2026, Wikipedia text).
- Ellucian: founded 2012 (the merger), founders empty (merger; Datatel dates to 1968). employees 3700 from '~3700+' on its own page. No valuation on a page read; written per the project decision. Malvern PA left out: no known_pins.tsv row and no time to read its Wikipedia page. tags erp, education.
- ActiveCampaign: employees null ('800+' on its own site is a floor; Wikipedia's '1000 (2022)' is older). funding_usd_bn 0.36 is the April 2021 stated total, not current. Florianopolis and Krakow left out (no known_pins.tsv row found under those spellings). tags marketing_automation, crm (not checked against a tag list).
- Talabat: needs the head-office city; then a record can be written from the sources above (category consumer_internet, parent Delivery Hero).

## Not reached
- Talabat record (HQ), Ellucian/ActiveCampaign extra offices (Malvern PA, Florianopolis, Krakow). UKG and McAfee left alone.
- Scripts: w1.py-w4.py (fetch via tools/t.py), wr1.py-wr2.py (write records). dl/ holds only robots files.
