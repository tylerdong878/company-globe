# ai_cov49 (wave 37): vertical AI coverage, continuation: notes

Started 12:03 UTC (after the usage reset; nothing had been written in this folder before). Slice: healthcare/science AI names from prior-notes-wave35 "Not reached", insurance names (Ushur, CLARA Analytics, CyberCube), Korean listed medical-AI firms (Deepnoid, JLK, Coreline Soft), then Accordance, Arga Labs, Thread AI, DeepScribe.

Method: work/scan.py reads each firm's home page, its sitemap and linked about/contact/careers pages, then up to four URLs whose path mentions raising/series/funding, and greps them for funding totals, headcounts, founding and HQ lines plus JSON-LD. Run as four parallel batches (a-d), each launched once (PIDs in work/pids.txt).

## Records written (raw.jsonl)
- Inspiren: PR Newswire release from Inspiren (NEW YORK, Sept 10 2026): $70M Series C led by NewView Capital, "brings Inspiren's total funding to $225 million"; "Founded in 2016 by former Green Beret and cardiothoracic nurse Michael Wang". HQ New York from the dateline (city pin). Product name from the site menu ("Inspiren Ecosystem"). Criterion 3.
- Quibim: own release (Valencia and New York, January 28 2025): $50M Series A (single round = criterion 3; funding_usd_bn null, no stated total). quibim.ai/contact lists Valencia (Headquarters) Avenida Aragón 30, Madrid Calle de Alfonso XII 62, Barcelona Avda. Diagonal 640, New York 230 Park Avenue (Spaces), Cambridge UK 184 Cambridge Science Park. CartoCiudad matched Aragón 30 (Valencia) and Alfonso XII 62 (Madrid) by street and number; Diagonal returned 641, not 640, so Barcelona is a city pin. founded null (not stated on pages read).
- CLARA Analytics: AlleyWatch funding report (9/11/23, reposted on claraanalytics.com/news): "Founded by Jayant Lakshmikanthan in 2016, CLARA Analytics has now raised a total of $60.5M in total equity funding"; Series C $24M led by Spring Lake Equity Partners. Address from claraanalytics.com/contact-us (440 North Wolfe Road, Sunnyvale), Census match. 2023 articles call it Santa Clara-based; I used the current contact-page address.
- DentalMonitoring: dentalmonitoring.com/about-us: "400+ employees in 18 countries", "Founded in 2014", five offices Austin, Paris, London, Sydney, Hong Kong; €45M third round backed by Vitruvian Partners (no date given). Contact page addresses: Paris 75 Rue de Tocqueville (IGN housenumber match), Austin 10801-1 N Mopac Expy Suite 320 (Census, three near-identical matches; first used), Hong Kong V Point 18 Tang Lung Street (ALS), Tokyo 2-3-9 Hatchobori (GSI), Sydney (Eveleigh) city pin, London city pin (no address). FOR A HUMAN: HQ Paris is my reading (the French "Europe" office; no "headquarters" wording). Basel and Istanbul entries are authorised representatives, not offices, so not pinned.
- Ushur: own newsroom (Santa Clara, February 7 2023): $50M Series C led by Third Point Ventures (criterion 3, single round). ushur.ai/contact-us: 3975 Freedom Circle #870, Santa Clara (Census match) and Bengaluru (HSR Layout; city pin). Founders from the about page (Simha Sadasiva CEO & Co-Founder, Henry Peter CTO & Co-Founder). FOR A HUMAN: AI-native call (CX automation platform now sold as AI agents).
- Sensi.AI: release text via The AI Insider (Oct 22 2025) and Tech Funding News (Oct 10 2025): $45M Series C led by Qumra Capital, "brings the company's total funding to over $98 million"; TFN: "Founded in 2018 by CEO Romi Gubes alongside Nevo Elmalem and Alon Brener". HQ "Sensi HQ 701 Brazos Street Austin, Texas 78701" from the sensi.ai footer (Census match). Found the release copies with web search 1 of 3 (Yahoo copy not used: Yahoo is barred).
- CytoReason: own release page (July 17th, 2024): "CytoReason Secures $80M from OurCrowd, NVIDIA, Pfizer, and Thermo Fisher Scientific ... Establish US Hub in Cambridge" (criterion 3, single round). Company page: Tel Aviv (Azrieli Round Tower, Begin 132) and Cambridge MA (One Broadway); both city pins (Census matched only Broadway Ct/Ter, so rejected). Founders David Harel (Co-founder and CEO) and Shai Shen-Orr (Co-Founder & CSO). HQ Tel Aviv: listed first; FOR A HUMAN.
- MindRank: mindrank.ai/en/about calls itself "AI Native Pharma"; timeline: "2026 Jul Raised $52M in Series B funding", "2023 Jul Secured $23M in Series A+". Footer lists Hangzhou, Shanghai, London, Guangzhou; careers page defaults to Hangzhou. FOR A HUMAN: HQ Hangzhou is my reading (listed first; no "headquarters" wording), and whether an AI drug-discovery biotech with its own clinical pipeline belongs (I used model_builder, like CuspAI/Chemify).
- Healthee: own releases: $50M Series B led by Key1 Capital (New York, April 22 2025) and $32M Series A (March 4 2024); "Guy Benjamin, CEO and Co-founder". HQ New York from the dateline. FOR A HUMAN: AI-native call (benefits platform built around its AI assistant Zoe; boilerplate "AI-powered health and benefits platform").

