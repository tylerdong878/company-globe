# NOTES: bio_europe_private, wave 53 (round 1 of the bio dataset)

## Output
- raw.jsonl: 11 records, `python ../check_raw_bio.py raw.jsonl` gives 0 issues.
- rejected.tsv: 36 candidates (plus the header line).

## Scope call (for a human)
Very few venture-backed private biotechs outside the US pass the bar (USD 200m+ *stated* total, or one round that big
since 2022, or a USD 1bn valuation). Many 2024-26 candidates turned out to be listed, acquired or without a stated total
(Agomab, Hemab and Windward Bio are now on Nasdaq. Gilead agreed to buy Tubulis. Alentis, Asceneuron, Artios, Beacon and CatalYm state no total).
So I also took large **private (unlisted) European pharma and generics groups** that pass the 2,000-employee bar.
bio_europe covers *listed* firms only and bio_pharma_west covers the big pharma groups, so these groups otherwise fall
between slices: Menarini, LEO Pharma, Chiesi, Servier, STADA, Grünenthal, Zentiva, Kedrion, Polpharma. bio_pharma_west may
overlap, so please check for duplicates at merge.
- Category: I used `generics_specialty` for the mid-size private pharma groups. Servier, Chiesi and LEO are
  originator companies and could instead be `biotech`. Kedrion (plasma-derived medicines) and ITM (radiopharma) are `biotech`.
- Pierre Fabre is rejected because its largest line is dermo-cosmetics ("2nd largest dermo-cosmetics company"), and cosmetics
  are excluded. This is borderline.

## Sources and reliability
- Firms' own sites gave every HQ, office list and headcount. Most pages were readable as plain HTML through t.get.
  Menarini's manufacturing and research-centre lists are JS-rendered and their text was empty, so Menarini has only its HQ.
- Wikipedia: only city-centre coordinates, plus Servier's founder (infobox). Infobox headcounts cite old or undated
  sources and were not used.
- Web searches: 3 of 4 used (ITM financing PR URLs, Verdiva HQ, a 2026 round scan that found nothing usable).

## Figures to check
- Headcounts written: STADA 11,749 (as of 31 Dec 2025, stada.com who-we-are); Grünenthal 4,100 (company page next to 2025
  revenue); Polpharma 6,200 (page says "Employees 6,2k" beside FY2025 figures; this is rounded).
- Floors used only for notability, so employees stay null: Menarini "over 17,000", LEO "over 4,000", Chiesi "more than 7,900",
  Servier "over 20,000", Zentiva "more than 5,400", Kedrion "more than 5,400".
- Kedrion HQ: the site footer address (Loc. Ai Conti, Castelvecchio Pascoli, 55051 Barga). The page does not call it HQ.
- Zentiva HQ: Prague 10, the first address on zentiva.com/contacts. Founded is left null because the history goes back to a
  pharmacy and the brand dates from 1993.
- Apollo Therapeutics: no stated total. It qualifies on its single USD 260m Series C (2023).
- ITM: qualifies on its EUR 255m round (June 2023). It also raised EUR 188m (June 2024). Products are left empty: its
  n.c.a. Lu-177 brand was not seen on the pages I fetched.
- Grünenthal products come from its history timeline (Palexia, Qutenza, Tramal, Versatis, Nebido). I left out licensed
  brands (Nexium, Zomig, Arcoxia).
- LEO's offices in Esbjerg and Dublin are on its our-locations page, which does not say what kind of site each is.
- Chiesi: Santana de Parnaíba (Brazil) is a manufacturing site, per a news item on chiesi.com about-us.
- No sensitive sites were pinned (no animal-research or BSL-3/4 sites). I did not pin Kedrion's plasma collection centres.

## Blocked
- ferring.com (HTTP 403), ferrer.com (HTTP 403), splicebio.com (near-empty page): all marked refused, so no data from them.
- Robots deny: octapharma.com, angelinipharma.com.
- Barred: businesswire.com (Verdiva's launch release).

## Not reached (leads)
- Verdiva Bio: qualifies (USD 411m Series A, Jan 2025). Its own site's HTML states no HQ; the HQ is only in its PDF press
  releases (London per news).
- LFB: 3,000 employees in 2025 and plants in Les Ulis, Lille, Carvin, Arras and Alès. The page text states no HQ.
- CatalYm: needs a stated total.
- Mundipharma, Merz, Insud Pharma ("+10.000 empleados"; check for abortion-medication products before pinning), Egis (Servier
  subsidiary, Budapest), Acino, Esteve, Alfasigma, Zambon, Helsinn, Advanz, Théa, Cheplapharm, Medac, Dr. Falk: no headcount
  or HQ in the fetched page text.
- Not attempted: private biotechs in Israel, Canada, Australia and Asia outside China. Apotex (Canada) and Taisho (Japan,
  private since 2024) overlap with bio_india_row and bio_japan_korea.
