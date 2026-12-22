# figures, round 5: notes (2026-12-06)

Output: `review.jsonl`, update records only (one per firm). Every record names its sources and gives the source date
in `reason`. No new firms, so no raw.jsonl or rejected.tsv. Counts are in the final section.

Evidence extracts (short matching sentences only, no saved pages) are in `ext/`: `sa.jsonl` (SiliconANGLE),
`fs.jsonl` (FinSMEs), `betakit.jsonl`, `sites.jsonl` (firm sites), `wiki.jsonl` and `wiki_cites.jsonl` (Wikipedia
infoboxes and their resolved citations), `gleif.jsonl` / `gleif2.jsonl`, `ch.jsonl` / `ch_accounts.jsonl`
(Companies House), `fr.jsonl` (French register), `abr.jsonl` (Australian Business Register), `hk_hits.jsonl`
(HKEX), `yc.jsonl`. Scripts are in `scripts/` (`lib.py` does the robots.txt check per host in code: ClaudeBot,
anthropic-ai, Claude-Web and `*`, crawl-delay honoured, at least 1 s between requests to a host). Downloaded PDFs were
deleted right after pdftotext, and the download folders and robots copies were removed at the end.

## Sources and what they gave

- **SiliconANGLE WP REST search** (255 queries: the 90 targets never covered by earlier rounds, every Chinese target,
  and every target missing a funding total; posts since 2024-06; 5 s delay). It gave the most: totals for Deepgram,
  Qdrant, Gatik, Town, Resolve AI, Applied Compute and Aleph Alpha, founding years for SiMa.ai, Higgsfield, Skild AI,
  Bedrock, Apptronik and Superhuman, and OpenRouter's headcount. As before, many hits were about other firms in
  the same article, so each was matched by hand.
- **FinSMEs WP REST** (crawl-delay 10 honoured; 164 of 226 queries run, see below). Gave
  Baseten's and Nuro's older totals, founding years for Serval and EliseAI, HeyGen's 2024 total and the Waabi
  history.
- **BetaKit WP REST** (Canadian targets): Spellbook's headcount, founding year and total.
- **Firm sites** (88 sites: new targets plus older ones still missing a founding year; home, /about, /about-us,
  /company, /careers and up to four funding posts from the sitemap). It gave Axera, XVERSE, Galaxea, Sanas and Resolve
  AI founding years, and totals for XCENA, Bria and Resolve AI, plus Fireworks' Series C total.
- **GLEIF** (`filter[fulltext]`, matched by name and country): founding years for Generate Biomedicines,
  Telexistence, Neysa (Neysa Networks Pvt Ltd) and Krutrim (Krutrim SI Designs). The aliases in known.tsv confirm the
  last two.
- **UK Companies House**: Tessl AI Ltd (incorporated 2024-02-29, officer Guy Podjarny) and Olix Computing Ltd's
  average employees (13). The accounts of the bigger firms (InstaDeep, Isomorphic Labs, PolyAI) are scanned-image
  PDFs with no text layer, and the iXBRL view returned HTTP 500, so their headcounts weren't read. OCR would get them.
- **French register** (recherche-entreprises.api.gouv.fr): Genesis AI SAS (2024-12-23, directors Gervet and Zhou) and
  Gradium (2025-07-15, director Zeghidour).
- **Australian Business Register** (abr.business.gov.au, robots allow): Harrison-AI Pty Ltd, ABN active from
  2018-05-18.
- **Wikipedia**: 84 infoboxes found. Only two employee cells cite a usable dated source: Mercor 400 (60 Minutes, CBS,
  2026-10-04) and Invisible ~350 (Bloomberg 2025-09-16). No founded cell for a target that needs one has a citation.
- **HKEXnews**: SiliconFlow filed an Application Proof on 2026-06-30. It states 100 full-time employees at
  2025-12-31 (we already hold 100) and incorporation on 2023-08-29. No lifetime funding total was found by pattern, so
  only the funding note was updated.
- **yc-oss** (all.json, updated 2026-12-06): no target missing employees has a YC profile. Scale AI's YC team size is
  500 against our 1,000, and Moonvalley's 95 against our 100; neither was changed.
- **Web searches: 3 of 10.** Databricks and Glean totals (only aggregators and debt-inclusive figures) and
  Perplexity headcount (only tracker estimates). None were used.

## Blocked or skipped

- **fortune.com WP REST now returns HTTP 403** to us (it worked in round 3). I stopped that job after three requests.
- Barred and previously refusing hosts were skipped by the site script (reflection.ai, insilico.com, upstage.ai,
  humansand.ai, simile.ai, odyssey.ml, generalintuition.com, perplexity.ai, gamma.app, midjourney.com, and others
  listed in `scripts/sites.py`).
- appier.com about pages return 404; Recursion Pharmaceuticals and Kodiak AI have no en.wikipedia page under those
  titles.

## Decisions for a human

- **Legora:** SiliconANGLE (2026-10-21) says the Series E 'brings total funding to a staggering $866 million across
  eight rounds'. That is smaller than its Series D ($600m with extension) plus Series E ($550m), so I didn't set it.
  The note lists the rounds instead.
