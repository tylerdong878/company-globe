# profiles_semi_d, wave 28 - notes

Started 07:35 UTC with a 07:47 deadline (about 12 minutes), so coverage is thin.

## Method
- scripts/pp.py-pp4.py: own product pages through tools/t.py (robots-aware), link-text extracts in scripts/pp.jsonl.
- scripts/wk.py: Wikipedia /wiki/ pages, 3 s apart, no 429s. Extracts in scripts/wk.jsonl.
- scripts/ab.py: own about pages for missing founding years (scripts/ab.jsonl).
- Note for later rounds: tools/t.py's get() returns a dict {status, url, body}; read r['body'], not r.text.

## Sources and reliability
- mks.com homepage brand menu (Newport, Ophir, Spectra-Physics, Atotech, ESI): firm's own site, good.
- ja.wikipedia infoboxes (Sanken, Ferrotec, MegaChips) and zh.wikipedia (KYEC): they only confirmed founded/employee
  figures we already hold; no founders named in any of them.

## Borderline calls for a human
- MegaChips founded 1990 rests on ja.wikipedia's category 1990年設立の日本企業; its infobox 設立 is 1967-01-27
  (株式会社大和屋石材店, an earlier shell company). The lead paragraph was not parsed.
- GlobalWafers' own product menu lists wafer types (Polished, Epitaxial, Annealed, Diffusion, SOI, Compound Wafer,
  Silicon Ingot). Rejected as generic for consistency with earlier rounds; a human may accept them as product lines.
- Micro-Mechanics' own about page shows template placeholder text ("John Doe ... Founder and CEO").

## Blocked / dead ends
- Script-rendered product pages (static HTML has no product names): Allegro (/en/products/sense), Sanken
  (/en/product/index.html 404), Ferrotec (/en/products/ empty), Tongfu (/product/55.html), Nexchip homepage.
- en.wikipedia: Allegro_MicroSystems and Allegro_Microsystems both 404; Sanken_Electric, Ferrotec,
  King_Yuan_Electronics, MegaChips, Sivers_Semiconductors also 404 on en (ja/zh titles worked).
- 404 about pages: acconeer.com/about-us/, blaize.com/about/, sealsq.com/about; veeco.com/products/,
  sequans.com/products/ 404 (menus still served).

## Not reached
- Products for Nexchip, Allegro, Sanken, Ferrotec, Tongfu, KYEC, Yangjie (need named series from deeper pages,
  e.g. Allegro part-family pages or Sanken's product site sanken-ele.co.jp/en/newproduct/).
- Founders for every firm tried; founded for Sivers Semiconductors, Micro-Mechanics, Acconeer, Blaize, SEALSQ, Zinitix.
- targets.tsv rows after ~140 not opened.

## Outcome (stopped 07:40 UTC)
- review.jsonl: 2 records (check.py semi: 0 issues): MegaChips founded 1990; MKS products.
- rejected.tsv: 15 firms checked and left out, with reasons.
