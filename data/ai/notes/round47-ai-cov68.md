# ai_cov68, wave 45 (2026-12-26, 08:59-09:10 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 0 records. No lead that cleared the bar was also new to our data, so the checker had no file to run on.
- `rejected.tsv`: 41 rows plus the header.
- Web searches: 0 of 2 used.
- Background processes: two FinSMEs REST fetches (PID 4926: pages 1-7; PID 5751: pages 8-14). Both finished on their own, so neither needed stopping.
- Raw downloads: none kept. The two portfolio HTML files were parsed and then deleted. Only robots files are in dl/robots.
- Scripts in `work/`:
  - f.py: refusal memory blocks whole domains and has a NEVER list. It follows no redirect automatically: each Location target is checked against the barred list, the refusal memory and robots before it is fetched.
  - pg.py and multi.py: page probes.
  - fin3.py: FinSMEs REST pages, takes a page range.
  - scr.py: screens rounds against known_*.tsv (prefix match) and prior rejections.
  - fs.py, geo.py and wlib.py: copied from wave 44.
- `work/fin3.jsonl`: FinSMEs REST titles and excerpts for search=AI, 2025-07-01 to 2025-10-01. It holds 1,400 posts on pages 1-14, from 2025-07-14 to 2025-09-30. Posts from 2025-07-01 to 07-13 were not fetched (page 15 onward).

## Refusals met
- None. No host answered 403, 429, 202 or a bot check, and work/refused.txt is empty.
- helloello.com redirected to www.ello.com. The target was checked before it was fetched.

## Sources and reliability
- Firms' own sites (home, about and company pages) were the only source for headcount and funding statements. None of the Q2 2025 leads states a headcount or a funding total.
- FinSMEs WP REST (titles and excerpts only) gave round sizes and HQ cities. It is reliable for these, but its full-text search ranks poorly for short names (Netic, Fortell, Ello, Undermind, Handshake returned unrelated posts).
- Portfolio pages:
  - airstreet.com/portfolio and khoslaventures.com/portfolio were read. Every name on them that is new to our data was already in prior rejected files.
  - Index and General Catalyst: prior-data/p_out.txt lists their names. All the AI names I screened from those lists are already known or rejected.
- Augment Technologies (goaugment.com) was verified and then found already in known_ai.tsv. My first screen used exact name matching and missed it. scr.py now matches on name prefix.

## Borderline calls for a human
- Handshake AI: the AI training-data fellowship of Handshake, a careers network. Rejected as a unit of an existing platform with no unit-level figures. It could be argued as an ai_infra division.
- 5C Group: AI data-centre provider ($835M, FinSMEs 2025-07-23). Rejected as data-centre landlord category. It would qualify if it runs a GPU cloud.
- Ello: its about page lists many team bios, but no headcount is stated. Counting bios was not treated as a stated figure.

## Not reached (leads for the next agent; their bar evidence is from FinSMEs REST, and their own sites were not read unless noted)
- Omnea (omnea.co, London, Omnea Limited): $50M Series B (2025-09-17), so it meets criterion 3 on round size. It describes itself as "The Agentic Operating System for Procurement" (home page read 2026-12-26). Open questions: scope (AI-native procurement versus procurement software), founders, founding year and offices. /about returns 404.
- Levelpath (San Francisco, AI-native procurement): $55M+ Series B (2025-06-30). It is in neither known_*.tsv nor any prior rejected file, so wave 43/44's Q2 screen seems to have missed it. Same scope question as Omnea.
- Vega (NYC): "AI-native security analytics and investigation platform", $65M across seed and Series A (2025-09-16). The total is stated. Scope is borderline (security analytics).
- Celestial AI (Santa Clara, optical interconnect for AI): $255M Series C1 (2025-08-13). It is not in known_*.tsv and may belong in the semi dataset. Check for an acquisition (Marvell) before writing.
- Valence was matched again ($50M Series B, 2025-09-26), but it was a merge-time drop, so it was not written.
- FinSMEs Q3 2025 rounds of $20-49M in work/fin3.jsonl were not screened. Neither were posts from 2025-07-01 to 07-13.
- Netic, Fortell, Undermind: own sites state no funding. A web search on a stated total could settle them; none was used.
