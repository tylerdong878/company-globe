# Semi careers, wave 51 (careers_semi28), 2026-12-27 UTC

Started 12:18 UTC (deadline 12:40). Every request went through tools/t.py (barred_hosts.txt check, robots.txt per
RFC 9309, no automatic redirects). About 45 page requests to firms' own recruit sites, plus HRMOS, axol.jp and
career-cloud.asia (all robots-checked), and 1 English Wikipedia page. No web searches, no background processes.
Raw page extracts in work/ were deleted at the end (only my scripts remain there).

Approach (as TASK asked): count experienced-hire job types on the Japanese recruit pages the way Canon Anelva's line
does. jobs_total = job types or postings listed, not headcount. jobs_early is null where new graduates use a separate
新卒 page (as on Canon Anelva's line).

## careers.jsonl: 11 lines (all update existing lines and repeat their fields)
- Shinko Electric Industries 30: axol (Mynavi AOL) list https://axol.jp/zw/c/shinko/job/list, linked from its
  career page. It shows 32 entries. Not counted: 1 'オープンポジション' (a standing application) and 1 cleaning role at
  the subsidiary 新光テクノサーブ. No cities, because most entries name no site.
- JSR 28: https://www.jsr.co.jp/rc/career/. Yokkaichi 21, Tokyo 8. 1 JSR ARTON製造 (subsidiary, Ichihara) row
  left out. 1 patent role names Tokyo or Yokkaichi and is counted at each (as on Canon Anelva's line).
- Ferrotec 27 (0 early): HRMOS board https://hrmos.co/pages/ftmt/jobs, linked from /recruit/experience/. Hakusan 10,
  Kawakita 8, Tokyo 7, Tamano 1, Narita 1.
- Fujimi Incorporated 17: https://recruit.fujimiinc.co.jp/news_info/career/. Kakamigahara 13, Kiyosu 4.
- Rorze 16: /recruit/career/ and /recruit/career_other/. Fukuyama 10, Yokohama 3, Koshi 2, Tsukuba 1.
- Lasertec 14: https://lasertec-saiyo.jp/job/. The list gives no locations.
- SUMCO 9: https://www.sumcosi.com/recruit/career/. Most roles name several sites, so no cities. SUMCO TECHXIV
  (Nagasaki) roles are on that subsidiary's own site and are not counted.
- Stella Chemifa 3: https://recruit.stella-chemifa.co.jp/career/. Osaka 3.
- Shibaura Mechatronics 2: /recruit/career/. Both roles offer Yokohama or Sagamino, so no cities.
- AXELL 0: only a standing 'open position' invitation through the contact form.
- Enplas 0: https://recruit.enplas.co.jp/career/ says 現在応募している職種はございません ("no positions open").
All read 2026-12-27.

## review.jsonl: 1 record, 1 office (check.py: 0 issues)
- Ferrotec: Kawakita, Ishikawa (8 on-site HRMOS postings at 石川県能美郡川北町字三反田200-1, the 石川第三工場).
  City-centre pin from the English Wikipedia page 'Kawakita, Ishikawa'. The address is kept as the source gives it
  and was not geocoded.

## rejected.tsv: 10 rows (reasons in the file)
Screen Holdings (HITO-Link robots deny), MegaChips (points to external job sites), Mimasu (partial: 1 role, the
rest elsewhere), Shin-Etsu, TOK, Micronics Japan, Takatori (new-graduate only), THine (no static list), Sanken
(general description only), Nisshinbo Micro Devices (career-cloud list not reached).

## For a human
- Ferrotec: the HRMOS board is 株式会社フェローテック's, the Japanese operating company (545 staff by its own
  profile). The group (15,983 in our data) is mostly Chinese and Malaysian subsidiaries, so this could count as a
  partial national board under the Siltronic rule. TASK named Ferrotec among the Japanese recruit pages to count,
  so I wrote it. Drop the line if the partial-board rule should win. The Kawakita office stands either way.
- JSR and SUMCO also have overseas units that these Japanese pages leave out (same question, smaller effect).
- Rorze: the 1 Tsukuba role belongs to group company ローツェライフサイエンス (posted on Rorze's own page; Tsukuba
  is already a Rorze office in our data). Drop it to make the total 15.
- Shinko: 3 entries are filed under 茂原工場 (Mobara plant, Chiba), which we don't have as an office. They are job
  types, not postings with addresses, so I added no office.
- None of these Japanese pages date their listings.

## Not reached
- Nisshinbo Micro Devices' career-cloud list, Fuso Chemical's /recruit/mid_career_recruitment (a redirect I didn't
  follow), Nissin Ion's /recruit/job-description/, Sumitomo Bakelite, Japan Electronic Materials, Tokyo Seimitsu,
  Ulvac (ulvac-recruit.jp is never-contact), Japan Semiconductor, NAMICS, other Japanese no-line rows.
- The big no-line firms (SK hynix, NXP, MediaTek, Hamamatsu, Socionext, Ampere, OmniVision): not retried.
- Qualcomm and Micron skipped as told. MACOM, Sanan and Sony Semiconductor were not touched. 104.com.tw and
  mokahr were not contacted.
