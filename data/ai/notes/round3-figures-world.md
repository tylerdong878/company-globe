# figures_world, round 3: headcount, funding and founding year for non-US, non-China AI companies

Output: `review.jsonl` has 48 update records covering 47 of the 113 targets. Weaviate has two records, one for
headcount and one for funding. Every record cites its URLs and gives the source date in `reason`.

| Field | Filled | Firms |
|---|---|---|
| `employees` | 10 | Parloa, Qdrant, Weaviate, Coveo, Moonvalley, Luminance, Lightricks, NEURA Robotics, Spott, Cosine |
| `funding_usd_bn` | 13 | Mistral AI, Cohere, AI21 Labs, Upstage, Lovable, Rebellions, Synthesia, Multiverse Computing, Weaviate, Harrison.ai, Encord, Spott, Cosine |
| `funding_note` only, listed company (funding stays null) | 9 | Appier, Coveo, Nebius, Tier IV, PKSHA Technology, AI inside, LightOn, Saltlux, Konan Technology |
| `funding_note` only, a round or a qualified total | 7 | Sakana AI, Sarvam AI, Aleph Alpha, Fractile, Stability AI, WhiteLab Genomics, Turing (yen only) |
| `founded` | 13 | Sony AI, ELYZA, Nabla, Mindee, Parloa, Qure.ai, Sanctuary AI, Irregular, InstaDeep, Olix, Vahan, Ideogram, Conveo |

No new companies, so there is no `raw.jsonl`. No pages were saved to disk: scripts held pages in memory and kept only
short matching sentences. Those extracts are kept as evidence in `ext/` (`sa.jsonl` SiliconANGLE, `bk.jsonl` BetaKit,
`fs.jsonl` FinSMEs, `fr.jsonl` French register, `wiki.jsonl` Wikipedia infoboxes, `sites.jsonl` firm sites). The
scripts are in `scripts/`. I deleted the downloaded robots.txt files at the end.
Budget used: about 68 tool calls and 4 of the 8 web searches.

## Sources, and how reliable they are
- **SiliconANGLE WP REST search** (`/wp-json/wp/v2/posts?search=`; robots: `*` allowed): the best bulk source.
  - Script: `scripts/wpsearch.py`, one query per target.
  - It keeps only sentences that name the firm and hold a figure with a "total / to date / employees / founded"
    keyword.
  - It returned 429 after about 60 rapid queries, so the 27 that failed were re-run at a 6 s delay.
  - Two of its totals cite Tracxn (Sakana $479m, Synthesia $536m, Waabi $283.5m), and I didn't use those as
    figures. Synthesia's own careers page later confirmed $536m.
- **BetaKit WP REST** (Canada; robots allow `*`): Moonvalley headcount, Sanctuary's founding year, and news that
  AMD will acquire Taalas.
- **FinSMEs WP REST** (robots: `*` allowed with Crawl-delay 10, which I honoured): Multiverse's total, Olix's
  founding year, and Aleph Alpha's Series B. Many hits were false matches (Qure vs QureBio, Prolific vs Prolific
  Machines), which I discarded.
- **French register** `recherche-entreprises.api.gouv.fr` (robots 404, so no rules): reliable creation dates for
  Nabla (SIREN 838878155) and Mindee (837811256). Its `tranche_effectif` is a range, so I didn't use it.
- **Globes English** (robots allow `*`; articles found with 2 searches): AI21's funding and layoffs, and Cohere's
  $1.6bn total (2026-11-11).
- **Firm sites** (`scripts/sites.py`: checks each saved robots.txt with robotparser for ClaudeBot and `*`, stays on
  the same host and refuses cross-host redirects). Useful pages:
  - funding totals: encord.com, spott.io/press (updated 2026-09), synthesia.io/careers
  - headcount: parloa.com, qdrant.tech, weaviate.io, coveo.com, neura-robotics.com, lightricks.com
  - founding years: ideogram.ai, vahan.ai, qure.ai, conveo.ai, ai.sony, elyza.ai
  - funding in yen: tur.ing
  - listing status: appier.com/ja-jp (TSE Prime 4180), konantech.com (KOSDAQ 402030)
