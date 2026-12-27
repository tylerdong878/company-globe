# ai_cov72, wave 47 (2026-12-26, 09:41-09:45 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- raw.jsonl: 1 record (HPC-AI Tech). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- rejected.tsv: 7 rows plus the header (Peptone, Protect AI, Akur8, Fortell, Fetcherr, Genmo, Gradient AI). Genmo and
  Gradient AI are "not finished" rows, not final rejections.
- Web searches: 0 of 2 used. No barred hosts, no archives, no keys.
- Scripts in work/: f.py (copied from ai_cov70, with the wave-47 NEVER list added), multi.py, cand.py (FinSMEs WP
  REST name search), geo.py (copied, not run). Data: work/cand1.out (FinSMEs REST hits for Fetcherr, HPC-AI, Akur8).
- Background process: cand.py (timeout wrapper PID 1948, python child PID 1951), started from work/. Stopped by PID
  1948 at the wrap-up order; 1951 exited with it (both confirmed gone). It had covered Genmo, Fetcherr, Fortell,
  HPC-AI and Akur8 (no FinSMEs hits for Genmo or Fortell). Gradient AI, Protect AI, Range, Pantheon, Vizit, boon,
  Revv and Peptone were not searched. Nothing else was started and nothing else was stopped.
- Raw downloads: pages were parsed in memory. Only robots files are saved, in dl/robots.

## Refusals met
- None. There were no 403, 429, 202, bot-check or near-empty answers, and work/refused.txt is empty.
- protectai.com redirects to www.paloaltonetworks.com/ai-security/prisma-airs. That is an acquisition, not a refusal.
- The Ashby posting API (api.ashbyhq.com) for Genmo was not read. The copied f.py blocks all of ashbyhq.com. My edit to
  allow only api.ashbyhq.com was denied by the session's permission check, so I left the block in place.

## Sources and reliability
- HPC-AI Tech:
  - hpc-ai.com home page JSON-LD: legal name "HPC AI TECHNOLOGY PTE. LTD.", address Singapore.
  - company.hpc-ai.com/company: "Prof. Yang You, Founder"; develops Colossal-AI; "HPC-AI Technology, Inc. is a
    global company".
  - FinSMEs REST: $50M Series A on 2024-09-30, describing it as "San Francisco, CA-based"; $6M seed and angel round on
    2022-09-15, describing it as "Beijing, China-based".
  - Coordinates: the Singapore/Singapore row of ../known_pins.tsv, at city precision.
- The firms' own sites, read 2026-12-26, were reliable for offices and founders. FinSMEs REST excerpts are reliable
  for round size and date only.

## Borderline calls for a human
- HPC-AI Tech HQ: I chose Singapore, from the firm's own JSON-LD and its Pte. Ltd. copyright line. FinSMEs called it
  San Francisco-based in 2024 and Beijing-based in 2022. Founded year and employee count were not stated. The firm
  site does not mention Open-Sora, so notable_models is empty.
- Akur8: rejected because it presents itself as actuarial software. It meets the round bar ($120M Series C, 2024-09)
  and its pricing is ML-native, so it could come in as applied_ai if a human decides so.
- Fortell: an AI hearing-aid maker with its own clinics. I held it as a medical-device and hardware business, and no
  total was stated on its own pages.

## Not reached
- Genmo: it meets the Epoch bar (Mochi 1). I still need an HQ source. Its privacy and terms pages and its boards were
  not read. Its home page says "members of our team have joined Amazon Frontier AI & Robotics", so check that it is
  still active.
- Gradient AI: Boston HQ and "founded in 2012" are on its who-we-are page. Founders, offices and a source for the
  $56.1M round still need reading.
- Fetcherr: needs a stated total. Its offices are recorded in the rejected row.
- Q3 2024 names not checked: Seeq, Gcore, PayZen, IntelePeer, Ujet, finally.
- Q4 2024 USD 20-50m rounds not checked: Range, Pantheon AI, Vizit, boon AI, Revv.
