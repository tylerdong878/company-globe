# ai_cov32 (wave 31): vertical AI coverage, continuation — notes

## Output
- raw.jsonl: 4 records: Yalo, Kensho, Chalk, Darrow. check_raw_ai.py: 0 issues.
- rejected.tsv: 12 rows plus header (Trellis Data, Vultr, VDURA, Linagora, Undetectable.ai, Caldera AI, CausalLM, FlagAlpha, hexgrad, LMMs-Lab, UnfoldML, Harcam Biomedicines).
- Web searches used: 4 of 4 (Harcam Biomedicines, Yalo funding, ThetaRay funding, Darrow funding). Search answers were used only to find article URLs; every fact in a record comes from a page fetched with tools/t.py (robots-checked). No raw downloads kept (t.py keeps only robots files in dl/robots/; work/*.txt are short extracts).
- Re-ran the Epoch all_ai_models.csv diff (work/g5.py) against all known_*.tsv: no new company orgs since wave 30's epoch_cands.tsv. The remaining Epoch candidates are community projects, individuals or paper affiliations (rejected).

## Sources and reliability
- Yalo: yalo.ai/compania (title "Plataforma AI-first fundada en 2016"), yalo.ai/oris (Oris, "el primer Agente de Ventas Inteligente"), yalo.ai/plataforma (Yalo Agents, Agent Builder); en.wikipedia Yalo_(company) (founder Javier Mata; HQ Mexico City; $50M led by B Capital in May 2021 "for a total of $75 million"); latamlist.com 2023-12-18 and contxto.com 2023-12-20 ($20M Series C extension with Glisco Partners). Notability = criterion 3 ($75M total by 2021 plus a round in Dec 2023). funding_usd_bn left null: no source states a total after the 2023 extension. Mexico City pin from ../known_pins.tsv (19.4326, -99.1332). Medium.
- Kensho: kensho.com/about (founded out of Harvard and MIT in 2013; acquired by S&P Global in 2018; "S&P Global's AI Engine"; locations 44 Brattle Street, Cambridge MA 02138 and 55 Water Street, New York NY 10041). Both geocoded by the US Census geocoder with street matches. Notability = criterion 4 (named AI unit of S&P Global; tagged division, parent S&P Global). High.
- Chalk: chalk.ai/about (co-founders Marc Freed-Finnegan, Elliot Marx, Andy Moreland; contact 55 Stockton Street Unit 400, San Francisco CA 94108 and 43 W 23rd Street Floor 3, New York NY 10010; press list item "Chalk raises $50 million series A, May 28, 2025"). Both geocoded by Census (street matches). Notability = criterion 3 via the $50M Series A in 2025. Medium.
- Darrow: darrow.ai JSON-LD (276 5th Avenue, New York NY 10001; Census street match); maginative.com 2023-09-19 (New York-based; founded 2020; $35M Series B led by Georgian; "brings Darrow's total raised to nearly $60 million"); thesaasnews.com 2023-09-20 ("Founded in 2020 by Ben Artzi and Gila Hayat"). Notability = criterion 3. Medium.

## For a human to check
- Darrow founders are copied as the source wrote them ("Ben Artzi", "Gila Hayat"); the first founder's given name was not stated in sources read. funding_usd_bn left null because the source says "nearly $60 million", not an exact total.
- Chalk's $50M Series A appears on chalk.ai/about as a press-list headline credited to Reuters (barred for us to fetch); the fact was taken from the firm's own page. founded is null (not stated on pages read).
- Yalo started as a chatbot platform (Yalochat); it is classed applied_ai as an AI-agent company on its current site. Judge against "established software that added AI". Its former offices (Mumbai, Shanghai, Bogota, Sao Paulo per Wikipedia) were not added: no current source lists them.
- Kensho category set to applied_ai; it might fit ai_infra (retrieval layer connecting LLMs/agents to S&P Global data).
- Vultr rejected as a general cloud provider; a human may class it ai_infra (it sells GPU cloud).

## Blocked / dead ends
- SiliconANGLE REST search (siliconangle.com/wp-json) returned HTTP 403 this round.
- en.wikipedia 404s: Kensho_Technologies, SparkCognition, Landing_AI, Primer_(company). VDURA page has no infobox.
- yalo.ai/about, trellisdata.com/about, undetectable.ai/about, darrow.ai/about, chalk.ai/company, thetaray.com/press-releases are 404. unfoldml.com is an almost empty page.

## Not reached / partially checked leads (not rejected)
- ThetaRay (AML AI; thetaray.com/company: offices 122 Grand Street New York NY 10013 (Census match 40.720364, -73.999585), 6-7 St John's Lane 4th Floor London EC1M 4BG (postcodes.io 51.521011, -0.102275), Calle de María de Molina 39 Piso 5, 28006 Madrid, 8 Hanagar Street Hod HaSharon; Wikipedia: founded 2013 by Amir Averbuch, Ronald Coifman, Mark Gazit; HQ Hod HaSharon). Notability not yet sourced: only aggregator sites give the Sept 2023 $57M round and totals; need the firm's or a news article's statement.
- Avathon (formerly SparkCognition; avathon.com: "Physical AI for industrial operations", legal name Avathon, Inc.): no headcount, address or funding found on avathon.com/company; check its contact/careers pages and news for the rename.
- Other names missing from every known_*.tsv (from a quick name check, work/miss.py), not yet checked: Landing AI, Black Ore (blackore.ai home has no facts), Pindrop (pindrop.com/company 2026-12-20: Dr. Vijay Balasubramaniyan founded Pindrop in 2011; products Pindrop Pulse for Meetings/Contact Centers (deepfake and synthetic-speech detection), Pindrop BotStopper, Pindrop Protect; Wikipedia: Atlanta, 817 West Peachtree Street NW Suite 770, three founders, 160 employees in 2015 only. Needs a current headcount or funding source and a call on whether a 2011 voice-fraud firm is AI-native), Primer, Socure, Iodine Software, Ocrolus, Solve Intelligence, Patlytics, Hawk AI, Adaptive Security, Outtake, Liberate, Zesty.ai, Kettle, Roots Automation, Hyperexponential, Digits, Uptake, Cognite, Instrumental, Bright Machines, Freed, Fathom, CodaMetrix, Intezer, Simbian, Mindgard, Hunters. Several are acquired (Paige by Tempus, Casetext by Thomson Reuters, Augmedix by Commure, Featurespace by Visa, Recorded Future by Mastercard, Cytora by Applied Systems, Cape Analytics by Moody's, Tegus by AlphaSense) and should be skipped.
- Wikipedia-list names still unchecked: Art Recognition, Preamble, RAIC Labs, Spectre AI, NeuralGarage, Artisse AI, AI Foundation, Conversable.
- Investor portfolio pages (a16z, Sequoia, etc.).
