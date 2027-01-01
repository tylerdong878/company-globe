# bio_china, wave 53 (round 1 of the bio dataset)

## Output
- raw.jsonl: 10 records (checker: 0 issues): Hansoh Pharma, Innovent Biologics, Zai Lab, Legend Biotech, HUTCHMED,
  RemeGen, Sichuan Biokin Pharmaceutical, Allist Pharmaceuticals, Tiantan Bio, Zhifei Biological Products.
- rejected.tsv: 32 lines (site refusals, notability not established, exclusions, other slices).
- One web search used (companiesmarketcap slugs for Henlius/DualityBio/RemeGen; it found none, but it led to the
  biotech ranking URL /biotech/largest-companies-by-market-cap/).

## Sources and reliability
- Firms' own sites (about, contact, manufacturing, R&D pages): good for Hansoh, Zai Lab, Legend, HUTCHMED, RemeGen,
  Biokin (en.baili-pharm.com), Allist, Tiantan (en.tiantanbio.com), Zhifei (Chinese pages only).
- companiesmarketcap.com: per-firm /marketcap/ pages and the pharma and biotech rankings, all read Dec 2026. Every
  record's notability rests on these, except RemeGen (own site: "more than three thousand employees").
- English Wikipedia infoboxes: Hansoh (founded 1995, founder Zhong Huijuan, HQ Shanghai) and Innovent (founded 2011,
  founder Yu Dechao, HQ Suzhou Industrial Park, 5,659 employees (2024)).
- US Census geocoder: street matches for Legend (Bridgewater, Somerset, Philadelphia) and Zai Lab (Cambridge MA,
  San Diego). HUTCHMED's 25B Hanover Road, Florham Park did not match (city pin). Every China, HK, Taiwan, Belgium and
  Ireland office is a city-centre pin from known_pins.tsv or the city's English Wikipedia page (Raritan, Leshan).

## Blocked / refused (all through t.get)
- beonemedicines.com: HTTP 403 (domain now in refused_hosts.txt). BeOne left out.
- Robots bar us: akesobio.com, carsgen.com. No robots answer: kelun-biotech.com, junshipharma.com, hualanbio.com,
  ascentage.com, innocarepharma.com, zifibio.com (Zhifei's English site). No answer: raas-corp.com, 3sbio.com, and
  two Zhifei pages timed out (zhifeishengwu.com /en_US and /zh_CN/contact.html; I stopped contacting it after that).
- innoventbio.com serves only an "old browser" page to curl (no content, /en/ redirects to root), so Innovent's record
  rests on Wikipedia and companiesmarketcap, with the HQ as its only office.
- t.py decodes bodies as UTF-8 text, so HKEXnews / firm annual-report PDFs could not be read: no headcounts from them.

## Borderline calls for a human
- Zai Lab states dual headquarters (Cambridge, Massachusetts and Shanghai). I set hq_city Shanghai (listed first on
  its contact page) and kept Cambridge as an office.
- Legend Biotech is headquartered in Bridgewater, NJ (TASK puts it in this slice); its Raritan and Ghent plants are run
  with Johnson & Johnson. Employees null: the site gives only floors ("over 1,500" US, "over 1,000" Europe).
- Hansoh: HQ Shanghai from Wikipedia (the site says only "headquartered in China"; the listed parent's main operating
  company and plants are in Lianyungang). Its "Maryland (USA)" R&D centre has no city, so it is not pinned.
- Innovent employees 5,659 (2024) come from the Wikipedia infobox; I could not check the cited source. Products
  are empty because Wikipedia gives only generic names (sintilimab, mazdutide), not brands.
- Category: all ten written as `biotech`. Hansoh, Biokin and Allist also sell generics; Tiantan (plasma products) and
  Zhifei (vaccines, and it distributes partners' vaccines) could be argued either way. Tiantan's parent is set to China
  National Biotec Group (Sinopharm group), from its own site.
- Biokin ($13.9bn) and Hansoh ($25bn) could be called "large pharma" (bio_pharma_east); TASK names Hansoh here, and I
  kept Biokin here as an ADC biotech. Check for duplicates with bio_pharma_east at merge.
- Rejected as other slice (bio_pharma_east, large China pharma): CSPC, Sino Biopharm, Fosun, Haisco, Huadong, CR Sanjiu,
  CR Pharma, Tong Ren Tang, Baiyunshan, Salubris, Changchun High-Tech, CSPC Innovation. Confirm that slice has them.
- Products show only brands their own pages name: Hansoh (5), Zai Lab (Vyvgart only), Legend (Carvykti), HUTCHMED
  (Orpathys only; Elunate/Sulanda not on the pages read), RemeGen (Tai'ai, Aidixi). Others empty.

## Not reached / leads
- Shanghai Henlius Biotech and DualityBio: own sites readable (Henlius: Shanghai Xuhui HQ, 3 plants in Xuhui and
  Songjiang, founded 2010; Duality: Shanghai HQ, Lin-gang plant, Suzhou R&D, Beijing office, founder John Zhu) but no
  market-cap or headcount source found. Their HKEX annual reports (PDF) would settle notability.
- Hebei Changshan Biochemical ($2.21bn on companiesmarketcap): own domain not confirmed (a guessed domain gave no
  robots answer). Shanghai RAAS ($4.64bn): site gave no answer.
- Innovent offices beyond HQ, employees for Zai Lab / HUTCHMED / Hansoh (only floors or none seen), Biokin's founding
  year, Lanzhou and Guizhou plants of Tiantan (no pin taken), Biokin's Qionglai plant (Wikipedia title was not the city).
- Not checked at all: smaller HK/China biotechs (Keymed, Abbisko, Jacobio, Kintor, Sciclone, Brii) and private
  Chinese biotechs with USD 200m+ raised.
