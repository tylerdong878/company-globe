# Round 9: profile pass over thin AI records (profiles)

Sources were read 2026-12-07 and 2026-12-08. The run paused for a usage limit and then resumed. Output is
`review.jsonl`: 142 update records, and `python ../check.py review.jsonl ai` reports 0 issues. Every `reason`
starts "round 9 profile, sources read 2026-12-07" and quotes the line it relies on.

## Counts

| field | round 7-8 targets (220) | other targets (242) |
|---|---|---|
| records | 119 | 23 |
| `founders` | 95 of 173 missing | 11 of 85 |
| `founded` | 60 of 177 | 6 of 71 |
| `products` | 25 of 205 | 6 of 199 |
| `employees` | 7 of 203 | 0 of 162 |
| `add_offices` | 25 offices for 13 firms | none |

- 25 founder lists end with "and others". Each one rests on a "co-founder" title or a stated founder count
  ("Gimlet Labs' four founders").
- 1 `website` was set: Bretton AI, https://www.bretton.com, from its YC page.
- No `description` was changed.

## Method

- **Scripts** are in `tools/` and ran with `python -I` and UA `company-globe-research/0.1`.
  - `r9.py` imports `../t.py` with a sys.path insert. It redirects t.py's robots cache to this folder's `dl/`,
    which is now deleted.
  - Each host's robots.txt is fetched and obeyed in code before the first request to it. Requests to one host are
    at least 1.1 s apart, Wikipedia's at least 2 s apart.
  - Only compact extracts were written (`work/x_*.jsonl`); no raw HTML was kept.
- **Firm sites** (`r9.py site`, 407 sites): for each, the homepage plus up to three about, team, company, careers
  or contact pages linked from it. From these I took:
  - JSON-LD Organization fields: `founder`, `foundingDate`, `numberOfEmployees`;
  - text around "founded", "co-founder", "offices" and "employees";
  - product and platform menu links.
  - `peek.py` re-read 30 pages to finish founder lists that the extract had cut off.
  - This was the main source.
- **YC** (`r9.py yc`): `yc-oss.github.io/api/companies/all.json` matched by website domain, then each firm's
  ycombinator.com page for year founded, team size and active founders. A name-only match was used just once
  (Bretton AI), where the YC one-liner fits our description. The YC "Nimble", "Pearl", "Dream", "Wabi", "Magic"
  and "Cradle" pages belong to other companies and were ignored.
- **English Wikipedia** (`r9.py wiki`): `/wiki/<name>`, then `<name> (company)`. A page counted only if its infobox
  links the firm's domain. 41 pages matched. Wikipedia's "Playground (company)" (a lubricant brand) matched on
  domain but is a different company; ignored.
- **SiliconANGLE WP REST search** (`r9.py sa`) for every target missing founders or founded (BetaKit for Canadian
  HQs). A hit counted only if the post title names the firm or its text contains the firm's domain. Every query
  answered 200, but slowly (about 30 s each).
- **Offices:** a street pin only where the US Census geocoder matched (5 addresses); otherwise city pins from
  English Wikipedia pages (listed in each record's sources).
- **Web searches used:** 0. **FinSMEs:** not fetched at all, REST API included, because of the 403 notice.

## Decisions a human may want to check

- **YC-only founder lists.** YC shows active founders only, so a founder who left would be missing:
  - Arintra, Bretton AI (Will Lawrence alone), Human Archive, Kernel, Reducto, Triomics, OpenScale, Superb AI.
  - Adalat AI and Vahan are each backed by the firm's own page too.
- **Single founders taken from a title on the firm's page or one article:**
  - Carbon Robotics, Chai AI, Enveda, Forterra, Gensmo, Lightning AI (JSON-LD), Luminai, Medra, Nexthop AI, Nimble,
    Siro, XBOW, Scintil Photonics ("Founder and CTO").
  - CScale: SiliconANGLE says "founded in 2023 by ... Sanjai Kohli".
  - Outrider, Q.ANT, Instabase (Wikipedia agrees).
- **Founded years:**
  - Firecrawl: firecrawl.dev says 2022, the YC page says 2024; I used 2022.
  - Giga's YC page says 2024 although its batch is Summer 2023.
  - Heidi Health is 2022 from its own JSON-LD.
  - "Founded last year" (Armadin, Marlowe) was not turned into a year.
- **Employees** were set only from exact firm, YC or dated-article figures:
  - Navina 150 (its own JSON-LD); Bretton AI 34, Kernel 22, LanceDB 35, Reducto 30, Salient 40 (YC);
    Endra 10 (SiliconANGLE 2025-12-19).
  - Skipped as floors or approximations: CADDi "910+", Pearl "200 and counting", Rad AI "200+", NestAI "close to
    250", Unframe "200+".
  - Wikipedia employee figures were not used: my parser did not capture their citations, so no dated source URL.
- **Products** are menu names copied as written. Some are module names: Hayden AI's enforcement products, Navina's,
  Doppel's, Runpod's Pods/Serverless/Clusters/Hub. Salient's products are its named agents (Taylor, Marshall, Flyn,
  Alex, Melanie).
