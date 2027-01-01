# Wave 49: tech_cov_p (continuation of wv45/tech_cov_o)

No background processes were started. Web searches used: 2 of 2 (Avalara/Vista deal value; CloudWalk valuation in Portuguese).
Wrap-up was called at about 11:21 UTC. After that I sent no web requests (the Mimecast record was already verified and was written then).

## Outcome
- raw.jsonl: 10 records. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
  Avalara, CloudWalk, Pegasystems, Cloudera, New Relic, Scopely, Instructure, Duck Creek Technologies, Ping Identity, Mimecast.
- rejected.tsv: 3 lines (Axonius, KnowBe4, Jamf; none of these is a firm rejection, all are still unsettled).
- review.jsonl: none.

## How the bar was met
- Bar 2 (valued at USD 2bn or more since 2021), from a take-private or acquisition price stated in the firm's own or a joint press release:
  Avalara ($8.4bn, Vista, Aug 2022), Cloudera ($5.3bn, CD&R and KKR, Jun 2021), New Relic ($6.5bn, Francisco Partners and TPG, Nov 2023),
  Scopely ($4.9bn, Savvy Games Group, Apr/Jul 2023), Instructure ($4.8bn enterprise value, KKR and Dragoneer, 2024), Duck Creek ($2.6bn, Vista, Mar 2023),
  Ping Identity ($2.8bn, Thoma Bravo, Oct 2022), Mimecast ($5.8bn, Permira, May 2022). Earlier waves counted take-privates the same way (Medallia, Anaplan).
- CloudWalk: bar 2 from the Nov 2021 Series C ($2.15bn), with two Brazilian news reports of the announcement (Startupi, Seu Crédito Digital). Not from Reuters.
- Pegasystems: bar 1, companiesmarketcap.com market cap of $10.68bn at the end of 2025.

## Sources and how reliable they were
- Own sites gave most facts: locations pages (Avalara, Pega, Cloudera, Ping, Mimecast), press releases (Cloudera, New Relic, Instructure, Duck Creek, Jamf, KnowBe4), and JSON-LD (Avalara: foundingDate 2004, Durham address).
- PE firms' sites hold the joint deal releases: vistaequitypartners.com (Avalara), thomabravo.com (Ping), permira.com (Mimecast), savvygames.com (Scopely). Good.
- Sitemaps were the quickest way to find old deal releases (cloudera.com, jamf.com, instructure.com, knowbe4.com, duckcreek.com post-sitemap3, thomabravo.com, permira.com).
- companiesmarketcap.com: year-end market caps. Duolingo (end-2024 $14.66bn, end-2025 $8.39bn) and Doximity (end-2024 $10.78bn, end-2025 $8.22bn) show no dated 2025 value of $10bn or more, so I did not write them. Their intra-2025 peaks would need another source.
- en Wikipedia was used only for founders, founded and HQ cross-checks. Every headcount there was left out, because its citation was unchecked or traced to Reuters or a 10-K.
- New Relic offices come from its Greenhouse board (boards-api, slug newrelic). Only cities with 2 or more single-city postings were written (Tokyo 14, San Francisco 3, Hyderabad 2). Bangalore and Barcelona each had one single-city posting plus one multi-city listing, so I left them out.

