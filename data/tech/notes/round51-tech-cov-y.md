# Wave 58: tech_cov_y (continuation of wv57/tech_cov_x)

Started at 06:40 UTC. Stopped at 06:48 UTC, when the coordinator said to wrap up (usage limit). Every web request
went through tools/t.py (get(), wiki(), ashby/greenhouse/lever). I ran no prior-tools script. My scripts are
scripts/pg.py (page and sitemap grep), wk.py and wk2.py (Wikipedia), ab.py (job boards) and wr1-wr2.py (writers).
Their extracts are in s1-s8.out, w1-w3.out and b1.out. All paths point at this folder. I used 2 of 2 web searches
(the StarkWare valuation release and the OPay valuation). I ran one background process (wk.py for the w3 batch,
PID 4394). When told to wrap up I stopped it by PID, and its notification then said it had completed.

## Outcome
- raw.jsonl: 2 records (StarkWare, OPay). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 13 lines plus the header.
- review.jsonl: none.

## Sources and how reliable they were
- StarkWare: the $8bn valuation (May 2022) comes from its own release on PR Newswire ('News provided by StarkWare', 25 May
  2022), and The Block reported the same figure that day. Founders, founding year (2018) and 'Raised $250M in equity'
  are from its media kit. The HQ (Netanya) is from the en Wikipedia infobox. The street address is the contact block
  on its about page.
- OPay: its HQ address ('HQ: Alexander House ... Alausa, Lagos') and Abuja office are in its own footer. The $2bn
  valuation (August 2021) and the founding year (2018) are from Nairametrics (23 Aug 2021), which cites Bloomberg.
- Both records use city pins from ../known_pins.tsv. Israel and Nigeria have no allowed official geocoder.

## Borderline calls for a human
- **StarkWare category:** I chose dev_cloud (blockchain-scaling infrastructure: StarkEx, Starknet, Cairo), as Alchemy has.
  Consensys is fintech in our data, so fintech could also fit. The HQ uses the Wikipedia infobox ('Headquarters
  Netanya'). The firm's own pages give Netanya only as a contact address, and the release's dateline is Tel Aviv.
  The funding total ($250M equity) is from an undated media kit (page last modified 2025-06-16). The kit's 'Team 220'
  and Wikipedia's '190' are undated, so employees is null.
- **OPay:** Nairametrics calls Opera its 'Parent company', but I left parent null: that is a 2021 news phrase, and
  OPay runs as its own firm. The Nairametrics valuation is attributed to Bloomberg. No founders were written (no
  source names them). Egypt operations were not added (not on the pages read).

## Blocked or refused
- techcabal.com and israelhayom.com answered HTTP 403. t.py recorded both in refused_hosts.txt.
- www.qianxin.com robots.txt gave no answer, so I stayed away.
- sourcegraph.com robots.txt disallows ClaudeBot from everything except /docs, /blog and /changelog, so Sourcegraph was
  rejected under the TASK's robots rule.
- www.fintechfutures.com denied the OPay article in robots.txt.

## Not reached
- Aptos Labs: the HQ is settled (Palo Alto, from its own careers page; founders and founding year from Wikipedia).
  It needs an allowed source that states a USD 2bn+ valuation.
- Jeeves: the valuation is now dated (22 March 2022, own press release). It needs a page that calls Miami its
  headquarters.
- Framer: it needs a stated HQ. Framer B.V. is Dutch, but no page says headquarters.
- Supabase, Remote, Chainalysis, Discord and Global-e (its own domain is barred) still lack an HQ or valuation source.
  The w3 Wikipedia batch was stopped before 'Jeeves (fintech)', 'Clip (payments company)' and 'Chainalysis'.
- Mysten Labs, Ava Labs, Chipper Cash, Clip and Qi An Xin: not settled. Details are in rejected.tsv.

## Files
- scripts/ (fetch scripts and .out extracts). No raw downloads are kept, and dl/robots was cleared.
  refused_hosts.txt (techcabal.com, israelhayom.com) is kept.
