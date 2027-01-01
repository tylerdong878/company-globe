# wave 58 bio_careers_g: notes

Ran 2026-12-30 from 06:40 to about 06:50 UTC. The coordinator called wrap-up at about 06:48. Every request went through
`tools/t.py` (get, post_json). No web searches, no sub-agents, no package installs.

## Outputs
- `careers.jsonl`: 22 new lines, all for firms that had no line before (wave 57 additions). 9 have `jobs_total`: Opella 260,
  Zenas 59, Adaptive 27, ElevateBio 10, Alloy Therapeutics 7, Anthem Biosciences 5, Alumis 4, Terremoto 0 and Capricor 0.
  13 are link-only (no count): Synlab, Hovione, Adicon, Maccura, Hepalink, Akums, Indoco, Innova Captab, Hikal, Alivus,
  Palvella, CMIC, EPS Holdings.
- `review.jsonl`: 1 record. It adds a Waltham, MA office for Alloy Therapeutics (city pin from known_pins.tsv).
  `python ../check.py review.jsonl bio` reports 0 issues.
- `rejected.tsv`: the other 250 targets. New targets have this wave's reason. Targets not retried keep wave 57's
  finding.

## Method
- `scripts/probe.py` is a copy of wave 57's probe.py. Its tools path points at this folder, and grep shows no other wave's
  folder in it. I ran it on the 38 new targets in `in1.jsonl` (`probe.jsonl`). I left out 11 because their own sites are
  on the never-contact list.
- `scripts/hand1.py` reads three boards: Opella's Workday board (all 260 postings paged, plus the location facet),
  Synlab's Oracle REST API and Alloy's JazzHR page. It also reads Greenhouse details for Zenas, Adaptive and ElevateBio.
- `scripts/hand2.py` reads careers-page text and probes the usual careers paths on firms with no careers link.
- `scripts/hand3.py` was written but never ran (wrap-up). `scripts/make.py` writes the outputs and makes no web requests.

## For a human to check
- **ElevateBio 10**: the Greenhouse board `elevatebio` was found by guessing the slug. The careers page does not link
  it. I used it under the 90% rule: all 11 postings name ElevateBio, and I left out one talent-community posting.
- **Alloy Waltham office**: all 7 openings are in Waltham, and three are lab roles. JazzHR does not say whether a role
  is on-site. Our record has Boston as HQ, so check whether Waltham is really the HQ.
- **Anthem 5** is a page-text count ("Open Positions (5)"), not from a board API.
- **Opella**: jobs_by_city comes from Workday's locations facet. Neuilly-sur-Seine (30) may be the real HQ (our record
  says Paris). These cities had many postings but are not in our offices: Hyderabad 30, Budapest 27, Barcelona 18, Mumbai 14,
  Tokyo 11, Shanghai 10, Warsaw 10, Kuala Lumpur 9, Compiegne 7 (plant), Lisieux 6 (plant), Frankfurt 7, Prague 7,
  Morristown 6. I did not add them to review.jsonl, because Workday's remoteType was empty for every posting and some are
  field roles. Check them as office candidates.
- **Synlab**: the Oracle site career-synlab shows 188 postings (162 Germany, 23 Italy, 4 Belgium). For the whole group that
  looks partial, so the line has no count.
- **Capricor 0**: the Lever API is empty. The careers URL is on jobs.lever.co, whose robots.txt does not allow us, so the
  page was not loaded (careers_status null).
- **Terremoto 0**: the only posting on its board is a talent-network sign-up.
- Greenhouse `alloy` is Alloy, a fintech (same-name trap), and was not used.

## Refusals and bars
- shineway.com answered 403 and livzon.com.cn answered 403 on /careers. t.py marked both domains refused.
- The robots.txt checks for www.tul.com.cn, www.hecpharm.com, www.wuxixdc.com and en-careers-hovione.icims.com got no
  answer, so those hosts were not contacted.
- The UKG board for Supernus (gusea1p01.rec.pro.ukg.net) is robots-denied. The darwinbox.in board for Cohance is on the
  never-contact list. Akums' naukri.com link was not followed.

## Not reached (wrap-up)
- These pages were found but not read: Indoco's six per-site openings pages, Palvella's role list, Hikal's 'View All
  Jobs', Dian's recruit page (/home/recruit/index.html) and LSI Medience's recruit-medience.com.
- I did not retry any of the 222 older targets from wave 57.