- **Wikipedia** (`/wiki/` only):
  - I used it only for listing status: Coveo, Nebius and LightOn (en), PKSHA, AI inside and Tier IV (ja), Saltlux
    (ko).
  - Its headcounts are mostly uncited, so I didn't use them: Coveo 500+ (2020), Nebius 1,371, Mobileye 3,900,
    Rebellions 224, Saltlux 198. Ranges were skipped too: Upstage 139–155, DEEPX 80–96.
  - My parser couldn't resolve ja/ko footnote anchors, which are percent-encoded. Listing rows are cited to the
    page itself.
- **Electronics For You** (robots allow `*`): Sarvam's 2026-06 round.

## Blocked or skipped
- ClaudeBot is disallowed by **Inc42**, **YourStory** and **Startup Daily**, and by **Calcalist** (where ClaudeBot
  shares a group with the training bots). I didn't fetch them.
- **Entrackr** isn't WordPress: `/wp-json/` redirects to `/`. There's no bulk search there.
- **Hosts I didn't fetch beyond robots.txt:**
  - g42.ai and inceptionai.ai: robots.txt returned 403, which looks like a bot wall.
  - helsing.ai (429) and wayve.ai (202, 178 B).
  - tabnine.com: robots.txt returned 502.
  - fluxauto.ai: robots.txt returned a 59 KB HTML page.
  - Robots.txt redirected for corti.ai, legora.com, hcompany.ai, lighton.ai and voize.de.
- **Pages that refused us:** harrison.ai (403) and anybotics.com (403).
- **Pages with no usable figures:** lgresearch.ai, research.samsung.com, navercloudcorp.com, core42.ai, humain.com
  and isomorphiclabs.com are JavaScript-rendered and gave no text. abejainc.com/ir returned 404, and the
  stockmark.co.jp profile URLs I guessed returned 404.
- **Python note:** `python -I` ignores PYTHONIOENCODING, so the scripts call `sys.stdout.reconfigure` and
  `sys.stdin.reconfigure`.

## Decisions for a human
- **Mistral AI:** I set 6.0 from CEO Arthur Mensch: "in three years, Mistral raised roughly $6 billion"
  (SiliconANGLE, 2026-10-29). Globes (2026-11-11) says "Mistral AI has raised $7.5 billion at a $24.4 billion
  valuation". The two conflict; the CEO's figure is the primary one.
- **AI21 Labs:**
  - Funding 0.7 comes from a Globes headline ("After raising $700m…", 2025-12-30). A 2025-05 Globes report gave $636m
    after the Series E.
  - Headcount not set: Globes reports 110 of 180 employees laid off (2026-05-18), and no post-layoff count is stated.
  - Globes (2026-11-11) says a takeover attempt, believed to be by Nebius, failed. AI21 stays independent.
- **Cohere:** 1.6 (Globes, 2026-11-11) excludes the C$7bn Series E announced in 2026-11, which hadn't closed
  (BetaKit, 2026-11-10). Update the total when it closes.
- **Taalas:** BetaKit (2026-08-06) reports that AMD agreed to acquire it. Consider `parent: "AMD"` once the deal
  closes. Not set.
- **Figures that may be stale:**
  - Weaviate: 0.0677 is from 2023-04.
  - Multiverse: 0.25 is from 2025-06, and a round of up to $570m was in progress in 2026-07.
  - Upstage: 0.157 is from 2025-08.
  - Harrison.ai: 0.24 is from 2025-02.
- **Lower-bound headcounts** ("N+"), recorded as N: Parloa 500, Qdrant 100, Weaviate 90, Coveo 750 and NEURA 1,400.
  NEURA's about page says "over 1500 team members"; I used the press page's "over 1,400 employees".
- **Spott:** I changed employees from 50 to 44, per its press page updated 2026-09.
- **Cosine:** 30 employees and $15m come from press coverage quoted on cosine.sh/newsroom (2026-08-11). The original
  article wasn't opened, so confidence is medium.