## Rejected (rejected.tsv, 18 rows)
Robots-barred: Collate, Anumana, Coreline Soft. Out by project decision or not AI-native: CyberCube (analytics), Truveta (data), Cytovale (diagnostic device), VieCure (oncology software). Below the bar or no figure: Brellium, Accordance, AITRICS, Arga Labs, Thesis Care, DeepScribe, Videa, QuantHealth, Thread AI, ChemLex, Soley Therapeutics.

## Blocked / dead ends
- ROBOTS_DENY: collate.com, anumana.ai, corelinesoft.com. JS-only or empty pages to our fetcher: proxima.bio, soleytx.com, chemlex.com, cytoreason.com news list (templated).
- quanthealth.ai /resources/* release URLs from its sitemap answer 404.
- Census geocoder: "1 Broadway, Cambridge MA 02142" matched only Broadway Ct/Ter (not used). CartoCiudad: Diagonal 640 Barcelona returned 641 (not used).
- My first background launch (four batches with & in one shell) ran only batch a; b, c, d never started, and I relaunched them once each as separate background jobs (all finished; no process of mine left running).

## For a human
- HQ readings without "headquarters" wording: DentalMonitoring (Paris), CytoReason (Tel Aviv), MindRank (Hangzhou).
- AI-native calls: Healthee, Ushur, MindRank (AI drug-discovery biotech with its own clinical pipeline).
- Sensi.AI funding_usd_bn 0.098 is the stated floor ("over $98 million").
- Korean listed firms JLK (jlkgroup.com/en: KOSDAQ-listed, AI R&D Center at JLK Tower, 5 Teheran-ro 33-gil, Seoul; JLK, Inc. registered in Ochang, Cheongju; US office 5201 Great America Pkwy Suite 407, Santa Clara; Japan office Nihonbashi Muromachi, Tokyo) and Deepnoid (Korean-only pages; Dubai branch 2024): no stated headcount on their own pages; DART not tried. Not written, not rejected.

## Outcome
- raw.jsonl: 9 records (Inspiren, Quibim, CLARA Analytics, DentalMonitoring, Ushur, Sensi.AI, CytoReason, MindRank, Healthee); check_raw_ai.py: 0 issues.
- rejected.tsv: 18 rows. Web searches: 2 of 3 (Sensi.AI total; Proxima).
- Stopped 12:14 UTC on the coordinator's wrap-up message.

## Not reached
- Proxima (ex-VantAI, New York/Boston): web search 2 found an $80M seed led by DCVC with NVentures (January 13 2026) at dcvc.com/news-insights/proxima-raises-80m-in-seed-financing-led-by-dcvc-to-reprogram-protein-protein-interactions/ and techfundingnews.com. Strong criterion-3 lead; read the DCVC page and write it.
- JLK and Deepnoid headcount (DART or English IR reports); Syneron Bio, Aureka Biotechnologies (domains unknown); Ibex Medical Analytics (ibex-ai.com refuses us: needs another source).
- Optional address geocodes: Quibim New York (230 Park Ave), CytoReason Cambridge MA, Ushur Bengaluru are city pins.
