# profiles_semi_p, wave 46 - notes

Started 09:23 UTC (deadline 10:05). Tools: tools/g.py (wave-45 wrapper over t.py: no automatic redirects, each hop
checked against the barred list + whole-domain refusal memory in work/refusals.tsv + robots.txt; wave-46 barred hosts
added; HTTP 200 with a near-empty body now counts as a refusal), scripts/prod.py, pg.py, scan.py, tx.py, add.py
(copied from wave 45, paths changed). Redirect handling tested on http://kla.com/ before the batch runs.
Background processes: four Bash background tasks (prod p1/p2, scan f1/f2), IDs in work/pids.txt, each launched once.

Told to wrap up at about 09:29 UTC. After that I sent no web requests and stopped the three running background tasks by ID
(bgahp9uk1, bgaov4pk1, b92w0hq8c). bm59d2vdm had already finished. No web searches. No Wikipedia requests.

## Sources (all from the firms' own pages, read 2026-12-26)
- NAMICS: English Product page plus brand pages (CHIPCOAT, UNIMEC, HIMEC, KINOMEC, OVERCOAT). Reliable.
- AttoTude: Our Solution page (DiAx). It is the firm's only named product.
- QuantumDiamonds: Product page (QDm.1). It is the only named product.
- VIGO Photonics: Eagle FPA page. The other products appear only by category and part number, so per TASK it gets its one named product.
- Reed Semiconductor: homepage and product pages (CoolModule line). Its other parts appear by part number only.
- iCatch Technology: Product Overview page in Traditional Chinese (CR series, Ci series, Vi series, PAISB-E1) and the ThetaEye.AI ISP page.

## Refusals met (nothing sent after the first)
- www.kla.com: a JavaScript challenge page (empty title, ~257 KB of obfuscated script, no text) on both / and /products.
  Treated as a bot check and added to the refusal memory. KLA products are still not reached.
- www.bluetrum.com: no answer (refusal memory set by the script).
- robots.txt gave no answer (status 0), so I stayed away: www.alitech.com (ALi Corporation), www.natachem.com (Nata).

## Borderline calls for a human
- VIGO Photonics, AttoTude, QuantumDiamonds, Reed Semiconductor: one product each, following the TASK rule "a firm with
  only one named product gets that one product". Reed's is a product line (CoolModule), not a single model.
- iCatch: three of the five products are series labels its page gives (CR系列/Ci系列/Vi系列 = CR/Ci/Vi series). Its
  consumer V-models (V33/V35/V9/V77/V57) appear under "1080p系列/4K系列" and are not listed.
- iPronics (rejected in wave 45 for having only one product, iPronics ONE): under this wave's TASK rule it qualifies for
  one product. I did not re-read its page, so I wrote nothing.

## Not reached
- Tokyo Seimitsu: its model lists load from https://www.accretech.com/en/api/prod/semicon_class_json.json
  (data-api-path on the category pages). I did not fetch it before the wrap-up. This is the next agent's quickest lead.
- KLA (bot check). ISC and Niko: no names in their static text.
- Product scans ran but I did not review the logs (work/p1.log, work/p2.log): Global Mixed-mode Technology, Giantec,
  ADTechnology, Dosilicon, Gallant Micro Machining, Mecaro, Sensortek, Silicon Integrated Systems, Sapien, SFA Semicon,
  SiCarrier, Sinopower, Speedata, Synic Solution, TEMC, Velaura AI, VIA Labs, VIA Technologies, Volantis, WinWay, YEST.
- Products not scanned: ALT, Canatu, Tri Chemical, GigaVis, Exicon, IntelliEPI, Salience Labs, Advanced Echem
  Materials, YoungTek.
- Founded scans ran but I did not review the logs (work/f1.log, work/f2.log): Ultra Clean Holdings, KESM, PSK, Sapien,
  Southchip, Speedata, Stathera, Substrate, Unconventional AI, Upscale AI, Velaura AI, Volantis, Walton Advanced Engineering.
- Founded not scanned: Raith, ALT, Canatu, Beneq, Corintis, AttoTude, Axiado, Electro Static Technology, Eridu,
  Ferroelectric Memory Company, Gallant Precision Machining, HyperLight, JI Tech, LandMark Optoelectronics.

## Outcome
- review.jsonl: 6 records, all products. Checker: 0 issues.
- rejected.tsv: 24 rows plus header. dl/ holds only the robots cache. No raw pages were saved
  (the scripts keep page text in memory only).
