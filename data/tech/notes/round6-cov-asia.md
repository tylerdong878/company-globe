# Wave 12: tech coverage, Asia-Pacific / LatAm / Middle East / Africa (tech_cov_asia)

Stopped early on the coordinator's wrap-up order (usage cap), about 11:17 UTC. **0 records** in `raw.jsonl`
(checker run below); 13 rows in `rejected.tsv`.

## What was done
- Built `work/chk.py`, which checks candidate names against every `../known_*.tsv` (name plus aliases, exact and
  substring match) and `rejected_before.tsv`. I ran it on about 420 hand-picked regional names (`work/cands.txt`,
  `work/cands2.txt`, `work/c3.txt`). Nearly every big regional firm is already held or was rejected in earlier rounds
  (the earlier rejected list has 2,800 rows).
- Read 31 en Wikipedia infoboxes (`work/wk.py`; parsed extract in `out/w1.json`, no raw pages kept). None cleared the
  bar from the infobox alone. The rejections with figures are in `rejected.tsv`.
- Started a companiesmarketcap.com country-ranking sweep (`work/cmc.py`: 27 country pages, rows with $8bn+ checked
  against the lists) as a background task. The wrap-up order arrived before it finished, so it has not been used.
  If it completed, `out/cmc_rows.json` and `out/cmc_new.txt` hold the unseen $8bn+ names: that is the best lead list
  for the next round.

## Sources and reliability
- en.wikipedia.org `/wiki/` pages through `t.get`: robots allowed. These returned 404: Glodon,
  Shanghai_Baosight_Software, Ruijie_Networks, 58.com, JOYY, 360_DigiTech (Qifu), Chargebee, Go1, Coda_Payments,
  Mercado_Bitcoin, Fawry, Kakao_Mobility.
- The Autohome and Dailyhunt pages loaded but my infobox parser got no fields; they need another look.
- I made no web searches and used no geocoder.

## Borderline calls for a human
- Compal, Pegatron and Inventec all clear 5,000 staff on Wikipedia (the figures are undated). I rejected them as
  contract manufacturers, following the earlier rejections of Quanta, Wistron, Foxconn and Accton.
- Urban Company has a USD 2bn+ private valuation from 2021, but it is now listed (NSE, Sept 2025) below USD 10bn. I
  read criterion 2 as applying only to firms that are private now.

## Not reached (leads)
- **OfBusiness** (task lead, $5bn Dec 2021): not reached again. Its own site, ofbusiness.com, is still unread.
- Need sources beyond Wikipedia: Glodon and Baosight (China enterprise software; headcount or market cap from their
  own IR or annual reports), Ruijie Networks (networking gear), 58.com (private, large staff), JOYY (now HQ
  Singapore), Micro-Star International (no headcount in the infobox; check its annual report for 5,000+), TCL
  Electronics and Skyworth (TV/device makers; LG Electronics is held, so they are in scope if headcount is sourced),
  Games24x7 ($2.5bn 2022 valuation reported; needs a non-barred source), Coda Payments ($2.5bn 2022), Go1
  ($2bn 2022, Brisbane), Chargebee ($3.5bn 2022; check whether its HQ is US or India), Tiendanube/Nuvemshop
  ($3.1bn 2021), Mercado Bitcoin ($2.1bn 2021), Plata (Mexico, reported $3.1bn 2025), Kakao Mobility (2021
  valuation), MoMo (Vietnam, $2bn 2022), Qifu Technology, Autohome.
- None of these has been written to `rejected.tsv`, so the next round can take them up.

## Update at wrap-up
The companiesmarketcap sweep finished (only its final display line failed, on a name lookup). `out/cmc_rows.json` holds 1944 ranking rows. `out/cmc_new.txt` lists the 573 names worth USD 8bn or more that are in no known list or earlier rejection. Most are probably banks, industrials or other out-of-scope firms, and none has been screened.
