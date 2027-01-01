# Wave 20: tech_recheck6b

## Result
- raw.jsonl: 0 records. rejected.tsv: 20 lines (1 fails the bar as read, the rest unsettled). Checker run on raw.jsonl.
- One web search used (Ellucian deal value). Deadline moved to 08:00 UTC; started 07:54, so most names were not reached.

## Sources and reliability
- www.ellucian.com/about (robots allowed, 200): good. Gives '~3700+ Employees', a dated history (Datatel 1968; Ellucian formed in 2012 by the
  Datatel + SunGard Higher Education merger; TPG/Leonard Green 2015; Blackstone + Vista 2021) and its office list: Reston VA (corporate HQ),
  Rochester NY, Malvern PA, San Jose CA.
- hotmart.com/en/about (200): founders, 2011, HQ country Netherlands, 7 countries, '+1900' staff. No valuation.
- talkdesk.com/about-us/ (200): founded 2011 only. topicus.com (200): Toronto HQ and Deventer European HQ with street addresses, TSXV:TOI.
- raisin.com/en-us/about-us/ (200): US-site story only (launched 2012, 11 countries).
- Blocked or missing: drata.com 403, axonius.com 429 (backed off, not retried), 404 at ankorstore.com/about-us, teamsystem.com/en/about-us,
  cockroachlabs.com/company, collibra.com/company.

## Borderline calls for a human
- Ellucian: I built a full record (4 offices with city pins, 3,700 employees, founded 2012, products Banner, Colleague, etc.). I took it out of
  raw.jsonl because it does not clearly pass the bar: 3,700 staff is under 5,000, and the 2021 deal's price was not disclosed. The search
  result gave only Tyton Partners' "reported to be in excess of $5 billion" and an earlier PE Hub report; neither was read. The record is kept at
  s/ellucian-held.jsonl (it passes check_raw_tech) if a human accepts the reported value.
- Hotmart: has no stated valuation and 1,900 staff, so it probably fails the bar unless a 2021+ round valued it at $2bn+.

## Not reached
- Nuvemshop, Picnic, Tongcheng Travel. Wave 17's SolarWinds, McAfee, Medallia, UKG, Fireblocks were not retried.
- Talkdesk's 2021 $10bn Series D release (most likely to qualify: look for it on talkdesk.com's newsroom). Topicus market cap (TSXV; check
  its quarterly reports on topicus.com).
