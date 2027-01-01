# apac_fill, aerospace round 3: careers, main sites and figures for the 78 Asia-Pacific firms (read 2026-12-07)

Web searches: 0. All fetches went through `tools/t.py` (copied from ../t.py), using a thin `tools/net.py` shim so the
AI round's `task1.py`/`crawl.py` crawler runs on it (per-host lock, 1.1 s spacing, robots for ClaudeBot, anthropic-ai,
Claude-Web and `*`). Raw downloads (`dl/`, `work/pages/`, `work/boards/`) were deleted. `work/` keeps the crawl
results (`raw.jsonl`, `trace.jsonl`), Wikipedia infobox extracts (`wiki.jsonl`) and pins (`pins.json`).

## Outputs
- `careers.jsonl`: 50 firms, all with a careers link; 5 with a board count: ispace (Lever `ispace-inc`, 53),
  SkyDrive (Greenhouse `joblist`, 70), Astroscale (BambooHR `astroscale`, 51), Dawn Aerospace (Workable
  `dawnaerospace`, 26), DroneShield (Greenhouse `droneshield`, 23). Other ATS seen with no count API used: HERP
  (ArkEdge, Terra Drone), HRMOS (Axelspace, iQPS), Feishu (LandSpace), recruiter.co.kr (KAI).
- `unresolved.jsonl`: 28 firms, reason in `evidence`.
- `review.jsonl`: 20 update records, 49 offices added (all city pins), 7 figures set (employees 4, founders 2,
  funding_note 1).

## Hand fixes to the crawl
- BEL: the crawler's `/join` match was the joint-venture page; dropped (unresolved).
- Pindad: its 'Careers' link is https://www.pindad.com/career-info (crawler had resolved it to the homepage).
- KAI and Hanwha Systems: homepages redirect by script; careers links taken from the target pages' menus, not loaded.
- AECC: '领军人才' is a talent-profile page, dropped; its board host aecc.iguopin.com is barred by robots.txt.
- Innospace: board host innospace.career.greetinghr.com is barred by robots.txt (unresolved).
- Astroscale: BambooHR board counted by hand from its public list (students link points to it); `jobs_early` null.

## Sources and reliability
- Firm sites (good, current): BDL company profile, Hanwha Aerospace and LIG site lists, Cochin Shipyard location page,
  TASL contact page, EOS contact page, Fleet contact/about, Austal homepage and facilities, Terra Drone company page.
- en Wikipedia: BEL units (history section; describes when units were set up, so current status is implied, not
  stated), HAL Tumakuru, GRSE Ranchi, KAI Goseong, TASL Vadodara, Austal shipyards, Astroscale Harwell, Gilmour Bowen,
  employees for AVIC (407,344, 2021) and Satrec Initiative (383, 2024), both with references.
- ko Wikipedia for the Hanwha Systems listing (272210, KOSPI 200 navbox and a cited broker report).
- Job boards: ispace, SkyDrive, Astroscale postings gave offices with 2+ postings.

## Blocked or avoided
- robots.txt bars or unreachable: cssc.net.cn, cetc.com.cn, casic.com, csgc.com.cn, en.norincogroup.com.cn,
  grse.in, pal.co.id, pixxel.space, cas-space.com, chinasatnet.com.cn, i-space.com.cn, ehang.com, tcabtech.com,
  aecc.iguopin.com, innospace.career.greetinghr.com. asc.com.au answered 403. synspective.com (bot wall in round 1)
  was not fetched. investorhub.eos-aus.com answered 429, so EOS's ASX listing is still unconfirmed.

## Check.py
- It flags `funding_note` in Hanwha Systems' `set` as unsupported: for `aero` the script falls back to the quant keys
  (`aum_*`). BRIEF.md lists `funding_note` as a valid `set` key, so the record was kept; drop it if the merge disagrees.

## Borderline calls for a human
- Left out as possibly sensitive: Hanwha Aerospace's Boeun munitions and propellant plant, LIG's Anheung office (next
  to the national test range), HAL's Nashik and Kanpur airfields (shared with the air force). Chinese defense groups
  got nothing beyond their HQ.
- Hanwha Aerospace's Daejeon sites include propulsion and propellant work; kept as company plants on its own page.
- EOS Abu Dhabi is at Tawazun Industrial Park, Ajban, pinned at the Abu Dhabi city centre.
- Astroscale UK: the board says "Didcot", Wikipedia says Harwell; named Harwell.
- SkyDrive: 44 more postings say only "Aichi"; the HQ (Toyota) is in Aichi.
- Fleet Space founders: only Flavia Tata Nardini is named as co-founder on the page read.
- Bharat Dynamics' Bhanur unit isn't pinned (no en Wikipedia coordinates).
- Uncited infobox headcounts not used: KAI 5,222 (2024-03), Hanwha Aerospace 3,704 (2024), Austal 4,479 (2025;
  the homepage figure was used instead), Norinco 216,339 (2023), AECC 72,000 (2025), TASL 7,978, CASC 174,000 (2014),
  EHang 233 (2020), Synspective 200 (2024), Gilmour 201, Astroscale 130 (2020); CETC 150,000 is cited but undated.
- Hanwha Systems: en Wikipedia's Hanwha_Systems redirects to the Hanwha group page, so its infobox was ignored.
- CSSC's founding year stays null (the infobox's 1982 predates the 2019 merger).

## Not reached
- Offices for ST Engineering (no locations page found), Mazagon Dock (mainland yard not named), MHI's aircraft unit,
  Kawasaki's aerospace works (Gifu Works is at Kakamigahara, Nagoya Works 1 at Yatomi, but the network page extract
  didn't tie them to the aerospace unit), Subaru, IHI, AIDC, Hyundai Rotem, DroneShield's Netherlands HQ (city unnamed).
- Founders for most startups (Orienspace, CAS Space, Geespace, i-Space, Innospace, Axelspace, ACSL, Terra Drone,
  SkyDrive, AutoFlight, Raphe): the company pages name CEOs, not founders. Founded years for Fleet, Digantara,
  AutoFlight, TCab, Raphe and the Japanese units: not found on pages read.
