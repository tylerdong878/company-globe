# ai_cov28 (wave 30): vertical AI coverage, continuation — notes

## Output
- raw.jsonl: 4 records: Appen, Saama, Deep Cogito, Nostrum Biodiscovery. check_raw_ai.py: 0 issues.
- rejected.tsv: 16 rows plus header (VUNO, VinAI, Concentric AI, H2O.ai, FarmWise, BlueDot, Furhat Robotics, Yitu, UiPath, Genmo, Rhymes AI, Yayi/Wenge, OpenProtein.ai, Chemix, Cruise, Arria NLG).
- Web searches used: 0 of 4. Every page went through tools/t.py (robots-checked). No raw downloads kept (t.py only keeps robots files in dl/robots/).
- Working extracts kept for the next agent: work/epoch_cands.tsv (Epoch AI orgs with 2023+ models not in any known_*.tsv, by name/alias), work/listcands.tsv (links on en.wikipedia List_of_artificial_intelligence_companies not in known_*.tsv).

## New bulk source
- epoch.ai/data/all_ai_models.csv (robots allows it; ~7 MB) lists Organization per model: criterion 1 can be checked in bulk. Most unmatched 2023+ orgs are universities/institutes; the company ones left are listed in work/epoch_cands.tsv.
- en.wikipedia List_of_artificial_intelligence_companies uses absolute hrefs (https://en.wikipedia.org/wiki/...), so regexes for "/wiki/" alone miss them.

## Sources and reliability
- Appen: appen.com/contact-us (Corporate HQ Suite 8.03, Level 8, 1 Market Street, Sydney NSW 2000; US HQ 4040 Lake Washington Blvd NE Suite 320, Kirkland WA 98033), appen.com/about-us (founded in Sydney 1996), en.wikipedia Appen_(company) (founder Julie Vonwiller; 1000 employees (2024) in infobox; ASX: APX). Kirkland geocoded by US Census (street match). Sydney = city centre. High.
- Saama: saama.com/about/company/offices/ (900 East Hamilton Avenue Suite 100, Campbell CA = "Corporate Headquarters"; Pune, Chennai, Coimbatore, London, Solothurn, Warsaw, Kitchener). Notability via Epoch: OpenBioLLM-Llama3-70B/8B (2025-01-14). Campbell geocoded by US Census (street match). No founded year, headcount or funding on pages read.
- Deep Cogito: deepcogito.com ("headquartered in San Francisco", building general superintelligence); Epoch: Cogito v2.1 (2025-11-19, huggingface.co/deepcogito/cogito-671b-v2.1). No founders/founded/funding sourced.
- Nostrum Biodiscovery: own home page (founded 2016; HQ Av. de Josep Tarradellas 38, 6th floor, 08029 Barcelona; Boston office at CIC Cambridge, 1 Broadway, Cambridge MA 02142; Nostrum Suite, PELE, ChaRNABERT). Epoch: SS-pLM (2023-08-06, with BSC and ICREA). Barcelona geocoded by CartoCiudad (portal on Avinguda Josep Tarradellas, postcode 08029). Census matched "1 Broadway Ct, 02138" (wrong street) so Cambridge is a city-centre pin.

## For a human to check
- City-centre coordinates for Sydney, Pune, Chennai, Coimbatore, London, Solothurn, Warsaw, Kitchener, San Francisco, Cambridge MA were entered from Wikipedia infobox values without re-fetching each page this round (time): spot-check.
- CartoCiudad answer's portalNumber was not printed in full in my log; the script only accepted it if portalNumber == 38 and street = Tarradellas, so the address pin should be right, but confirm.
- Deep Cogito category set to frontier_lab (general open-weight LLMs; v2.1 671B is post-trained on an open base): may fit model_builder better.
- Nostrum Biodiscovery: core work mixes physics-based simulation (PELE) and AI; in scope only through its Epoch-credited model. Judge against "core product is AI it builds itself".
- Saama: also sells data/AI platform services; kept as applied_ai through its Epoch-credited medical LLMs and its agentic clinical platform.
- Appen headcount 1000 (2024) comes from the Wikipedia infobox; the underlying annual report was not opened.

## Blocked / dead ends
- rhymes.ai and wenge.com: robots.txt gave no answer (stay away). openprotein.ai robots bars us. chemix.ai returns an empty page.
- vuno.co/en/company is 404; ko.wikipedia 뷰노 is a disambiguation page (the company is 뷰노_(기업)); en.wikipedia VUNO, VinAI, H2O.ai are 404.
- Genmo: team members joined Amazon FAR (genmo.ai/about); left out.

## Not reached
- VUNO headcount (Korean DART filing would be the register source; not tried), Concentric AI and VinAI notability.
- Remaining work/epoch_cands.tsv companies: TypeSafe.ai, Caldera AI, Harcam Biomedicines, CausalLM, hexgrad (individual?), and the rest of the list.
- Wikipedia list candidates not checked: Yalo (en.wikipedia Yalo is a village; the company page is Yalo_(company)), Linagora, Trellis Data, Art Recognition, Vultr, VDURA, Undetectable.ai, Preamble, RAIC Labs, Spectre AI, NeuralGarage, Artisse AI, AI Foundation, Conversable.
- Investor portfolio pages (a16z, Sequoia, etc.).
