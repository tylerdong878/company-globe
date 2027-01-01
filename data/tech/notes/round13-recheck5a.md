# Wave 19: tech_recheck5a (first half of wave 18's not-reached list)

## Result
- raw.jsonl: 1 record (Paxos). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 13 lines, none a firm rejection: 8 unsettled (bar not met from sources we could read), 5 not reached.
- No web searches used. Started 07:48 UTC; deadline moved from 08:14 to 08:00 UTC.

## Sources and reliability
- en.wikipedia.org /wiki/ pages for all 14 names (one bulk script, w/w1.py). PayFit, ManoMano, Island, Adevinta, GoStudent: 404 on en.wikipedia.
  Alchemy_(company) is a defunct film distributor (same-name trap).
- paxos.com/blog/paxos-raises-300-million-in-series-d-funding-at-2-4-billion-valuation: the firm's own release (29 April 2021), $2.4bn valuation.
  The URL Wikipedia cites (paxos.com/paxos-raises-...) now 404s; the /blog/ path serves the same text, matching the web.archive.org copy from 2021-04-29.
- paxos.com/about and /contact: robots allow us. The contact page has no office addresses.

## Borderline calls for a human
- Paxos: it's a regulated trust company (Paxos Trust Company; Wikipedia's infobox type is "Limited purpose trust company"), and banks are excluded. I kept it in
  fintech as blockchain infrastructure and a stablecoin issuer, like Circle, but please confirm.
- Paxos funding_usd_bn is null: the release says "more than $500 million" (a floor). Wikipedia says $540m as of April 2021, but I did not read its source.
- Paxos offices (New York HQ, London, Singapore) come from Wikipedia's sentence "based in New York City with offices in London and Singapore". The firm's own
  pages list no offices. The about page names Paxos Digital Singapore (MAS) and Paxos Issuance Europe Oy (Finland FIN-FSA), which are legal entities only.
  All pins are city-centre rows from ../known_pins.tsv.
- Paxos employees is null because no headcount was read.

## Blocked / not usable
- Nothing robots-blocked. The Paxos Series D URL that Wikipedia cites returns 404. No raw pages were saved.

## Not reached / for the next round
- What each unsettled name still needs is in rejected.tsv: MoonPay, ConsenSys and OpenSea need their own funding releases (Wikipedia cites barred sites);
  ActiveCampaign needs its Crain's or VentureBeat source read; JumpCloud needs its 2021 Series F release; StockX needs its 2021 round; Talabat needs a dated headcount or market cap.
- Not touched beyond a Wikipedia 404: PayFit, ManoMano, Island, Adevinta, GoStudent; Alchemy (alchemy.com) not checked.

## Late attempts (07:51-07:52 UTC; deadline moved again, to 07:57)
- ActiveCampaign: the VentureBeat source Wikipedia cites returned 429 (not retried). chicagobusiness.com (Crain's) returned 403.
- JumpCloud: bizjournals.com's robots.txt bars us. jumpcloud.com/press had no valuation, and jumpcloud.com/about is 404. scmagazine.com (2020 $100m round) had no valuation.
- ConsenSys: its Series D release URL redirects to consensys.com and returns 404. web.archive.org CDX returned 503 ("Temporarily Offline"), so retry the archive next round.
- MoonPay: www.moonpay.com/newsroom loads, but no valuation was found on the index page. Its individual posts were not read.
