# bio_japan_korea, wave 53: notes

Round 1 of the biotech and pharma dataset. There were no prior notes or rejected_before.tsv in this folder, and known_bio.tsv is empty.
Every web request went through tools/t.py get(). The scripts are in scripts/: crawl.py follows redirects hop by hop, and each hop goes back through t.get.

## Outputs
- raw.jsonl: 18 records. `python ../check_raw_bio.py raw.jsonl` reports 0 issues.
  - Japan (8): Towa, Sawai, Nippon Shinyaku, Kobayashi, Taisho, Rohto, Tsumura, Hisamitsu (all generics_specialty, except Nippon Shinyaku as biotech).
  - Korea (10): Celltrion, Samsung Bioepis, SK Biopharmaceuticals, SK bioscience, LigaChem, ABL Bio, Peptron, Voronoi, D&D Pharmatech, OliX.
- rejected.tsv: 25 candidates.
- Every pin uses city precision. I did not run the GSI geocoder, because it needs Japanese-script addresses and the sites gave English ones. The street addresses are kept in `address`. City centres come from ../known_pins.tsv or the English Wikipedia page for the city: Moriguchi, Settsu, Himeji, Kaminoyama, Shoo, Branchburg, Paramus, Tosu, Toyama, Ibaraki (Osaka), Kurokawa District, Ami, Ishioka, Utsunomiya, Hanyu, Sanda.

## Sources and how reliable they were
- The firms' own English profile and location pages were the main source. Japanese firms state headcount with a date: Towa, Sawai, Nippon Shinyaku, Kobayashi, Rohto, Tsumura, Hisamitsu, plus Kissei, Kaken, Mochida, PeptiDream, SanBio, JCR and Fuji Pharma for the rejects.
- companiesmarketcap.com: year-end market caps for Celltrion (USD 27.29bn in 2025), Alteogen (16.27bn), SK Biopharmaceuticals (6.78bn), Rohto (3.83bn), Samsung Epis Holdings (8.33bn in 2026), Kissei, Kaken and PeptiDream. Most Korean KOSDAQ names have no page there.
- stockdigging.com (/en/stock/<KRX code>): a dated page (2026-12-28) that gives each firm's market cap "at end of 2025" in KRW. I used it for SK bioscience (KRW 3.8tn), LigaChem (6.4tn), ABL Bio (11.2tn), Peptron (5.9tn), Voronoi (4.0tn), D&D Pharmatech (4.2tn) and OliX (3.2tn). These are KRW figures that I converted to about USD 2.2bn to 7.7bn at roughly 1,450 KRW per USD. The conversion is mine, so a human should accept it. OliX (about USD 2.2bn) and SK bioscience (about USD 2.6bn) are the closest to the bar. stockdigging's employee figures carry no date, so I did not use them.
- Wikipedia infoboxes supplied: Celltrion's founder and founding year, Taisho's founding year and headcount, the HQ cities for Hisamitsu and Rohto, and SK bioscience's parent. One request every 3.2 s or more, and there were no 429s.
- Web searches used: 2 of the 4 allowed. Yahoo Finance and PitchBook results were ignored because both are barred.

## Refused or blocked (appended to refused_hosts.txt)
- meiji-seika-pharma.co.jp: HTTP 403 on the first request. Meiji Seika Pharma is not written.
- rohto.co.jp: the 403 came from shop.rohto.co.jp after www.rohto.co.jp's profile and location pages had already loaded. The Rohto record uses those two pages only. Its HQ city (Ikuno-ku, Osaka) comes from Wikipedia, because the profile page reached states no address.
- alteogen.com: serves a JavaScript cookie challenge (CUPID), which I treated as a bot check. Alteogen is notable but not written.
- krx.co.kr: kind.krx.co.kr/robots.txt returned a web-firewall block page, so KRX/KIND is unusable. Note: this also blocks data.krx.co.kr.
- hlb.co.kr and scd.co.kr (Sam Chun Dang): no robots.txt answer, so I stayed away.
- taisho-holdings.co.jp: no robots answer. taisho.co.jp (the operating company) worked.

## Borderline calls for a human
- **Taisho Pharmaceutical**: the only dated headcount reached is Wikipedia's 6,340 (consolidated, 2018-03-31). The firm's own profile table did not render as text. Taisho went private through its holding company, so it is notable only by headcount.
- **Rohto**: kept as generics_specialty (OTC and consumer health) because TASK names it, but its own profile lists cosmetics among its main lines. If skin care is the largest segment, the schema's cosmetics exclusion may apply.
- **Kobayashi**: kept as consumer health. Its main business also covers air fresheners and sanitary products.
- **Samsung Bioepis**: it recruits under its own brand from its own HQ in Songdo. Notability rests on its listed parent, Samsung Epis Holdings (USD 8.33bn, companiesmarketcap), because Bioepis itself states only "1,000+" employees. That is a floor figure, so employees is null.
- **SK bioscience**: the HQ is set to Seongnam (Wikipedia, stockdigging, and the own site's "Headquarters in Pangyo" milestone). However, its current site groups the "Headquarters & Facilities" pages under ECO Bio (Incheon) and L HOUSE (Andong), so the HQ may have moved to Songdo. Please check. I left out the Andong L HOUSE vaccine plant and the IDT Biologika site in Dessau because I could not rule out BSL-3 containment there. Products are empty because no product page was read.
- **Sawai**: the Sanda pin comes from the factory names "Sanda Factory / Sanda Nishi Factory". The page gives no address. The Kashima, Kanto and Kyushu factories are not pinned because their cities were not stated. The 3,060 headcount covers Sawai Pharmaceutical, not Sawai Group Holdings.
- **Nippon Shinyaku**: classed as biotech (new medicines, with R&D focused on intractable and rare diseases) rather than specialty pharma. Only its HQ is pinned.
- **Korean addresses** from Korean-only pages (LigaChem, ABL Bio, Peptron, D&D, OliX) are kept in Hangul in `address`, as the sources give them. I did not romanise founder names: LigaChem's founder appears only in Hangul, so founders is empty.
- **Kowa** and **PharmaResearch** are held in rejected.tsv as scope questions (conglomerate segment; medical aesthetics).

## Not reached (leads)
- Alteogen: notable, but its site refuses us. It needs another source the brief allows for an HQ the firm states.
- Kolon TissueGene (KRW 6.8tn at end-2025): HQ not found on the tissuegene.com pages reached; it may be US-based.
- HanAll Biopharma: about USD 2.0bn in Dec 2026, borderline.
- Hugel: about USD 1.9 to 2.0bn at end-2025, borderline.
- Nxera Pharma: market cap not parsed.
- No market-cap source reached for: Nichi-Iko, Kyorin, Zeria.
- Large traditional Korean pharma (Hanmi, Daewoong, Chong Kun Dang, GC Biopharma, Boryung) and Japanese large pharma (Santen, Otsuka's Taiho, and others) were assumed to belong to bio_pharma_east and were not checked.
- More offices: Nippon Shinyaku's plants and labs, Celltrion's headcount, Kobayashi's overseas subsidiaries, Rohto's domestic sites (domain now refused), and Hisamitsu's SAGA Global Research Center city.
