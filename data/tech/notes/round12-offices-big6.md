# Wave 18: offices for large tech firms held with few (round 6), offices_big_tech6

Checked 2026-12-19, 05:40-05:42 UTC. The agent started at 05:40 and the deadline moved from 05:52 to 05:48, so it
covered very little. No web searches. One script, `work/f.py`, fetches pages through `tools/t.py` (which obeys robots.txt)
and prints the page text. Nothing was saved to disk.

## Added
Nothing. No `review_tech.jsonl` was written, because every firm checked showed only offices we already hold.

## Checked (see rejected.tsv)
- Flutter Entertainment: flutter.com/contact-us/ lists only the New York operational HQ and the Dublin registered
  office (both held). /about-us/our-locations/ returns 404.
- Bolt: bolt.eu/en/careers/ says "Our global talent is based in our HQ in Tallinn, and our key hubs—London, Warsaw,
  Bucharest, and Berlin". All five are held. The page has per-hub "View location" links, but the agent did not
  follow them.
- Amadeus: amadeus.com/en/contact-us is blocked by Incapsula. Do not retry it or try to get around the block.
- LY Corporation: lycorp.co.jp/en/company/overview/ gives only the HQ (Kioi Tower, Chiyoda-ku, Tokyo). Guessed
  office-list URLs returned 403/404. Lead not followed: the site menu has a "Business Development Outside of Japan" page
  that may list overseas offices.
- Rakuten: global.rakuten.com/corp/about/office/ is 404, but its menu has an "Office Locations" page. Rakuten is not in
  targets.tsv, so the agent did not follow it.

## Not reached
Swiggy, Naver, Kakao, the other Japanese and Korean firms, and the Chinese firms' annual reports on their investor
sites (JD, Xiaomi, Meituan, Baidu, Tencent, NetEase, Kuaishou, PDD, Trip.com), plus the rest of targets.tsv.

## Continuation, 05:43-05:47 UTC (deadline 05:53)
Still nothing added and no `review_tech.jsonl`. New script `work/links.py` (keyword link finder); `work/f2.py` prints
full page text (`f.py` cuts it to 1,800 characters).
- LY Corporation: /en/company/global/ ("Business Development Outside of Japan") describes Taiwan, Thailand and
  Indonesia by country only. Its "Major locations" map has no city names in the HTML.
- Sega Sammy Holdings: /en/corp/group/ lists domestic subsidiaries with addresses. They are all in Tokyo (HQ Sumitomo
  Fudosan Osaki Garden Tower, 1-1-1 Nishi-Shinagawa; MARZA in Higashi-Shinagawa; GALAXY GRAPHICS in Nakano) apart
  from a darts rental firm in Sendai and a golf club in Chitose, which aren't offices. The page has an overseas tab, but
  those entries aren't in the HTML.
- Nexon: the Location section of /en/about/ isn't in the HTML.
- Casio: the profile page links only an HQ map widget (locator.casio.com).
- Kakao is not in targets.tsv. Of the Korean firms, only Naver (Seongnam) is in it, and the agent didn't fetch it.
Still not reached: Swiggy, Naver, and the Chinese firms' annual reports.
