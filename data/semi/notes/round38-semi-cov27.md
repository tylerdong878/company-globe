# semi_cov27 wave 42: remaining semiconductor leads (continuation of wv41/semi_cov26)

Started 04:24 UTC; stopped fetching at 04:31 UTC on the coordinator's wrap-up order. All fetches went through work/r.py (wave 41's wrapper over tools/t.py with a per-host refusal memory in refused.json, checked before every request; its BANNED list was extended with every host BRIEF.md lists through wave 42 plus hosts earlier semi waves found closed). UA company-globe-research/0.1. Web searches used: 2 of 2 (one for 2026 chip Series B rounds, one for Kepler Computing's site). No background processes. The one downloaded PDF (Multibeam press release) was deleted after parsing; dl/pdf is empty.

## Sources and reliability
- semiengineering.com "Startup Funding" roundups for Q4 2025, Q1, Q2 and Q3 2026 (robots allow): good bulk list of chip startups with rounds, HQ cities and founding years. Most $50M+ names are already held (MatX, Positron, Fractile, XCENA, Olix, Efficient Computer, iPronics, Stathera and others).
- www.nist.gov news release of 29 July 2026 (Commerce letters of intent to 7 companies, $874M): names Kepler, Multibeam, Extropic, Thintronics, OBSIDIA, Aeluma and GlobalFoundries.
- Firms' own sites: www.keplercompute.com (home, jobs: "$468M raised", "our own dedicated 300mm fab", five people titled co-founder), multibeamcorp.com (about, contact, Aug 2026 release and its PDF), ricursive.com, extropic.ai, aeluma.com, innosilicon.com, sophgo.com. Reliable for their own facts. keplercomputing.com is a parked "/lander" page, not Kepler's site.
- US Census geocoder: street matches for Multibeam (1213 Innsbruck Dr, Sunnyvale) and Aeluma (27 Castilian Dr, Goleta).
- known_pins.tsv: San Jose pin for Kepler.

## raw.jsonl (2 records; check_raw_semi: 0 issues)
- Kepler Computing (idm, San Jose, city precision): funding_usd_bn 0.468 from its own "$468M raised"; founded 2019 and San Jose from Semiconductor Engineering's Q3 2026 roundup (a search snippet said 2018; not used); founders are the five people its site titles co-founder.
- Multibeam (equipment, Sunnyvale, address precision): founder David K. Lam (titled Founder, CEO and Chairman); meets criterion 3 on its $50M Series B (upsized from $31M; release dated 6 Aug 2026); funding_usd_bn null because no equity total is stated ("up to $205 million in strategic funding and financing" mixes funding and financing).

## Human calls
- Kepler: category `idm` because it has its own 300mm fab and designs its memory; tags memory_dram/ai_accelerator are approximate (ferroelectric 3D memory for HBM/SRAM tiers). HQ city is from Semiconductor Engineering, not Kepler's own site.
- Multibeam: about page says "Headquartered in Santa Clara" but its contact page and Aug 2026 release say Sunnyvale (1213 Innsbruck Drive); Sunnyvale used. Offices in Texas, Japan and Taiwan have no cities, so not added. Founding year not read.
- Aeluma: likely qualifies (listed as ALMU; founded 2019; Goleta HQ geocoded) but no page read names the exchange; held in rejected.tsv with the details.
- Ricursive Intelligence: held in known_ai as model_builder; a semi copy as eda_ip is a scope call (see rejected.tsv).

## Refusals met
- www.thintronics.com: HTTP 429 (Vercel Security Checkpoint). Not retried.
- www.aeluma.com: the helper's bot-check filter matched after the contact page (likely its form's captcha text on a full 200 page); treated as a refusal per BRIEF, so /careers and later pages were not requested.
- robots.txt bars us: www.teradar.com (Teradar left out).
- No robots.txt answer, stayed away: www.innosilicon.com.cn.
- Not contacted per BRIEF: glenfly.com, xiangdixian.com, houmo.ai, skorpios.com, fractile.ai.

## Not reached
- Innosilicon HQ city (still unsourced) and Sophgo headcount/funding total: both held again with what was read.
- Lisuan Technology (site not found); Glenfly (its site is on BRIEF's never-contact list).
- The Japanese, Korean and Taiwanese equipment/materials screen: nearly all named firms are already held (Kokusai, Ulvac, Ferrotec, Wonik IPS, Jusung, HPSP, Gudeng, MPI, CHPT, WinWay and others); the unheld ones (Chroma ATE, Japan Material, Kanto Denka, Duksan Hi-Metal, Mitsui High-tec, Optorun, Ushio, Ebara, Sino-American Silicon) were already screened in earlier waves (see prior-rejected); no new rows.
- A strict name screen of all four Semiconductor Engineering roundups (about 180 paragraphs) was about to run at wrap-up; only the $45M+ names with an unheld first word were checked. work/se.jsonl holds the extracted paragraphs for the next agent.
- OBSIDIA Semiconductors, Thintronics (refused), Eyeo (EUR 40M Series A; own site not tried), SiChip Micro and Celera Semiconductor ($30M Series B each; totals unknown).
