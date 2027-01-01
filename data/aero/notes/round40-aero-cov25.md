# aero_cov25 (wave 40) notes

Run 07:56-08:05 UTC; stopped early on the coordinator's wrap-up call. Every page went through work/lib.py, which wraps tools/t.py
(robots-aware, UA company-globe-research/0.1) and adds a per-host refusal memory (work/refused.json) plus the BRIEF's
barred-host list, checked before each request. Web searches used: 0. Wikipedia: 6 requests (en PZL-Świdnik, PZL Mielec, Mielec,
Alicante, Alestis Aerospace; pl PZL-Świdnik; tr STM), each at least 3.2 s apart, with no 429s. dl/ holds only the robots cache.

## Records (raw.jsonl, 3), with sources
- Embention (Alicante, ES): embention.com home ("listed on Euronext Growth Paris under the ticker ALUAV"), about-us (history:
  "2007 Foundation of Embention"; David Benavente "founded Embention in 2007"; offices in Spain, US and UAE), visit-us (HQ,
  R&D and production in Atalayas industrial park, Alicante). Headcount "over 180 people" is a floor, so employees null.
  Alicante: CartoCiudad matched only portal 11, not 16, for C. del Chelín 16, so I used the city pin from en Wikipedia Alicante.
  Los Angeles: US Census match for 609 S Santa Fe Ave. Abu Dhabi: city pin from known_pins (no street address on the page).
- PZL Mielec (Mielec, PL): en Wikipedia infobox: founded 1939, 1,600 employees (2021, citing the firm's company-profile page),
  parent Sikorsky (2007-) and Lockheed Martin (2015-). City pin from en Wikipedia Mielec. Confidence medium (Wikipedia only).
- KP Labs (Gliwice, PL): kplabs.space JSON-LD numberOfEmployees 85, foundingDate 2016, products Antelope, Leopard, Lion;
  about page "Founded in 2016"; footer "R&D Office Bojkowska 37J 44-100 Gliwice" (city pin from known_pins).

## For a human to check
- PZL Mielec is a Lockheed Martin subsidiary: written because it still trades as a distinct brand (schema rule). Merge into
  Lockheed Martin instead if you prefer.
- Embention category propulsion_systems (avionics sold to others, as with earlier avionics firms). Its about page says it
  debuted on Euronext Access Paris in 2022; the home page says Euronext Growth Paris now, which I used.
- KP Labs: the Gliwice address is labelled "R&D Office"; the registered seat may differ.
- work/refused.json flagged en.wikipedia.org and tr.wikipedia.org as "botcheck" after 404 pages (Alestis Aerospace, STM). That
  is probably my keyword heuristic firing on the 404 page text, not a real bot check; I sent no more requests to either.

## Wingtra (held; founders and year still open)
- wingtra.com/about-us/ is 404; wingtra.com/company/ gives "125+ employees" (floor) and HQ Wingtra AG, Giesshübelstrasse 40,
  8045 Zurich, but no founding year or founders. No review line written.

## Refusals and blocks met
- www.satrevolution.com: robots.txt gave no answer: stayed away (rejected).
- No 403/429/430/empty-202 from any host this run. The brreg (data.brreg.no) screen was started and then stopped on the wrap-up
  call before it printed anything; treat it as not run.

## Rejected (rejected.tsv, 5)
SatRevolution (no robots answer), AERTEC (engineering/consultancy), RETIA (CSG member, no stated headcount), PZL-Świdnik (no
headcount on en/pl Wikipedia; Leonardo unit), Alestis Aerospace (script shell site, no headcount).

## Not reached
- Angel Wings (no domain found), OMA's Cascina site (OMA itself was rejected in wave 39, so the site has no record to attach to).
- brreg screen of Norwegian defence suppliers: Nordic Unmanned, Eidsvoll Electronics, Vinghøg, Nordic Air Defence, Safran
  Sensing Technologies Norway, GKN Aerospace Norway (query started, stopped before output).
- STM (Turkey) headcount: tr Wikipedia "STM_(şirket)" is 404; still no stated headcount.
- Other leads screened but not fetched: Nippi Corporation (ja Wikipedia 日本飛行機), Helibras (en Wikipedia), Urovesa
  (urovesa.com), Advanced Protection Systems (Poland), Prodrone, Avantel (script-only site in r6), Aspilsan, Asisguard,
  TL-Ultralight, Sagar Defence.
- Not reached from the older lists: VMZ Sopot headcount, the space/defense-tech USD 50m+ round sweep (SpaceNews, Breaking Defense).
