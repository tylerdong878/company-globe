# Recruiting info: notes (round 5, 2026-11-30)

Output: `recruiting.jsonl`, 139 lines. It replaces round 4's file: the 103 tiered firms come first (programs and
interview text copied from `tiers4/recruiting/recruiting.jsonl`, dates re-computed), then 36 firms that the trackers
mention and that were not tiered. Every `match` is the exact name in `all_firms.tsv`. Same fields as round 4; `programs`,
`interview` and `interview_url` are empty or null for new firms unless noted below.

## Coverage

| field | 103 tiered firms | 36 new firms | total |
|---|---|---|---|
| in a tracker (NW or Simplify) | 68 | 36 | 104 |
| intern_opens 2026 (Summer 2026 cycle) | 51 | 16 | 67 |
| intern_opens 2027 (Summer 2027 cycle) | 44 | 17 | 61 |
| any intern_opens | 56 | 24 | 80 |
| newgrad_first_seen | 44 | 16 | 60 |
| intern_locations | 63 | 27 | 90 |
| programs (any) | 13 | 3 | 16 |
| programs explicitly for 1st/2nd-years | 5 | 0 | 5 |
| interview text from the firm's own site | 19 | 0 | 19 |
| every link passes the automatic link check | 50 | 28 | 78 |

Of the 1,320 firms in `all_firms.tsv`, 112 appear in at least one tracker under some name, and 104 of them have usable
Summer 2026/2027 or new-grad data (68 tiered, 36 new). The other 8 had only older (Summer 2024/2025), off-cycle or
non-quant/SWE listings: 7 non-tiered firms get no line (AlphaGrep, Anti Capital, Aspect Capital, Jump Crypto, PanAgora
Asset Management, Scientech Research, Waterfront International) and the tiered Quadrature Capital keeps an empty line.
The Chinese firms (over 400 in `all_firms.tsv`) and almost all Indian, Australian and smaller European names still have no tracker data: the
trackers are US-centred.

## What we did

1. **Same two trackers as round 4**, reusing the downloads in `tiers4/recruiting/dl` (all taken 2026-11-30):
   - Northwestern FinTech `2027QuantInternships`: remote HEAD is still `e61d199` (2026-07-30), so nothing new. We re-ran
     `scripts/nw_history.py`, now also keeping each new role URL so links can be domain-checked.
   - SimplifyJobs internship listings (snapshots 2025-08-03, 2026-04-02 and current, merged by id) and the current
     New-Grad listings.
2. **Matching all 1,320 firms** (`scripts/match.py`): each tracker company name is normalised (case, accents, `&`,
   punctuation, legal suffixes, text in brackets) and looked up against every firm name and alias. A second pass strips
   generic words (Capital, Trading, Group, Labs...) but is accepted only when at least one application link is on the
   firm's own domain, or on an ATS board whose slug contains the firm's domain stem, full name or an alias. A third pass
   maps a name by its link domain when that domain is the firm's website (for example "Akuna Capital University",
   "Millenium", "Jump").
3. **Hand review** (`overrides.json`, `match_review.txt`): rejected 10 same-name or parent-company hits (Invesco,
   Mackenzie Investments, CC&L Financial Group, Dexterity robotics, Spectral Labs, Hilbert, Canvas Inc., League Inc.,
   Cambria countertops, the ambiguous NW row "Citadel / Citadel Securities") and dropped Renaissance Learning listings
   that Simplify files under "Renaissance". Listings are routed by title to sub-firms that are separate in our dataset:
   Point72 titles with "Cubist" go to Cubist Systematic Strategies, Man Group titles with "AHL" to Man AHL.
4. **Dates and locations** (`scripts/build.py`): unchanged rules from round 4. `intern_opens` is the earlier of the NW
   first-link date and the Simplify first-posting date for Summer 2026 / Summer 2027 quant, trading, research and SWE
   titles. `newgrad_first_seen` is the first Simplify New-Grad posting on or after 2026-06-01. Locations are normalised
   to the city. Each line's `notes` gives the per-source days, the tracker names matched, and a **link check**: how many
   of the links sit on the firm's own domain or an ATS board named after it. When the rest are on boards with initials
   or embed links (drweng, ctccampusboard, careers-sig.icims.com, scm...) we checked them by hand and say so.
