# ai_cov83, wave 56 (2026-12-29, 23:15 UTC start)

## Outcome
- raw.jsonl: 1 record (Jitera). `python ../check_raw_ai.py raw.jsonl`: 0 issues.
- review.jsonl: none.
- rejected.tsv: 13 rows plus the header.
- Web searches: 1 of 2 used (Cathedral's website).
- Deadline: `date -u` read 23:21 and then 01:32 at the next check, well past 00:05. I can't tell where the time went (no
  command ran long in the foreground). I stopped and wrapped up as soon as I saw it.
- Every request went through tools/t.py. No host refused us (no refused_hosts.txt). No page bodies were saved: only
  robots files (dl/robots, kept by t.py) and extracts in work/ (crawl1.txt, crawl2.txt; epoch_orgs.tsv is the
  2023+ org/model/date/country columns of Epoch's CSV, read in memory; ep_leads*.tsv are screen outputs).
  No background processes started.
- Scripts in scripts/ (every path points at this folder; grep shows no other wave's folder): crawl.py and g.py (copied
  from wave 55, path changed), peek.py (title, JSON-LD, text, links), after.py (text after a pattern), geo.py (GSI and
  Census), ep.py (Epoch CSV), scr_ep.py / scr_list.py / scr_lines.py / scr_names.py (screen names against
  ../known_*.tsv, prior rejected files and prior outputs), w_jitera.py (writes the record).

## Leads from the wave 55 "Not reached" list
- Jitera: written. jitera.com/ja/corporate/company/ states 従業員数 100名 (group-wide, as of 2026-09), HQ in Nishi-Shinbashi,
  Tokyo, plus Fukuoka, Singapore (JITERA PTE. LTD.) and Palo Alto (Jitera Inc.) offices, and that it was founded
  2017-08 as iRuuza. Geocoders: GSI matched Fukuoka to the house number and Tokyo to the block (一丁目２番, the same block-level match wave 55
  used for Araya). Census matched 214 Homer Ave, Palo Alto. Singapore is a city pin from known_pins.tsv.
- Rejected: Cathedral (stealth, no website of its own; cathedral.ai is for sale), Polyuse (construction 3D printing),
  DeepBrain AI ($41M total stated), Citadel AI, Integral AI, Mantra (47 staff, 2025-12), HEROZ (no headcount
  found), Sionic AI, Holiday Robotics (robots.txt denies us).
- Flourish: not rechecked.

## Other leads
- Wave 15's own list (Netic, Monaco, Enter, EloElo, Letta, Ello, Undermind, Scite, Handshake AI) and the AI-looking
  names in the a16z, Index, General Catalyst and Air Street lists (prior-data/p_out.txt) were all already in
  known_*.tsv or prior rejected files.
- Epoch all_ai_models.csv (robots OK): I screened orgs with 2023+ models against our lists. New: EvolutionaryScale
  (rejected: see below), DeepLang AI (深言科技), Illuin Technology, OpenProtein.ai and a set of small Chinese firms
  (Chengdu Tasi, Beijing Yuanshi, Guangzhou Lingju, Shanghai Lingyi "Baigong", Zhujian, Xingzhi, Digivio, Shuheng,
  Jueqing, Sixiang). work/ep_leads_all.tsv lists them. None was probed.
- Japanese and Korean names screened: Moreh, Nota AI, Cinnamon AI (robots deny us) rejected. Not probed: Selvas AI,
  Neural Pocket (now neural-group.com), Shisa.AI, Spiral.AI, Ghelia, Sapeet.

## Borderline calls for a human
- Jitera: category applied_ai (development AI agent plus an "AI context platform"); ai_infra is also arguable. It ran
  contract development services from 2020, and its current business line is AI products only. Founders are left
  empty: the site names its representative (栁澤 直) only in Japanese and doesn't call anyone a founder. The Palo Alto
  address is the US entity's address on the company page; it may be a small or registered office.
- EvolutionaryScale: Epoch credits ESM3. Its home page now sends careers to biohub.org and links CZ Biohub's
  LinkedIn page, which suggests it is now part of the nonprofit CZ Biohub. If it is still a distinct company, it
  meets criteria 1 and 3.
- HEROZ: a listed AI firm. The headcount is likely in its securities report, but the IR page loads documents by
  script only (the host is probably xj-storage, which is barred).

## Not reached
- The Epoch-credited leads above (DeepLang AI, Illuin Technology, OpenProtein.ai, the small Chinese firms).
- Selvas AI, Neural Pocket, Shisa.AI and Spiral.AI; the rest of the a16z names (mostly non-AI or seed-stage).
