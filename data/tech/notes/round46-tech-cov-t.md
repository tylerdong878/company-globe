# Wave 53: tech_cov_t (continuation of wv52/tech_cov_s)

Started about 19:22 UTC, finished about 19:46 UTC (deadline 20:10). No background processes. Web searches used: 2 of 2
(Sky Mavis valuation; Kakao Mobility valuation). Every web request went through tools/t.py's get() (its census,
greenhouse and ashby helpers call get()). refused_hosts.txt was never created: no domain refused us this wave.

## Outcome
- raw.jsonl: 10 records: Duolingo, Doximity, Kakao Mobility, Sky Mavis, Elastic, GitLab, Krafton, MakeMyTrip,
  Paylocity, monday.com. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- review.jsonl: 1 line (Seismic: street pins for its San Diego HQ and Paris office). `python ../check.py review.jsonl
  tech`: 0 issues.
- rejected.tsv: 9 lines. Firm "below the bar" calls: Lyft, Etsy, Freshworks (market cap). Not written for access
  reasons: PB Fintech, OpenText. Held for scope: Amdocs. Still unsettled: Yanolja, Akulaku, CloudWalk.

## How the bar was met
- Bar 1 (listed, USD 10bn+ at a 2025-26 date) from companiesmarketcap.com chart data: Duolingo $24.05bn (17 May
  2025), Doximity $14.79bn (8 Feb 2025), Elastic $12.06bn (1 Mar 2025), GitLab $11.81bn (1 Feb 2025), Krafton
  $12.65bn (24 May 2025), MakeMyTrip $12.95bn (28 Jun 2025), Paylocity $12.13bn (15 Feb 2025), monday.com $15.88bn
  (15 Feb 2025; its slug is monday-dot-com).
  Method: each /<slug>/marketcap/ page embeds its chart series in a script (`data = [{"d": unix time, "m": value}]`,
  weekly points). m / 10 = USD millions. I checked this against each page's visible end-of-year table, for example
  Duolingo's chart gives $8.40bn on 27 Dec 2025 and the table gives $8.39bn for end-2025. Earlier waves read only the
  year-end table, which is why these firms were left unsettled.
