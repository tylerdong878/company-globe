# Wave 9, ai_offices: Wikipedia pages and guessed company-profile pages for AI firms held at HQ only (2026-12-15)

## Method (new angles, not repeating rounds 10 and 11)

1. **Wikipedia** (`tools/wave9.py wiki 200`): the first 200 rows of `targets.tsv`. English `/wiki/<name>` (then the
   first ASCII alias); a page counts only if it contains the firm's website domain. Firms with a CJK alias also get
   ja/zh/ko Wikipedia `/wiki/<alias>`. One thread per Wikipedia host, so 1.1 s+ spacing holds. It keeps the infobox
   (600 chars) and sentences pairing office wording with a city we don't hold for that firm.
2. **Company-profile paths** (`tools/wave9.py site 310`): for targets headquartered in CN, HK, JP, KR and TW, it tries
   11 guessed paths (`/company/`, `/company/profile/`, `/company/overview/`, `/en/company/`, `/ja/company/`,
   `/corporate/`, `/about/`, `/en/about/`, `/about-us/`, `/contact/`, `/en/contact/`), which rounds 10 and 11 reached
   only when the homepage linked them. Same extraction, short (70-char) contexts.
3. All requests through `tools/t.py` (robots.txt first). No pages saved; extracts in `work/wave9.jsonl`
   (`tools/view9.py`). Background PIDs in `work/pids.txt`.
4. Pins (`tools/build9.py`): the pin already in our ai offices table for that city, else English Wikipedia.

## Results

`review.jsonl`: **2 update records adding 2 offices**, both city pins reused from our ai offices table.
`python ../check.py review.jsonl ai`: 0 issues. `rejected.tsv`: 8 leads checked and left out. Web searches: 0.

| Firm | City added | Evidence |
|---|---|---|
| Z.ai | Singapore | English Wikipedia (read 2026-12-15): "Z.AI has offices in the Middle East, United Kingdom, Singapore, and Malaysia" (2025) |
| Blitzy | Pune | English Wikipedia (read 2026-12-15): the company "operated a second office in Pune, India" (cited passage) |

Yield was low: the Wikipedia pass matched 49 English pages to targets by domain (67 same-name pages were
skipped because they lack the firm's domain), and only 3 sentences paired office wording with a new city. The guessed
profile paths on CN/HK/JP/KR/TW sites returned mostly JS shells or board-member biographies.

## Sources and reliability

| Source | Reliability |
|---|---|
| English Wikipedia sentences on offices (Z.ai, Blitzy) | Medium: secondary, with citations; Z.ai's is dated 2025 |
| Wikipedia infoboxes (ja/zh/ko) | High for HQ, but they gave no new office cities |
| Guessed company-profile paths | Low yield: only ABEJA and Turing pages answered with office words, both biographies |

## Decisions for a human

- **Z.ai:** Wikipedia also names offices in the Middle East, the United Kingdom and Malaysia without cities. Not added.
- **Blitzy Pune:** the Wikipedia sentence is past tense ("operated a second office"); the cited press source was
  not re-read because Wikipedia's citation lookup returned no reference text.
- **Preferred Networks:** its ja Wikipedia infobox lists a US subsidiary, Preferred Networks America, Inc., with no city.
- **Saltlux:** ko Wikipedia says it has local subsidiaries in the US and Vietnam (no cities).

## Blocked or limited

- **Wikipedia 429s:** running the 200-row pass and a 27-URL targeted list at the same time drew 429s on en/ja/zh.
  I stopped the first pass (PID 3106, see `work/pids.txt`) and re-read the 14 failed pages one at a time 2.5 s apart
  (`tools/seq9.py`); all answered 200 or 404. Rows 0-199 may have missed some pages during the 429 spell (non-200
  answers are skipped silently by `wave9.py`), so a later re-run of `python -I tools/wave9.py wiki 200` could add a few.
- **SiliconANGLE REST search** (`tools/news9.py`): `wp-json/wp/v2/posts?search=` now answers **403**, so the 90-firm
  news pass found nothing. Don't retry it.
- **robots.txt denied the profile-path crawl** for 12 firms: Apollo Go, CloudWalk Technology, DP Technology, Galbot, Joinsilicon, Silicon Intelligence, Tage iDriver, Telexistence, Wenge AI, X Square Robot, Zhuoyu Technology, rinna.
- Krutrim, UBTech (en), Minieye, iMotion and Abnormal Security have no English Wikipedia page under those titles.

## Not reached

- HKEX prospectus "Properties" sections for listed targets (UBTech 9880, Minieye, iMotion, Biren 6082, MiniMax 0100,
  Z.ai 2513, Airdoc): these list leased offices by city and are the best untried source for the Chinese firms.
- Japanese company-profile pages on JS-only sites; Chinese feishu/moka/zhiye boards (as in rounds 10 and 11).

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`
- `tools/`: `t.py`, `wave9.py` (wiki, site and urls modes), `seq9.py`, `news9.py`, `view9.py`, `build9.py`
- `work/`: `wave9.jsonl`, `news9.jsonl` (extracts only), `spec1.json`, `urls1.tsv`, `urls2.tsv`, `pids.txt`, logs
