# Semi wave 9c, offices round 3: plants and sites for big semiconductor firms (2026-12-15)

Output: `review.jsonl`, 15 update records, 37 `add_offices`, all `precision: "city"` (pins from each city's
English Wikipedia page via `t.wiki`, cached in `work/wiki.json`, reusing wave 9's cache). Street addresses kept
in `address` where the source gave one. `python ../check.py review.jsonl semi`: 0 issues. `rejected.tsv` lists
leads checked and not used. No web searches; about 28 tool calls.

## Sources and reliability

- **Wikipedia "List of semiconductor fabrication plants"** (good; rowspan-aware parse in `work/fab3.py`): ST
  Singapore (Ang Mo Kio), Diodes Lee's Summit (KFAB).
- **English Wikipedia company articles** (good, but some sentences are historical): Tower (San Antonio, Agrate,
  Uozu, Tonami), Diodes (Greenock), Lam (Batu Kawan, Bengaluru), Siltronic (Burghausen, Freiberg, Singapore,
  Portland), Carl Zeiss SMT (Jena, Wetzlar, Rossdorf, Aachen, Coswig, Zurich; link targets checked, Coswig is
  Coswig, Saxony), VAT (Penang, Arad), Huatian (Nanjing).
- **Japanese/German Wikipedia** (good): Toshiba EDS Himeji plant (Taishi, Hyogo, address given), Tokyo Seimitsu
  Tsuchiura plant, ASML Berlin (photo caption of the ASML site at HTW Berlin; weak).
- **ASMPT 2023 annual report on asmpt.com** (high): principal-subsidiary table gives Shenzhen and Huizhou
  manufacturing companies; Munich named as key SMT facility. PDF deleted after parsing.
- **Firms' own pages** (high): Jiejie contact page (subsidiaries in Nantong, Shanghai, Wuxi), StarPower
  subsidiaries page (Shanghai, Chongqing, Haining, Cadenazzo, Nuremberg), United Nova contact page (Shanghai).

## Blocked or dead ends

- `t.workday` returned 422 for every guessed tenant/site (Qualcomm, Lam, MPS, Diodes, Vishay, ST, Tower);
  ASML's guess 404. Site names were guesses, not taken from the firms' career links.
- investor.asml.com 403; asmpt.com and siltronic.com report-list pages 404.
- Wikipedia 404: Hitachi High-Tech (en, de), Ferrotec (en), Naura (en), Tokyo Seimitsu (en), SK Siltron (en),
  华天科技 and 扬杰科技 and 芯联集成 (zh).

## Decisions for a human

1. **Huatian Nanjing:** Wikipedia says a 2020 advanced-packaging *project* in Nanjing "that would build
   facilities"; added as a site, check it is operating.
2. **Diodes Lee's Summit (KFAB) and Greenock:** from Wikipedia; no current-status check.
3. **Tower Agrate:** a 300 mm fab shared with STMicroelectronics (also held for ST).
4. **Siltronic Portland:** Wikipedia's 1978 plant; the article says Siltronic still makes wafers in the USA.
5. **StarPower Haining/Chongqing:** subsidiaries' registered locations from its own page; Shanghai entry is the
   Jiading subsidiary (no street address).
6. **ASML Berlin:** sourced only to a German Wikipedia photo caption plus "further sites in Germany".
7. **Lam Bengaluru:** named in a cited article title in Wikipedia and in the German article text.

## Not reached

Qualcomm, Hitachi High-Tech, Ferrotec, Naura still have no sites added. Next try: Japanese 有価証券報告書 PDFs on
the firms' IR pages (Ferrotec, Hitachi High-Tech parent reports), cninfo annual reports for Naura/Huatian/Yangjie,
and the real Workday site names from the firms' careers links.
