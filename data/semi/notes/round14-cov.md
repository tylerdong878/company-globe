# semi_cov5 wave 18: remaining semiconductor leads

Pages read 2026-12-19, 05:40-05:42 UTC (the run started at 05:40 against a 05:52 deadline, moved to 05:48). Web searches used: 0 of 4. All fetches went through tools/t.py (robots-aware, UA company-globe-research/0.1). Scripts parsed in memory (work/a.py, work/b.py); no raw pages saved.

## Records
- raw.jsonl: 0 records (no candidate cleared the notability bar in the time available).

## Rejected (rejected.tsv)
- **iDEAL Semiconductor**: idealsemi.com reads fine (home, /about/, /newsroom/, /contact-us/). /about/ names three founders (Mark Granahan, founder and CEO; David Jauregui, founder and CTO; Michael Burns, founder) and the Super Q silicon power MOSFET platform. The newsroom's first page shows no funding total, and no headcount was found. Rejected for now; a human or later round could check older newsroom pages or a news source for a stated funding total (the firm would be `fabless`, HQ probably Bethlehem PA, not confirmed from the contact page).
- **Furuya Metal**: ja Wikipedia infobox: TSE Prime 7826 (listed 16 Jul 2013), founded 22 Aug 1968 (business from Mar 1951), 361 consolidated staff as of 30 Jun 2021, business is industrial precious-metal products (platinum, iridium) and temperature sensors. Not chip materials as its main line, so rejected. Borderline: it sells sputtering targets and crystal-growth crucibles used by chip and electronics makers; a segment split was not read.

## Sources and reliability
- idealsemi.com and ja.wikipedia.org both served cleanly.

## Not reached
- companiesmarketcap's semiconductor lists for Japan, South Korea and Taiwan (still the main open lead).
- Vertical Semiconductor and Openchip (both need a funding total or headcount), the diversified Japanese makers listed in prior-notes-wave17.md (Lintec, Adeka, Nissan Chemical, Sumitomo Bakelite, Hoya, Toppan, DNP, Kyocera, AGC), and the USD 50m+ chip-startup sweep.
- Stay away from pulsic.com, ealc.com.tw, sahasra.co.in (no robots answer) and semron.ai, lacelithography.com (bar us).

## companiesmarketcap sweep (05:41-05:42 UTC)
- companiesmarketcap.com/semiconductors/largest-semiconductor-companies-by-market-cap/ (page 1 and ?page=2; 167 firms in all; the per-country URLs I tried 404) was read through t.py. Firms from Japan, South Korea and Taiwan whose first name-word is in no ../known_*.tsv: **Lite-On Technology** (Taiwan, rank 56), **Maruwa** (Japan, 101), **Sino-American Silicon Products** (Taiwan, 109), **Tomen Devices** (Japan, 137). None were checked (no time), so none are in rejected.tsv.
- Leads for the next round: Sino-American Silicon Products is the listed parent of GlobalWafers (which we hold); a human should decide whether the parent gets its own record or an alias on GlobalWafers. Tomen Devices is likely a distributor and Lite-On a diversified electronics maker (both likely excluded, but confirm from their own sites). Maruwa makes ceramic parts and substrates; its main segment needs checking.
- The list covers only listed firms that companiesmarketcap files under semiconductors; Japanese materials makers filed under chemicals are not on it.
