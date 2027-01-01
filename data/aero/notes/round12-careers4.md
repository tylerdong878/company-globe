# Aero wave 12, careers counts, fourth pass (2026-12-17 UTC)

Stopped early at about 11:17 UTC because the coordinator asked everyone to wrap up (usage cap). No web searches. Every request
went through `tools/t.py` (robots.txt first per host, 1.1 s per host). Scripts: `tools/p30.py` (for targets with **no careers
line**: finds the careers link on the homepage, falls back to /careers and /en/careers, then looks for Greenhouse, Lever, Ashby,
Workday, Personio, Recruitee, Breezy, BambooHR, Rippling and Oracle HCM links and reads their public APIs; it also spots iCIMS,
UltiPro, Dayforce, Paylocity, CSOD, SuccessFactors and others by name), `tools/asm30.py` (writes outputs, no network).
Background processes: p30 PID 1792 (stopped by PID after I found a bug in its link parser: it read only double-quoted hrefs),
then p30 PID 2947 (fixed version, stopped by PID at wrap-up). `work/p31.jsonl` (28 named rows) and `work/p32.jsonl` (no-line rows) keep compact
extracts (title and location per posting). No pages saved.

## Outputs

- `careers.jsonl`: 5 lines, `checked: "2026-12-17"`.
  - Astronics: 86 postings on Greenhouse board `astronicscorporation` (embedded on astronics.com/us-jobs, linked from
    astronics.com/careers), jobs_early 2. **For a human:** that board is only the careers page's United States list. The Canada
    list (astronics.com/canada-jobs) and the France list (francejobs.astronics.com, its own system) are separate and weren't
    counted, so 86 understates the group total a little. The evidence field says so. Set it to null if counts must cover the
    whole group (MBDA's count was left null for a similar reason).
  - ThinKom Solutions: 17 postings on BambooHR `thinkom` (linked from its careers job-post pages), jobs_early 0; Hawthorne 14, Oklahoma City 3.
  - New link-only lines (count null) for firms that had no line: Hindustan Aeronautics Limited (hal-india.co.in/careers),
    Aselsan (aselsan.com/en/career), Hindustan Shipyard (hslvizag.in/careers).
- `review.jsonl`: 2 records, 4 `add_offices` (Astronics: Redmond WA 16, Kent WA 6, Irvine CA 3; ThinKom: Oklahoma City 3).
  Pins are city centres (`precision: city`), reusing the English-Wikipedia city coordinates already in the repo's datasets (no new
  geocoding). check.py: 0 issues.
  - Not added: Astronics Waukegan IL (7 postings). The repo had no city coordinate for it, and wrap-up came before a Wikipedia fetch. Add it next pass.
- `rejected.tsv`: 61 firms checked and left without a count, with reasons.

## Findings for later passes

- Named rows re-read (careers URL known): systems seen but no public count API used: EchoStar and Viasat (iCIMS), Panasonic
  Avionics (iCIMS), Nammo (CSOD), Chemring (Paylocity), AM General, Barnes Aerospace and Williams International (UltiPro),
  MDA Space (UltiPro Canada, recruiting.ultipro.ca/MAC5000MCDW), De Havilland Canada (Dayforce), Bombardier (SuccessFactors
  career5). Teledyne's careers page HTML no longer shows the Workday link that an earlier round saw. Mercury Systems' careers page didn't answer (status 0).
- No-line rows: robots.txt bars us (or gave no answer) for CASIC, GIDS, PGZ, Diehl (redirects to new.diehl.com, barred),
  Pivdenmash, Roketsan, Garden Reach, Korean Air Aerospace, ARCA, Havelsan, PAL Indonesia, Plasan, SAMI, Ovzon, Divergent.
  403 on the homepage: BAE Systems, Safran, Melrose, ASC, Leonardo DRS, EDGE Group, Iridium, TransDigm. IAI and Rafael answer
  with HTTP 247 (bot challenge). No careers link in the served HTML, and no /careers page: AVIC, Bharat Electronics, Hyundai
  Rotem, GMV, Hellenic Aerospace, Victek, Loar Group, Zastava (all probably loaded by script).
- Skipped by rule: .cn and government hosts (CSSC, CSGC, Indumil, Norinco); Escribano (no website). Northrop, Rocket Lab, Isar,
  Hexcel and Helsing stay out.

## Not reached

- No-line rows after Plasan in targets order were not probed with the fixed script: Rafael (247), Saudi Arabian Military
  Industries, Intuitive Machines, Iridium, AIDC, EHang, Gilat, HEICO, Innospace, Scanway, Spacecom, Synspective, TransDigm, York
  Space Systems, GomSpace, Space Pioneer, InSpace, Spacety, Pixxel, CAS Space, Firehawk, H55, Heaviside, Lanteris, Tecnam,
  Singularity, Kraken, AECC, AutoFlight, China Satellite Network Group, D-Orbit, FAdeA, Honda Aircraft, i-Space, Indonesian
  Aerospace, KB Pivdenne, Motor Sich, Ramon.Space, Shanghai Spacecom, Sierra Space, Space42, SpinLaunch, Stark, TCab, Triumph Group.
  The first (buggy) run reached some of them: York Space Systems and AIDC homepages answer 200, and Intuitive Machines gives a 302.
  A rerun of `tools/p30.py` (it now reads both quote styles and tries the /careers fallback) should cover them; startups such as
  Sierra Space, York, Pixxel, D-Orbit, H55 and Stark are the likeliest to have Greenhouse, Lever or Ashby boards.
