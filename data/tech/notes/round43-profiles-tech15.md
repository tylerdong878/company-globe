# profiles_tech15, wave 50: notes

## Method
- Started from wave 49's "Not reached" list, then looked for firms in targets.tsv that no earlier wave had tried
  (Duck Creek, Mimecast and Ping Identity had no prior rows).
- tools/g.py is wave 49's wrapper over t.py, copied with the wave-50 never-contact hosts added (mastercard.com,
  inspur.com, ropertech.com, luxshare-ict.com, careers-mambu.icims.com, ...). It keeps a per-base-domain refusal memory
  (dl/refused.json), checks it and robots.txt before every request and every redirect hop, and follows redirects by hand.
  jobs.ashbyhq.com is barred, api.ashbyhq.com is not.
- work/pr.py, wk.py, lt.py (wave 49), plus work/tx.py (fetch one URL, strip tags, print text, regex context or lines)
  and work/wke.py (Wikipedia infobox rows with the citation behind each row).
- Wikipedia: 10 /wiki/ requests (en and zh), 3.5 s apart, no 429. Web searches: 2 of 2. (1) Hundsun founding year:
  only third-party aggregator profiles came back, and they disagreed, so nothing was used. (2) A search limited to
  island.io found Island's own press releases, which were then read.
- No refusals this wave (dl/refused.json was not created).

## Outcome
- review.jsonl: 5 records (checker: 0 issues).
  - products (2): Ping Identity (PingOne, PingFederate, PingAccess, PingID, PingDirectory; from pingidentity.com/llms.txt),
    Mimecast (Mimecast Apex, DMARC Analyzer, Brand Exploit Protect; from mimecast.com/products/* pages).
  - founded (2): Island 2020 (own press releases: "Founded in August 2020"), Tabby 2019 (own newsroom: "Tabby co-founded
    in 2019 by Hosam Arab"; "Since its launch in 2019").
  - founders (1): Advance Intelligence Group ["Dong Shou", "and others"] (advance.ai/about-us: "Dong Shou Co-founder of
    Advance Intelligence Group").
- rejected.tsv: 26 rows plus header (firm and field checked, left out).

## Sources and reliability
- Good: pingidentity.com/llms.txt (the firm's own product index with a one-line description per product);
  mimecast.com /products/mimecast-plans/, /products/dmarc-analyzer/, /products/brand-exploit-protect/ (server-rendered);
  island.io/press/* releases; tabby.ai/en-AE/newsroom/* releases (listed in tabby.ai/sitemap/sitemap-pages-*.xml; the
  older funding releases carry the founding statement, the 2025-26 ones do not); advance.ai/about-us.
- Weak or empty: duckcreek.com (about-us, press boilerplate, Workday posting, modern slavery statement: no year, no
  founders, no headcount); corporate.m3.com/en (no founder statement); checkr.com/products (screening types only);
  catonetworks.com/llms.txt ("Cato SASE Cloud Platform" only as a blog title); drivewealth.com/llms.txt (news only).
- llms.txt 404: mimecast.com, checkr.com, qonto.com, backmarket.com, mambu.com, group.gmo, advance.ai, corporate.m3.com/en.

## For a human
- Mimecast products: the site sells one platform, "Mimecast Apex", with five solutions named by category (AI Security,
  Email & Collaboration Security, Data Protection, Security Behavior Management, Data Governance). DMARC Analyzer and
  Brand Exploit Protect are separate product pages (both sold on their own). Check that this is the list wanted.
- Ping Identity products: "PingOne" is the cloud platform (sold as PingOne for Customers / for Workforce / Advanced
  Identity Cloud); PingOne DaVinci, PingOne Protect, PingAuthorize and PingCentral were left out to stay within 5.
- Advance Intelligence Group founders: only Dong Shou is called a co-founder on a page read. Investors quoted on
  advancegroup.com speak of "Jefferson and his team since Advance Intelligence Group was founded in 2016" (the CEO,
  Jefferson Chen, is often described as co-founder elsewhere, but no page read says so). "and others" was added.
- Tabby founders: our record already has founders; Tabby's own releases say "Founded by CEO Hosam Arab ... and COO
  Daniil Barkalov (ex-Lamoda)". Check that both are in the record.
- Island: one release gives "Founded in August 2020"; that release is about a Forbes list (cited only as Island's own
  page, no Forbes data used).
- Headcounts seen only as floors or without a citation (not written): Mimecast "Employees 2000+", Constellation
  Software "60K+" (home-page counter), HighRadius JSON-LD range 0-4000, Ping Identity en.wikipedia 2,311 (2026, no
  citation), Constellation Software en.wikipedia 64,000 (no date or citation).

## Not reached / still open
- Founded: Hundsun (no own-site or Wikipedia source: en Hundsun, Hundsun_Technologies and zh 恒生电子, 恒生電子,
  恒生电子股份有限公司 all 404; site is script-only), Duck Creek (no year anywhere on its site), Century Huatong (no
  website), Clio (refused).
- Products: Cato Networks, Checkr, Qonto, Pleo, Back Market, Nuvei, Mambu, HighRadius, Creditas, Veepee, DriveWealth,
  Kavak, Lufax, GMO Internet Group (generic or script-built); contract manufacturers (Foxconn, Flex, Jabil, Compal,
  Inventec) and holding companies (Constellation Software, Roper); refused firms; Check Point held.
- Founders: Duck Creek, M3, Manhattan Associates, Fiserv, Corpay, NICE, DATEV, Allegro, PagBank, Hundsun; formations
  and spin-offs with no founder row (Sega Sammy, Edenred, Hexagon, Visma, Lufax, Flutter, Experian, Broadridge,
  Worldline, Dayforce, Cloud Software Group, Ellucian, Adevinta, Nexi, HP Inc.); Retool and Inventec held; refused
  firms (Mastercard, Inspur, LY Corporation, Wistron, Amadeus, Global Payments, IFS).
