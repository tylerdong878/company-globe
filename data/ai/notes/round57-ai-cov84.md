# ai_cov84, wave 57 (2026-12-30, 05:36 UTC start)

## Outcome
- raw.jsonl: 3 records (ILLUIN Technology, DeepLang AI, FutureHouse). `python ../check_raw_ai.py raw.jsonl`: 0 issues.
- review.jsonl: 1 line (Pinecone HQ, from the follow-up task below).
- rejected.tsv: 42 rows plus the header, one per lead checked.
- Web searches: 2 of 2 used (AutoArk/无界方舟's website; Beijing Yuanshi/元石科技's website).
- Every request went through tools/t.py. Hosts that refused us this wave (now in refused_hosts.txt): tasi.ai, yuanshi.ai,
  jueqing.com (near-empty pages; domain guesses), lingyiai.com and troy-info.com (403; domain guesses, likely
  unrelated firms), meti.go.jp (403, the GENIAC page). No page bodies saved; dl/ holds only t.py's robots files.
  No background processes.
- Scripts in scripts/ (paths point at this folder; grep shows no other wave's folder): peek.py, after.py, geo.py,
  scr_list.py, scr_names.py (copied from wave 56, path changed), mid.py (text slice), titles.py (title probe, 8
  threads), ign.py (IGN Géoplateforme geocoder), rescreen.py (re-screens wave 56's Epoch org extract splitting
  multi-org credits), w1-w3.py (record writers).

## Records
- ILLUIN Technology (illuin.tech): Epoch credits it with ColPali (2024-07-05, lead org). Its site describes an enterprise
  AI platform (Dialogue, Analyze, Automate, nAIxt) plus forward-deployed engineers; founded 2017 at Paris-Saclay
  (JSON-LD and about page). HQ from the JSON-LD and the contact page footer: Morning Co-Working, Tour EDF, 20 Place de
  la Défense, 92800 Puteaux; IGN Géoplateforme matched the house number (score 0.96). Staff "210+" (a floor) and
  "€25M+ from Seven2" (a floor, one investor) were not used. Jobs are only on Welcome to the Jungle (barred).
- DeepLang AI (deeplang.ai, 北京深言科技有限责任公司): Epoch credits LingoWhale-8B (2023-11-01). Home page: founded
  2022-03, incubated from THUNLP and BAAI; products 语鲸 (lingowhale.com) and 深言达意 (shenyandayi.com). No street
  address on the site, so HQ is a Beijing city pin (known_pins.tsv, region Beijing).
- FutureHouse (futurehouse.org): Epoch credits ether0 (2025-06-05, sole org). About page: "a nonprofit independent
  research organization based in San Francisco, founded in 2023 by Sam Rodriques and Andrew White"; Edison Scientific
  (already listed) spun out of it in 2025 to commercialise the tools. City pin (known_pins.tsv, San Francisco CA).

## Borderline calls for a human
- ILLUIN Technology: the HQ address is a coworking space (Morning, Tour EDF). It is the only address the site
  gives, so I pinned it as HQ; downgrade to a Puteaux city pin if coworking addresses should not be street pins.
  Category applied_ai; part of its staff are forward-deployed engineers (services-like), but it sells its own
  platform and its researchers built ColPali. Founders empty: the French about page names Robert Vesoul as
  "cofondateur et président-directeur général" but no other co-founder, and partial lists are dropped.
- DeepLang AI: founders empty. The site's 创始人介绍 names only 岂凡超 (CEO) in Chinese characters; I did not
  romanise it.
- FutureHouse: a nonprofit. Its flagship programme is now a fellowship (Millennium Fellowship), and Edison
  Scientific sells the AI tools. It still says it builds and validates AI systems, and Epoch credits it alone with
  ether0, so I wrote it as model_builder with the nonprofit tag. Earlier nonprofits (EleutherAI, Earth Species
  Project) were rejected for having no office; FutureHouse states San Francisco.
- Tigerobo (虎博科技): Epoch credits TigerBot-70B (2023-09). Its site now calls it an AI technology service provider
  focused on GEO (generative-engine optimisation) R&D and services, alongside NLP, search and knowledge-base
  products. Rejected as services; a human may disagree.
- Neural Group (formerly Neural Pocket): www.neural-group.com (the bare host gave no robots answer; the www host
  did) states 360 group members, HQ in Tokyo Midtown Hibiya, founded 2018-01-22, and describes itself as applying AI
  to entertainment and marketing, growing by M&A of marketing firms. Held as a scope question (rejected.tsv).
- Cylingo Group (心言集团): Epoch credits Xinyuan (2024-05). Founded 2011; its main product since 2013 is the 测测
  psychology-test app, with AI added from 2019. Rejected as an app firm that added AI.

## Sources and reliability
- Firms' own sites: good for illuin.tech, deeplang.ai, futurehouse.org, ghelia.com, heroz.co.jp, neural-group.com,
  cylingo.com, tigerobo.com. Script-only shells with no readable facts: sapeet.com, tasiai.cn (TasiChat),
  lingju.ai (serves crawlers a script shell in its host's anti-crawler mode; not worked around), heroz.co.jp/ir/.
- Epoch: wave 56's extract (prior-tools/wave56-work/epoch_orgs.tsv), re-screened locally with multi-org credits split.
  Co-author-only credits (StarCoder, MolmoAct 2, SCUBA-D) were treated as too weak, as wave 49 did for Datasaur.
- IGN Géoplateforme geocoder (data.geopf.fr/geocodage): worked.

## Leads from the TASK list
- Written: DeepLang AI, ILLUIN Technology (Epoch leads), FutureHouse (found in the re-screen).
- Rejected: OpenProtein.ai (robots deny), EvolutionaryScale (now "part of Biohub"), HEROZ (still no readable staff
  count: company info, recruit site and IR pages checked; IR loads by script), Selvas AI (no staff count; its
  greetinghr board is barred), Shisa.AI (no notability evidence), Spiral.AI (own site not found; spiral.ai is an
  unrelated firm), Ghelia, Sapeet, AutoArk, Beijing Yuanshi, Guangzhou Lingju, Cylingo, TW3 Partners, SpeakLeash,
  Valence Labs and a set of big-company or community Epoch orgs (see rejected.tsv; those marked "not fetched" were
  judged by name).

## Not reached
- The small Chinese Epoch-credited firms with no website found (no search budget left; guessed domains missed):
  Chengdu Tasi (TasiChat; tasiai.cn is a script-only chat app), Shanghai Lingyi (Baigong), Zhujian Intelligence,
  Shanghai Xingzhi (Aha), Shanghai Digivio, Shanghai Shuheng (Mingzhi Guwen), Suzhou Jueqing Diyu, Wuxi Sixiang
  (Jinshi), Jiangsu Huizhi (CarrotAI), Zhixin Shuchuang (Chongqing) (Phoenix), Shuchi Information (Hanhai), Xiaoyu
  Intelligence (Yunnan), Troy Information Technology (Gezhi), Zhejiang Lianxin (洞见人和), Beijing Zhijing Yunchuang.
  Each needs one search to find its own site; Epoch credit would qualify them.
- The rest of the a16z names after "Inductive Bio" (mostly non-AI or seed-stage); only Infinite Athlete, Irreverent
  Labs and Julep were checked (rejected).

## Follow-up task: missing HQs (06:00 UTC)
- Written to review.jsonl: Pinecone. hq_city New York; pinecone.io/company/ says "New York City HQ | 127 W 26th St. 6th
  Fl. | New York, NY 10001". add_offices gives the New York office that address (US Census street match, 40.745184,
  -73.992167, is_hq true) in place of the old 1375 Broadway. `python ../check.py review.jsonl ai`: 0 issues.
- Skipped, no HQ city stated on the firm's own pages, and no English Wikipedia article (titles tried: Arize_AI, Axiom_Math,
  Fireworks_AI, Genesis_AI, Positron_AI, PrismML, Crusoe_Energy, Crusoe_(company); "Crusoe" is a disambiguation page
  with no company entry):
  - Arize AI: the privacy policy says only "Our Company is based in the United States"; about and contact pages name
    no city.
  - Axiom Math: home, careers, mission and press pages name no city (careers looks script-loaded).
  - Crusoe: the homepage's Organization JSON-LD gives address "Denver, CO", but no page says "headquarters". Our record
    has San Francisco first. Left for a human: Denver is plausible but not stated as HQ.
  - Fireworks AI: about, contact and privacy pages name no city. Its terms are a PDF on cdn.sanity.io; a legal place
    of business would not count, so I didn't read it.
  - Genesis AI: the site is a script shell (about 450 characters of text).
  - Positron: the privacy policy says only "Our company is based in Nevada, USA" (state, not city).
  - PrismML: home, about, terms and privacy pages name no city.
  - Modal: not contacted (barred by name).