## Borderline calls for a human
- Avalara HQ: written as Durham, NC. The own JSON-LD organisation address is 512 S Mangum St, Durham, and Dec 2026 release datelines say 'DURHAM, N.C.'. The 2022 Vista releases said 'Headquartered in Seattle', so the HQ has moved since. Employees null: the locations page says '5,300+', a floor, and an older page said 'more than 4,700'. Founders written as ['Scott McFarlane', 'and others'] (the release calls him co-founder). I kept 15 of its 19 offices and left out Monsey NY, Brussels, Huesca and Dubai. Tag 'tax_software' is not in the example list.
- Cloudera HQ: written as San Jose. The own locations page lists San Jose (6220 America Center Dr.) and no Santa Clara office, and the Nov 2026 dateline is San Jose. The Feb 2026 dateline was still Santa Clara and en Wikipedia says Santa Clara. Confidence medium. Szeged (an engineering office) was left out because no pin was found, and the 15-office cap applied.
- CloudWalk: the name is close to CloudWalk Technology (Chinese, in known_ai.tsv), but it is a different firm (Brazilian fintech, cloudwalk.io). funding_usd_bn 0.365 is the 'capital total' stated in Nov 2021, and later equity, if any, is not included. It markets itself heavily around AI, but its main business is InfinitePay payments, so I put it under fintech. Only the São Paulo HQ is written: the jobs page shows one Brasília posting.
- Instructure HQ: the own release says 'remain headquartered in Salt Lake City' and the footer gives 6330 S 3000 E, Salt Lake City UT 84121. en Wikipedia says Cottonwood Heights. Tag 'edtech' is not in the example list.
- Scopely: parent set to Savvy Games Group. Founders, HQ and products come from en Wikipedia; 'Founded in 2011' comes from the own site. Offices: HQ only, because the own about and careers pages are JavaScript-rendered. Confidence medium.
- Duck Creek: founded is null and founders is empty, because neither the own site nor Wikipedia (no article) gave them. Offices are Boston HQ and Sydney (the site footer). Confidence medium.
- Pegasystems: founded 1983 from 'Since 1983, leading organizations have trusted Pega'. Products are the two Blueprint names on its pages, because 'Pega Platform' was not seen on a page I read. Tag 'workflow_automation' is not in the example list.
- Ping Identity and Mimecast: products left empty (no product names quoted from a page I read). Mimecast's 'Boston' office is the Lexington MA address, 'Toronto' is Mississauga and 'Amsterdam' is Hilversum; I wrote the address cities.
- Jamf: its own /about/ says co-founded 'in 2000', while Wikipedia says 2002.

## Blocked or refused (this wave; in refused.txt)
- www.axonius.com: HTTP 429 on /company (as in wave 20). Recorded, not contacted again.
- clearlake.com: HTTP 403 on its sitemap. Recorded.
- Robots bars: www.nasdaq.com /press-release/ (ROBOTS_DENY), www.baincapital.com /sitemap.xml (ROBOTS_DENY), www.cloudera.com /legal/ (ROBOTS_DENY; the rest of cloudera.com is allowed).
- Not usable: www.powerschool.com sitemap.xml and sitemap_index.xml returned no URLs; cloudera.com/contact-us.html and jamf.com/about/locations/ are 404; mimecast.com has no Permira release (I used permira.com instead).

## Not reached / still open
- Gap screen (scripts in screen2.py): many large tech names are in no known_*.tsv and in no rejected file. Unchecked or unsettled ones, roughly biggest first:
  Alteryx ($4.4bn take-private 2024; no release found on alteryx.com, and clearlake.com refuses), PowerSchool ($5.6bn Bain 2024; sitemap empty, Bain robots-denied),
  Envestnet (Bain 2024), KnowBe4 (value not on own release), Jamf (completion unconfirmed), Discord (2021 $15bn valuation, no source read),
  Duolingo and Doximity (need a dated 2025 cap of $10bn or more), Teradata, Euronet, Western Union, WEX (each may clear 5,000+ staff from an own annual report),
  Autohome, Weibo, Vipshop, iQIYI (HKEXnews annual-report headcounts), Telegram, Barracuda, Riot Games, Supercell, Binance/OKX/Bybit (no stated HQ).
  Out-of-scope-looking names I skipped: Japanese electronics groups (Canon, NEC, Hitachi and others), IT-services firms (Samsung SDS, LG CNS) and Informatica (absorbed by Salesforce).
- From the wave-45 list: valuation sources for Yanolja, Kakao Mobility, Karrot, Sky Mavis and Akulaku (no searches left); Insta360's annual-report headcount; Seismic's founded year, founders and offices; Patreon's and Sorare's headcounts.

## Files
- scripts/ws.py: copied from wave 45 with the tools path changed. It fetches without curl's automatic redirects, checks each Location hop against the barred list and refused.txt, and keeps a persistent per-domain refusal file. refused.txt was seeded from the brief's lists, with no bare 'ashbyhq.com' entry.
- scripts/fx.py: fetch plus JSON-LD, text window or link extract. scripts/smap.py: sitemap grep. scripts/gh.py: Greenhouse location counts. scripts/wpin.py: Wikipedia city coordinates (3.5 s spacing).
- scripts/wr1.py to wr10.py: record writers. screen.py and screen2.py: name screens against the known lists.
- w*.out, gh.out and pins.out: fetch extracts. No raw downloads are kept; dl/ holds robots files only.