- **Aleph Alpha:** set 0.126 from SiliconANGLE (2026-09-16), 'has raised about $126 million in venture funding'. This
  conflicts with the 2023 'more than $500m' Series B headline. The same article reports that Cohere and Aleph Alpha
  agreed to merge (reported $20bn deal), so check its status too.
- **Applied Compute:** Palo Alto Networks agreed to buy it for $4.5bn (SiliconANGLE, 2026-11-18). When the deal closes,
  set `parent` and null the funding (0.5 for now).
- **Olix:** 13 employees is the average over its first period (2024-03-22 to 2025-08-31), before its $220m and $312m
  rounds. It is a register figure under the rules, but probably far below today.
- **Neysa:** GLEIF incorporation 2022-12-16, so founded 2022. Press usually says 2023.
- **Genesis AI:** the French SAS has NAF 70.10Z (head-office activities). No earlier entity was found, but a US
  entity could be older.
- **'More than / roughly X' recorded as X**, as in earlier rounds: Spellbook ($80m), Resolve AI ($190m, and 125+
  employees), Applied Compute ($500m), Gatik (roughly $500m).
- **'Nearly' totals kept as notes only:** Apptronik (nearly $1bn), Galaxea (nearly RMB 5bn).
- **Stale totals kept as notes only:** Fireworks ($327m before its $1.5bn round), Baseten ($585m before its $1.5bn
  Series F), Nuro ($2.2bn as of 2025-04), HeyGen ($74m, 2024-06), Bedrock ($350m+, 2026-02, before its $600m Series
  C). Rogo's 'more than $165m' (FinSMEs 2026-01) predates its Series D; FuriosaAI's $246m (2025-07) predates its
  $620m Series D.
- **Ubie:** FinSMEs (2025-06-26) says cumulative funding 'has reached over $125M', but our note cites ubie.life at
  ¥10.98bn (about $70m). Not resolved, not set.
- **Qdrant founding year:** GLEIF's Qdrant Solutions GmbH was created 2011-11-05, which looks like a reused shelf
  company (Qdrant launched in 2021). Not used.
- **Nebius founding year:** GLEIF has Nebius Group N.V. created 2004-06-09 (the old Yandex N.V.) and Nebius B.V.
  2010-12-22. Still a human call.
- **Heidi Health:** ABR shows HEIDI HEALTH TRADING PTY LTD active from 2021-04-28, but Heidi grew out of an earlier
  company (its careers page says the CEO started building clinical AI in 2019). Not used.
- **Not used as headcount** (estimates, ranges, stale or second-hand from barred sites):
  - Wikipedia cells citing Revelio Labs: DeepSeek 396 (2026), Shield AI 1,500 (2026-03).
  - G42 25,000 (2024): cites Reuters Breakingviews.
  - Sakana AI 20 (2024-09, Bloomberg): far below today's size.
  - Uncited Wikipedia cells: Microsoft AI 10,000, Reflection AI 320, SSI 50, Multiverse 480, Nebius 1,371,
    Rebellions 224, H Company 90, Owkin 250, Cerebras 708, Qodo 100, Uniphore 869, Contextual AI 95, Nscale ~1,000.
  - EliseAI 'over 150' (FinSMEs 2024-08), Deep Genomics 'roughly 100' (undated homepage), LangChain (only a plan to
    reach 850), Xaira (the 'about 100' line is about Project Prometheus).
- **Newer figures for fields we already fill** (not changed, since the task was gaps): Legora 'more than 1,000
  employees' (SiliconANGLE and FinSMEs, 2026-10-21/22; we hold 900); Etched 'team of 400+' (etched.com); Positron
  '100+ employees' (positron.ai/about).

## Not reached

- FinSMEs: I stopped the job after 164 of 226 queries to stay within budget. The last ~60 targets in targets.tsv order
  (mostly small firms) weren't searched there.
- Most divisions (ByteDance Seed, Qwen, Tencent Hunyuan, Google Research and the rest) have no public headcount.
- Chinese private firms: no register access. Founding years for Galbot, LimX (its about page gives a January founding
  but my extract lost the year), Robotera, ShengShu, Infinigence, Zhuiyi, HiDream, Lingxin, SoundAI, OrionStar,
  PharMolix, EFFYIC, West Lake Xinchen and Xiaoduo are still open.
- Big US totals (OpenAI, Databricks, Scale AI, Glean, Harvey, Figure, Perplexity, Thinking Machines) are still open: no
  source states a lifetime equity total.

## Counts

42 update records (one per firm) in `review.jsonl`:
- `employees`: 6 (Mercor, Invisible Technologies, Olix, Spellbook, Resolve AI, OpenRouter)
- `founded`: 24
- `funding_usd_bn` totals: 10 (Deepgram, Qdrant, Aleph Alpha, Gatik, Spellbook, Applied Compute, Resolve AI, Town,
  Bria, XCENA)
- `funding_note`: 20 in all, 10 of them without a new total (round facts, stale totals, filing, cleaned wording)

Budget: about 92 tool calls and 3 of 10 web searches. I checked every funding_note I wrote for wording meant for us.
