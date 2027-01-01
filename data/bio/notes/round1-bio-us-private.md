# bio_us_private, wave 53 (round 1 of the biotech and pharma dataset)

## Output
- `raw.jsonl`: US private biotechs meeting the notability bar (a $200m+ round since 2022, a stated $200m+ total with a
  round since 2022, or a $1bn+ valuation at a round since 2021). Checker: `python ../check_raw_bio.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: candidates checked and left out, with reasons.

## Sources and reliability
- Firms' own sites (contact, about, leadership, news pages and funding press releases) via tools/t.py: HQ addresses,
  office lists, founders, founding years, descriptions. Reliable.
- FinSMEs WordPress REST (`/wp-json/wp/v2/posts?search=...`, titles and excerpts only; article pages are barred): round
  amounts, dates and the HQ city each excerpt states. Used as the dated news source for rounds; the REST search URL is
  cited because it is the page that holds the excerpt (the article links are listed for reference only for Kailera).
  Good for discovery (one bulk pull of 2023-2026 rounds of $150m+ gave most leads).
- Wikipedia: List of unicorn startup companies (biotech rows: Biosplice $12bn April 2021, Colossal, VectorBuilder,
  Warhound), Altos Labs (founded 2022, $3bn January 2022, co-founders), Biosplice Therapeutics (founded 2008 by Osman
  Kibar, formerly Samumed). Three Wikipedia requests in total, 3 s apart.
- US Census geocoder (Public_AR_Current): every street pin matched street and number. 1219 Shiloh Glenn Drive, Durham
  NC (Kriya) did not match in any benchmark, so Kriya is at the Durham city pin with the address kept.
- City pins from ../known_pins.tsv.

## Funding figures
- funding_usd_bn is set only where a source states a total: Altos Labs ($3bn, Jan 2022, Wikipedia) and Dispatch Bio
  ($216m in total, its July 2025 launch release). Mirador's release says "more than $650 million": a floor, so
  funding_usd_bn stays null and the wording is in funding_note. All others list their rounds in funding_note; rounds were
  not added up.

## Borderline calls for a human
- Altos Labs: its contact page lists three sites (Bay Area: 2600 Bridge Parkway, Redwood City; San Diego; Cambridge, UK)
  without naming a headquarters; Redwood City (listed first, with a street address) is used as HQ. Category biotech
  (research company developing rejuvenation therapies).
- Dispatch Bio: site and FinSMEs give Philadelphia and San Francisco equally ("San Francisco, CA- and Philadelphia,
  PA-based"); Philadelphia (listed first on its contact page) is used as HQ.
- NewLimit: no address on its site; FinSMEs calls it San Francisco-based (June 2026) and South San Francisco-based (May
  2025). HQ set to San Francisco, city precision.
- Cardurion: its Japanese research unit (Cardurion Pharmaceuticals K.K.) is in "Shonan, Japan"; Shonan is a region, so
  the office is pinned at the Fujisawa city centre (Shonan Health Innovation Park is in Fujisawa). Check or drop.
- Kriya: FinSMEs (2022) called it Redwood City and RTP based; its current site lists only the Research Triangle Park
  campus, so only that is written.
- Beeline Medicines (Stamford) and Ollin Biosciences (Austin): HQ city from FinSMEs only; their sites give no address.
- Products are empty for every record: all are clinical-stage with no marketed brand found.
- Encoded Therapeutics' news mentions non-human primate studies: only its South San Francisco HQ is pinned.

- Listed firms found late: Kailera Therapeutics, Kardigan and ADARx Pharmaceuticals post "Third Quarter 2026 Financial
  Results" on their own sites, so they are listed now; their records were removed from raw.jsonl and moved to
  rejected.tsv (other slice), with the HQ data gathered. Seaport, Odyssey, Scribe and Korsana are listed too.
  Treeline, Parabilis and MapLight show investor sites or sections: rejected pending a human check of their status.
- ReCode Therapeutics: its site gives 319 N. Bernardo Ave., Mountain View (used as HQ); FinSMEs (2023-2026) calls it
  Menlo Park-based. Notability rests on FinSMEs' Sept 2023 line "an additional $50m, for a total of $260m" (Series B).
- Tenvie (San Francisco) and Aviceda (Cambridge, MA): HQ city from FinSMEs only, city precision.
- Crystalys Therapeutics: HQ "12544 High Bluff Dr., #310" (an office suite number) as its site gives it.
- Funding notes for single rounds: notability for most records rests on one round of $200m or more since 2022
  (FinSMEs REST excerpts or the firm's release); the rounds are listed, never summed.

## Blocked / refused this wave (t.py refusal memory)
- treeline.bio and parabilismed.com: news pages redirect to IR subdomains, which answered 403 (domains now refused).
- odysseytx.com (403 on its investor site), startherapeutics.com (403), osannibio.com (near-empty page), arthrosi.com
  (202). Robots gave no answer (status 0, stay away): candidrx.com, tesseratx.com, sailbiomedicines.com, airnatx.com.
  Robots deny: nuvig.com, antarestx.com.
- electra-tx.com is an unrelated Texas electrical firm; umojabiopharma.com is a parked domain; corxel.com is an
  unrelated project; timberlynetx.com shows "Timberfield Therapeutics" (not checked further).

## Not reached
- MapLight, Treeline and Parabilis listing status; Kailera/Kardigan/ADARx belong to the US-listed slices.
- AltruBio (up to $225m tranched Series B), Avenzo, Ventus Therapeutics (no FinSMEs record), Retro Biosciences,
  Loyal, Orca Bio, Alys Pharmaceuticals.
- Firms with $150m-$199m single rounds whose totals may pass $200m but were not confirmed by a stated total: Electra
  Therapeutics, Braveheart Bio, Osanni Bio, Marea, Latigo, AIRNA, Arthrosi, Expedition, Santa Ana Bio, Korsana, Celea,
  Timberlyne, Antares, Avalyn, Engrail (Series B total $167m), Umoja, Nuvig, Matchpoint ($100m launch 2022 + $150m
  Series B 2026), Clasp, Alkeus, Marrow, Hemab, Alpha-9 Oncology, AdvanCell, Aktis Oncology, Aera.
- Kailera's 2025 Series B (not found in FinSMEs search); Mammoth Biosciences (valuation source); Retro Biosciences;
  Verdiva Bio; ElevateBio (likely bio_cdmo_cro); Avenzo, Ventus, ReNAgade, Scribe, nChroma Bio.
