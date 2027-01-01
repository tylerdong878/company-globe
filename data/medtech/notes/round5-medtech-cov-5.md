# Wave 72 medtech_cov_5: notes

Counts: 9 new firms in raw.jsonl, 21 held firms with 145 new offices in review.jsonl. review_over_cap.jsonl holds the full Philips and GE HealthCare office lists (see below).

## New firms and what they qualify on
- Mölnlycke: 8,315 staff at 30 September 2026 (Investor AB Q3 2026 report). HQ Mölndal from its 2024 annual report and contact page. Parent Investor AB.
- GVS: 3,973 staff at 31 December 2025. HQ Zola Predosa. Healthcare and life sciences are 67.1% of revenue.
- B-Soft: 3,731 staff at 31 December 2025 (annual report). HQ Hangzhou.
- Weigao Blood Purification: 3,734 staff at 31 December 2025 (annual report). HQ Weihai.
- Lyra Health: valued at $5.58bn in January 2022 (Fierce Healthcare).
- Transcarent: valued at $1.62bn in January 2022 (Fierce Healthcare).
- Thyme Care: valued at more than $2bn in September 2026 (Fierce Healthcare).
- Cegedim: 6,487 staff at 31 December 2025 (2025 registration document).
- Lohmann & Rauscher: "In 2025, we employed 5,990 people" (2025 sustainability report). The figure includes 196 people at ADA Group, in which it holds 49%. Its facts page names two headquarters, Rengsdorf and Vienna; Rengsdorf is set as HQ because the GLEIF record (529900NIOAOVOGXK2J23, issued) gives it.

## Borderline calls for a human
- Mindray: its 2025 annual report (https://pdf.dfcfw.com/pdf/H2_AN202603301820872272_1.pdf) now gives the product table: in-vitro diagnostics 36.78%, patient monitoring and life support 29.56%, imaging 17.18%, emerging lines 16.16%. 21,288 staff, HQ Shenzhen. By the largest-line rule it belongs in biotech (tools and diagnostics), though about 63% of sales is devices.
- Shandong Weigao: 13,307 staff at 31 December 2025 (https://www.weigaogroup.com/uploads/20260428/581ea49f2c2a07104912810dcd240505.pdf). The report calls Weihai only the "registered office and principal place of business in the PRC".
- Permobil: 2,125 staff at 30 September 2026 (Investor AB Q3). The report says only "headquarters is located in Sweden"; its address there is in Sundsvall.
- Vygon: HQ Écouen confirmed; "2783 employees" is undated, beside 2025 turnover. Karl Storz: "9900 employees" is undated, beside fiscal 2025 sales.
- Philips and GE HealthCare: only rounded headcounts were found (Philips "approximately 63,900", dated 2026 press release; GE HealthCare "over 54,000"), so no headcount is set and the checker caps them at 15 offices plus HQ. review.jsonl carries the busiest sites that fit. If a human sets a headcount of 50,000 or more, use the fuller lists in review_over_cap.jsonl (42 cities each) instead.
- Philips and GE HealthCare cities rest on counts of open postings by city on their careers sites. I saw the counts, not every job title, so an on-site role could still be a field job. Cities with few postings and likely field territories were left out.
- GE HealthCare: its careers pages answered normally at 20:21 UTC; at 20:26 investor.gehealthcare.com answered 403, so the whole domain is now refused and nothing more was sent. The offices come from the pages read before that. A human may prefer to drop this record.
- Siemens Healthineers: 74,634 staff at 30 September 2026 confirmed. The firm plans to rename itself Healthineers, subject to a shareholder vote in February 2027.
- Elekta: Veenendaal (Nucletron brachytherapy) was left out on purpose as a likely radioactive-source site.
- Penumbra: Salt Lake City (may be a distribution centre) and Toronto (registered address) were left out.
- MiniMed Group: law-firm and company-secretary addresses, distributors and Medtronic sales companies were left out.

## Sources
- Chinese A-share 2025 annual reports (np-anotice-stock.eastmoney.com index, pdf.dfcfw.com PDFs): reliable; totals checked against the by-profession sum.
- fiercehealthcare.com (dated valuations), investorab.com, prnewswire.com and GLEIF: reliable.
- Careers sites of Philips and GE HealthCare carry a city list with counts in the page.
- Pins: known_pins.tsv, English Wikipedia, US Census geocoder, IGN. All three web searches were used.

## Refused or blocked
- nekohealth.com (429), agfa.com (bot-check page), wondersgroup.com (420 blacklist page), gehealthcare.com (403).
- The three Workday boards tried (GN, Embla Medical, Insulet) are barred: t.py stopped them and nothing was sent.
- No robots answer: winning.com.cn, yinhai.com. robots.txt 503: JMDC.

## Not reached
- Offices for Asahi Intecc (page loads by script), Embla Medical, GN, Insulet (country names only), United Imaging, Yuwell, Double Medical, Sanxin, Haier Biomedical (subsidiaries in Suzhou and Chengdu named without addresses), Xiangyu, Fukuda Denshi branches.
- Siemens Healthineers job-board cities: its careers site redirects its search page.
- Headcounts for Septodont, Hamilton Medical, Richard Wolf and 3Shape.
