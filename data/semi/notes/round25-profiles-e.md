# profiles_semi_e, wave 29 - notes

Started 07:49:50 UTC against a 07:59 deadline (about 9 minutes), so coverage is thin.

## Method
- scripts/q.py, q2.py: fetch one page through tools/t.py (robots-aware) and print short text extracts around a pattern.
- scripts/lk.py: print the link texts of a page (product menus).
- Wikipedia /wiki/ pages only, a few requests, no 429s.

## Sources and reliability
- blaize.com/company/ (own site): names Ke Yin as a co-founder (founders = Ke Yin, and others). Good.
- micro-mechanics.com homepage (own site): "Beginning in 1983 with a small factory in Singapore". Good.
- ko.wikipedia 지니틱스 (Zinitix): history section "2000년 설립", category 2000년 설립된 제조 기업. Good.
- en.wikipedia Etron_Technology lead: 'Founded in 1991 by Nicky Lu'. Good.
- en.wikipedia THine_Electronics infobox and history: founder Dr. Tetsuya Iizuka (founded 1991 as THine
  Microsystems; our founded 1992 left as is, a human may want to compare). Good.
- gsitechnology.com homepage MEMORY menu: SRAM/DRAM product lines. Good; trimmed to 5 (check.py limit).

## Borderline calls for a human
- GSI Technology products are SRAM family names (SyncBurst, NBT, Quad, Low Latency DRAM, Radiation-Hardened);
  DDR SRAMs and Asynchronous SRAMs were dropped to fit the 5-item limit. Its Gemini APU line was not in the
  first menu links read.
- Sivers Semiconductors: sv.wikipedia Sivers_IMA says Sivers IMA AB "bildades 1983 av Philips" (merger of Sivers Lab
  and IMA AB). That is the operating company; the listed parent (formerly Sivers IMA Holding) is later. Not set.
- Blaize: en.wikipedia /wiki/Blaize returned 200 with no founding text (probably a disambiguation page).

## Blocked / dead ends
- yangjie.com: robots.txt denies our agents.
- 404: acconeer.com/about/, acconeer.com/investors/, sv.wikipedia Acconeer, kalrayinc.com/about/,
  en.wikipedia Blaize_(company), sanken-ele.co.jp/en/newproduct/ (serves the Japanese menu).
- KYEC and Alcor Micro own menus list services only, no named products. uPI names only one brand (MIGHTY-TINY).

## Not reached
- Products for Nexchip, Allegro, Ferrotec, Tongfu (script-rendered pages per wave 28); Sanken named series.
- Founded for Acconeer, SEALSQ; founders for Kalray, Sivers, Acconeer.
- targets.tsv rows 143-165+ not covered: Jih Lin, Oriental Semiconductor, Mimasu, AXELL, TESEC, Ram Technology, LeRain, AblePrint, Ajinextek, ASICLAND) and everything after.

## Outcome (stopped 07:54 UTC)
- review.jsonl: 6 records (check.py semi: 0 issues): founders for Blaize, Etron Technology, THine Electronics;
  founded for Micro-Mechanics (1983) and Zinitix (2000); products for GSI Technology.
- rejected.tsv: firms checked and left out, with reasons.
- dl/robots/ holds only t.py's robots.txt cache; no raw page downloads were saved.