- **Synthesia:** its careers page shows both "600+" and "900+ global employees". I kept our 550; check which is current.
- **Stability AI:** "total funding to $232M under new leadership" counts only the period since 2024, not lifetime, so
  it's note-only.
- **Sakana AI:** $479m (Tracxn, via SiliconANGLE 2025-11-17) went in the note only.
- **H Company:** the French register lists H COMPANY (SIREN 927528471, Paris, NAF 62.01Z), created 2024-04-09. We
  hold founded 2023. Not changed; check whether an earlier entity exists.
- **Dust:** the only Paris match, DUST (SIREN 981610884, created 2023-10-20), has NAF 59.11B (film production) and 1–2
  staff in 2024. It may not be dust.tt's company, so I didn't use it.
- **Conveo:** it was founded and incorporated in Antwerp, Belgium (2024-04), with offices in Antwerp, London, New York
  and San Francisco. Our HQ is London; check it.
- **Other conflicts and status changes:**
  - Tier IV: ja.wikipedia gives 392 consolidated employees (2025-09-30); we hold 404.
  - Owkin: owkin.com says "$304 million raised"; we hold 0.308.
  - Langdock: its press page says "Employees 50+"; we hold 65.
- **Possible listings:**
  - Nscale filed for an IPO (SiliconANGLE, 2026-09-18) and raised $3.36bn "ahead of IPO" (2026-09-25). If it has
    listed, keep funding null and note the listing.
  - Hailo was reported to be going public via a SPAC (SiliconANGLE, 2026-04-03), yet our record has
    `parent: Microchip Technology`. Check which is right.
- **ABEJA:** it is listed on TSE Growth, but I didn't find a source page (abejainc.com/ir returned 404). No note set.

## Not reached (still missing)
- **Headcount:**
  - frontier labs: Aleph Alpha, AMI Labs, Upstage, Sarvam, AI21 (after the layoffs), Ineffable, PFN, Sakana
  - companies: Multiverse, Appier, Nebius, Waabi, Wonderful, FuriosaAI, Olix, Qure.ai, Rebellions, Corti, Cradle,
    Dust, Granola, Owkin, Deep Genomics, Harrison.ai, Nabla, PolyAI, Aidoc, ANYbotics, Bioptimus, Black Forest Labs,
    DEEPX, G42, Heidi, Ideogram, Inherent, Irregular, Konan, Kyutai, Nscale, Qodo, Saltlux, Sanctuary, Stockmark,
    Taalas, Tabnine, Tessl, Theker, Verda
  - every division: Samsung Research, LG AI Research, NAVER Cloud, NC AI, SB Intuitions, Motif, Inception, InstaDeep,
    Sony AI, Isomorphic, Haptik, ServiceNow AI Research, Core42, ELYZA, Hailo, Humain, Leonardo.Ai, Mobileye, Sea AI
    Lab, Toloka, Typhoon
- **Funding totals:**
  - frontier labs and large rounds: Aleph Alpha, Sarvam, PFN, Sakana, Legora, Helsing, Wayve, Waabi, Nscale, NEURA,
    Olix, Qure.ai
  - Asian chips and listed firms: FuriosaAI, DEEPX, Stockmark, ABEJA (listing note)
  - Indian firms: Flux Auto, Adalat, Vahan
  - Europe, Gulf and elsewhere: Qdrant, Kyutai, G42, DeepL, Prolific, Fractile, Salience, FASHN, Langdock, Lightblue,
    Mindee, OpenScale, Recraft, voize, Theker, Irregular, WhiteLab, Ubie (yen only), Stability, Tier IV (listed)
  - Helsing: a search found only tech.eu's ~$1.36bn from before its $1.8bn Series E.
- **Founding year:**
  - companies: Wonderful, Corti, Dust, Granola, Tandem Health, Deep Genomics, Harrison.ai, Moonvalley, Heidi,
    Inherent, Tabnine, Tessl, Nebius (Yandex N.V. history vs the 2024 rebrand: a human call)
  - divisions: Samsung Research, Inception, LG AI Research, Motif, NAVER Cloud, ServiceNow AI Research, Core42, Sea AI
    Lab, Typhoon
