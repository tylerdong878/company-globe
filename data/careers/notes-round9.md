# Quant careers, round 9 (2026-12-15): notes

## Output
- `careers.jsonl`: 6 lines, all updating existing lines that lacked a count. Every field of the current line is repeated (Kadoa fields, students_url, in_round2), and round 9's evidence is appended to `evidence`.
  - Dymon Asia Capital: 22 (Greenhouse board `dymonasiacapitalsingaporepteltd`, 21, plus HiBob `dymon`, 1; both linked from dymonasia.com/join-us/). 9 early.
  - Aspect Capital: 8 (HiBob `aspectcapital-94a5ce`, linked from its careers page). 4 early (intern and placement titles).
  - Final: 6 (Comeet company C0.009; the token is in final.co.il/career/). All in Ramat Hasharon.
  - LO:TECH: 4 (Homerun feed feed.homerun.co/lotech, linked from careers.lo.tech). London 2, New York 2.
  - Record: 6, a count of distinct PeopleHR opening links on recordfg.com/careers/, not an API total.
  - InCommodities: 11, a count of distinct /jobs/ links across incommodities.com/join and its four region pages (one unsolicited-application posting left out), not an API total. `ats_name` is `own_page`, as for D. E. Shaw and G-Research.
- `review.jsonl`: empty. No board gave 2+ on-site postings in a city we lack (see LO:TECH below). `check.py` run on it.
- `rejected.tsv`: 200 firms with reasons.
- Tools in `tools/`: `discover.py` (ATS links on careers pages), `joblinks.py` (same-site posting links), `hand1.py`-`hand3.py` (board reads), `probe_eu.py` (EU Lever/Greenhouse slug probe), `assemble.py`, `finalize.py`. Raw results in `work/`.

## Method
1. Fetched the careers pages of the 24 biggest targets and listed every ATS-like URL in the HTML (hrefs, script srcs, escaped URLs in inline JSON). That found HiBob, Comeet, Homerun, PeopleHR, Umantis, Rippling and a Greenhouse board on a regional host (job-boards.anz.greenhouse.io) that round 7 had not read.
2. Read each board's public endpoint through `t.get` (robots.txt first). The HiBob job-ad API needs a `companyidentifier` header, so it was called with curl after the same robots check (`t.robots`).
3. Ran the same discovery on the next 90 targets with a careers URL: only GAM Cantab showed a board (the parent's Workday, so no count).
4. Slug probe of api.eu.lever.co for 170 targets (Lever EU host; round 7 probed only the US hosts). Greenhouse's EU API host was skipped: its robots.txt gave no answer.
5. Early roles: titles matching intern(ship), graduate, campus, student, trainee, placement, new grad, co-op, summer analyst; apprentice and recruiter titles excluded.

## Borderline calls for a human
- **Dymon's two boards are summed** (22). The HiBob board holds one Systematic Commodities role; the rest are on Greenhouse. The Greenhouse board's UI is on the ANZ host, but the US API (boards-api.greenhouse.io) served it; boards-api.anz.greenhouse.io's robots.txt gave no answer, so it was not used. "Bangalore, Singapore" (one posting) is counted under Bangalore.
- **Dymon's "2027 AI Equity Long/Short (ELS) Fellowship"** is not counted as early (no early keyword).
- **LO:TECH New York:** 2 Homerun postings (business development associates) are in New York, which we lack as an office, but the feed doesn't say on-site or remote, so no office was added.
- **Aspect "China":** one HiBob posting is sited "China" (a compliance role for the China team); Shanghai is already an office.
- **Optiver:** the jobs page server-renders 16 posting links (none in Amsterdam), clearly a filtered subset, so no count.
- **SBB Research Group:** its Rippling board API returned an empty list; not recorded as 0 because the page may use a different board id.

## Blocked or not reached
- robots.txt bars us: insight.futuresfirst.com (Futures First's jobs API), kbit.pinpointhq.com/postings.json (Kbit). boards-api.eu.greenhouse.io and boards-api.anz.greenhouse.io gave no robots answer, so we stayed away.
- Script-rendered, no count: DRW (Next.js listings), Danske Commodities, Tradias (JOIN), Enflux (Zoho), Quoniam (Umantis list empty), Constella (BambooHR list empty).
- No board links in HTML: Two Sigma, PEAK6, Hudson Bay, LMR, Rokos, Capula, Quadeye, Polymer, AlphaGrep (greenhouse-legacy.js but no slug).
- 404 careers pages: Dimensional (us-en/careers), Centiva.
- Not attempted: Chinese firms (Moka/Feishu boards), firms barred by robots.txt (Jump, Millennium, Quantlab, Virtu, QRT, Da Vinci, Teza, Valkyrie), Citadel and Citadel Securities (403), and targets past the first ~115 for discovery.

## EU Lever probe result
- The probe (PID 2848, one copy, exited by itself at about 07:20 UTC) tried 170 targets under two slugs each (domain stem and joined name) on api.eu.lever.co: no boards found. The Greenhouse EU half did nothing, because boards-api.eu.greenhouse.io's robots.txt gave no answer. Each of the 170 firms has that reason in `rejected.tsv`.
