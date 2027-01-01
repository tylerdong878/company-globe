# aero_cov26 (wave 41) notes

Run 16:01-16:09 UTC. I stopped early when the coordinator called wrap-up. Every page went through work/lib.py, a copy of wave 40's
wrapper around tools/t.py (robots-aware, UA company-globe-research/0.1). It keeps a per-host refusal memory (work/refused.json)
plus the BRIEF's barred-host list, and checks both before each request. I narrowed the bot-check test to short pages (<400 words).
Web searches used: 2 of 2 (Amca Series C; Helibras headcount). Wikipedia requests: 7 (en Helibras, ja 日本飛行機, es Urovesa,
en Itajubá, en Yamato, Kanagawa, en Santiago de Compostela), each at least 3.2 s apart, with no 429s. No background processes.
dl/ holds only the robots cache: no raw pages were saved.

## Records (raw.jsonl, 4; check_raw_aero.py: 0 issues)
- Prodrone (Nagoya, JP): prodrone.com/en/company gives "Established January 15, 2015", "Founder Masakazu Kono", "Employees 75",
  and the HQ/R&D centre at 1-115 Nakahira, Tempaku-ku, Nagoya. Other offices: Nagoya Airport (Toyoyama), Tokyo (Shimbashi).
  Pins are city centres from known_pins (the addresses are given in English only, so no GSI match). I left out the Fukushima
  Robot Test Field research centre (Minamisoma) because it is a test field.
- Amca (El Segundo, US): amca.com/news/series-c (Dec 2026): $960M Series C led by a16z, "LA headquarters and across all
  factories", "CEO and Co-Founder, Jai Malik", "funding to over $1.3 billion since its founding two years ago". amca.com/careers
  shows El Segundo. The Ashby board (api.ashbyhq.com, slug amca) carries the same role titles as the careers page: 29 postings
  in El Segundo, 4 in Corona CA, 2 at a Washington, D.C. office. Category propulsion_systems (parts re-engineering and
  manufacturing sold to others, like Hadrian). Also used: en.wowtale.net article (2026-12-10).
- Nippi Corporation (Yokohama, JP): nippi.co.jp company overview: head office and Yokohama plant at 横浜市金沢区昭和町3175 (GSI match on
  3175番地, precision address); Atsugi plant at 大和市草柳2丁目28 (city pin, Yamato from en Wikipedia); 創業 1934-10-11, 設立 1949-05-02;
  100% owned by Kawasaki Heavy Industries. Employees null (see below).
- Helibras (Itajubá, BR): en Wikipedia gives founded 1978, HQ Itajubá and parent Airbus Helicopters. Employees 580 comes from
  vivereperigoso.com.br (2026-12-01), a blog post quoting G1: "mantém 580 empregos diretos". The Itajubá pin is from en Wikipedia.

## For a human to check
- Amca: funding_usd_bn left null because "over $1.3 billion" is a floor and includes about $300M of debt. founded left null
  because the only source says "two years ago" (about 2024). Earlier waves rejected Amca twice as a holding vehicle. It now
  meets criterion 3 (the $960M round). Category: propulsion_systems or defense_tech?
- Nippi: ja Wikipedia's infobox gives 従業員数 1,104人 with no date or citation, so employees is null and notability rests on that
  undated figure plus the firm's two plants. founded is 1934 (創業), not 1949 (設立, the post-war re-establishment). The Atsugi
  plant sits beside the Atsugi air base: I pinned it at Yamato city centre, not at its street address. Drop it if that is too close.
- Helibras: its 580 headcount comes second-hand through a blog quoting G1, so confidence is medium. en Wikipedia's 500 is
  undated. Helibras and Nippi are both subsidiaries written as distinct brands, the same call as PZL Mielec in wave 40.
- GKN Aerospace Norway AS (brreg 943771030, Kirkegårdsveien 45, 3616 Kongsberg, 455 employees, registered 2026-12-15) could be
  added as a Kongsberg site of Melrose Industries. I wrote no review line.

## Refusals and blocks met
- www.nippi.co.jp: 403 on /jp/recruit/ (after the overview page had loaded); I sent nothing more.
- www.manufacturingdive.com: 403 on the Amca article.
- apsystems.tech (Advanced Protection Systems): robots.txt bars us.
- www.defesaemfoco.com.br: robots.txt bars us (Helibras article not read).
- es.wikipedia.org: my heuristic flagged it as a bot check, but the page was a full 404 for "Urovesa", so this is probably a false
  positive. I sent no more requests to it.

## Rejected (rejected.tsv, 6)
Advanced Protection Systems (robots), Aspilsan (a battery maker), Urovesa (no headcount), TL-Ultralight (no headcount),
Nordic Unmanned (ASA bankrupt in 2025; the successor reports 17 staff), GKN Aerospace Norway (a GKN site under Melrose).

## Not reached
- Avantel (a script-only site in r6), Asisguard (script-only home page, 358 words, no facts), Sagar Defence (script-only home page, 10 words).
- Norwegian screen: brreg found no entity for Eidsvoll Electronics, Vinghøg or Nordic Air Defence under those names. The next step is
  the firms' own sites for their legal names.
- Urovesa headcount (Spanish register or press). TL-Ultralight headcount.
- The USD 50m+ space and defense-tech funding-round sweep (SpaceNews, Breaking Defense) and the older leads: VMZ Sopot headcount,
  STM headcount, Wingtra founders and year.