- **Conflicts and ambiguities, left unset:**
  - **Goodfire:** SiliconANGLE 2025-04-18 calls Eric Ho "co-founder and CEO". Round 6 saw FinSMEs say "Eric
    Purdy".
  - **Hayden AI:** SiliconANGLE 2024-07-10 says "founder and Chief Executive Chris Carson"; not used, a single name
    from a title.
  - **DataSnipper:** its about page tells a 2017 founding story with Maarten Alblas, Jonas Ruyter and Kai Bakker,
    but doesn't call them founders.
  - **Nooks** and **Viktor:** their pages give the founders' first names only.
  - **Runpod:** "Zhen, Co-founder & CEO" only.
- **Status notes:**
  - **Zenity:** zenity.io headlines "F5 to Acquire Zenity". The record may need a parent once the deal closes.
  - **Hark:** SiliconANGLE 2026-05-21 calls Brett Adcock its founder and CEO; founders weren't missing, so no
    edit.
- **Offices added** come from each firm's own office list:
  - AttoTude Ottawa; Avicena Edinburgh; Eudia New York, Irvine, Bengaluru, Dublin; Gravis Austin, Oxford.
  - Hayden AI New York, Kenilworth NJ, Culver City; IVIX Tel Aviv (careers "Tel Aviv Office").
  - Novee New York; Orca AI Tel Aviv; PaleBlueDot Seoul, Tokyo; Pearl San Francisco, New York, Lehi, London.
  - PhaseV Tel Aviv; Plenful New York; UVeye Norcross GA, Tel Aviv, London.
  - Regions follow the existing dataset where it has that city. Edinburgh, Dublin, Tel Aviv, Seoul and London came
    out with region null.

## Blocked or skipped

- **robots.txt disallows us** (page not fetched):
  - boltz.com, hark.com, laurel.ai, meshy.ai, reactor.inc, vergegenomics.com, wabi.ai, flappingairplanes.com.
  - maymobility.com and town's site.
- **robots.txt gave no answer or 5xx** (stayed away): cidi.ai, galbot, cloudwalk.cn, dp.tech, rinna, Silicon
  Intelligence, telexistence, xtalpi, wenge, West Lake Xinchen, tabnine.com (502).
- **Refused the page:**
  - 403: horizon3.ai, enflame-tech.com, g42.ai, harrison.ai, midjourney.com.
  - 429: fluidstack, physicalintelligence.company.
  - 202 (bot wall): ayarlabs.com, standard.ai, wayve.ai.
  - None retried.
- **Mistakes on my side:**
  - The site pass did not skip barred hosts in code, so it requested robots.txt (only that) from insilico.com,
    humansand.ai and odyssey.ml. robots.txt then denied the pages, so no page from a barred site was fetched or
    used.
  - It also re-fetched abejainc.com and ubtrobot.com, which round 5 had noted as refusing. Both answered 200 under
    their robots rules. UBTech's product names come from ubtrobot.com/en.
- **36 round 7-8 targets have no website in our data and got no record:** Accrual, Acrab, ai&, AIM, Anew Labs, ASI,
  Brahma AI, BrightAI, Elorian, Engram, Fundamental, GenRobot AI, Hello Robotaxi, Humble Robotics, Imvision
  Innovation, Ivo, Joinsilicon, K Health, Kai, Mathpresso, Moffett AI, Nano-core Chip, Network Bio, Physical
  Superintelligence, Pragmatik Labs, RadixArk, Regard, Rillet, Sail Research, Simplexity Robotics, Spirit AI, Tacta
  Systems, Tage iDriver, Tala Health, Video Rebirth, Volta Infrastructure. They came from FinSMEs posts, which we
  can no longer read. Finding their websites is the obvious next step.

## Not reached

- **Products for most targets:** many sites list only use cases or segments. Several Chinese sites list Chinese-only
  names (EFFYIC, Zhuiyi, Xiaoduo, Langboat, DataCanvas), which I didn't translate.
- **Employees for most targets:** few firms state an exact headcount.
- **Non-round-7-8 targets:** only the cheap wins were taken. Wikipedia infoboxes hold more founders and years for
  them (Cambricon, StepFun, H Company, Sakana AI, Safe Superintelligence, Rebellions, Waabi, Wayve…), but those
  fields weren't missing there.

## Files

- `review.jsonl`: the 142 records.
- `NOTES.md`: this file.
- `tools/`:
  - `r9.py` (site, yc, wiki and sa passes), `peek.py`;
  - `emit.py` (merges batch specs, refuses divisions' founders and non-empty fields, flags unseen source URLs);
  - `fixsrc.py`, `view*.py`.
- `spec/b1-b6.json`: the batch specs.
- `work/`: compact extracts (`x_site`, `x_yc`, `x_wiki`, `x_sa`), peek specs and outputs, `citycoords.json`.

## Review on staging (2026-12-08)
- Rule slip, reported by the agent: its site pass requested robots.txt (and nothing else) from insilico.com,
  humansand.ai and odyssey.ml, which are on our barred list. Their robots.txt files bar us, so no page was fetched
  and nothing from them is used. Its pass also re-read abejainc.com and ubtrobot.com, which refused us in round 5;
  both answered normally this time and allow us in robots.txt, so UBTech's product names come from that fetch.
- Zenity: zenity.io says "F5 to Acquire Zenity". Set `parent: "F5"` once the deal closes.
- Goodfire: two sources name different CEOs and co-founders, so its founders stay empty.
