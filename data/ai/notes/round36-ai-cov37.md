# ai_cov37 (wave 33): vertical AI coverage, continuation: notes

## Output (appended as I go)
- raw.jsonl: 4 records: Fathom, Cognite, Pindrop, Patlytics. check_raw_ai.py: 0 issues.
- rejected.tsv: 4 rows plus header: Black Ore, Simbian, Mindgard, Outtake.
- Web searches: 2 of 3 so far (Pindrop $100M financing; Outtake Series B). Used only to find URLs; every fact comes from a page fetched with tools/t.py.
- No raw downloads kept: t.py keeps only robots files in dl/robots/; work/*.py are my scripts.
- The usage limit paused this agent at ~09:28; it resumed at 13:12 with deadline 13:36.

## Sources and reliability
- Fathom: fathom.ai home JSON-LD (2026-12-20): founder Richard White, alternateName Fathom AI / Fathom Video, parentOrganization Superhuman. ycombinator.com/companies/fathom (2026-12-20): Founded 2020, W21, Team Size 95, status Acquired, San Francisco. Notability: criterion 2 via YC team size. Confidence medium.
- Cognite: Norway's Enhetsregisteret API (data.brreg.no, 2026-12-20): COGNITE AS, org no 918274758, founded 2016-12-07, antallAnsatte 352, business address c/o Aker Tech House, John Strandruds vei 10, Fornebu; COGNITE LLC registered at 3200 Gracie Kiltz Lane Ste 200, Austin TX 78758. en.wikipedia Cognite: founded 2016, co-founder John Markus Lervik, HQ Oslo with offices in Tokyo, Houston and Austin (lead text), $150M Series B from TCV in 2021; customers. cognite.com/en home: "Deploy and Scale Industrial AI". Notability: criterion 2 (register headcount). Coordinates: Fornebu from its en.wikipedia page (city precision); Austin city pin (Census found no match for the street address). Confidence medium.
- Pindrop: pindrop.com press release, July 17 2024: $100M debt financing from Hercules Capital; "headquartered in Atlanta, GA, was founded in 2011 by Dr. Vijay Balasubramaniyan, Dr. Paul Judge, and Dr. Mustaque Ahamad"; backers. pindrop.com home (products). HQ street address 1115 Howell Mill Road Suite 700 from pindrop.com/careers JSON-LD (prior wave), Census street match. Greenhouse board pindropsecurity (linked from pindrop.com/careers): 17 postings, all remote (US, UK, Ukraine, EMEA), so no other offices. Notability: criterion 3 on the $100M 2024 financing. Confidence medium.

## For a human to check
- Pindrop: notability rests on a $100M financing that is debt, not equity. No source I could read states total funding (biometricupdate.com bars us; a search snippet said $200M+ equity, not used). Is voice-security ML "AI-native"? I said yes (its site sells deepfake detection and AI fraud scoring).
- Cognite: AI-native call is borderline (Wikipedia calls it a SaaS/IIoT data platform; its site now sells "Industrial AI"). employees 352 is the Norwegian entity's register headcount only. Wikipedia's infobox puts HQ in Phoenix, Arizona (uncited), its lead text says Oslo, the register says Fornebu: I used Fornebu and left Phoenix out. Wikipedia's 367 (2026) employee figure has no citation, so I did not use it.
- Fathom: acquired by Superhuman (which we hold, as Superhuman / Grammarly). Consider whether it should stay a separate record (parent set) or become an alias of Superhuman. It is a horizontal meeting notetaker, not vertical AI.
- Patlytics: patlytics.ai news releases (Dec 9-10 2026 Japan expansion; LegalTech Startup of the Year): boilerplate "has raised $65M, including a $40M Series B led by SignalFire"; dateline "NEW YORK and TOKYO", team in Otemachi, Tokyo; Paul Lee is Co-founder and CEO (Arthur Jen is CTO and co-founder per patlytics.ai/about, read by the prior wave). funding_usd_bn 0.065 from that stated total. HQ New York is taken from the dateline. founded is null (no page I read states it). Confidence medium.

## More for a human
- Patlytics: HQ city comes from a press-release dateline, not an address. Both offices use city pins.

## Blocked / dead ends (this wave)
- robots.txt bars us on www.blackore.com, businesswire.com, ventureburn.com, biometricupdate.com.
- ycombinator.com 404 for patlytics, instrumental, outtake, freed, simbian, mindgard, black-ore, liberate, digits, codametrix, landing-ai (none are YC under those slugs). YC slugs checked and already held by us: salient, darrow, happyrobot, retell-ai, vapi, bland-ai, greenlite (now Bretton AI). Too small on YC: hyperbound (30), truewind (30), casca (40), hona (32), cair-health (6), keye, glass-health, abel, parahelp, tamarind-bio, sweetspot.
- Cognite's Wikipedia infobox employees (367, 2026) has no citation.
- Pindrop's Greenhouse board (pindropsecurity) lists only remote roles.
- A last script that scans news pages of Liberate, CodaMetrix, Instrumental, Digits, Zesty.ai, Ocrolus, Landing AI, Intezer and Freed for funding boilerplate ran past the deadline; I did not use its output.

## Not reached / partly checked (not rejected)
- Ocrolus: "Raised $110M in venture funding" (ocrolus.com/company); HQ Financial District NYC; offices Noida and Gurugram. Still needs a since-2023 round or a stated headcount.
- Landing AI, Digits, Freed (548 Market St PMB mailbox address, SF), Zesty.ai, Intezer, CodaMetrix, Instrumental, Liberate: no headcount or funding total found on their own pages yet. A press-release "About" paragraph (as with Patlytics) is the best next lead.
- Investor portfolio pages were not reached.
- Web searches used: 2 of 3.
