# profiles_semi_g, wave 31 - notes

Started 08:28 UTC against a 08:46 deadline. Began with targets.tsv rows after ~200 (the AI-chip startups), then the
wave-30 "Not reached" list (Korean/Taiwan firms), then a few untouched larger firms with English sites.

## Method
- scripts/q.py (copied from wave30, repointed to this folder's tools/t.py), scripts/s.py (pattern + context
  extracts, 3.2 s sleep before Wikipedia), scripts/m.py (model-number counter). All fetches via tools/t.py (robots-aware).
- Records written by scripts/w.py after each batch (b1-b5.json). No raw pages saved; dl/ holds only t.py's robots cache.
- Wikipedia: 4 /wiki/ requests, all 404 (Prophesee, Cornelis_Networks, Etched_(company), Taalas); no 429s. No web searches used.

## Sources and reliability (all firms' own sites, read 2026-12-20; good unless noted)
- retym.com/company/: Sachin Gandhi (Co-founder, CEO), Roni El-Bahar (Co-Founder, CTO).
- tensordyne.ai/inference-system: Tensordyne Napier, TDN72 pods, TDN Rack.
- kneron.com/en/about/: Albert Liu "Kneron's founder and CEO"; Founded October 2015 (matches ours).
- eliyan.com/about/ + /ip-cores: Ramin Farjadrad Co-founder & CEO; NuLink, NuLink-X.
- cognichip.ai/product/aci: ACI Enterprise, Cast (FPGA).
- ims.co.at/en/products/: MBMW-101, MBMW-201 multi-beam mask writers.
- nuvacore.ai/leadership ("Founders" section): John Bruno, Gerard Williams III, Ram Srinivasan.
- ethernovia.com/team/: four people titled Co-Founder.
- enchargeai.com/about-us ("Founders" section): Naveen Verma, Kailash Gopalakrishnan, Echere Iroaga.
- efficient.computer/about ("Meet the founders"): Brandon Lucia, Graham Gobieski, Nathan Beckmann, Alex Hawkinson.
- prophesee.ai/about-prophesee/: Christoph Posch and Daniel Matolin, each "Co-Founder".
- zaram.com/m31.php + /product.php: Established February 1st, 2000; ZX300 XGSPON SoC, XGSPON Stick, Gigawire, QSFP28/SFP28 transceivers.
- indie.inc/vision-processing/: iND881, iND880, GW5, GW4.

## Borderline calls for a human
- Efficient Computer: Alex Hawkinson is listed in the "Meet the founders" block (bio: founder of BrightAI & SmartThings);
  outside coverage often names only the three CMU founders. Kept all four as the page lists them.
- Prophesee: page names two co-founders (Posch, Matolin); Luca Verre is widely described as co-founder and former CEO
  but is not on the current page, so the list ends with "and others" rather than naming him.
- Eliyan: only Ramin Farjadrad is named as co-founder, so "and others" was added.
- Tensordyne: TDN72 is a pod and TDN Rack a rack of four pods, both named on the product page.
- Cognichip: "Cast" is listed in the product menu as "Cast (FPGA)".
- Zaram: products mix chip (ZX300) and module/transceiver series names, all from its own product page.

## Blocked / dead ends (don't repeat)
- robots.txt denies: unconv.ai, joinsilicon.com, wonikqnc.com, fractile.ai, winfoundry.com.
- robots.txt unreachable (stayed away): koses.co.kr, unisem.co.kr, bcnc.co.kr, sk-specialty.com.
- xsightlabs.com: 429 Vercel security checkpoint. ayarlabs.com: 202 with empty body. moffett.ai: 403.
- Near-empty bodies: sonix.com.tw, foxsemicon.com, retym.com/products/. ycchem.co.kr: JavaScript navigation.
- 404: openlightphotonics.com/about/, enchargeai.com/about (use /about-us), efficient.computer/company (use /about),
  prophesee.ai/about-us/ (use /about-prophesee/), cornelis.com/about-us/, gcsincorp.com/about-us/.
- en.wikipedia 404: Prophesee, Cornelis_Networks, Etched_(company), Taalas.

## Not reached
- Cornelis Networks founders, Upscale AI founders, Ayar Labs, Xsight Labs, Semidynamics/Etched/Taalas/Lumilens/
  proteanTecs/Olix/CScale/EdgeQ/OpenLight products (no named products on their pages), Neurophos founded year.
- No-website rows: Celero Communications, Chain Reaction, Halo Industries, Polaris Electro-Optics, AblePrint, ISTE, Pro2000, DI Corporation.
- Many larger firms near the top of targets.tsv (JCET, Shin-Etsu, Toshiba EDS, Powerchip, Carl Zeiss SMT, Kinsus,
  Nisshinbo, RS Technologies, ChipMOS, WIN, Airoha models, Raydium, Novosense, JoulWatt, etc.) appear in no prior
  output or rejected file I was given; they may have been tried in waves before 25.

## Outcome (stopped ~08:36 UTC)
- review.jsonl: 13 records (check.py semi: 0 issues): founders 8 (Retym, Kneron, Eliyan, Nuvacore, Ethernovia,
  EnCharge AI, Efficient Computer, Prophesee); products 6 (Tensordyne, Eliyan, Cognichip, IMS Nanofabrication,
  Zaram Technology, indie Semiconductor); founded 1 (Zaram Technology 2000).
- rejected.tsv: firms checked and left out, with reasons.