5. **Early programs for new firms**: no new firm has a Simplify listing whose title names a first-/second-year,
   insight, discovery or similar programme (searched with a keyword regex over all their listings). We also ran the
   round-4 crawler (`scripts/crawl.py`, robots.txt checked for ClaudeBot, anthropic-ai, Claude-Web and `*`, 1.2 s per
   host, at most 6 pages per firm) over the 34 new firms' own sites. Pages read: 110 from 29 sites. No new firm's own pages describe a first- or second-year program. What we did find is in the lines: Mako (internships for penultimate-year students, one month from July; 18-month Graduate Trader and 12-month SWE graduate programmes), Trillium (trading intern class for students between junior and senior year, from mid-June; Summer 2027 spots 'expected to be filled by January 2027'), Cubist Quant Academy (year-long rotational program for graduating STEM students), and stated timing for Geneva ('we start recruiting ... on September 1st'), Graham ('opens mid-September'), Capula (2027 applications open on 2026-11-30) and Quantbot ('Summer 2026 internships is now closed').
6. Web searches used: 0.

## Changes to the 103 tiered firms vs round 4

Dates were re-computed for all 103; only five changed, all from better name matching:
- **Voleon Group**: was empty; now Summer 2026 2025-08, Summer 2027 2026-06, new grad 2026-06 (Simplify files it as "The Voleon Group", which round 4's regex missed).
- **Tudor Investment Corporation**: was empty; now Summer 2026 2025-09 ("The Tudor Group").
- **Chicago Trading Company**: Summer 2026 moves from 2025-08 to 2025-07 ("CTC", greenhouse board ctccampusboard, 2025-07).
- **Man AHL**: was empty; now Summer 2026 2025-09 (Man Group listings with "AHL" in the title). **Man Group** Summer 2026 moves from 2025-09 to 2025-10 as a result.
- **Point72**: dates unchanged, but Cubist-titled listings and NW's "Cubist" row now go to Cubist Systematic Strategies (a separate firm in the dataset; new line).
- Tracker titles that name student or early programs (HRT "Sophomore Internship" and "Explore HRT", Optiver FutureFocus, IMC Launchpad, Schonfeld sophomore internship, GSA women's insight programme, PEAK6 Trading Bootcamp micro-internship, Point72 Academy) are now listed in those firms' `notes`; `programs` itself is copied unchanged from round 4.

## Blocked / not read

- **robots.txt disallows our client**: edgehogtrading.com, infinitequant.com, summittxcapital.com (new this round), plus round 4's list (jumptrading.com, quantlab.com, valkyrietrading.com, davincitrading.com, virtu.com, qube-rt.com, teza.com, campusjobs.mlp.com). We read nothing from them.
- **TLS certificate verification failed**: careers.point72.com and campus.point72.com (Cubist Quant Academy listings), hbk.com. We did not retry with checks turned off.
- **Other**: sevenresearch.com did not resolve (DNS); eagleseven.com/careers returned 404. Several sites gave only a homepage or blog pages to the crawler (Galaxy, GMO, Weiss, Keyrock, ISAM, PICTON, BlackEdge, Deeter, Stevens), so their student pages, if any, were not reached within 6 pages.
- No web searches and no Wayback requests this round.

## Reliability

- Same caveats as round 4: tracker dates show when a posting reached the tracker, which can lag the firm's real opening
  by days or weeks. NW stopped updating on 2026-07-30, so Summer 2027 dates after July come from Simplify only.
- Matches by exact name or alias are reliable; all other matches had to pass the link check or a hand check. The one
  match we could not confirm is **AXQ Capital -> Axiomquant Investment**: the dataset lists "AXQ Capital" as an alias,
  but the listings are NYC roles on a greenhouse board `axq`, while the firm's website is `axqcap.cn`. The line says so.
- Small firms often appear with one or two listings, so a missing cycle usually means "not listed", not "no internship".

## Candidate firms to add

Quant-category Simplify names not in `all_firms.tsv`: **Blockhouse**, **Seven Eight Capital** (NW tracker), **DL Trading**,
**Intropic**, **MerQube**, **Mustard Systems**, **Talos Trading**, **BestEx Research**, **Alphataraxia**,
**NumerixS Quant**, **Onyx Capital Group**, **Fasanara Capital** (we only have Fasanara Digital), and larger
non-quant names with quant roles (StoneX, Castleton Commodities, Bracebridge Capital, Farallon, Davidson Kempner).
