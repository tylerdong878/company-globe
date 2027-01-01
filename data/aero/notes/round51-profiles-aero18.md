# profiles_aero18, wave 51: notes

Started 12:18 UTC on 2026-12-27 (deadline 12:40, about 22 minutes). Fetches go through tools/t.py (barred_hosts.txt
check, no redirect following, RFC 9309 robots). Wikipedia /wiki/ pages read at most one per 3.1 s.

## Processes
- 12:19 UTC: work/fy.py (founded-year sweep for the 16 firms on wave 50's "Not reached" list: Wikipedia infobox plus
  the firm's own /, /about, /about-us, /company pages), timeout 600 wrapper PID 1330, python PID 1333.
- 12:19 UTC: work/fy2.py (own-site founded-year batch, 9 more firms missing founded: Stark, Skyeton, AnySignal, Amca, Applied Aerospace & Defense, Lyntris, Red Cat Holdings, Sidus Space, Volatus Aerospace; no Wikipedia), timeout 480 wrapper PID 1557, python PID 1559. Its records append to work/fy.jsonl (same file as fy.py; one line per firm).
- 12:21 UTC: work/fu.py on work/fu1.tsv (23 follow-up URLs: redirect targets, about/history pages; follows up to 2 redirect hops, each hop checked by t.get), timeout 300 wrapper PID 2424, python PID 2426.
- 12:22-12:25 UTC: short foreground reads (work/yr.py, work/gp.py, work/ex.py) of about/history/investor pages.
- All three background runs had ended on their own by 12:25 (ps showed no fy.py, fy2.py or fu.py). No process left.

- 12:27 UTC: sm2.py had ended on its own (PID 4546 gone). It read sitemaps and 20 press/news/about posts for PDW,
  Amca, constellr, Stark and Lyntris (Aalyria and AnySignal sitemaps had no matching posts; Blue Water's sitemap was
  404); no founding year in any. Red Cat, Sidus Space and Rivet sitemaps (redirected, hop checked) had no about,
  history or funding posts. Lyntris' own pages show it was formed on 11 May 2026 by unifying Accelint and Vitesse
  Systems (held for a human: 2026 as founded, and Tesio as its only named product). No process left.

## Approach
- Started from wave 50's "Not reached" founded-year list (16 firms) plus 9 other targets missing founded. Own
  site / + about paths first, then redirect targets and history pages, then year-in-context greps.
- Then the 9 targets no earlier wave had touched (not named in any prior output, rejected or notes file): AIDC,
  AnySignal, Marine Alutech, AEVEX, Applied Aerospace & Defense, Avioane Craiova, Hoffmann Propeller, Lyntris, MKE.
  Read AnySignal, Marine Alutech, AEVEX, Applied A&D, Hoffmann and Lyntris; nothing usable (category labels only).
  AIDC, Avioane Craiova and MKE are state-born (founders none by rule; MKE is a munitions maker, HQ city only) and
  were not read.

## Sources and reliability
- All three records come from the firms' own pages, quoted in reason with the read date. Reliable.

## Borderline calls for a human
- MD Helicopters founded 1955: the firm's own History page starts its milestones at '1955 Hughes Tool Company
  Aircraft Division Founded' and 'the creation of Hughes Helicopters in 1955'. That is the predecessor; the present
  MD Helicopters entity is much younger (the page gives no date for it). Written as a lineage year, as the dataset
  does for Naval Group, Howmet and others. Drop it if the project wants the current entity's year.
- BlackSky founded 2014: from the firm's post 'AI is in our DNA'. A web search summary said BlackSky's 2016 releases
  call the business 'conceived in 2013' and its former parent Spaceflight Industries dates to 1999; these were not
  fetched or used.
- Lyntris: formed 11 May 2026 from Accelint and Vitesse Systems (own release); founded 2026 not written, and
  Tesio (a supply-chain software tool launched 1 Dec 2026) not written as its only product. A human may decide.
- Applied Aerospace & Defense: 'Spinnaker Deorbit Systems' is the only named product on its site, and only as a
  menu label; no product page was found in time, so nothing written.

## Web searches (2 of 2 used)
- "BlackSky founded in", limited to blacksky.com and ir.blacksky.com: pointed to blacksky.com/ai-is-in-our-dna/
  (fetched: 'founded in 2014', used) and the investor FAQ (fetched; its text loads by script, no year read).
- "XTEND drone company founded in", limited to xtend.me: pointed to xtend.me/ir/ (fetched: '2018 Founded', used).

## Refusals and blocks met (wave 51)
- HTTP 403: www.maris-tech.com (on /). Not contacted again.
- Barred (not contacted): skyeton.com, volatusaerospace.com.
- Scout AI's /about returned 256 characters of text (not counted as a refusal; nothing found there).
- Wikipedia: 12 /wiki/ requests at 3.1 s spacing, no 429. 404 for BlackSky_Technology, XTEND, XTEND_(company),
  Maris-Tech, Aalyria, Constellr, Quickstep_Holdings, Red_Cat_Holdings, Sidus_Space, Stark_Defence,
  Quickstep_(company); infoboxes without a Founded field for MD Helicopters and Beyond Gravity.

## Outcome
- review.jsonl: 3 records (founded: MD Helicopters 1955, XTEND 2018, BlackSky 2014).
- rejected.tsv: 25 rows.

## Not reached
- Founded years still missing: PDW, Allen Control Systems, Maris-Tech (403), NewSpace, Smack, Beyond Gravity,
  Scanway, Stark, Scout AI, Aalyria, Rivet, Quickstep, constellr, Blue Water Autonomy, AnySignal, Amca, Applied A&D,
  Lyntris, Red Cat, Sidus Space (all read without a stated year; next step would be their press releases or
  investor reports, e.g. Red Cat's and Sidus Space's IR sites, and sitemaps for news pages).
- Founders and products for the rest of targets.tsv (mostly big primes and state-born firms already tried in
  earlier waves): not re-tried this wave.
- 12:26 UTC: work/sm2.py (sitemap -> up to 5 press/news/about posts per firm, founding-year grep, 11 firms), timeout 360 wrapper PID 4544, python PID 4546; self-limits to 330 s.
