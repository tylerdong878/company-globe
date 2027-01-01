# Semi careers, wave 50 (careers_semi27), 2026-12-27 UTC

Started 11:34 UTC. Every request went through tools/g.py (wave 49's refusal-memory wrapper, copied), with two
changes: the never-contact list now matches whole hosts or dot-suffixes (entries with a dot) or a whole DNS label
(firm-name entries such as 'winbond', 'qualcomm'), never substrings, and the wave 50 never-contact list was added.
An HTTP 202 with any body now counts as a refusal. Fetches do not follow redirects automatically (each hop is
checked). Raw downloads in dl/pages are deleted at the end. No web searches, no background processes.

## careers.jsonl: 12 lines (10 update existing lines and repeat their fields; 2 new lines)
- Cognichip: 40 (0 early), Redwood City 30, Toronto 10. Source: the Octopyd board embedded on its own careers page.
- Semidynamics: 45 (3 early), Barcelona 45. Teamtailor board pages 1-3 (show_more). One talent-pool posting left out.
- SMEE: 47 (25 early: 2027 campus roles), Shanghai 47. Beisen zhiye job API (smee.zhiye.com), as in waves 37-40.
- Sensirion: 24 (7 student roles), Stäfa 15, Gerlingen 3, Debrecen 3, Chicago 2, Detroit 1. From the firm's own
  job list (sensirion.com/career), using its facet counts.
- Ceva: 23 (2 early), Ra'anana 14, Belgrade 6, Biot 2. From its own five location pages. Sophia Antipolis is
  counted under our Biot office.
- JF Technology: 8 (1 early), no cities. Own careers page.
- Nextchip: 3 (1 early), no cities. Its Ninehire site; every posting names the firm.
- Acconeer, QuickLogic, BrainChip: 0. Acconeer's WP Job Manager list holds only an "Open application" entry.
  QuickLogic's page says "No job listings available at this time". BrainChip's BrightMove board says "No Open Jobs
  Currently".
- New lines: PVA TePla 52 (6 early), Wettenberg 21, Westhausen 17, Jena 5, Radebeul 3, Hüttlingen 3, Manassas,
  Tokyo, Loeben 1 each. Read from its rexx board through the board's own load-more endpoint (robots checked).
  Point2 Technology 9 (0 early), Irvine 4, San Jose 3. 4 postings say only "South Korea" and 1 only "United States".
All read 2026-12-27.

## review.jsonl: 3 records, 5 offices (check.py: 0 issues)
- Cognichip: Toronto (10 on-site postings). Pin from known_pins.tsv.
- Sensirion: Gerlingen (3), Debrecen (3), Chicago (2). Pins: Gerlingen and Debrecen from English Wikipedia,
  Chicago from known_pins.tsv.
- PVA TePla: Westhausen (17 postings). Pin from English Wikipedia, page "Westhausen (Ostalb)"; plain "Westhausen"
  is a disambiguation page.

## rejected.tsv: 50 rows (reasons in the file)

## For a human
- Sensirion Chicago: the 2 postings are sales and field roles (Field Applications Engineering Manager, Head of
  Channel Sales Americas). Neither is marked remote, but check before keeping the office.
- Sensirion and PVA TePla jobs_early: Sensirion's count covers interns and working students. PVA TePla's 6 count
  only postings whose sole level is "Career Starters" or "Student assistant". 22 more PVA postings are open to
  career starters alongside other levels and are not counted as early.
- PVA TePla: 'Jena-Maua' postings are counted under our Jena office (Maua is a district of Jena). Westhausen is the
  site of PVA TePla Analytical Systems GmbH according to the board's unit field; no street address was used.
- Point2 Technology: 3 of its 4 Irvine postings also name San Jose. Only 1 posting is Irvine-only, so I added no
  Irvine office.
- Nextchip: all 3 postings are marked 상시 모집 (rolling). One is a general "2026 new-grad/experienced rolling hiring"
  notice; I counted it as an opening and as early.
- Magnachip: its JobBoardWP REST list holds 1 published posting dated 2025-12-19. It may be stale, so no line was
  written (rejected.tsv).
- Kneron: its static lists (EN 9, TW 21) still carry fall-2024 campus open-house postings, so they look stale. No
  line written.
- Ceva: 1 USA posting gives only "California". APAC lists 0 postings.

## Refusals and dead ends met
- No HTTP refusals this wave (dl/refused.json is empty).
- Robots: aosmd.applicantpro.com robots.txt answered 503, so I stayed away (Alpha and Omega).
  api.smartrecruiters.com disallows ClaudeBot, so IMS Nanofabrication's list (company_code IMSNanofabricationGmbH)
  was not read. www.emmicroelectronic.com robots.txt gave no answer.
- Never-contact: Avicena (avicena.tech) was skipped, as the wave 50 list requires. 104.com.tw boards (Phison HQ, AP
  Memory, VIA Labs, MPI) were not contacted.
- Script-only boards: PSK and PSK Holdings (recruiter.co.kr, Next.js), KCTech (KC group-wide board), Hailo,
  Okmetic, Changchuan, SEMES (careerlink), ASICLAND, Silicon Box (MyCareersFuture).
- Blaize links only LinkedIn. VIGO's job-offers page shows no offers, only an eRecruiter form.
- Partial boards: Photronics (only its North America page has an ADP board). Phison US page (HQ uses 104).

## Not reached
- Most of targets.tsv after the leads. Checked this wave: the first ~70 of 109 small no-count rows (static-HTML
  look only) and about 12 Western no-line firms.
- The big no-line firms (SK hynix, NXP, MediaTek, Hamamatsu, Socionext, Inficon, Ampere, OmniVision, Ibiden):
  earlier waves' dead ends stand, and none was retried.
- Japanese recruit pages with job-type lists (Shin-Etsu, Ferrotec, SUMCO, JSR, Screen, Shinko, Rorze, Tokyo Seimitsu,
  Micronics Japan, Tokyo Ohka, Lasertec, Fujimi, Shibaura, Mimasu, THine, AXELL, MegaChips): not read.
- Rexx paging on other firms; Beisen zhiye for other Chinese firms with zhiye portals (none left in this target list
  that I found).
- Qualcomm and Micron skipped as told. MACOM, Sanan and Sony Semiconductor were not touched.
- No background processes were started. Raw pages (dl/pages) were deleted.
