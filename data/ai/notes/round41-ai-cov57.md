# ai_cov57, wave 39 (2026-12-22, 13:02-13:12 UTC)

## Outcome
- `raw.jsonl`: 3 records (Aureka Biotechnologies, BioGeometry, BioMap). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 14 rows (Deepnoid, 1001 AI, Afori, Aurelius Systems, Brainly, Cambridge Mobile Telematics, Syneron Bio,
  Clove, Valdera, Arga Labs, Wand Technologies, Weitu AI, Xinhua Zhiyun, Zhuoshi Technology).
- Web searches: 2 of 2 (Syneron Bio funding; 1001 AI funding). No barred hosts, no archives, no keys. Pages parsed in
  memory; only robots files saved (dl/robots). Scripts in `work/`: grab.py (multi-URL snippet grep, stops a host on
  403/429/bot check), txt.py (page text + links + JSON-LD), links.py, spa.py (reads a SPA's JS bundle for text),
  epoch.py (Epoch all_ai_models.csv filter), dart.py, w1-w3.py (record writers).

## Sources and reliability
- Aureka Biotechnologies (aurekabio.com, read 2026-12-22): /contact gives Aureka Biotechnologies, Inc., 23181 Verdugo
  Drive, Suite 106, Laguna Hills, CA 92653 (Census street match). Firm news (2026-08-10): US$100M Series B, "Aureka has
  now raised nearly US$200 million to date", "Founded in 2023", "Dr. Weian Zhao, Founder and Chief Executive Officer".
  Home/opendde pages: OpenDDE open-weights biomolecular foundation model; Aureka Prism enterprise AI agent. Bar: criterion 3.
- BioGeometry (biogeom.com, read 2026-12-22): footer "Beijing Headquarters Block A, Raycom Infotech Park, Haidian, Beijing,
  China, 100190" and "Shanghai R&D Center Bldg D, 158 Gu'en Road, Shanghai, China, 201314"; /about "founded in 2022 by
  Prof. Jian Tang" (Bengio is chief scientific advisor, not a founder). WP REST post 2026-10-28: Series A+ led by China
  Life Capital, "total funding across its Series A rounds to more than US$100 million". Epoch credits GearBind
  (2024-09-06). Bar: criteria 1 and 3. City pins from known_pins.tsv (no allowed Chinese geocoder).
- BioMap (biomap.com is a JS app; facts read from its bundle at statics.biomap-inc.com, 2026-12-22): "Global Offices"
  Beijing (5th Floor, JD Technology Tower, No. 76 Zhichun Road, Haidian), Suzhou (Building A3, Phase Five, SISPARK, No. 328
  Xinghu Street, SIP; the wet lab), Hong Kong (Unit 636, 6/F, Phase Three, Building 16W, Hong Kong Science Park; HK ALS
  match on 16 Science Park West Avenue, score 79), Silicon Valley (2460 Embarcadero Way, Suite A, Palo Alto, CA 94303;
  Census match). Products: BioMap OS; models: xTrimo (V4, 268B). Epoch credits xTrimoPGLM-100B (2023-07-06, with
  Tsinghua) to "BioMap Research". Bar: criterion 1.
- Deepnoid / DART: the GET search `dart.fss.or.kr/dsab007/detailSearch.ax` works and lists the 2025.12 business report
  (rcpNo 20260323000942, filed 2026-03-23), but DART's robots.txt disallows /dsaf001/main.do and /report/viewer.do, so
  the 직원 현황 section cannot be read. Dead end for us.
- 1001 AI: theaiinsider.tech (2026-07-15), uaestartupstory.com: $30M Series A (Lux) + $9M seed = about $39M total.
- Syneron Bio: pulse2.com (2026-04) read; peptideandprotein.com and ventureburn.com are robots-denied; syneronbio.com and
  afori.ai gave no robots answer (likely wrong or dead domains), so not contacted further.

## Borderline calls for a human
- BioMap HQ set to Beijing because it is the first of the "Global Offices" and the Chinese entity's site lists it first;
  the site never says "headquarters". founded and founders left empty (the site names neither; no search left).
- BioMap Hong Kong pin is from the ALS building match (Building 16W, Science Park West Avenue), score 79.
- Aureka: founders = ["Weian Zhao"] only; /about says "founded by a group of entrepreneurs, innovators and drug hunters"
  without names or a count. funding_usd_bn null because "nearly US$200 million" is approximate; the note quotes it.
- BioGeometry funding_usd_bn null ("more than US$100 million" is a floor). A 2026-06-30 post says "hundreds of millions"
  in strategic financing (currency unstated), not used.
- Cambridge Mobile Telematics rejected under the analytics/data-plus-AI project decision, although it now brands itself
  CMT.AI; a human may disagree. Syneron Bio rejected as a peptide biotech with an AI-assisted platform (it raised $150M,
  so it passes the bar if scope is read broadly; no official site was read).
- Aurelius Systems (counter-UAS laser) may be a lead for the aero dataset.
- Overlap: ai_cov55's TASK also lists "the A-C names wave 35 flagged" (1001 Ai, Afori, Aurelius, Brainly, CMT); rows
  here may duplicate theirs.

## Not reached
- TigerBot (robots gave no answer in wave 35; not retried), Cyngn (needs a firm-stated headcount), Silo AI's HQ source
  (it is AMD-owned now).
- Weitu AI's and Zhuoshi Technology's facts (both JS apps with no address text); HK and Chinese registers not tried.
