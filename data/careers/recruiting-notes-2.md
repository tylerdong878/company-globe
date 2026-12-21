# Round 11 recruiting: notes (checked 2026-12-02)

Outputs:
- `recruiting.jsonl`: 25 lines, same shape as `data/careers/recruiting.jsonl`, holding only the fields found this round.
- `careers.jsonl`: 23 lines.
- Scripts (copied to `scripts/`): `api.py`, `api2.py`, `crawl.py`, `wayback.py`, `build.py`.
- Extracts in `dl/`: `api_extract.json`, `api_content.json`, `crawl.json`, `wayback.json`.

No raw HTML was saved; the page text extracts were deleted after review. Web searches used: 0.

## What was checked

1. **Job-board APIs** for all 96 non-skipped targets: known slugs from `careers.jsonl`, plus guessed slugs for firms with no known board. A guess counts only if the board name matches the firm.
   - Boards read: Greenhouse (`first_published`), Lever (`createdAt`), Ashby (`publishedAt`) and Workable (`published_on`).
   - 52 boards answered. Never `updated_at`.
   - For ambiguous no-year intern titles, the posting text was read for "Summer 2027" or a graduation window.
2. **Own-site crawl** of 89 firms:
   - robots.txt checked for ClaudeBot, anthropic-ai, Claude-Web and `*`; at most 11 pages per firm, 1.2 s per host.
   - Pages followed: careers and students pages, plus linked pages about programs, interviews and events.
   - Each page was keyword-scanned and then read by hand.
3. **Wayback CDX** for 20 internship and careers pages, covering 2026-01-01 to 2026-12-02, collapsed by digest. Up to 14 captures per page were read, looking for an internship mentioning 2027.
   - D. E. Shaw: all 18 captures were read for quant "Summer 2027" titles.
4. **Careers links** for the 20 targets that had none:
   - Homepage links were parsed. If the homepage gave none, `/careers`, `/join` and similar paths were tried once.

## Results

| field | firms | notes |
|---|---|---|
| `intern_opens` 2027 | 5 | New: Squarepoint 2026-05 (GH), Gelber 2026-09 (GH), Trexquant 2026-09 (Workable, Beijing role), D. E. Shaw 2026-07 (Wayback). Millennium 2026-08 is the firm's own stated date ("applications will open on August 3") and confirms the tracker. |
| `newgrad_first_seen` | 1 | DV Trading 2026-05 (GH "2027 Quantitative Trader Graduate (DV QES)"), earlier than the tracker's 2026-08. |
| `programs` | 5 firms, 10 entries | Bridgewater (4, including the Summer 2028 internship for the Class of 2029), Marshall Wace (2 insight days), PEAK6 (2, for juniors), Point72 (2028 Academy internship for Dec-2028–Jul-2029 graduates), BlackRock (Spring Insight Event, firm-wide). |
| `interview` | 15 | All were gaps: Balyasny, WorldQuant, AQR (India page), Marshall Wace, Graham, Man AHL (Man Group text), Trexquant, GSA, BlackRock, Capula, PEAK6, CTC, Wintermute, TransMarket (topics only), APT. |
| careers links | 5 new of 20 missing | Rokos, Mingshi, VivCourt, NK Securities, APT Portfolio. Also students pages added for Man Group, Man AHL and Brevan Howard. |

**API checks that only confirm the tracker month,** so no field was written:

HRT, DRW, Akuna, CTC, Five Rings, Flow Traders, PDT, Schonfeld, Walleye, Xantium, Acadian, Aquatic, TransMarket, Graviton, Old Mission, Belvedere and Winton.

**API dates later than the tracker,** so the tracker stands:

Point72, AQR, Verition, Voleon, Capstone and Maven.

**Stated timing that is not a dated observation,** kept in `notes` only:
- Tudor: "Recruiting ... begins in the last quarter of the year prior".
- Graham: "application opens mid-September".
- Quadrature: "Applications open September until December".
- VivCourt: "Typically early in the year, between February and March".

