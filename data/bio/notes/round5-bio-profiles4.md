# Wave 57, bio_profiles4: founders, founded years and products for biotech and pharma firms

## Method
- scripts/wiki3.py: English Wikipedia /wiki/ pages via tools/t.py get(), 3.2 s apart, for targets not parsed in
  wave 56 (plus hu/sl/es pages for Gedeon Richter, Krka, Werfen). Parsed fields saved to wiki3.jsonl per firm.
- scripts/site.py: own-site home page plus up to four same-site about/history/leadership pages per firm missing
  founders (t.get only; 8 threads across different hosts). Short founding extracts saved to sitehits.jsonl.
- No web searches.

## Findings (written as I went)
- Own-site founders: Acadia (Mark Brann, history page), ImmunityBio (Patrick Soon-Shiong, home page "ImmunityBio
  Founder"), Cadila Pharmaceuticals (Indravadan Modi, own story page plus Wikipedia), Merz (Friedrich Merz, own
  history page plus Wikipedia), Mineralys (BT Slingsby, "founded Mineralys in 2019"), Kymera ("Kymera Founders Nello
  Mainolfi & Bruce Booth").
- Founded years: Mineralys 2019 (own about page), Pharvaris 2015 (own JSON-LD foundingDate 2015-09-30), Phibro 1946
  (Wikipedia; its own site's robots.txt gave no answer, so not contacted further), Alfasigma 1948 (own page "Since
  Alfasigma was founded in 1948").
- Products from own home pages: Sandoz (Enzeevu, Ondibta, Ranluspec: launch news), Dr. Reddy's (Zytorvi, NIVORZ,
  Colozo, Picmagluti: marked brands in news/product tiles), Zydus (Lipaglyn, Exemptia).
- Wikipedia founders: Vetter Pharma (Helmut Vetter, from the article's history text).

## Borderline calls for a human
- Alfasigma: its own page names "our founder Marino Golinelli" (1948), but the group came from the 2015 Alfa
  Wassermann/Sigma-Tau merger, so founders were left empty by the merger rule; founded 1948 was written as the firm
  states it.
- Cadila Pharmaceuticals: Wikipedia gives founded 1951 where we hold 1952 (not changed). The firm's CSR page also says
  "Cadila's founders" (plural, probably the pre-1995 Cadila Laboratories with Ramanbhai Patel); the firm's story page
  and the Wikipedia infobox name Indravadan Modi alone.
- Dr. Reddy's: Colozo may be an in-licensed US product; the home page presents it as its own USFDA-approved option.
- Sandoz: Ondibta (insulin glargine) may be made by a partner; Sandoz says it launched and markets it.
- WuXi AppTec: Wikipedia says founded by Ge Li alone, but the firm's own About page says "From 4 co-founders": none.
- More products from own pages: Kedrion (Therapies page; third-party-made and in-licence items excluded), Maravai
  (its brands page list plus CleanCap), Tecnoquímicas (its "our brands" list, medicine brands only), Chugai (100th
  anniversary page: Epogin, Neutrogin, Actemra, Hemlibra), Eppendorf (epMotion, Mastercycler), GC Biopharma (history
  page approvals: Alyglo, GreenGene F, Hunterase).
- More Wikipedia founders: BioCryst (Charles E. Bugg, John A. Montgomery), Agios (Lewis Cantley, Tak Mak, Craig
  Thompson; the lead says "founded in 2008 (or 2007)", we hold 2008).
- Own home/product pages of most big groups (Otsuka, Santen, Elanco, Hikma, Krka, Richter, Werfen, Viatris, Lupin,
  Chiesi, Théa, Mankind, Ipca, Kobayashi) are script-rendered or list no brands in page text; guessed history URLs
  mostly 404. Single-product finds (Precigen: Papzimeos; Perrigo: Solpadeine) were not written (task asks 2-8).
- Otsuka Pharmaceutical products from its own "Pharmaceutical Business Products" page (found through the business
  page's links): Rexulti, Abilify Maintena, Samsca, Jynarque, Deltyba; in-licensed Iclusig, Ajovy, Nexletol left out.

## Coverage and sources
- Wikipedia (en, plus hu/sl/es for Richter, Krka, Werfen): 248 targets tried, 107 article pages found and parsed,
  no 429s. Every request went through t.get, 3.2 s apart. Many mid-cap US biotechs (Insmed, Vir, Xencor, Denali,
  Viking, BridgeBio, Arcus, Scholar Rock, Krystal, Telix) have no en.wikipedia article under their names (404 checked
  directly for Vir Biotechnology and Insmed). Infobox founder fields mostly repeat founders we already hold.
- Own sites: 171 targets missing founders crawled (home plus up to four about/history/leadership pages each);
  135 answered; 35 are on the barred list and were not contacted (t.py returned BARRED). Tigermed, Joinn and Phibro
  robots.txt gave no answer (stay away); zhifeishengwu.com did not answer; two gedeonrichter.com product pages timed
  out (status 0) late in the run and were not retried. No host answered 403/429 or a bot check (refused_hosts.txt empty).
- Reliability: firms' own history/about pages and Wikipedia sentences that say "founded ... by X and Y" were used;
  pages that call someone "a co-founder", "one of the founders" or name founders as a group without names were not
  (see rejected.tsv). Products come only from the firms' own pages, with in-licensed or third-party brands excluded
  where the page marks them.

## Held for a human
- Exact Sciences: Wikipedia infobox founders Stanley Lapidus and Anthony P. Shuber (founded 1995). The TASK says an
  acquired firm keeps its founders, but the checker flags founders on a record with a parent (Abbott), so it was moved
  to rejected.tsv instead of review.jsonl.

## Not reached
- Products for most big groups (Boehringer, BMS, Pfizer, J&J, Lilly, Bayer, AstraZeneca, Novartis, CSL, Regeneron,
  Lonza: own sites barred; Wikipedia infoboxes generic) and for script-rendered sites (Elanco, Viatris, Lupin, Chiesi,
  Théa, Mankind, Kobayashi, Innovent, Eris, Insud). Richter's "our-products" pages exist
  (gedeonrichter.com/en/our-products/...) but timed out; worth one retry next wave.
- Founders for Recipharm, Pharmaron, Henlius, Zhifei: no names on their own pages (see rejected.tsv).
- Founded years for most targets without one (Wikipedia articles missing or infobox without a year).

## Processes
- Started and stopped by PID: the Wikipedia sweep (wrapper 8271, python 8273; stopped at 06:03 UTC once it had moved
  past all targets missing founders into low-value ones), plus short pg/site runs that finished on their own.
- Raw downloads deleted (dl/robots). Kept: wiki3.jsonl and sitehits.jsonl (parsed short extracts, no page HTML).
