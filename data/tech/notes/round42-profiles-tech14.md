# profiles_tech14, wave 49: notes

## Method
- Started from wave 45's "Not reached" list. tools/g.py is wave 45's wrapper over t.py, copied and updated: per-base-domain
  refusal memory (dl/refused.json) checked before every request and every redirect hop, redirects followed by hand
  (curl without -L), 403/429/430/202/bot-check title = refusal, plus the wave-46 near-empty HTML 200 rule (HTML only).
  The barred list now names jobs.ashbyhq.com, not a bare ashbyhq.com, and adds the wave 46-48 hosts relevant here.
- work/bd.py and bd2.py: job-board readers (Greenhouse content=true, Lever, Ashby posting API) that grep posting text for
  founding years. work/pr.py (wave 45 own-page reader), work/wk.py (Wikipedia /wiki/ infobox reader, 3.5 s apart),
  work/lt.py (fetch one URL and print the head, regex counts or matching lines).
- Two new approaches that worked: (1) company boilerplate in job postings ("X was founded in 2017..."); (2) firms'
  own llms.txt / ai-info pages (grafana.com/ai-info/ states "Founded: 2014"; drivewealth.com/llms.txt led to its
  10-year post; manh.com/llms.txt lists products).
- Wikipedia: 20 /wiki/ requests (en only), no 429. Web searches: 2 of 2 (Grafana Labs founded year on grafana.com;
  PointClickCare history on pointclickcare.com). Both were only used to find pages on the firm's own site, which were
  then read.

## Outcome
- review.jsonl: 8 records (checker: 0 issues).
  - founded (7): Pendo 2013, Faire 2017, Fireblocks 2018, Razorpay 2014 (all from the firm's Greenhouse postings),
    Grafana Labs 2014 (grafana.com/ai-info/), PointClickCare 2000 (own leadership page), DriveWealth 2012 (own
    10-year post).
  - founders (1): Groww (Lalit Keshre, Harsh Jain, Neeraj Singh, Ishan Bansal).
- rejected.tsv: 37 rows (firm/field checked and left out).

## Sources and reliability
- Good: Greenhouse board APIs for pendo (linked from pendo.io/about/), faire, fireblocks, razorpaysoftwareprivatelimited
  (company_name fields and boilerplate in every or nearly every posting name the firm); grafana.com/ai-info/ and the
  grafana.com founders blog post; pointclickcare.com/company/executive-team/ and /board-of-directors/;
  drivewealth.com 2022 10-year post; groww.in/investor-relations/our-story and /governance/board-of-directors.
- llms.txt files read: island.io, pointclickcare.com, manh.com, highradius.com, catonetworks.com, pleo.io, creditas.com,
  csisoftware.com, nuvei.com, veepee.fr, drivewealth.com, corpay.com, cloud.com, fireblocks.com, retool.com,
  razorpay.com. Most are link lists; only Grafana (ai-info), Corpay (Founded 1986, already set), Creditas
  ('Fundada em 2012', already set) and Manhattan Associates (products, already set) state company facts.
- Island's schema.org feeds (island.io/ea-admin/api/public/schema/*.jsonl) carry no foundingDate.

## For a human
- PointClickCare founded 2000: the CEO bio says "In 2000, Dave cofounded PointClickCare with his brother, Mike", but
  the board page says Mike Wessinger "served as PointClickCare's Chief Executive Officer from 1995 to 2021". Check
  which year is wanted (2000 written).
- Groww founders: the our-story page names the four by first name only ("Lalit, Harsh, Neeraj and Ishan met ... And
  that's how Groww was born ... It started with four") without the word "founder"; full names were matched from the
  board page (the only people with those first names there). Check before merging.
- Faire's Greenhouse board could not be confirmed as linked from faire.com (script-built careers page); all 69
  postings carry company_name 'Faire' and the same boilerplate. Fireblocks' board likewise (37 postings name the firm).
- Razorpay's board is under the legal name 'Razorpay Software Private Limited' (our alias is Razorpay Payments
  Private Limited); the boilerplate names Razorpay and its founders.
- Cato Networks products left out: own pages are script-built; llms.txt lists platform capability pages (FWaaS, SWG,
  CASB, DLP, SD-WAN, "Cato DEM", "Cato Malware Prevention"), and "Cato SASE Cloud" appears only in blog titles.
- Headcounts seen only as floors (not written): Grafana "over 1,500 team members", PointClickCare "over 2,000
  employees", Groww "over 1,000 people". Mastercard's Wikipedia infobox 39,800 (2025) not used (citation not checked;
  likely a 10-K).

## Refusals met this wave
- HTTP 403 on /llms.txt: www.ropertech.com, www.mastercard.com, www.inspur.com (in dl/refused.json; not contacted again).
- tabby.ai/llms.txt redirects to /error/404, which its robots.txt disallows (not fetched).
- Not contacted (pre-seeded barred list): procore.com, personio.com, contentful.com, clio.com, coindcx.com, zepto.com,
  quantatw.com, wistron.com, goflink.com, doctolib.fr, ifs.com, globalpayments.com, getir.com, coolblue.nl,
  lycorp.co.jp, amadeus.com and the brief's barred list.

## Not reached / still open
- Founded: Island (no year on site, board or schema feeds), Tabby (no board found under four slugs; newsroom has no
  year), Hundsun (script-only site; en 'Hundsun' 404), Century Huatong (no website), Clio (refused).
- Products: Check Point (held), Cato Networks (above), Constellation Software and Roper (holding companies),
  contract manufacturers, Veepee, Creditas, Lufax, DriveWealth, and the refused firms.
- Founders: Retool and Inventec (held), M3 (no English founder statement; en titles M3_(company) and M3,_Inc. 404),
  Advance Intelligence Group (leadership section script-built), Manhattan Associates (names not given), Hundsun;
  formations/spin-offs checked this wave with no founder row: Sega Sammy, Edenred, Hexagon, Visma, Lufax, Flutter,
  Experian, Broadridge, Worldline, Dayforce, Cloud Software Group, Mastercard, Inspur.
