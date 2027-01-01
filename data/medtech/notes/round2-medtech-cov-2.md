# Wave 68 medtech_cov_2 (medtech round 3: leads not reached in round 1)

## Sources
- Firms' own pages via tools/t.py: Topcon (global.topcon.com/about/overview: Head Office, 4,909 employees as of
  March 31, 2026, established 1932), Canon Medical Systems (jp.medical.canon/about/corporate and /about/japan: 本社
  Kawasaki, 創業 1930), Nihon Kohden (nihonkohden.com company.html: Group 6,116 employees as of March 31, 2026;
  office.html: Nishiochiai Office (Head Office), Shinjuku), Karl Storz (karlstorz.com, held), Ottobock (held).
- companiesmarketcap.com for caps. GLEIF for Karl Storz, Ottobock, Medline, Arthrex, Topcon America.
- Geocoders: Japan GSI, US Census. City pins from known_pins.tsv.

## Borderline calls
- Topcon: category cardio_surgical (ophthalmic devices) on the view that Eye Care is its largest segment; NOT checked
  against a segment table (its IR finance page 404'd and the two 2025 release PDFs read were a loss notice and a bond
  notice). If Positioning (surveying/construction/agriculture) is larger, Topcon is out of scope: a human should check.
  Employees 4,909 (as of March 31, 2026) is the overview figure (presumably consolidated). funding_note: TK Co., Ltd.
  tender offer in 2025 (from its Oct 2025 release); delisting not confirmed from a page read.
- Canon Medical Systems: subsidiary record (parent Canon), as the schema names it. Its HQ has moved to Kawasaki
  (70-1 Yanagi-cho, Saiwai-ku) per its own Japanese profile; Otawara (1385 Shimoishigami) is listed as its Customer
  Support & Training Center. No dated headcount found (employees null). The US entry on its network page gives
  10500 Cedar Avenue, Cleveland: left out (may sit on a hospital campus; not checked). Amstelveen European HQ left out
  (no allowed geocoder for NL and no known pin read in time).
- Nihon Kohden: HQ = "Nishiochiai Office (Head Office)", Shinjuku, from its own office page (GSI street match).
  Category diagnostics_imaging (patient monitoring; the schema names it there). Employees 6,116 = "Nihon Kohden
  Group ... (as of March 31, 2026)". Advanced Technology Center (Tokorozawa, 1-1-6 Kusunokidai): GSI matched only
  the block (一丁目1番), pinned there with precision "address". Left out: NeuroAdvanced (registered-agent address
  251 Little Falls Dr, Wilmington), Neurotronics Alachua and Ad-Tech Oak Creek (no Census match, no known pin),
  Rosbach and Sesto Fiorentino (no allowed pin in time), Tomioka production subsidiary (address not read), the
  Jhajjar and Dubai plants. Founded left null (not stated on the pages read).
- United Imaging Healthcare: its contact page says submissions are stored by "UIH's headquarters in Shanghai, China"
  and its only address (contact and about pages) is 2258 Chengbei Rd., Jiading District, Shanghai 201807: taken as
  the HQ address (no GLEIF record for the parent; only an ISSUED one for its Hong Kong subsidiary, not used).
  City pin (no allowed geocoder for China). Cap end-2025 $15.33B, end-2026 $14.64B (companiesmarketcap
  shanghai-united-imaging-healthcare). Confidence medium; a human may want a page that names the address as HQ.
- Karl Storz, Ottobock, Mölnlycke held (see rejected.tsv). Medline refused (403) and APT Medical (robots deny) are out
  although their caps qualify. MicroPort: robots.txt gave no answer, so stay away (out).

## Refusals this run
- medline.com: HTTP 403 (t.py recorded it). aptmed.com: robots.txt disallows us. microport.com: no robots answer
  (added to refused_hosts.txt by hand).

## Not reached (leads for the next round)
- Arthrex (GLEIF: US entity LAPSED; own site a Next.js app, no company page found at /company; private, needs a dated
  headcount), Shandong Weigao, Lepu Medical, Ivoclar, Synchron, Precision Neuroscience, CMR Surgical, Fujifilm
  Healthcare (check whether it was absorbed into FUJIFILM Corporation), Esaote, Fresenius Kabi (segment check).
- Karl Storz offices if it is accepted: its locations page lists production/R&D at Tuttlingen, Stafford TX
  manufacturing, Tokyo manufacturing, Dubai manufacturing, Shanghai technology, El Segundo; training centres are
  often on hospital or university campuses (check before pinning).
- Topcon segment table (Eye Care vs Positioning), Topcon products and offices (group page lists subsidiaries).
- Canon Medical Systems: dated headcount, products, Europe HQ Amstelveen pin, Canon Medical Research USA.

## Web searches used: 0