## Reliability

- **`first_published` can be stale.**
  - Some boards reuse postings: Point72's "Summer 2027 Quantitative Research Internship" shows 2024-08-15, and Squarepoint's Singapore and London 2027 postings show 2024 and 2025. Five Rings has one similar posting.
  - So dates before 2026 were ignored for Summer 2027.
  - The API only shows roles open now, so an opening month from it is an upper bound: earlier roles may have closed.
- **No-year intern titles were not used** unless the posting text names Summer 2027 or a 2027–28 graduation window.
  - That leaves GSA (2026-05-29), Engineers Gate (HK 2026-05, SG 2026-10), ExodusPoint (HK 2026-11), Radix (2026-04) and Man Group (Shanghai 2026-09) undated, as possible but unconfirmed Summer 2027 openings.
- **The D. E. Shaw Wayback date is a bracket:**
  - Quant Summer 2027 roles are absent on 2026-05-06 and present on 2026-07-13; the 2026-06-03 capture had no readable listing.
  - Its "Proprietary Trading Intern – Summer 2027" was already listed on 2026-01-09, the window start.
  - A human should decide whether that trading role counts as the opening, which would make it 2026-01 or earlier.
- **Lower-confidence fields:**
  - Gelber's only 2027 posting is a discretionary trading internship.
  - Trexquant's date comes from a Beijing role.
- **Interview texts are quotes or close paraphrases from each firm's own pages.** Caveats:
  - AQR's text covers its Bangalore internships.
  - Man AHL reuses Man Group's student-page text.
  - BlackRock's is firm-wide.
  - TransMarket lists interview topics, not stages.
  - CTC's and PEAK6's are complete step lists.
- **Unverified slug match:** the Greenhouse board `aptportfolio` is named "APT Research" and has 0 jobs, so it was not linked to APT Portfolio.

## Blocked or not read

- **Skipped by rule (robots.txt bars AI crawlers):** Jump, Virtu, QRT, Da Vinci, Teza, Quantlab and Valkyrie, including their job boards; also campusjobs.mlp.com.
- **Citadel, Citadel Securities:**
  - Their sites return 403 and were not fetched.
  - No public Greenhouse board was found for either.
- **HRT:**
  - Its site was not fetched.
  - Its Greenhouse board API (`wehrtyou`) is allowed by boards-api.greenhouse.io robots.txt and was read.
- **TLS verification failed:** careers.point72.com. We did not retry it.
- **404 to our client:**
  - squarepoint-capital.com/careers
  - winton.com/careers
  - radix-trading.com/careers
  - quadrature.ai/careers/insight-programme/
  - point72.com/careers/
  - dvtrading.co/campus-recruiting/
- **Script-rendered pages, so no text:**
  - Homepages: Dimensional, Tianyan, Evolution (jhlfund), Rokos.
  - Several careers pages: XTX, GTS, CFM, Quadeye, Acadian, Verition, Five Rings, PDT, Vatic, TGS, Headlands.
- **Partly loaded:** Balyasny's internships FAQ answers, including "Do you have internship programs for freshmen and sophomores?", did not load.
- **Chinese firms:** only careers links were attempted. WizardQuant's career pages were read, with no program or interview text found.
- **Robots.txt and Defender:** no other robots.txt disallows were hit, and Defender removed no downloads.

## For a human to decide

1. Whether to adopt API or Wayback dates that are later than the tracker as corroboration only. Our rule: we never replace an earlier tracker month.
2. D. E. Shaw 2027: use the quant bracket (2026-07) or the trading role (≤2026-01).
3. Whether firm-stated recurring timing (Tudor, Graham, Quadrature, VivCourt) should populate `intern_opens`.
4. Whether to keep junior-only programs (PEAK6) and firm-wide BlackRock programs under BlackRock Systematic.
