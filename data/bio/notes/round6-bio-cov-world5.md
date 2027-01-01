# NOTES: bio_cov_world5, wave 58 (stopped early on the coordinator's wrap-up order, 06:48 UTC)

## Method
- Every request went through tools/t.py (get, pdf_text). Scripts in scripts/: pdfg.py, raw.py, show.py, add.py, hk.py,
  pdflinks.py (copied from wave 57, paths repointed at this folder and checked with grep), plus new links.py,
  anchors.py and pdfscan.py. No prior-tools script was run. Web searches used: 0. Raw downloads (dl/pages) deleted.

## Output
- raw.jsonl: 1 record (Grand Pharmaceutical Group). check_raw_bio.py: 0 issues.
- rejected.tsv: 8 rows plus the header.

## Grand Pharmaceutical Group
- HQ Wuhan: the firm's own homepage (www.grandpharm.com) states 总部位于武汉 ("headquartered in Wuhan"). The contact page
  gives the address 武汉市硚口区硚口路160号城市广场23层 (kept in Chinese as given; city pin from ../known_pins.tsv). The Hong
  Kong "principal office" (99 Queen's Road Central) is kept as a non-HQ office. Headcount about 12,614 at 31 Dec 2025
  (2025 annual report, HKEXnews 2026/0429/2026042904316.pdf, "about"). native_name 遠大醫藥集團 from the site's title.
  Category generics_specialty carried from wave 57 (segment split not read; it also has nuclear medicine and device
  lines): a human may check.

## Sources and reliability
- HKEXnews report PDFs: good. grandpharm.com: answered, plain HTML. dongeejiao.com: answered; ESG PDFs on own host.
  humanwell.com.cn: answered, but investor pages list only announcements. joincare.com: answered, but report PDFs sit
  on refused hosts (thefastfile.com, yun300.cn). zzpzh.com: investor page has no links in its HTML.

## Blocked
- Robots deny us: www.china-tcm.com.cn (China TCM), www.yiling.cn (Yiling), www.xhzy.com (Shandong Xinhua).
- www.cms.net.cn redirects to a script app (web.cms.net.cn) with no facts in the HTML.

## Items for a human
- China Medical System: its 2025 annual report lists "Principal Contact Address in the PRC: 6F-8F, Block B, Majialong
  Chuangxin Building, 198 Daxin Road, Nanshan District, Shenzhen" but calls only the Hong Kong suite its headquarters.
  Not written under the wave 57 HQ rule; a human may decide whether a principal PRC contact address is enough.
- Shandong Xinhua would qualify on facts (7,015 staff, preparations largest segment, Zibo office) but its own site's
  robots.txt denies us.

## Not reached
- Tasly, Yunnan Baiyao, Huadong (own-site report routes not tried this wave), Caplin, Panacea, Boryung, Shilpa,
  Akums, Cohance, Beijing Wantai; the companiesmarketcap ranking walk was not started.
