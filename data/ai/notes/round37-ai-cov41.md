# ai_cov41, wave 34 (2026-12-21, 05:14-05:29 UTC)

Output: `raw.jsonl` (3 records: Cinder, Aaru, Tolan), `rejected.tsv` (see count in final reply).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 3 of 3 (Ocean Security total, Cinder total,
Aaru Series A). No barred hosts used; no raw pages kept (scripts parse in memory; only robots files in dl/robots).
Scripts in `work/` (wave-33 scripts repointed, plus rv.py = Radical portfolio page reader, rl.py = Radical slugs not
in our data, fl.py = p_out.txt leftovers filter, kh.py = Khosla tagline -> name/website mapper, ab2.py = Ashby/Greenhouse
location counter, ck.py = name/domain check against known_*.tsv, w5-w7.py = record writers).

## Sources and reliability
- Lightspeed .md pages (lsvp.com/companies/<slug>.md): good for stage, founded year, founders; no amounts.
- radical.vc/portfolio/<slug>/ pages (WordPress, robots OK): name, website, one-paragraph description, founders,
  investment year, "Acquired" flags; sometimes a funding sentence (Cinder: "bringing total funding past $60M").
- Firm sites: delphina.ai, mantic.com, spara.com/press, generalmagic.inc/press, offdeal.io/about-us,
  artificial.agency/news, cinder.ai press release, tolans.com all state amounts plainly.
- ycombinator.com/companies/cinder-2 (YC profile): Founded 2022, Team Size 30, NYC. /companies/cinder is a 404.
- redpoint.com post (2026-04-22): "Redpoint is leading Aaru's $80M Series A"; founders named only as "Cam, Ned, and
  John" there, so Aaru's founders are left empty (no page with full names was readable; vanityfair.com bars us).
- upstartsmedia.com (Alex Konrad, 2026-10-19): Tolan raised $30M from USV and Khosla; launched 2023, formerly Portola,
  headquartered in San Francisco, co-founded by Quinten Farmer, Evan Goldschmidt and Ajay Mehta.
- Khosla portfolio page (khoslaventures.com/portfolio): cards give a tagline, stage and website; kh.py maps taglines
  to names. Most AI names there are already in known_ai.tsv.

## Records and borderline calls for a human
- Cinder (New York): trust-and-safety platform with AI agents; the investor page calls it "the only AI-native
  platform" in a partner quote. Total "past $60M" comes from radical.vc (lead investor's page) and, per the web
  search, Dealroom; the firm's own release gives only the $41M Series B (2026-05-12). employees 30 is the YC
  profile's Team Size (may be stale; release says it plans to double headcount). Its Ashby board (linked from
  cinder.ai/careers) shows 6 New York roles and 1 London role, so only New York is listed. confidence medium.
- Aaru (New York HQ; San Francisco, London, Singapore per aaru.com/about "Our offices"; Ashby: NYC 23 on-site,
  SF 6, Singapore 3, EMEA 6). Bar met by the single $80M Series A (Redpoint, 2026-04-22). funding_usd_bn left null
  because no source states a cumulative total (earlier seed amounts undisclosed). founded and founders null/empty.
  confidence medium.
- Tolan (San Francisco; alias Portola): tolans.com states "backed by $60M+ in capital"; the $30M round is dated
  2026-10-19 by Upstarts Media. Category applied_ai (consumer AI companion app). confidence medium.
- Duvo (Index; New York/London dateline, team in Prague): $32M Series A (2026-10-14) and "~50 people across Europe &
  the US" on duvo.ai/company. I read "~50" as not a stated 50+ and rejected it; a human may accept it.
- Cellular Intelligence (formerly Somite, Khosla): "over $47M" Series A (2025-05) plus an undisclosed AMD Ventures
  investment; likely over $50M in total but no source states it. Rejected.
- Sword Health (Khosla) now brands itself as AI care; not probed (digital-health firm founded 2015, likely
  "established software with AI added").
- Lightspeed names from the TASK: Darwinbox and Bloomreach rejected as established software with AI added; Oligo,
  P0 Security and ProjectDiscovery as security vendors; Ocean Security as under $50M ($28M total).

## Not reached
- Index leftovers (about 330 unheld names in prior-data/p_out.txt): probed only the AI-looking ArthurAI, DeepScribe,
  Behavox, Duvo, EthonAI, Natoma, nexos.ai, Vooma, Thread AI, Tofu. Not probed: Ankar, Arondite (no figures on home),
  Superlinked, Alta, Covariant (Amazon deal), Crossing Minds and Humanloop (both reportedly acquired, not verified),
  Kayrros, Sylvera, Worldover, Valdera.
- General Catalyst leftovers (A-C only in p_out.txt): Aaru done; 1001 Ai, Agentmail, Argmax, Arphie, Autoscience,
  Bindwell, Bolna, Arga Labs, Afori, Commure (healthcare platform, scope question) not probed.
- Air Street leftovers: Jack & Jill, Andesite-like names done; Gandeeva, Studio Atelico (empty page), Athenian, Flow
  Engineering, Tachyon, Hedera, Quest, Villa, Unit, Optimal, Clove not probed; LabGenius and Town.com barred by robots.
- a16z leftovers (about 756 names): probed Valar Labs, Backflip AI, Catena Labs, Coactive, Rabbit, AKASA, Rasa,
  FurtherAI, Counsel Health (robots), Cluely, Promptfoo, Deepcell, Bayesian Health (all rejected). Otter.ai also
  rejected (Wikipedia and otter.ai/careers give no cited headcount or recent round). Not probed: Civitai, Reface, Mem, Glif, General Translation, Toma, ConductorAI, Knownwell, Infinite Machine.
  AKASA and Rasa are the likeliest to pass with a news source that states a total (no web searches left).
- Khosla: Inkitt (AI-personalized stories; reading platform, likely not AI-native) and Sword Health not probed.
