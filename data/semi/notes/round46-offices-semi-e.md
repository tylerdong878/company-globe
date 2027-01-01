# offices_semi_e (wave 51) notes

Started 12:19 UTC. Tools: tools/t.py (barred list, robots RFC 9309, no auto-redirects) wrapped by g2.py (per-domain refusal memory, redirect hops re-checked through t.get, near-empty HTML rule); scan.py (homepage + top 5 contact/location links per firm).

## Progress (append as I go)
- list1.tsv: the 14 targets.tsv firms not in any prior rejected/review file and not barred (YMTC, Forehope, AWSC, GCS, nepes ark, NVE, Signetics, Eswin Material, SICC, Taiwan Mask, Davicom, Fintek, Ideal Power, Semidynamics).
- scan.py on list1.tsv ran 12:19-12:20 UTC (foreground, no background process). No refusals met (refused_log.tsv not created). YMTC's robots.txt gave no answer: not contacted further.
- Written: Fintek (+New Taipei/Zhonghe office from its Contact Us page), nepes ark (+Cheongju 2 Campus, +Seoul office from its directions page).
- Nothing new (rejected.tsv): Forehope, GCS, NVE, Signetics, Eswin Material, Taiwan Mask, Davicom, Ideal Power, Semidynamics, YMTC.
- SICC +3 (Shanghai plant, Jining plant, SICC GLOBAL Osaka) from its own Layout page (sicc.cc/ghbj.html). AWSC: only Tainan; rejected.
- Jining pin from English Wikipedia (1 request, no 429).
- Retries of earlier dead ends (12:22-12:25 UTC): Dongwoon /footprint and /contact, Telechips /view/about/global (incl. embedded Nuxt data), Multibeam contact/careers, Biren /about/ and /join/: still no cities in the HTML.
- Job-board probe (boards.py: Greenhouse, Lever, Ashby posting APIs for 24 slugs of earlier dead-end firms): only same-name traps hit (Lever 'kepler' = a Toronto firm, not Kepler Computing; Greenhouse 'nve' = a media-type firm with LA/NY/London jobs). Nothing used.

## Sources and reliability
- Good (firm's own pages with full addresses): Fintek Contact Us page (two offices with addresses); nepes ark directions page (three sites); SICC Layout page (ghbj.html: plants and Japan company with addresses) backed by its Overview page.
- City-centre pins only: known_pins.tsv (New Taipei, Cheongju, Seoul, Shanghai, Osaka) and English Wikipedia's Jining page (35.4151, 116.5871). No geocoder used (no US/UK addresses found).

## For a human to check
- nepes ark: the Seoul office (2415 Nambusunhwan-ro, Seocho-gu) is listed on nepes ark's own directions page as its 서울사무소; the same building may be parent nepes's Seoul office. Written because nepes ark's own page lists it.
- SICC: the Shanghai and Jining plants are run by subsidiaries (Shanghai Tianyue Semiconductor Materials; Jining Tianyue New Materials Technology) but are listed on SICC's own Layout page as its plants. SICC GLOBAL K.K. (Osaka) is at 'EDGE Honmachi 3F'; I took EDGE Honmachi to be an ordinary office building, but if it is a serviced/shared office it should be dropped. Its Overview page also names a German subsidiary with no address (not written).
- Fintek's Taipei office is in Zhonghe District, New Taipei (unit K4 on 7F of Far Eastern Century Park) and is written as New Taipei.

## Refusals / blocks met
- www.ymtc.com: robots.txt gave no answer (status 0), so the site was not contacted further (no records).
- No 403/429/bot checks met. refused_log.tsv has one domain: telechips.com, flagged by the near-empty-HTML rule on /view/about/global/ (a Nuxt shell page with almost no text; probably not a real refusal, but treat it as one). My refusal memory was per process, so the page was fetched a second time (12:24:57 UTC, the Nuxt-data check) after the first flag at 12:24:31. Two requests in all; add telechips.com to the never-contact list if the near-empty rule should apply. No Wikipedia 429s.

## Not reached / no usable data
- All 14 untouched non-barred targets were checked (3 gave new sites; 11 in rejected.tsv). Barred targets (Huate Gas, Ajinextek, Haesung DS, HiDeep, SiCarrier) were not contacted. Still script-built / not reached: Realtek, Montage, Anji, Dosilicon (no new attempt), Gudeng service-locations data, Dongwoon regional offices, Telechips global page, Morse Micro (no board), Takatori domestic sites.
- (Earlier lines saying no refusals were met were written before the telechips.com flag above.)
- Sitemap probe (sm2.py, 12:25 UTC) for 12 earlier dead-end firms: sitemaps only for Dosilicon (no location page), SEMIFIVE, Scintil, FMC, Euclyd; their contact/about pages (fetch6/fetch7) gave no new cities. No sitemap: Anji, Gudeng, ADTechnology, Iron Device, Micro2Nano, NEMStek, Samyang NC Chem.
- No background processes were started; all scripts ran in the foreground from this folder. scan/*.txt are text extracts (no raw HTML kept).

Finished 12:27 UTC. review.jsonl: 3 records (Fintek, nepes ark, SICC), 6 add_offices; checker 0 issues. rejected.tsv: 20 rows.
