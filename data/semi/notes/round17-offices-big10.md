# Wave 21, offices_big_semi9 (2026-12-19, 08:07-08:10 UTC)

Semi only. No web searches. Every request went through tools/t.py, which reads robots.txt first. Scripts are in work/.

## Records (review_semi.jsonl; checker: 0 issues)
- Samsung Electronics Device Solutions +15 (7 held -> 22): San Jose, Munich, Shenzhen, Singapore, Tokyo (regional offices); Suzhou, Cheonan, Asan (Onyang) (manufacturing); Montreal, Cambridge GB, Tel Aviv, Hangzhou, Bengaluru, Yokohama, Zhubei TW (R&D).
  - Source: semiconductor.samsung.com/about-us/global-network/ (200, read 2026-12-19). The data sits in a `const LOCATIONS = [...]` JavaScript array in the page (name, city, lat, lng, section, address). Reliability: high (the firm's own page).
  - Street addresses copied from that array. Pins are city centres from ../known_pins.tsv rows with matching region (Zhubei from en.wikipedia.org/wiki/Zhubei), all precision "city". I did not use the page's own lat/lng (not an allowed geocoder).
  - Sales offices (San Diego, Bellevue, Southfield, The Woodlands, Cary, Beijing, Shanghai, Taipei, Paris/Le Plessis-Robinson, Weybridge, Gurugram) were left out: the TASK asks for main offices, R&D and plants, and 22 sites leaves room for only 3 more under the 25 cap.

## For a human
- Zhubei: the Samsung page labels the Taiwan Design Center's country as "China"; I filed it as Taiwan (TW), since Zhubei City, Hsinchu is in Taiwan.
- Onyang site address is in Asan-si; filed under city "Asan".
- Our record has employees null for Samsung DS; I used the 25-site cap (10,000+ staff) because Samsung's chip division is far larger than 10,000 staff. Under the 15-site cap the record would need trimming.
- San Jose (3655 North First Street) and Austin addresses could get US Census street pins next round; I used city pins for speed.

## Dead ends (2026-12-19)
- Texas Instruments: the worldwide-manufacturing index links only lehi, richardson, sherman and assembly-test pages; all those sites are held. Nothing to add from TI's own pages.

## Not reached
- Renesas, KLA (needs a JSON source behind its script-built locations page), Microchip, ADI (robots gave no answer in wave 20), AMAT (403 in wave 20), SMIC and the rest of targets.tsv; all aero targets.
- Samsung sales offices (list above) if a later round wants them.
