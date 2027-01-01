# NOTES: bio_cov_world8, wave 61

## Ranking walk (scripts/rank2.py, written this wave)
- Walked companiesmarketcap.com /pharmaceuticals/largest-pharmaceutical-companies-by-market-cap/ pages 2-5 (page 5 ends at
  USD 0.15bn) for rows outside the US, Canada and Russia at USD 0.3-1.6bn today, not in any known_*.tsv, prior rejected file or
  prior output (normalised names), and chart-checked each (weekly points, 2025-01-01 to 2026-12-31). 32 candidates; results in
  rejected.tsv except Cosmo (written) and Boiron (written on headcount). Name-normalisation misses (SPIMACO, Genomma Lab, FDC
  India = FDC Limited, known) were removed by hand.
- companiesmarketcap has no biotech category page: /biotech/largest-biotech-companies-by-market-cap/ and
  /biotechnology/largest-biotechnology-companies-by-market-cap/ both answer 404; the pharma page links only healthcare
  categories. Biotechs (MoonLake, Nanobiotix, GH Research) sit in the pharma list.
- Chart passes but not written (no stated HQ; each firm's IR host answered 403, so the whole domain is now refused):
  MoonLake Immunotherapeutics (USD 3.94bn, 2025-09-27; offices Zug, Cambridge UK, Porto, none called HQ), Nanobiotix
  (USD 2.50bn, 2026-05-16; "GLOBAL Nanobiotix SA 60 rue de Wattignies, 75012 Paris"), GH Research (USD 2.08bn, 2026-08-08;
  address Joshua Dawson House, Dublin 2). A human may accept the Nanobiotix "GLOBAL" address as its HQ.
- Wave Life Sciences passes (USD 3.30bn, 2025-12-27) but is a Cambridge, Massachusetts firm listed under Singapore: left for
  the US slice.

## Cosmo Pharmaceuticals (written)
- cosmopharma.com redirects (308) to cosmohealthconfidence.com. Press release of 24 Nov 2026 boilerplate: "Founded in 1997, Cosmo
  is headquartered in Dublin, Ireland, with offices in San Diego (USA), and in Lainate, Rome, and Catania (Italy)."
- Half Year Report 2026 (HTML, 23 Jul 2026): H1 2026 revenue EUR 50.2m = Gastro & CDMO 30.2m (Lialda/Mezavant 19.0m, CDMO 7.8m),
  Winlevi 10.2m, GI Genius (medtech AI) 9.2m: pharma is the largest line, so generics_specialty. Headcount 365 at 30 June 2026.
- Market cap: companiesmarketcap.com/cosmo-pharmaceuticals/marketcap/ peak USD 2.60bn on 2026-02-21 (USD 1.04bn today).
- The Annual Report 2025 PDF sits on cdn.sanity.io, whose robots.txt disallows /*.pdf: not read.
- Borderline for a human: products are brands Cosmo makes or licenses (Lialda and Mezavant are marketed by Takeda, Winlevi by
  partners); GI Genius is a device.

## Boiron (written; found below the market-cap bar in the walk, notable on headcount)
- Rapport Financier Annuel 2025 (boironfinance.fr, the firm's finance site): "Au 31 décembre 2025, BOIRON SA et ses filiales
  comptaient 2 637 salariés (effectif physique)"; siège social 2 avenue de l'Ouest Lyonnais, 69510 Messimy, where its main
  production site is; "Créés en 1932 par les pharmaciens Jean et Henri Boiron"; main activity the manufacture and sale of
  homeopathic medicines. Plants named: Messimy, Montévrain. HQ geocoded with IGN Géoplateforme (house-number match, 0.94).
- Borderline for a human: homeopathy is in scope only if homeopathic medicines count as medicines (they are regulated as
  medicines in France; the schema excludes supplements). Brand names were not found in the report text, so products is empty.
  Market cap peak only USD 0.62bn (companiesmarketcap, 2026-01-24).

## Viyash Scientific (written; walk row as "Viyash Scientific", slug sequent-scientific, peak USD 1.12bn; notable on headcount)
- Own site viyash.com is a script app; facts are in its bundle (viyash.com/assets/index-BitUqNvS.js): office card "Head Office /
  Registered Office - India" tagged "Corporate HQ" at Plot No. 290, Srivalli's Corporate, Road No. 6, Madhapur, Hyderabad 500081;
  Thane corporate office; manufacturing units with addresses (Taloja, Visakhapatnam x2, Sangareddy, Nalgonda, Jeedimetla,
  Choutuppal x2, Bollaram, Mahad, Ambernath, Barcelona province, Campinas, Polatlı, Piscataway, Uberlândia). Offices written:
  HQ plus 10 (Nalgonda, Jeedimetla, Bollaram, the Spanish and Uberlândia sites left out: no pin source reached in time).
- Annual Report FY 2025-26 (viyash.com/files/...): "As of March 31, 2026, our workforce comprised 2,568 permanent employees and
  1,563 workers"; BRSR table "Total employees (D + E) 2,568". employees = 2,568 (workers not added). The BRSR 2025-26 PDF itself
  has no text layer. Site headline "3,300+" is a floor and was not used.
- For a human: founded and founders left empty (the site says Viyash was "Founded in February 2019 by Dr Haribabu Bodepudi",
  but the listed entity is the former SeQuent Scientific, amalgamated with Viyash during FY 2025-26). Category generics_specialty
  (APIs, formulations, animal health via Alivira, CDMO) without a stated segment split. sequent.in bars us by robots.txt (not
  contacted). Listing on NSE and BSE not re-read in the report text.

## Method and sources
- Every request went through tools/t.py (get, pdf_text). Scripts in scripts/: rank2.py (new), pg.py, pdfg.py and cmcmax.py (copied
  from wave 60 prior-tools with paths pointed here, checked with grep), gleif.py, boards.py and the w_*.py record writers.
  No prior-tools script was run. Web searches used: 0. Raw downloads deleted.
- Refused this wave (403 at the IR host, whole domain now in refused_hosts.txt): moonlaketx.com, nanobiotix.com, ghres.com.
  api.gleif.org gave no answer (status 0). cdn.sanity.io robots.txt disallows PDFs (Cosmo's annual report). sequent.in robots deny.
- Same-name trap: Ashby board "moonlake" (5 San Francisco postings) is another company; not used.

## Not reached
- Beijing Wantai: ystwt.cn home fetched (links /aboutus, /product, /research); the /aboutus fetch was stopped at wrap-up (no HQ
  statement read). Yunnan Baiyao (segment split) not tried. Caplin Point: no market-cap source (see rejected.tsv).
- Walk rows with possible 2,000+ staff not checked for headcount: Bliss GVS Pharma, RPG Life Sciences, Shinpoong Pharm, Mayne
  Pharma, Avalon Pharma, Amarin (all below the market-cap bar on chart data). Viyash's and Boiron's other sites beyond those written.
- Healthcare category of companiesmarketcap not walked (mostly medtech and providers; may overlap the services slice).
