# profiles_semi_h, wave 32 - notes

Started 08:58 UTC against a 09:22 deadline. Began with the TASK's named larger firms (JCET, Shin-Etsu, Powerchip,
Kinsus, Nisshinbo, RS Technologies, ChipMOS, WIN, Raydium, Novosense, JoulWatt), then untouched targets with English sites.

## Method
- scripts/q.py, s.py, m.py, w.py copied from wave31 and repointed to this folder's tools/t.py (robots-aware).
- scripts/crawl.py (new): per firm, fetch the homepage, list product-link texts, follow up to 3 about/company/
  history/team links on the same host and print founder/founded/employee context. Records written by w.py per batch.
- No raw pages saved; dl/ holds only t.py's robots cache. No Wikipedia requests and no web searches this wave
  (Shin-Etsu's founder comes from the wave-22 Wikipedia extract in prior-data/).

## Sources and reliability (all read 2026-12-20; good unless noted)
- shinetsu.co.jp/en/company/profile/ (dated March 31, 2026): consolidated employees 27,342; established 1926-09-16.
- en.wikipedia.org/wiki/Shin-Etsu_Chemical infobox (wave-22 extract): Key people "Juzaburo Koto (Founder)".
- nisshinbo-microdevices.co.jp/en/ product pages: MUSES series, NJU77701, NJM2119, NJW4118, NJW4790A.
- valens.com/company/: "six founders"; two named as Co-Founder (Massad Eyal, Eyran Lida).
- cornelis.com/company/about: "Cornelis was founded in 2020".

## Borderline calls for a human
- Shin-Etsu founder: only the Wikipedia infobox "Key people" line labels Juzaburo Koto as founder; the firm's own
  history page names no founder.
- Valens: name copied in the page's order "Massad Eyal"; list ends with "and others" (page says six founders).
- Nisshinbo Micro Devices products mix a series brand (MUSES) and single part numbers, all from its own pages.

## Blocked / dead ends (don't repeat)
- robots.txt denies: joulwatt.com, allwinnertech.com, unconv.ai (neureality.ai redirects there).
- powerchip.com: homepage returned no answer (status 0) and /en/ is 404; robots.txt itself allows us.
- novosns.com/en/: JavaScript shell (only ICP lines); /en/about 404.
- rad-ic.com/en/... pages 404 (use /zh-TW/); rs-tec.jp/en/corporate/profile/ 404.
- JCET: state factory origin (1972 Jiangyin Transistor Factory), no founder to name.
- valens.com homepage product links (VA7000, VS6320, VA6000, VS3000, VS2000, VS100) not used: Valens already has products.
- amazingic.com homepage menu: AZ1-AZ6, AZ9 ESD/EOS protector series (kept AZ1-AZ5; the checker caps the list).
- mjc.co.jp/en/corporate/about/: group employees 1,855 (June 30, 2026). towajapan.co.jp/en/company/about/: group
  (consolidated) employees 2,280 (Sept 30, 2026). m31tech.com menu: PMK, LPKT, HPKT kits and USB PHY IP.
- Also robots-denied: fortiortech.com, esmt.com.tw, gcoreinc.com, ncepower.com, maxio-tech.com; weltrend.com.tw
  robots answered 5xx (stayed away); sinowealth.com no answer; fujimiinc.co.jp/en/ and stella-chemifa.co.jp/en/ 404.
- Micronics Japan has a "Messages from our founder" page (mjc.co.jp/en/corporate/our_founder/) but the text read did
  not name the founder; a Japanese page might.

## Not reached
- Founders for Kinsus, Powerchip, ChipMOS, Carl Zeiss SMT (likely none: spin-offs/JVs/units), Chips&Media, Tazmo,
  Telechips, Primarius, Brite, C*Core, Actions; products for Changchuan, China Wafer Level CSP, Huafeng, GRINM,
  Hermes Testing, SEMES, Bestechnic, Bright Power, Sino Wealth, Tokai Carbon Korea, Samyang NC Chem, Fine Semitech,
  Haechitech, nepes ark, MOSPEC, Toyo Gosei; WIN Semiconductors (winfoundry.com robots-denied in wave 31).
- No-website rows (APACT, ITEK, CanSemi, DI Corporation, ENF Technology, ISTE, Pro2000, Celero, Chain Reaction, Halo,
  Polaris Electro-Optics) untouched.

## Outcome (stopped ~09:10 UTC)
- review.jsonl: 8 records (check.py semi: 0 issues): employees 3 (Shin-Etsu 27,342, Micronics Japan 1,855, TOWA
  2,280); founders 2 (Shin-Etsu, Valens); products 3 (Nisshinbo Micro Devices, Amazing Microelectronic, M31);
  founded 1 (Cornelis Networks 2020).
- rejected.tsv: 40 firms checked and left out, with reasons.