- Bar 2 (private, USD 2bn+ since 2021): Kakao Mobility (KED Global, 10 Jun 2021: valued 'at 3.6 trillion won ($3.2
  billion), according to investment banking sources'; KED, 18 Feb 2021: 'around 3 trillion won' at Carlyle's round).
  Sky Mavis (Decrypt, 5 Oct 2021: The Information's $3bn figure is 'a number that Sky Mavis confirmed to Decrypt').

## Borderline calls for a human
- **Chart data as a source.** The companiesmarketcap figures come from the chart series in the page's script, not
  from visible text. If that does not count as "a source that states it", all eight bar-1 records drop.
- monday.com offices: its careers page lists 21 city locations with no headcounts (the counts load by script). I
  kept the first 15 in the page's order (Tel Aviv to Singapore) and left out Paris, Munich, Atlanta, Mexico City,
  Zurich and Amsterdam. Employees left null: Wikipedia gives 3,155, probably from its 20-F.
- **Krafton, MakeMyTrip, Paylocity: own sites not read**, so these are confidence "low". krafton.com refused us in
  an earlier wave. www.makemytrip.com gave no robots.txt answer this wave, so I stayed away, and
  investors.makemytrip.com's robots.txt denies us. www.paylocity.com is on the never-contact list. These records rest
  on en Wikipedia plus the market-cap chart, with an HQ office only. Drop them if "the firm's own website" means a
  page we have read.
- Krafton founded year: the infobox gives 5 Nov 2018 (the holding company). I used 2007, the year Chang Byung-gyu
  founded Bluehole, which Krafton 'was created ... to serve as the parent company for'. Founder: Chang Byung-gyu.
- MakeMyTrip founders: Deep Kalra (infobox 'Founder') and Rajesh Magow (infobox 'Co-founder and Group CEO'). The
  source names no other co-founders.
- Elastic HQ: Amsterdam, per en Wikipedia (Elastic N.V.'s seat). Its own contact page lists San Francisco first,
  but only the Americas tab rendered (the EMEA and Asia tabs load by script). If the operational HQ is preferred,
  switch to San Francisco (that office already has a Census street pin in the record).
- Doximity scope: I classed it consumer_internet/social (a professional network for clinicians). It could also be
  argued as enterprise software, or as digital health, which is out for bio but not stated for tech. Dallas comes
  from 2 Greenhouse postings.
- Duolingo: Tokyo comes from 2 postings. Employees left null: Wikipedia's '≈830 (December 2024)' is approximate and
  probably from the 10-K.
- Kakao Mobility: a subsidiary (60.8% owned by Kakao) that recruits under its own brand. Its careers link on
  kakaomobility.com points to kakaomobility.career.greetinghr.com, which is on our never-contact list, so it was not
  read. The 2021 valuation is the latest one firmly stated: search snippets mention estimates of 5.5-6 trillion won
  in 2025-26 (not used). Founders left empty because it is a spin-off.
- Sky Mavis HQ: I used Ho Chi Minh City. Wikipedia calls it a 'Vietnamese studio' and its Ashby postings say 'This
  role is based in Ho Chi Minh City, Vietnam'. But its site footer names Sky Mavis Pte Ltd, registered in Singapore
  (201913227N). The founders' full names come from Wikipedia (its blog gives first names only). Founded left null.
- GitLab works all-remote. Bengaluru comes from 12 postings labelled 'Bangalore, India'. Its 'Team members 2,500+'
  is a floor, so employees is null.
- Seismic review: the San Diego set_coords moves the pin about 25 km, from downtown to 11455 El Camino Real
  (Carmel Valley). The firm's founders, founded year and other offices were already in the dataset.
- Yanolja: the valuation is now firmly reported (KED, 15 Jul 2021: 'will be crowned the country's newest decacorn,
  or a company valued at over $10 billion'), and the own site names founder Sujin Lee. I didn't write it because no
  source read states Yanolja Co.'s HQ (yanolja.com now redirects to the NOL platform of subsidiary Nol Universe).
- Amdocs clears bar 1 ($10.30bn, 5 Jul 2025), but it sells software and services to telecom carriers. Held for the
  IT-services scope call.

## Sources and reliability
- companiesmarketcap.com: consistent with its own tables. Slugs that worked: duolingo, doximity, elastic, gitlab,
  krafton, makemytrip, paylocity, pb-fintech, opentext, info-edge, amdocs, lyft, etsy, freshworks, monday-dot-com.
  These monday.com guesses answered 404: monday-com, mondaycom, monday, mondaycom-ltd and monday-com-ltd. The search
  page is script-rendered.
- KED Global article pages work. Old /newsView/ URLs answer 301 to a section path on the same host.
- Decrypt, PocketGamer.biz and blog.axieinfinity.com worked.
- en and pt Wikipedia: no 429s at 3 s spacing.
- US Census geocoder and IGN Géoplateforme worked. NRCan's geogratis endpoint now answers 302 to
  www.geolocator.api.geo.ca; I didn't follow it and used city pins for Canada.
- stockanalysis.com gives year-end market caps only.

## Blocked or not contacted
- t.py returned BARRED for kakaomobility.career.greetinghr.com and www.pbfintech.in.
- ROBOTS_DENY: www.yanolja.co, investors.makemytrip.com and www.makemytrip.com/about-us/ (that robots.txt fetch got
  no answer, status 0, so I stayed away from the host).
- No new refusals (no 403, 429, 202 or near-empty pages).

## Not reached / still open
- Yanolja's HQ. Akulaku's valuation (no allowed source; no searches left).
- Headcounts for Insta360, Patreon and Sorare. Own pages read (insta360.com/about, patreon.com/about and /careers,
  sorare.com/careers) state none. Insta360's annual report is a PDF, which t.py's text-only get() can't fetch.
- Elastic's EMEA and Asia offices (script-loaded tab).
- Next ideas: rerun the chart method on other "year-end only" rejects in prior-rejected files. Still open:
  valuations for Tanium, TeamSystem, Raisin, Klook and Hotmart, and the PDFs for Tuya and Hi Sun.

## Files
- scripts/s1.py-s26.py (fetch), wr1.py-wr7.py and wr3b.py (writers; wr3b.py replaced wr3.py's Seismic line, which
  repeated offices the dataset already holds). Fetch extracts are in s1.out-s25.out. No raw downloads are kept.
