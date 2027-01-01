# NOTES: bio_cov_private7, wave 60 (stopped on the coordinator's wrap-up call, about 17:13 UTC)

## Output
- raw.jsonl: 2 records (Taiho Pharmaceutical, Otsuka Pharmaceutical Factory). `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 11 candidates (plus the header line).
- No web searches used. No background processes started. No raw pages saved (dl/ holds only robots files).

## Sources and reliability
- Taiho Pharmaceutical: corporate data page (taiho.co.jp/en/company/outline/): "Established June 1, 1963", "No. of
  Employees 2,149 (as of December 31, 2025, non-consolidated)", head office 1-27 Kandanishiki-cho, Chiyoda-ku, Tokyo.
  Sites from the "Research Center / Manufacturing Plant" page: Tokushima Plant, Tsukuba Research Center, Saitama Plant
  (Kamikawa), Kitajima Plant (left out: GSI matched only the district, no number, and there is no Kitajima pin). HQ,
  Tsukuba, Tokushima and Kamikawa geocoded by GSI with lot-number matches (Tokushima 224 for 224-2, Kamikawa 200 for
  200-22). Products are consumer brands from its Japanese product list (TIOVITA, Solmack, PITAS, Bilanoa); its ethical
  oncology drugs were not on a page I read. Parent Otsuka Holdings (affiliates page lists the Otsuka group).
- Otsuka Pharmaceutical Factory: company overview (otsukakj.jp/en/about_us/outline/): head office 115 Kuguhara,
  Tateiwa, Muya-cho, Naruto, Tokushima; "Founded: September 1, 1921" (incorporated 1969); "Number of Employees 2,432
  (as of December 31, 2025)". HQ geocoded by GSI (lot 115 match). Only the HQ written (production-sites page not reached).

## Borderline calls (for a human)
- Both are Otsuka Holdings subsidiaries with their own brand, head office and recruiting; parent set, tagged division.
  Otsuka Pharmaceutical is already held.
- Taiho: headcount is non-consolidated (2,149). Category biotech (develops new oncology medicines), with a consumer line.
- Otsuka Pharmaceutical Factory: its business is clinical nutrition products "and other pharmaceutical products,
  medical devices, functional foods". I took it as generics_specialty; drop it if clinical nutrition or devices are its
  largest line.

## Blocked this wave
- huvepharma.com: HTTP 403 (domain refused). Robots deny: eva-pharma.com, pharco.org.

## Not reached / leads
- Hipra (hipra.com): "HIPRA in figures" counters are images/script; no number read. Huvepharma refused.
- Otsuka Pharmaceutical Factory's production sites page; Taiho's Kitajima plant and overseas units (Taiho Oncology).
- Other Japanese subsidiaries with dated "as of" headcounts: KM Biologics, Senju (no figure seen on outline pages),
  Fujifilm Toyama Chemical, Asahi Kasei Pharma (redirects to asahi-kasei.co.jp), Japan Blood Products Organization.
- Private pharma with only undated floors so far: União Química (+8,500; IR results page loads documents by script),
  Schwabe (über 4.000), Bionorica (press page 404). Not reached: USV (about page 404), Cristália (quem-somos 404),
  Biolab Sanus (redirects to biolabeco.com.br), Dexa Medica, Medice, Bial (no figure on company/history pages),
  Aflofarm, Pharmacosmos (no figure on who-we-are), Prati-Donaduzzi (homepage near-empty text), Chia Tai Tianqing,
  Norbrook, Bimeda, Sanbe, Combiphar.
- FinSMEs 2026-08..12 rounds of $100m+: all biotech names were already held or rejected except AusperBio
  ($120m Series C; ausperbio.com homepage has little text) and Neurosterix ($105m Series B; not read).
