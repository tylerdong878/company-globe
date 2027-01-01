# ai_cov82, wave 55 (2026-12-29, 10:09-10:28 UTC)

## Outcome
- raw.jsonl: 3 records (Robbyant, microagi, Araya). `python ../check_raw_ai.py raw.jsonl`: 0 issues.
- review.jsonl: none.
- rejected.tsv: 41 rows plus the header.
- Web searches: 2 of 2 used (Atoms website, Flourish website; neither found a firm-owned site).
- Every request went through tools/t.py get(). No host refused us (no refused_hosts.txt was created). No page bodies
  were saved: only robots files (dl/robots, kept by t.py) and title/excerpt extracts (work/fin.jsonl, work/tn.jsonl,
  work/fin_screen.txt). Two background sweeps (FinSMEs PID 11125, TechNode) both finished on their own; nothing left
  running.
- Scripts (scripts/, all paths point at this folder; grep shows no other wave's folder): sw.py (FinSMEs WP REST date
  sweep), tn.py (TechNode WP REST search), scr.py and scr_tn.py (screens against ../known_*.tsv, prior-rejected and
  prior outputs; work/generic.txt removes city and common-word aliases that caused false "known" hits), g.py (page
  grep), crawl.py (homepage plus about/company links, grep for headcount, founding, HQ, funding).

## Slices covered
- FinSMEs WP REST, `search=funding`, 2026-06-01 to 2026-10-22: 23 pages, 2,271 titles and excerpts, fully paged (the
  last page reached 2026-06-01). Earlier waves had paged 2026-01 to 2026-05 and 2026-10-21 onward, so 2026 is now
  covered end to end. USD titles of $50M+ were screened, plus a non-USD screen (EUR, GBP, RMB and others) of 50M+.
  New AI-native firms found: microagi (written). The rest were known, barred, held or out of scope (rejected.tsv).
- TechNode WP REST, after 2024-01-01, terms not tried before: Series A, RMB, world model, completes financing, yuan
  financing, embodied intelligence, raises million. New lead: Robbyant (written). Others: Marvel-Tech (turbines),
  Fangqing Technology (no round size, chips).
- Japanese and Korean AI firms outside FinSMEs: checked own sites of Allganize, DeepBrain AI (aistudios.com),
  MakinaRocks, Socra AI (formerly Riiid), Antinode Audio (supertone.ai redirects there), Araya, VUNO, Algomatic,
  HEROZ, Ridge-i, Spectee, Lablup, Rapyuta Robotics, FastLabel, Crowdworks, Morpho, XL8, Datumo, Klleon,
  Deeping Source, Coxwave. Only Araya met the bar from its own pages (92 employees as of 2025-09-30).

## Sources and reliability
- FinSMEs REST excerpts: reliable for round size, date and the "X-based" line.
- TechNode article pages (robots allow): reliable for round, date, founding month.
- Firms' own sites: robbyant.com (legal entity line "Shanghai Ant Robby Technology Co., Ltd.", LingBot model list);
  microagi.ai (a JavaScript app: the imprint, press releases with "headquartered in Munich, with a research hub in
  Zurich and offices in London, New York, Palo Alto and Istanbul", founders and the $55M seed sit in the site's own
  bundle /assets/index-1AHPTKJL.js, which robots.txt allows); araya.org company profile.
- Geocoders: geo.admin.ch (microagi Zurich, Bahnhofstrasse 63, street-and-number match) and Japan GSI (Araya,
  千代田区神田佐久間町一丁目11番地 match). Other pins are ../known_pins.tsv city centres with matching region.

## Borderline calls for a human
- Robbyant: HQ Shanghai rests on the legal-entity name in its own site's footer; no street address or HQ sentence
  was found. parent set to Ant Group (TechNode calls it "Ant Group's robotics startup"/"robotics unit"; Ant Group
  also invested in the Series A). funding_usd_bn left null because no source states a total; the RMB 6 billion
  Series A (2026-12-29) is in funding_note. Founders not stated.
- microagi: category embodied_ai (it trains robotics models; its Atlas platform is a data and deployment layer, so
  ai_infra is also arguable). Founders listed as the three the site names (Bercan Kilic "Founder & CEO", Nico
  Nussbaum and Yoan Iliev "Co-founder"). funding_usd_bn null: the $55M seed is a round, not a stated total.
- Araya: business is AI algorithms and products (NeumaticAI, SubnetX, AI corrosion inspection) but it also runs
  client AI development projects; a human may class it as an AI services firm. Tag "neuroscience" is not in the
  schema's example list.
- Flourish ($500M at $2.5B, NYC, FinSMEs REST 2026-06-05): a strong lead. flourish.ai shows only "Coming soon" with
  no firm details, and the web search found only third-party coverage (Cortex AI; Bezos, Lux, GV). If a human can
  confirm flourish.ai is the firm's, it qualifies under criterion 3.
- Atoms ($1.7B, Los Angeles, Travis Kalanick): no own site found; built from CloudKitchens, Pronto (mining
  autonomy) and a transport unit, so scope is doubtful.
- Skan AI and Ridge-i were rejected as software/consultancy with AI; both are arguable.

## Not reached
- Cathedral ($160M, NYC, AI cyber warfare): website not looked for.
- More Japanese and Korean firms (Sionic AI and HEROZ's English pages redirected and were not followed; DeepBrain AI's company page,
  Holiday Robotics, Rainbow Robotics, Integral AI, Mantra, Citadel AI, Jitera, Polyuse).
- FinSMEs posts whose amount appears only in the article body; TechNode Chinese-language site and 36Kr (robots not
  checked).
