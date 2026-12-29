# ai_cov81, wave 52 (2026-12-27, 12:43-12:53 UTC)

Started at 12:43 UTC with 17 minutes to the deadline, so the run was short.

## Outcome
- raw.jsonl: 0 records (none created). review.jsonl: none. No checker run was needed because no raw or review file
  was written.
- rejected.tsv: 8 rows plus the header: SynapX, Yimu Tech, MetaSota, Zero Zero Robotics, Gestala, Corgi, ORO Labs,
  Eton Solutions.
- Web searches: 1 of 2 used (the SynapX website; see below).
- Every request went through tools/t.py get(). refused_hosts.txt stayed empty: no host refused us. No page bodies
  were saved. TechNode and FinSMEs REST titles and excerpts are in work/tn.jsonl and work/won.jsonl. The screening
  scripts are work/scr.py, scr2.py and scr3.py. No background process is left running. One screen (scr.py) was
  moved to the background by the tool timeout; it finished on its own.

## Slice: AI rounds of USD 50m+ (2024-01 to 2026-12) that FinSMEs never covered
- TechNode WordPress REST (technode.com/wp-json/wp/v2/posts?search=..., after 2024-01-01; robots.txt read first by
  t.py). This source is reliable for titles, dates and excerpts.
  - 12 search terms: AI funding round, raises yuan, AI startup raises, embodied AI funding, large model funding,
    Series B AI, Series C AI, billion yuan AI, humanoid robot raises, AI agent startup funding, Pre-A round AI and
    angel round AI. Up to 2 pages of 100 each.
  - Nearly every funding item naming a firm and an amount was already in ../known_*.tsv or a prior rejected file.
    That suggests TechNode-covered Chinese AI rounds are well covered already.
  - Unknown leads: SynapX, Yimu Tech, MetaSota and Zero Zero Robotics. All were rejected (reasons in rejected.tsv).
- FinSMEs: re-screened wave 51's local sweep (prior-tools/wave51-work/s25.jsonl, 1,618 items) for titles that give
  a USD figure of at least 50M. There were 58 such titles. All AI ones were known (Radical Numerics, Genesis AI,
  Daytona, CodeRabbit, Neolix, DeepSeek, X Square Robot, Reflection). The non-AI or out-of-scope ones not yet listed
  were rejected: Gestala (BCI), Corgi (insurance), ORO Labs (procurement) and Eton Solutions (wealth management).
- FinSMEs REST search for "₩" (%E2%82%A9) returned an empty list: WordPress search does not match the symbol.
  "billion won" matched unrelated words ("Wonder" and so on) and gave nothing new; the only AI round in it, Overland
  AI, is already known.

## Borderline calls for a human
- SynapX (章鱼动力, also called Octopus Dynamics in search results), Beijing.
  - Facts read on a fetched page: TechNode 2026-11-24 gives a "several hundred million yuan" round with Midea, after
    "a $50 million round in June". It was founded in January 2026.
  - The one web search found only third-party pages, no firm-owned website, so no record was written (a website is
    required).
  - The search summary claimed a "$139M total across four rounds" from a database. That is not a firm or news
    statement and was not used.
  - It makes dexterous-hand hardware plus control models (SYNWorld). Scope is borderline: hardware with AI.
  - If a human finds its own site and a stated USD 50m+ total, it may qualify.
- Yimu Tech was treated as a sensor-hardware business (tactile sensing materials and chips for robots). A human may
  see it otherwise.

## Not reached
- TechNode search terms not tried: "Series A" without "AI", "RMB" alone, "world model", "AI chip" (that belongs to
  semi) and Chinese-language sources (36Kr and others; their robots files were not checked).
- Japanese AI rounds outside FinSMEs (yen, Nikkei-type sources) and Korean rounds outside FinSMEs (local news).
- FinSMEs posts whose amount appears only deep in the article body (article pages are barred).
- Second web search unused.
