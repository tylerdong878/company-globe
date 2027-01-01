# Wave 17: tech_recheck3 (likely-qualifying tech names that waves 15-16 didn't reach)

## Result
- raw.jsonl: 4 records (Anaplan, Kaspi.kz, ClickHouse, Harness). check_raw_tech.py: 0 issues.
- rejected.tsv: 9 lines. All are "unsettled" (the bar wasn't met from sources we could read), not firm rejections:
  SolarWinds, McAfee, Medallia, UKG, Talkdesk, Fireblocks, Cockroach Labs, Collibra, Chainguard.
- No web searches used. Deadline moved to 05:31 UTC; started 05:19 UTC.

## Sources and reliability
- en.wikipedia.org /wiki/ pages (infoboxes and body text): used for founding facts, founders and HQ. Good.
- thomabravo.com press release (22 June 2022): Anaplan deal "valued at approximately $10.4 billion". The acquirer's own release; reliable.
- anaplan.com/contact (office list) and /about ("2,000+ expert team members": a floor, so employees left null).
- companiesmarketcap.com/kaspi-kz/marketcap: market cap $17.20bn (December 2026) and "based in Almaty". Same source earlier waves used.
- ir.kaspi.kz: its contacts and history pages sit behind a click-through investor disclaimer. We read only the openly served mission page and did not click through.
- clickhouse.com/company/our-story: Oct 2021 Series B "establishes a $2B valuation". The $6.35bn figure (May 2025) is from Wikipedia, which cites Bloomberg.
- harness.io/company/about-us ("$570M Total funding raised", "1,200+ Employees") and a Harness press-release title ($3.7bn valuation, Series D).

## Borderline calls for a human
- Anaplan: qualifies only through its 2022 take-private by Thoma Bravo ($10.4bn), counted as a "share sale since 2021". parent is null; the owner is in funding_note.
- Kaspi.kz: put in fintech even though lending runs through Kaspi Bank (banks are excluded). It is a super app (payments, marketplace, fintech), like Nubank. Founded 2002, per Wikipedia ("Vyacheslav Kim founded Kaspi" after buying Caspian Bank in 2002). No headcount found.
- ClickHouse: spun out of Yandex in 2021 but is a US company (Delaware, HQ "San Francisco Bay Area"). hq_city is set to San Francisco from Wikipedia ("incorporated in San Francisco"). The firm itself only says "Bay Area", so please confirm. founders is empty because no founder names were read. The Jan 2026 Series D valuation was not read.
- Harness: its site calls it an "AI-native software delivery platform", but its product is CI/CD and devtools, so we kept it in tech. Check against the AI-native rule. The month of the $3.7bn Series D is not in the title we read (it isn't stated in the record).
- Medallia: Wikipedia now names "Investor Group led by Blackstone" as owner. Ownership may have changed in 2025-26; check before adding.

## Blocked / not usable
- databreachtoday.com and financialpost.com: robots.txt bars us. mcafee.com returned 403. channelweb.co.uk returned 403. adventinternational.com release is 404. privateequitywire moved (404).
- No raw pages saved: t.py reads into memory, and only robots files are in dl/robots/.

## For the next round
- SolarWinds: needs a non-barred source for the ~$4.4bn Turn/River deal (2025), e.g. SolarWinds' or Turn/River's own release. Office list is in rejected.tsv.
- McAfee: Permira's or Advent's own release on the 2022 deal value. Talkdesk: 2021 Series D release URL. Fireblocks, Collibra, Cockroach Labs, Chainguard: their own funding posts.
- Still untouched from the earlier list: Sorare, PayFit, ManoMano, Retool, Webflow, Island, Patreon (valuation unread), StockX, Seismic, Illumio,
  JumpCloud, ActiveCampaign, Paxos, MoonPay, ConsenSys, OpenSea, Alchemy, Automattic, Smartsheet, Klook, Talabat, Adevinta, GoStudent,
  Hotmart, Nuvemshop, Picnic, TeamSystem, Tongcheng Travel, Topicus, Wellhub, SonarSource, Avalara, Ellucian, Drata, Axonius, Ankorstore,
  Raisin, Age of Learning, Freshworks.
