# Semi careers, wave 52 (careers_semi29), 2026-12-27 UTC

Started 12:43 UTC (deadline 13:00). Every request went through tools/t.py's get(): barred_hosts.txt check, refusal
memory, robots.txt per RFC 9309, no automatic redirects. About 35 page requests to firms' own recruit sites and the
boards they link (persona-ats, career-cloud.asia, jposting.net), plus 2 English Wikipedia pages (3.5 s apart). No web
searches, no background processes, no refusals hit. Raw downloads in dl/raw were deleted after parsing; only scripts
remain in work/.

One fetch detail: jposting.net serves EUC-JP and t.curl decodes UTF-8 only. work/raw2.py swaps in a copy of t.curl
that decodes jposting.net replies as EUC-JP. Requests still go through t.get(), with the same bar, refusal, robots and
no-redirect checks. Only the decoding changed.

## careers.jsonl: 6 lines
- Tokyo Seimitsu 65 (updates its line): JPosting list https://js02.jposting.net/accretech/u/joblist01/job.phtml,
  linked as 募集職種一覧 from https://www.accretech.com/jp/recruit/career/index.html. It lists 65 job types (27
  semiconductor-equipment technical, 4 metrology technical, 13 sales, 21 admin). By city: Hachioji 39, Tsuchiura 11,
  Hanno 5, Suita 3, Togo 2, and 1 each in 9 other cities. 4 roles name two sites and are counted at both (as on
  Canon Anelva's and JSR's lines), so jobs_by_city sums to 69. The contract/part-time list (joblist02) is not counted.
- NAMICS 16 (new line): Persona ATS group board https://www.job.persona-ats.com/ja/namics/jobs, linked from
  /recruit/career/requirements/. It shows 全18件; 1 posting at subsidiary ナミックスプロ and 1 at subsidiary
  タック・エンジニアリング are left out. No locations.
- Japan Semiconductor 0 (new line): guideline.htm says キャリア採用情報 "現在募集しておりません" (not recruiting now).
- Japan Electronic Materials 8 (updates its line): https://saiyoweb.jem-net.co.jp/recruitment-information/mid-career-recruiting/
  lists 8 positions. Locations are given as 関西 / 熊本 / 広島 (region or prefecture), so no jobs_by_city.
- Nisshinbo Micro Devices 0 (updates its line): career-cloud list .../nisshinbo-md/list, linked from
  /ja/recruit/career/. The served page shows "0 件" (server-rendered counter, empty pagination).
- Ibiden 16 (new line): JPosting list https://js01.jposting.net/ibiden-saiyo/u/job.phtml, linked from
  ibiden-recruit.jp (CAREER ENTRY). 11 technical, 4 admin and 1 manufacturing job types. No locations.
All read 2026-12-27.

## review.jsonl: 1 record, 2 offices (check.py: 0 issues)
- Tokyo Seimitsu: Hanno, Saitama (飯能工場: 物流業務／飯能勤務 and 工場総務／飯能勤務) and Suita, Osaka (大阪CE課 and
  大阪営業所, both 吹田市). The list gives no street addresses. City-centre pins come from the English Wikipedia pages
  'Hannō, Saitama' and 'Suita, Osaka'.

## rejected.tsv: 7 rows
Sumitomo Bakelite (new-graduate only), Nissin Ion Equipment (new-graduate only), Fuso Chemical (the 募集職種 section is
empty in the served page; probably filled by script), Shindengen (only representative job types), Socionext (a single
standing posting covering 7 job areas, 若干名), Toyo Tanso (list not read in time).

## For a human
- Partial-board rule: Tokyo Seimitsu (group 3,211), Japan Electronic Materials (1,154) and Ibiden (11,105) are each
  read from the parent company's Japanese board, which leaves out overseas subsidiaries. I found no source giving each
  parent's share of group staff. Drop any of these lines if the parent does not hold most of the group's staff
  (Ferrotec/Rorze precedent). Ibiden is the most doubtful (large plants in Malaysia, the Philippines and China).
  NAMICS's board is the group's own (its profile gives 846 staff, which matches our figure).
- NAMICS: the board's company filter shows ナミックス株式会社 (14). 2 more listed postings carry no company tag but
  describe NAMICS work, and I counted them. Use 14 if only tagged postings should count. The 16 include contract and
  part-time roles.
- Nisshinbo Micro Devices 0: the counter is in the served HTML, not loaded by script, but a 1,800-staff firm with
  zero openings is worth a second look.
- Tokyo Seimitsu Suita: one posting is a customer-engineering section (大阪CE課) and the other a sales office. Both
  are in 吹田市, but the list gives no addresses, so they may be different buildings.
- None of these Japanese lists date their postings.

## Not reached
- Toyo Tanso's job list (/Recruit/job/ is 仕事内容 and may be descriptions only), Hamamatsu Photonics, RS
  Technologies, Ulvac (ulvac-recruit.jp is never-contact).
- Fuso Chemical's script-filled list.
- The big non-Japanese no-line firms (SK hynix, NXP, MediaTek, OmniVision, Inficon and others).
- Qualcomm and Micron were skipped as told. MACOM, Sanan and Sony Semiconductor were not touched. 104.com.tw and mokahr
  were not contacted.
