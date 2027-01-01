# aero_cov15 (wave 31) notes

Started 08:28 UTC, deadline 08:46. All pages fetched through tools/t.py (robots-aware) on 2026-12-20; scripts in work/.
Web searches used: 4 of 4 (Foundry Robotics round, Rivet round x2, NewSpace). Search results only pointed to pages; every
fact comes from a page read through t.py. No raw downloads saved (t.get keeps bodies in memory); dl/robots is t.py's cache.

## Records (raw.jsonl, 4; check_raw_aero.py: 0 issues)
- magniX (Everett, WA): en.wikipedia MagniX: founded 2005 in Queensland as Guina Energy by Tony Guina, Clermont Group
  subsidiary since 2016, renamed 2017, HQ Everett with a 40,000 sq ft R&D/manufacturing facility, magni500 flew the eBeaver
  Dec 2019. Qualifies on criterion 4 (distinct aerospace unit wholly owned by Singapore investor Clermont Group). Own site
  www.magnix.aero answers 202 with an empty body (script-rendered), so nothing read from it. Everett pin from known_pins.
- Foundry Robotics (Emeryville, CA): $100m Series A Oct 2026 led by Marlinspike (The Defense Post 30 Oct 2026; Robotics 24/7).
  Co-founders Adarsh Kulkarni and Emmanuel Lamacchia (The Defense Post). Founded year and headcount not stated. Seed
  figures conflict between outlets ($13.5m vs $20m), so funding_usd_bn null.
- Rivet Industries (Washington, DC): $55m Series A Sep 2025 (The American Vanguard, quoting co-founder/CEO Dave Marra);
  TBPN Digest (5 Sep 2025) headline "raises $90M total" -> funding_usd_bn 0.09. Offices: site footer "Locations Washington
  DC, San Jose, Seattle, Munich"; Ashby board (linked from rivet.us/newsroom, 39 on-site jobs): San Jose 22, Washington DC 11,
  Bellevue 4 (+16 secondary), Los Angeles 2 (+8 secondary). Pinned Washington (HQ), San Jose, Bellevue, Los Angeles, Munich.
- NewSpace Research and Technologies (Bengaluru): own site names co-founders Sameer Joshi (CEO) and Julius Amrit (COO),
  products BELUGA, NIMBUS, MACKEREL, NIMBUS-SCOPE, registered office Sahakar Nagar, Bengaluru (city pin, known_pins).
  FlyEye (22 May 2025): $52m bridge round in March 2024, $33m of it equity (rest debt incl. SIDBI).

## For a human to check
- Rivet HQ: no page I read says "headquarters"; Washington DC is listed first on the site and aggregators call it DC-based.
  Seattle (site) vs Bellevue (job board): Bellevue pinned. Munich is from the site's location list only (no job posts there).
  Founded 2024 appears only in aggregators/X posts, so founded is null.
- Foundry Robotics scope: contract robotic final assembly for defense and commercial customers (drones, underwater vehicles,
  satellites, wire harnesses, telecom gear); filed as propulsion_systems (manufacturing sold to others, like Hadrian). Drop if
  judged general contract manufacturing.
- NewSpace: the $52m round includes ~$19m of debt; it passes criterion 3 only if debt counts. Founding year differs by source
  (2017-2019), left null.
- magniX: criterion 4 call (Clermont Group is an investment group, not aerospace); no stated headcount found.
- Vulcanair (rejected): it.wikipedia says "La Vulcanair impiega 160 addetti" with no date or reference; vulcanair.com is behind a
  Cloudflare challenge. Add it if an undated Wikipedia headcount is acceptable (HQ Casoria, founded 1996, P68 family;
  Casoria pin 40.900, 14.300 from en.wikipedia).
- Condor Non-Lethal Technologies (rejected): pt.wikipedia (Condor_Tecnologias_Não_Letais) gives founded 1985, founder Carlos Erane
  de Aguiar, HQ Nova Iguaçu RJ, "Empregados 600" (undated). Own site behind Cloudflare. Non-lethal police munitions: scope call,
  and its HQ is a munitions plant (city pin only if added).

## Blocked / dead ends
- robots.txt bars us: www.orqa.eu and www.orqafpv.com (Orqa), www.extraaircraft.com, www.aitan.ai.
- robots.txt gave no answer (stayed away): nrtglobal.in, arcanus.aero, roark.aero, tiberius.aero, www.tiberius-aerospace.com.
- Cloudflare 403: vulcanair.com, condornaoletal.com.br, ipocentral.in. Domain-for-sale: roarkaero.com, newspacetech.com,
  arcanusaerial.com ("Launching Soon").
- Defense One article on Rivet (2025/09) carried no funding figure in the extract.

## Not reached
- Tiberius Aerospace and Roark Aerospace real domains (guessed domains failed), Volant Aerotech.
- STM (Turkey) and VMZ Sopot: not retried (VMZ already output in wave 17; STM has no stated headcount in five earlier rounds).
- Wider USD 50m+ space/defense round sweep (SpaceNews barred by robots; Breaking Defense REST needs auth).
