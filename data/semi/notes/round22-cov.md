# semi_cov12 wave 26: remaining semiconductor leads

Worked 03:19-03:24 UTC (deadline 03:30; started late, so a short round). Web searches used: 0 of 4. All fetches through tools/t.py (robots-aware, UA company-globe-research/0.1); scripts in work/ (f.py greps pages in memory, links.py lists links, wp.py = Wikipedia infobox/coords 3.2 s apart, w1.py writes the record). No downloads kept.

## Records
- raw.jsonl: 1 record (Kanto Denka Kogyo). rejected.tsv: header only (no candidate fully checked and left out). Checker check_raw_semi.py: 0 issues.

## Kanto Denka Kogyo (materials)
- kantodenka.co.jp/english/company/profile/ (read 2026-12-20): Established September 22, 1938; Employees 802 (2026.3.31); HQ Garden Grace Shinagawa Gotenyama, 7-29 Kita-Shinagawa 6-chome, Shinagawa-ku, Tokyo; plants Shibukawa (Gunma) and Mizushima (Kurashiki, Okayama); offices Osaka, Kumamoto, Nagoya; R&D Center in Shibukawa (Kanai and plant branch) and Mizushima branch.
- company/group/: overseas units Kanto Denka Korea (Seoul, sales), Kanto Denka Fine Products Korea (Cheonan, manufacture), Taiwan Kanto Denka (Hsinchu, sales; Singapore branch left out because the en Wikipedia Singapore page gave no coordinates to my parser), Kanto Denka Kogyo (Shanghai) (sales), Xuancheng KDK Technology (Anhui, manufacture). Domestic group subsidiaries (Kanden Kosan, Jobi Engineering, Kanto Denka Finetech iron oxide in Iga, etc.) not added.
- Listing: ja.wikipedia 関東電化工業 infobox: 東証プライム 4047, listed 1961-10-02; 事業内容 基礎化学品・精密化学品製造.
- Products: specialty gases list and battery materials from the English homepage menu; IR message and medium-term plan pages name Fundamental Chemicals, Fine Chemicals (semiconductor gases and battery materials) and Ferrochemicals divisions; net sales JPY 65,400m (latest year on the IR message page).
- HUMAN CHECK (criterion 1, main business): no page I read states that semiconductor materials are its largest segment. The homepage leads with "Specialty Gases for Semiconductors" and the medium-term plan centres on expanding Fine Chemicals (semiconductor gases and battery materials), but Fine Chemicals also holds battery materials. Market cap (task asks USD 1bn+) not verified; ja Wikipedia's net sales are 2019 figures. If a human judges chemicals its main business, drop the record.
- Coordinates: all city centres from en Wikipedia (Shinagawa for the Tokyo HQ, Shibukawa, Kurashiki, Osaka, Nagoya, Kumamoto, Seoul, Cheonan, Hsinchu, Shanghai, Xuancheng). Japanese addresses not run through GSI (English-only addresses; time).
- Alias "Kanto Denka" from ja Wikipedia 略称 関東電化.

## Source reliability
- kantodenka.co.jp, en/ja Wikipedia: allowed and read fine. kantodenka.co.jp/english/company/profile.html is 404 (the page is /english/company/profile/).
- kinik.com.tw: homepage returns a 36-character JS shell; /en/ and /en/about are 404. Needs another source (TWSE/MOPS or Wikipedia).
- tokuyama.co.jp/eng/company/profile.html 404 (path not found; try the site's English top page for links).

## Not reached (leads for next round)
- Sagence AI, Diamond Foundry, Snowcap Compute (not started this round; Sagence was a wave-22 lead with no headcount/funding total on its site).
- Kinik (site is JS-only), Tokuyama (find English profile path; segments: chemicals, semiconductor-related polysilicon, cement, life & amenity), Optorun, Simmtech, Daeduck, Hansol Chemical, Duksan, Foosung, Mitsui High-tec, Sumitomo Bakelite: each needs its largest segment checked against criterion 1.
- Openchip Spanish addresses via CartoCiudad; Tachyum still a pending human call.
