# ai_cov79, wave 51 (2026-12-27, 12:18-12:30 UTC)

## Outcome
- raw.jsonl: 1 record (METiS TechBio). `python -I ../check_raw_ai.py raw.jsonl` gives 0 issues.
- rejected.tsv: 11 rows plus the header: DayOne Data Centers, Blackwall, Robopoet, Daimon Robotics, Movin,
  TraceWeave, RebuilderAI, BionicM, Tringbox, Cheerio AI and Desert Ant Labs.
- Web searches: 2 of 2 used.
  - Korean AI rounds stated in won (2025). Every name it returned was already known (Wrtn, Motif, Rebellions) or
    barred (Upstage).
  - The website and founders of METiS Technologies. It led to metispharma.com.
- No barred hosts, archives or keys were used. One background sweep ran (PID 1186, `python -I sw.py`). It finished
  on its own and nothing of mine is left running. No page bodies were saved; t.py keeps only robots files in dl/robots/.

## Slice: non-USD AI rounds, 2024-01 to 2026-12 (FinSMEs WP REST titles and excerpts)
- 2024: re-screened the four local extracts with a new non-USD screen (work/scr.py). No new AI firm came out.
  - wave50-work/h1a and h1b cover 2024-01-02 to 2024-07-17.
  - wave46-work/fin3 and fin4 cover 2024-07-17 to 2024-12-31.
  - The screen reads EUR, GBP, CHF, SEK, NOK, DKK, JPY/yen, CNY/RMB/yuan, KRW/won and INR crore. Each hit is
    converted to USD at about the rate of the time, with a cut at USD 45m.
  - Every EUR or GBP AI round over USD 50m in 2024 was already known or already rejected.
- 2025-01 to 2026-12: new sweep (work/sw.py, output work/s25.jsonl, log work/s25.log). It searched FinSMEs REST for
  the terms €, £, crore, yen, KRW, RMB, yuan and JPY.
  - 1,618 lines came back. The € and £ searches each ran to a short last page, so they are complete for 2025-01-06
    to 2026-12-22.
  - "yen" also matches inside other words (Leyden and so on), so it gave nothing useful.
  - Every EUR or GBP AI round of USD 50m+ in 2025-26 was already known or rejected: Mistral, Euclyd, Alta Ares,
    Quandela, Skello, Alan and others.
  - Every RMB, yuan or KRW AI item of USD 50m+ was already known or barred: Robotera, EngineAI, ShengShu, X Square
    Robot, DeepSeek and CarbonSix.
  - The only new item at the bar was METiS Technologies, with an RMB 400M Series D on 2025-08-05. That is about
    USD 56M at roughly 7.18 CNY per USD.
- METiS TechBio (written):
  - metispharma.com/en/about, read 2026-12-27:
    - Describes it as "a pioneering TechBio company at the intersection of artificial intelligence and nanomaterial
      science", "Founded by a team of MIT-trained scientists".
    - Lists the platforms AiLNP (AI Nano Delivery System Design Platform), AiRNA (AI mRNA Sequence Design Platform)
      and a third.
    - Its timeline says "2020 METiS founded".
    - "Dr. Chris Lai, Co-founder & Chief Executive Officer".
  - The HQ is Beijing, from the dated FinSMEs REST item ("a Beijing, China-based AI-driven nanodelivery company").
    The office pin is the known_pins Beijing/Beijing city centre.
  - Category is model_builder, matching Iambic, BigHat and Pathos AI. Products are left empty under the wave-48
    project decision.

## Blocked or refused
- www.metistechbio.com: no answer (status 0) on the first request, so it was not contacted again.
- www.metispharma.com: answered once (HTTP 200, the about page), then gave no answer on the next two requests. It was
  treated as a refusal for the rest of the wave and logged in work/refused.txt. Its contact and investor pages were
  not read.

## Borderline calls for a human (METiS TechBio)
- Listing:
  - The site menu has Investors, Listing Documents, Announcements & Notices and Financial Reports, with EN/CN/HK
    language tabs. The web search summary also said it rang the HKEX opening bell on "May 13". I did not read
    either claim on a fetched page.
  - If it is listed, funding_note should carry the listing (exchange, date and code). funding_usd_bn is already null.
  - HKEXnews filings would also give employees, the registered HQ address and the full founder list.
- Founders:
  - Only Chris Lai's "Co-founder" title was seen in the fetched extract, so founders is ["Chris Lai", "and others"].
  - The search summary named Hongming Chen and Wenshou Wang as co-founders as well. Their titles were not seen on
    the page, so they are not written.
- Notability rests on one RMB 400M round converted to USD (about USD 56M). FinSMEs states no USD total.
- The native name 剂泰科技 appeared only in a third-party search result title, so native_name is null.

## Not reached
- Non-USD rounds that FinSMEs did not cover at all. Most Chinese, Japanese and Korean rounds outside FinSMEs need
  local news sources such as TechNode's REST search, which I did not try.
- FinSMEs posts whose title gives a USD figure but whose excerpt has only a local-currency figure. The screen skips
  titles with "$...M/B".
- Posts where the amount appears only deep in the article body, beyond the REST excerpt.
- Posts with "₩" amounts. The screen does not parse "₩", and the only KRW matches came from the "KRW" search.
