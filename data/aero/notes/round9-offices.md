# Aero wave 9c, aero_offices3: offices for aero firms held at their HQ only (2026-12-15)

Output: `review.jsonl` has 8 update records with 24 `add_offices`; `python ../check.py review.jsonl aero` reports 0 issues.
`rejected.tsv` has 48 rows. No web searches, about 24 tool calls. Every request went through `tools/t.py` (robots.txt first,
1.1 s per host; `boards8.py` and the new `win.py` hold a per-host lock across threads). No background processes were left
running. The one PDF (FACC annual report) was deleted after `pdftotext`.

## What was added

| Firm | Offices | Source | Reliability |
|---|---|---|---|
| FACC | 10: St. Martin im Innkreis, Reichersberg, Jakovlje (HR), Vienna, Bratislava, Shanghai, Pune, Melbourne FL, Wichita, Montreal | Annual Report 2025 on facc.com (its locations overview), English Wikipedia for the Austrian plants | High |
| Hanwha Systems | 5: Seongnam (Pangyo sites), Yongin, Gumi, Seogwipo (Jeju Space Center), Daejeon | hanwhasystems.com Business Sites page (street addresses) | High |
| ideaForge | 3: New Delhi, Bengaluru, Austin TX (Census address pin) | ideaforgetech.com/contactus | High for India; see Austin below |
| Kawasaki Heavy Industries Aerospace Systems Company | 2: Yatomi (Nagoya Works 1), Tobishima (Nagoya Works 2) | Japanese Wikipedia 川崎重工業, plants section | Medium (Wikipedia, not khi.co.jp) |
| Zen Technologies | 1: Orlando (Census address pin, Zen Technologies USA) | zentechnologies.com/Contact-us | High |
| Avibras | 1: Lorena SP (Lorena Unit) | avibrasaeroco.com/en/contato | High |
| Nara Space Technology | 1: Seoul (Yeongdeungpo-gu) | naraspace.com/contact | High |
| Tecnam | 1: Sebring FL | English Wikipedia (tecnam.com served a bot challenge) | Medium |

Two pins are street-address matches from the US Census geocoder (Orlando, Austin); the other 22 are city pins from each
city's English Wikipedia page, with the source's street address kept in `address` where the source gave one.

## Decisions for a human

1. **FACC.** The annual report's location graphic runs its columns together, so "engineering centers" and "partners & offices"
   can't be told apart for Vienna, Bratislava, Shanghai, Pune, Melbourne, Wichita and Montreal. All are FACC's own sites
   (Montreal is FACC Solutions (Canada) Inc., production). Left out: the customer on-site offices (Seattle, São Paulo,
   Hamburg, Toulouse) and the production partners (Zhenjiang, Bangalore). Add the on-site offices if you count them.
2. **Hanwha Systems.**
   - Jeju Space Center (Seogwipo) is described as a "satellite development, manufacturing and testing facility". It's a
     company plant, not a range, but check it against the no-test-sites rule.
   - The six field customer-support centres (Pocheon, Chuncheon, Donghae, Pyeongtaek, Jinhae, Sacheon) were left out
     because they sit at or serve military bases.
3. **ideaForge, Austin:** 5900 Balcones Drive Suite 100 looks like a shared or virtual office building. Drop it if that matters.
4. **Avibras, Lorena:** the contact page calls it the "Lorena Unit" without saying what it does. Check that it isn't a
   propellant or test site.
5. **Kawasaki:** the plants come from Japanese Wikipedia only. The held "Gifu" HQ is Gifu Works, which is really in
   Kakamigahara.
6. **Zen Technologies:** its manufacturing unit near Ravirala village (Ranga Reddy district, outside Hyderabad) isn't pinned.
7. **ST Engineering:** English Wikipedia says its US HQ moved to Herndon, VA, in 2001 and that it "operates in 52 cities
   across 21 states". Not used, because the statement may be stale; stengg.com has no office text we can read.

## Blocked or not reached

- **robots.txt bars us:** Diehl (new.diehl.com), Sierra Space, Ramon.Space, SNT Dynamics, Plasan. **No robots answer:**
  D-Orbit, EHang. **403:** ASC Pty Ltd, Synspective.
- **Script-rendered or empty:** Eutelsat's worldwide-offices page (no city names in the HTML), Bombardier (1 KB shell,
  sitemap has no location pages), KT SAT, Lumir, Victek, Intuitive Machines (302 with an empty body).
- **Own pages list only the held HQ city:** see `rejected.tsv` (Quickstep, Williams, Merlin, York, Kinéis, Latitude, Aero
  Vodochody, Wingcopter, ISISPACE, Satrec, DCX, ACSL, iQPS, APSI, Innospace, Scanway, Dhruva and others).
- **Not tried by rule:** Chinese state groups (robots-blocked in earlier rounds), Ukrainian targets, Munitions India,
  Pakistani GIDS, and the Israeli and Gulf defence groups (sites are sensitive or blocked).
- **Not reached:** Gilat (307 earlier), TransDigm, HEICO, Parker, Triumph, Honda Aircraft, Héroux-Devtek (blocked in
  earlier rounds), and the single-site US startups whose job boards (from `data/aero/careers/careers.jsonl`) show only the HQ
  city: Epirus, Momentus, Portal, Reflect Orbital, Star Catcher, Starfish, Venus, Machina Labs, BRINC.

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`.
- `tools/`: `t.py` (unchanged); `boards8.py`, `slugs8.py`, `raw.py` copied from `prior-tools/`; `build8.py` (copied, with
  HR, SK, AT, BR, IN, CA, CN and US country names added); new `win.py` (prints a window of page text after an anchor) and
  `pdfgrep.py` (robots-checked PDF fetch, `pdftotext`, grep, then deletes the PDF).
- `work/`: `j*.json` (request lists), `o*.out` (short extracts, no raw HTML), `spec1.json` and `spec2.json` (hand-checked
  decisions), `wiki.json` (pin cache).
