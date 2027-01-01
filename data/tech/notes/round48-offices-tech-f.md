# wv55 offices_tech_f notes

Started 10:09 UTC (deadline 11:00 UTC). Every request went through tools/t.py (get, pdf_text, workday, lever,
greenhouse, ashby helpers). My scripts are in scripts/ (all paths point at this folder; nothing copied from
prior-tools was run). Raw page and PDF text extracts were kept in work/ while working and deleted at the end.

## Written (review.jsonl)
- Bullish (+7): own careers page www.bullish.com/us/careers ("seven offices across the world": Hong Kong, Singapore,
  New York, London, Frankfurt, Gibraltar, Cayman Islands = held HQ) plus Braga, Portugal from the Workday board
  linked on that page (bullish.wd3.myworkdayjobs.com/Bullish: Braga 22 postings of 56).
- Match Group (+9): Lever board jobs.lever.co/matchgroup, linked from mtch.com/careers/ (64 postings, all hybrid or
  on-site): New York 14, Los Angeles 14, Tokyo 9, Seoul 5, Palo Alto 4, Ghent 3, Dublin 3, Vancouver 3, San Francisco 2
  (Dallas HQ 4, held).
- Full Truck Alliance (+4): 2025 Annual Report on ir.fulltruckalliance.com (served from filecache.investorroom.com):
  principal executive offices in Guiyang (6 Keji Road, Huaxi District; FTA also owns an office building there) and
  Nanjing (held); leased offices in Beijing, Shanghai and Suzhou.
- Shopify (+4): careers page "Shopify Port" cities: Toronto, Montreal, New York, Bellevue (Ottawa HQ held).
- Loft (+1): Teamtailor board loft.teamtailor.com (linked from loft.com.br/institucional/carreiras): Osasco 3 on-site
  postings. The board's location filter also names Blumenau, Curitiba and São José (SC) with no current postings
  (not used; a human could add them if a configured board location counts as the firm's own listing).
- Meituan (+5): 2025 Annual Report on HKEXnews, Employees section: staff "primarily at our headquarters in Beijing and
  Shanghai, with the rest in Chengdu, Shijiazhuang, Wuhan, Shenzhen and other cities". Added Shanghai, Chengdu,
  Shijiazhuang, Wuhan, Shenzhen (Beijing HQ held).
- Checker: `python ../check.py review.jsonl tech` -> 0 issues (6 records, 30 added offices). Pins are city centres
  from ../known_pins.tsv, plus Braga and Guiyang from English Wikipedia (2 requests, more than 3 s apart, no 429).
  No geocoder calls.

## Sources and how reliable they were
- Firms' annual reports: HKEXnews (prefix.do + titleSearchServlet.do give the PDF links) and cninfo
  (fulltextSearch GET, PDFs on static.cninfo.com.cn) both work through t.py. HK-format reports (KE, Bilibili, Kanzhun,
  Lufax) have no property list, though the "Employees" paragraph can name staff cities (Meituan's did; I did not
  have time to check KE/Bilibili/Kanzhun/Kuaishou for the same). A-share reports (Hundsun, East Money, Hithink,
  Giant Network) name no offices.
- 20-F-style annual reports on firms' own investor sites: FTA's listed cities; Sea's, Kaspi's and Carvana's 10-K
  did not. Lufax's 2023 20-F gives provinces only.
- Careers pages: Bullish (office list + linked Workday), Match Group (linked Lever), Shopify (embedded page JSON
  names "Shopify Port" cities that the visible text does not show), Loft (linked Teamtailor board).

## For a human to check
- 20-F / annual reports read from the firms' own hosts (FTA via filecache.investorroom.com). They are the firms' own
  annual reports, but the same text is filed with the SEC; drop FTA if that conflicts with the SEC rule.
- Meituan: the five cities come from where employees are based, not from an office list.
- Match Group: most cities are brand offices (Hinge NYC, Tinder LA/Palo Alto/Ghent/Dublin/SF, Eureka Tokyo,
  Hyperconnect Seoul) listed on the parent's own board.
- Full Truck Alliance: Guiyang is a co-principal executive office (FTA also owns a building there); maybe mark it
  as a second HQ.
- Shopify: "Ports" are drop-in workspaces for a remote-first company; Ottawa stays HQ.
- Bullish: Gibraltar and Frankfurt come only from the careers page list (no postings there now).

## Blocked or refused (refused_hosts.txt)
- didiglobal.com (ir.didiglobal.com HTTP 403), sheingroup.com (ir.sheingroup.com HTTP 403).
- Robots: www.acer-group.com (robots.txt no answer), ir.webull.com, nuvemshop-tiendanube.inhire.app.
- Not followed: www.webull.com/careers redirects to ats.rippling.com (barred).

## Not reached
- Employees-paragraph check in KE, Bilibili, Kanzhun and Kuaishou HK annual reports (Kuaishou's not downloaded).
- ASUS and Acer annual reports (no link on ASUS's IR site; Acer's robots gave no answer); Nexon (location data
  script-loaded); PagBank 20-F (script file-manager API); Eternal (script-rendered); Naver, M3, Hexagon and the
  refused firms. Monotaro and Shift4 refuse us. Wrapped up at 10:30 UTC on the coordinator's request.
