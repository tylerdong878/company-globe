# NOTES: bio_cov_europe, wave 54 (round 2 of the bio dataset)

## Output
- raw.jsonl: 14 records; `python ../check_raw_bio.py raw.jsonl` gives 0 issues.
- rejected.tsv: 27 rows plus the header.
- Records: Acino, Medac, Merz Group, Idorsia, LFB, Insud Pharma, Ceva Santé Animale, Verdiva Bio, Mesoblast, Alfasigma,
  Lakefront Biotherapeutics (formerly Galapagos), Alvotech, Egis Pharmaceuticals, Vetoquinol.
- Every web request went through tools/t.py (get, pdf_text). Scripts are in scripts/ (probe.py, show.py, cmcmax.py,
  pins.py, wiki.py, pdfgrep.py, b1-b5.py record builders). The copied prior scripts (probe, wiki, addrec) were repointed
  to this folder and this folder's tools/t.py before the first run; `grep wv53 scripts/*.py` finds nothing, and nothing
  was written outside this folder. (I saw two wv53 files modified in the last 30 minutes, wv53/bio_tools_dx/refused_hosts.txt
  and wv53/bio_us_private/work/geo.tsv; their contents hold none of my hosts or cities, so they came from another agent.)
- Web searches: 2 of 3 used (Israeli $200m+ biotech rounds: nothing usable; companiesmarketcap page for Clarity: none).

## Notability: how each record passes
- Market cap (companiesmarketcap.com /marketcap/ chart data, weekly points; the m value x 1e5 = USD, matching the
  page's year-end table): Alvotech USD 4.08bn (11 Jan 2025), Mesoblast 2.70bn (10 Jan 2026), Lakefront/Galapagos 2.48bn
  (4 Oct 2025, slug galapagos-nv), Idorsia 2.16bn (27 Jun 2026). Dermapharm passed (3.12bn, 16 May 2026) and Neuren
  passed (2.11bn, 15 Aug 2026) but were not written (robots bar / refusal; see rejected.tsv).
- Near miss: Immunocore peaks at m=19960, i.e. USD 1.996bn (29 Nov 2025): under the bar, rejected. I had written it and
  removed it before finishing.
- Headcount (firm's own statement): Acino 3,123 (end of 2024, acino.swiss/about counter's data-target), Vetoquinol 2,486
  (2025 key figures, vetoquinol.com), LFB 3,000 (in 2025, groupe-lfb.com home), Egis 4,800 (2025, Hungarian Wikipedia
  infobox). Floors used only for notability, employees left null: Medac "über 2.000 Mitarbeitende" (medac.de),
  Merz "over 2,000 employees" (merz.com history page, "today" in a timeline entry around its centenary: a human may want
  a newer figure), Insud "+10.000 empleados" (insudpharma.com), Ceva "more than 7,000 employees" (ceva.com/about-ceva),
  Alfasigma "employs approximately 4,000 people" (press-release boilerplate; I left employees null because it is
  approximate; a human may prefer 4000).
- Funding: Verdiva Bio, USD 411m Series A (January 2025, its own launch press release PDF). No total is stated, so
  funding_usd_bn is null.

## Calls for a human
- Insud Pharma: HQ city only (Madrid, no street pin, no other offices). I could not confirm from its own pages whether
  the group (Exeltis, Chemo, mAbxience) makes or sells abortion medication, so I applied the abortion-medication rule
  conservatively. Its contact page gives Calle Manuel Pombo Angulo 28, 28050 Madrid, but does not label it HQ.
- Verdiva Bio HQ London: from the datelines of both its PDF press releases ("LONDON AND SAN FRANCISCO") and the UK
  entity name Verdiva Bio Limited. No page says "headquartered". San Francisco is listed as an office for the same reason.
- Alvotech HQ Reykjavík: from its press-release dateline ("REYKJAVIK, ICELAND") and GLEIF (Alvotech Manco ehf.,
  Sæmundargötu 15-19, Reykjavík). The listed parent Alvotech SA is registered in Luxembourg (GLEIF). English Wikipedia's
  "Alvotech" page shows an Alvogen infobox, so I did not use it. alvotech.com pages are JS-rendered; only news pages gave text.
- LFB HQ Puteaux: from GLEIF (headquarters address = legal address, Tour W, 102 Terrasse Boieldieu) and the site's legal
  notice. The production sites are Les Ulis, Lille, Alès and Charlton (Massachusetts). Carvin is logistics, so I left it out.
- Lakefront Biotherapeutics: galapagos.com/glpg.com now points to lakefrontbio.com. The companiesmarketcap chart (still titled
  "Galapagos NV (GLPG)") ends on 5 Sep 2026, possibly a ticker change at the rename. Its funding_note says only "Listed".
- Egis: parent Servier (already held). Its founder is "Balla Sándor" in the Hungarian order the source uses. Facts come
  from Hungarian Wikipedia because the int.egis.health figures are JS counters.
- Mesoblast: mesoblast.com refused us (HTTP 403). The record comes from the English Wikipedia infobox (HQ 55 Collins
  Street, Melbourne; founded 2004; founder Silviu Itescu) plus companiesmarketcap. The article has no lead text, so the
  description is minimal and products are empty (its approved product was not stated in a fetched source).
- Ceva and Vetoquinol: HQ only on purpose. Animal-health production and R&D sites can include animal facilities, and
  the production-site pages were not readable (Vetoquinol's page answered 404).
- Categories: generics_specialty for Acino, Medac, Merz, Insud, Alfasigma, Alvotech (biosimilars), Egis, Ceva and Vetoquinol
  (animal_health). Merz is aesthetics plus neurotoxins and consumer care, treated like Galderma. Biotech for Idorsia, LFB
  (plasma-derived and recombinant proteins plus CDMO), Verdiva, Mesoblast and Lakefront.
- Idorsia's own page says "~500 employees"; I left it null as approximate.

## Blocked / refused this round
- Robots deny: esteve.com, dermapharm.de.
- Refused (in refused_hosts.txt): neurenpharma.com (HTTP 429), mesoblast.com (HTTP 403), fiercebiotech.com (HTTP 403).
- Mundipharma's ESG PDF: the first URL answered 301 to a lower-case path, and pdf_text does not follow redirects, so it
  returned None until I used the lower-case URL.

## Not reached / leads
- Neuren Pharmaceuticals (passes on chart data; own site refused; no English Wikipedia article under "Neuren
  Pharmaceuticals" or "Neuren").
- Dechra (private, EQT): English Wikipedia gives 2,036 employees (2022) but an HQ of Boston, which conflicts with its
  UK base; dechra.com is JS-only. Held.
- Clarity Pharmaceuticals: no companiesmarketcap page found.
- Israeli and Australian biotechs beyond Mesoblast and Neuren: chart data puts Clinuvel, Opthea, Immutep, Imugene, Kamada
  and Compugen under USD 1bn (rejected.tsv); one search found no Israeli drug developer with a qualifying round. Immunai (valued above USD 1bn in 2021) is a lead for the US slice or the AI dataset.
- More offices for Merz (international affiliates), Egis, Ceva. Medac's 13 offices come from the map data embedded in
  medac.de (HQ, two production companies, affiliates).
- Mundipharma, Helsinn, Advanz, Théa, Dr. Falk, Zambon: no stated current headcount found on about, careers or press
  pages. Annual or sustainability reports may hold one.
