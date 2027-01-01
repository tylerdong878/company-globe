# Semi wave 11, offices round 5: sites for semiconductor firms held at their HQ only (2026-12-17 UTC)

Output: `review.jsonl`, 8 update records, 47 `add_offices`, all `precision: "city"` (pins from each city's English
Wikipedia page via `t.wiki`, with a 429 back-off; cache in `work/wiki.json`). Street addresses are kept in `address`
where the firm's page gave one. `python ../check.py review.jsonl semi`: 0 issues. No web searches; about 20 tool
calls; started at 00:35 UTC with 25 minutes to the deadline, so coverage is partial.

## Records and sources (all firms' own pages, high reliability)

- **Qualcomm** (15): `qualcomm.com/company/facilities/offices.md`, a markdown copy of the offices page (generated
  2026-11-04). The page says 207 offices but serves only the first 24 rows (`?page=2` and filters return the same
  rows). Kept: Santa Clara, San Jose, Boulder, Bellevue, Kirkland, Boston, San Francisco, Vancouver, Valbonne, Aachen,
  Warsaw, Edinburgh, Oslo, Nanjing, Pune. Left out: colocation rows (Sterling VA, Lithia Springs GA, Frankfurt, two
  Las Vegas, Toronto "Cologix"), and Los Altos, Guangzhou, Etoy to stay within 15.
- **PANJIT International** (10): contact page; own sales offices only (New Taipei/Xizhi, Yongin, Shenzhen, Suzhou,
  Wuxi, Aschheim, Tempe, Musashino, Kyoto, Hong Kong/Tsuen Wan). Distributors left out.
- **Wafer Works** (8): Global Location pages `/en/taiwan`, `/en/china`, `/en/us`: Yangmei, Erlin, Zhunan plants;
  Shanghai (Songjiang and Qingpu entities merged into one city row), Zhengzhou, Yangzhou, Fremont (Helitek), Yokohama.
- **Nepes** (7): overseas sites page: Huai'an (Jiangsu nepes), Shanghai, Biñan (nepes hayyim), San Diego, San Jose
  (nepes hokmah, AI), Saransk (nepes rus, LED), Jakarta (nepes abadi, LED sales).
- **YoungTek Electronics** (4): contact page: Baoshan (Chuangsin plant), Yangzhou, Suzhou (Wujiang), Shenzhen.
- **VisEra Technologies** (1): contact page: Longtan site.
- **Taiwan Semiconductor** (1): company profile page names the I-Lan plant and Li-Je fab in I-Lan County: pinned at
  Yilan City.
- **Episil Holding** (1): contact page "Shanghai Office" (no street address).

## Decisions for a human

1. **Qualcomm:** the 15 kept are whichever rows the page served first, not necessarily the largest sites. Big R&D
   centres (e.g. in India, China, Korea, Taiwan) need the rest of the 207-row list.
2. **Taiwan Semiconductor:** Yilan comes from milestone lines (I-Lan plant, Li-Je fab); the page does not say the
   plant still runs. Its locations page loads offices by script; milestones also name Tianjin and Yangxin plants and
   sales offices in Singapore, Tokyo, Munich, Seoul and Brea (not added).
3. **Nepes:** nepes hokmah (AI) and nepes rus/abadi (LED) are kept as Nepes sites because its page lists them;
   drop them if only semiconductor sites are wanted. Jiangsu nepes is listed on the page; its current ownership
   was not checked.
4. **Wafer Works:** Yangmei is a district of Taoyuan City (our HQ city is Taoyuan); kept as its own row because it is
   a separate plant. VisEra's Longtan is likewise a Taoyuan district (VisEra's HQ is Hsinchu).
5. **Episil Shanghai:** a sales office with no address; city pin only.

## Blocked or skipped

- Robots unreachable: Hana Micron, Formosa SUMCO, Nexchip. Robots deny: WIN Semiconductors. 403: ASE, Konfoong.
- Script-rendered or no links: Realtek, SK Siltron, Ardentec, XinTec, GlobalWafers (WordPress REST 404), Taiwan
  Semiconductor locations, MPS locations, Inficon, LB Semicon, SFA Semicon, Changchuan, Lion, Naura, Yangjie, ALT.
- Ferrotec: `/en/company/company_location.php` exists (200) but the extracted text held only subsidiary names;
  worth a closer parse next time. Also linked: `ferrotec-global.com`.
- Wikipedia 404: SK Siltron, ASE Technology Holding, ChipMOS, WIN Semiconductors, Nepes, Ferrotec Holdings.
- Wikipedia returned 429 for a burst of pin lookups (shared quota); the build retries with back-off.

## Not reached

- Hitachi High-Tech, MPS, Inficon, Ferrotec (report PDFs on IR hosts), GlobalWafers (annual report), ChipMOS English
  pages, Realtek, and most Chinese targets.
- Qualcomm's remaining 183 office rows.
