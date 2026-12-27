# ai_cov74, wave 49 (2026-12-26, 10:59-11:22 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- raw.jsonl: 2 records (Gradient AI, Fetcherr). `python -I ../check_raw_ai.py raw.jsonl` gives 0 issues.
- rejected.tsv: 11 rows plus the header: Ujet, Pantheon AI, Vizit, boon AI, Revv, Finally, Range, Refact.ai, CreateAI,
  Datasaur, West Lake Xinchen.
- Web searches: 2 of 2 used. The first was on Fetcherr's total and found only aggregator totals, none of them used.
  The second was for a list of Q4 2024 AI rounds; it found nothing usable.
- No barred hosts, archives or keys used. No background processes started. Raw downloads were parsed in memory; the
  few saved HTML pages (vcbacked) were deleted after parsing. Robots files are in dl/robots.
- Scripts in work/: f.py is the wave-48 fetcher with the wave-49 held firms added to its never list. Its robots fetch
  now follows redirects by hand and checks each hop against the never list and refusal memory. Also: cand.py, grab.py,
  multi.py, sweep.py (FinSMEs WP REST date sweep), screen.py and chk.py (checks against known and rejected lists),
  wpsweep.py and vc.py. Extracts are sw_ai.tsv (1,909 FinSMEs Q4 2024 "AI" posts), big*.tsv and vc_rows.tsv.

## Refusals met
- phocuswire.com: 403. It is in work/refused.txt; don't contact it again.
- skift.com: robots.txt denies article pages.
- www.startuphub.ai: robots.txt denies /ai-news/.
- betakit.com: robots.txt denies the WP REST.
- nocamels.com and www.xinchenai.com: robots.txt gave no answer (status 0), so I stayed away.
- tech.eu WP REST and www.geektime.com WP REST: 404. These are not refusals.

## Sources and reliability
- Gradient AI: all from its own site, read 2026-12-26.
  - who-we-are: founded 2012.
  - leadership-team: "Stan Smith, Founder & CEO".
  - contact: One Marina Park Drive, Suite 305, Boston.
  - Press release, 2024-07-30: $56.1M Series C led by Centana Growth Partners. No total is stated.
  - Greenhouse board, linked from its careers page: 2 Boston and 3 Remote postings.
  - The Census geocoder only matched "1 MARINE PARK DR" (Current and ACS2026) or "1 PARK DR" (Census2020), never Marina
    Park Drive, so the office is pinned at Boston city level (known_pins Boston/MA).
- Fetcherr:
  - fetcherr.io/about JSON-LD: founded 2019; co-founders Roy Cohen (CEO), Uri Yerushalmi (Chief AI) and Robby Nissan
    (CSO); "7 offices across 3 countries".
  - /contact JSON-LD: HQ address Ha-Gavish St 4, Netanya.
  - /career: street addresses for all 7 offices.
  - The $42M Series C (2025-09) is in its blog and the ACCESS Newswire release.
  - The $90M round is from Geektime (geektime.co.il, 2024-06-28). Its H1 2024 roundup article lists "Fetcherr's flight
    system brought it $90 million". That one line, plus the Series C, is the basis for the bar, which needs USD 50m+ in
    total with a round since 2023.
  - Miami and Chicago addresses were matched street-and-number by the Census geocoder. Netanya's pin is from its English
    Wikipedia page. The other cities use known_pins rows with matching regions.
- FinSMEs WP REST: round size, date and "X-based" only. I swept the Q4 2024 search "AI" in full (20 pages) and also
  searched "artificial intelligence", "generative", "machine learning" and "robotics". Every USD 50m+ title was
  already in known_*.tsv or a prior rejected file, or was not AI-native.
- epoch.ai/data/all_ai_models.csv (allowed, read once per script): companies with models since 2023 are almost all
  already known. Only Datasaur and West Lake Xinchen were left, and both are in rejected.tsv.

## Borderline calls for a human
- Fetcherr: the $90M figure rests on a single list line in a Geektime roundup. Skift's article is robots-denied. Its
  /career page also lists several on-site Atlanta postings, but Atlanta is not among its 7 offices, so I left it out.
  Geektime's 2026 ranking puts it among startups "with more than 100 employees"; that is a floor, so employees stays
  null.
- Gradient AI: insurance underwriting AI. I wrote it as applied_ai because its product is predictive models. The scope
  is borderline, as earlier waves noted.
- Datasaur: Epoch credits it only as a co-author organisation on EleutherAI's Pythia, a thin basis for criterion 1.
- West Lake Xinchen meets the Epoch bar but its site gave no robots answer. CreateAI (formerly TuSimple) is a
  generative AI pivot with no Epoch credit and no round.

## Not reached
- PayZen, Genmo, Akur8, Fortell and IntelePeer: held for a human, not touched.
- I only read Ujet, Pantheon AI, boon AI and Revv through FinSMEs REST excerpts, not their own sites. Their rejections
  rest on the bar or on scope.
- Q4 2024: there was no bulk allowed source beyond FinSMEs. vcbacked.co shows only the top 25 rounds a month, and its
  AI directory is sorted by most recent round. Rounds that FinSMEs did not cover (if any) were not found.
