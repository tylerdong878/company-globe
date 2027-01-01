# Semi wave 10, offices round 4: sites for semiconductor firms held at their HQ only (2026-12-16)

Output: `review.jsonl`, 16 update records, 92 `add_offices`, all `precision: "city"` (pins from each city's English
Wikipedia page via `t.wiki`, cached in `work/wiki.json` on top of `prior-tools/wiki.json`). Street addresses kept in
`address` where the firm's page gave one. `python ../check.py review.jsonl semi`: 0 issues. No web searches; about 20
tool calls. Worked only on firms outside Korea, China and Taiwan, as asked. Stopped early on the coordinator's
wrap-up message.

## Method

- `work/disc.py` / `work/disc2.py`: robots-aware (`t.get`) one-thread-per-host crawl of 52 homepages, following up to
  four contact/location/network links each and printing address-like lines; the first also read 30 English Wikipedia
  articles and grepped for site sentences. `work/ctx*.py` re-read the useful pages with labels; `work/w2.py` pulled
  location passages from four Wikipedia articles. Decisions are in `work/build.py` to `work/build4.py`. Raw pages
  were not saved.

## Records and sources (reliability)

- **Firms' own pages (high):** Japan Electronic Materials (network page: Kumamoto works in Kikuchi, Sanda plant,
  group companies in Fremont, Hong Kong, Shenzhen, Shanghai, Zhubei, Montbonnot, Amata Nakorn (Phan Thong), Hwaseong,
  Singapore); SUSS MicroTec (contact page + 27 Oct 2026 press release naming Zhubei and Sternenfels as its two
  largest production sites); Synaptics (design centers and direct sales offices only; distributors and reps left
  out); RS Technologies (Sanbongi/Ōsaki plant, Tenri, DG Technologies Kamisu and Kurihara plants, GRITEK Beijing,
  Dezhou, Shanghai, Huizhou, Xiamen); TOWA (Kyoto East works in Ujitawara, Kyushu works in Tosu, Tohoku sales office
  in Tomiya); NuFlare (Sunnyvale, Dresden); Kalray (Valbonne, New York); ViTrox (own subsidiaries only: Suzhou,
  Shenzhen demo centre, Hutto TX, Hamburg); Paragraf (Huntingdon, San Diego); Elmos (locations page); Samco
  (locations page, 7 offices); POET (Singapore); Arbe (Dallas).
- **English Wikipedia (good, some dated):** Teledyne DALSA (own site refuses crawlers), EM Microelectronic (own site
  robots unreachable), Nordic Semiconductor (own site 403; Locations section).

## Decisions for a human

1. **Elmos HQ:** its locations page gives the Hauptsitz as Werkstättenstraße 18, 51379 Leverkusen; we hold Dortmund as
   HQ. The record adds Leverkusen with `is_hq: true` and `hq_city: "Leverkusen"`. Our Dortmund office should become
   non-HQ (the page lists Elmos Semiconductor Sales & Solutions GmbH at Heinrich-Hertz-Str. 1, Dortmund); the checker
   rejects removing and re-adding the same city in one record, so that is left to the merge or a human.
2. **Teledyne DALSA:** the Wikipedia list (Billerica, Santa Clara, Bromont, Montreal, Eindhoven, Enschede) sits beside
   a 2011 headcount and may be dated.
3. **RS Technologies:** LE System (Tsukuba, Namie; vanadium electrolyte) and the RS energy companies were left out as
   non-semiconductor. RS Xiamen and RSPDH (Huizhou, precision parts) were kept; their business was not checked.
4. **NuFlare:** Sunnyvale and Dresden addresses come from the corporate profile page; entity labels were not in the
   extracted text. **POET Singapore:** same (address only).
5. **JEM Thailand** pinned at Phan Thong district (the Amata Nakorn address says Panthong, Chonburi).
6. **Synaptics:** New Taipei (Xizhi) is a direct sales office; the Hyderabad design center was left out (city cut off).
7. **Nordic:** Portland (US, no state) and Hertfordshire (county only) left out; 14 sites kept to stay within the cap
   of 15 (R&D sites first, then San Diego, Shanghai, Taipei).

## Blocked or skipped

- Robots deny or unreachable robots: MACOM, SilTerra, Pixelworks, Teledyne DALSA, EM Microelectronic.
- 403: Nordic, Hitachi High-Tech, Torex, TDK-Micronas.
- Script-rendered: Qualcomm, MPS, Inficon, Navitas, Ferrotec, Comet, u-blox offices, Silicon Box, Euclyd, Ayar Labs.
- Wikipedia 404: Ferrotec, Hitachi High-Tech, Towa Corporation, Semikron Danfoss, Micronas, Navitas, NuFlare,
  QuickLogic. "Comet Group" on en Wikipedia is a UK retailer (same-name trap).

## Not reached

- Qualcomm, Ferrotec, Hitachi High-Tech, MPS and Inficon still have no sites. Next try: annual/integrated report PDFs
  on their IR hosts and real Workday site names from their careers links.
- TOWA overseas plants (Shanghai, Korea, Malaysia, Netherlands, USA named by country only).
- All Korean, Chinese and Taiwanese targets, and non-East-Asian targets not listed above.
