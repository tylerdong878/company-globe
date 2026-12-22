# Wave 13, careers_ai: careers pages and open-role counts for AI targets (2026-12-17 UTC)

I ran no web searches. Every request went through `tools/t.py` (robots.txt first, 1.1 s per host, a per-host lock across threads).
Pages were parsed in memory with `python -I`. No page bodies were saved: `work/` holds compact extracts only (scan.jsonl,
scan_nc.jsonl, probe.jsonl, facts.json). I stopped early when the coordinator called wrap-up at about 14:10 UTC.

## Method
1. `tools/scan.py` (mode noline): 102 'no line' targets that have a website. Barred firms, robots-banned firms and Hugging Face pages were skipped, and China/Japan/Korea came last.
   For each: homepage, then its careers links (or /careers and /jobs), then ATS links in both, then the public API counts
   (Greenhouse, Lever, Ashby, Workable, Recruitee, Personio). The share of postings that name the firm is measured as well.
2. `tools/scan.py` (mode nocount): the 'no count' targets' careers pages outside the zhiye/Moka/hotjob/.cn systems. This pass also follows
   same-host 'open roles/jobs' subpages. 103 of 164 pages were done before I stopped the run (PID 2808, killed by PID).
3. `tools/probe.py`: slug guesses and deeper pages for the biggest 'no count' firms (CADDi, Abnormal, SoundHound, Coveo,
   InstaDeep, Sakana, Buildots, NEURA, Instabase, Leena, Rebellions).

## Outputs
- `careers.jsonl`: 14 lines.
  - 10 firms with no line before: Brain Co. (Ashby 39), Intenseye (Lever 3), Mythic (Lever 26), Causaly (Ashby 12),
    Runlayer (Ashby 22), Pangram (Ashby 15), Reevo (Ashby 19), Traversal (Ashby 26), Profound (Ashby 115) and EdgeCortix (BambooHR 24).
  - 4 firms that had a line but no count; each line repeats the existing fields and evidence: CADDi (Workable 28), Abnormal AI (70, from
    its own open-roles page), Rebellions (34 greetinghr postings linked from its careers page) and Sakana AI (42 role pages on its own careers page).
- `review.jsonl`: 4 records, 10 offices, checker 0 issues.
  - Reevo: San Francisco.
  - Profound: San Francisco, London, Buenos Aires, Singapore, Boston.
  - CADDi: Hanoi, Ho Chi Minh City, Bangkok.
  - EdgeCortix: Kawasaki.
  - All are city-centre pins.
- `rejected.tsv`: 251 rows, covering every scanned firm not kept (robots bans, 403/429 sites, pages with no board link, dead slugs).

## Decisions for a human
- **Profound:** Ashby 'Profound' is not in tryprofound.com/careers' HTML. It was found via marketingengineer.jobs, which Profound's homepage links to,
  and every posting names Profound. It is kept on the 60% rule. The Profound offices count secondary locations (NY 105 and SF 52 of 115 postings overlap).
- **Mythic:** only 73% of postings name Mythic, but the homepage 'Careers' link goes straight to jobs.lever.co/mythic-ai.com. That page
  was not loaded because jobs.lever.co's robots.txt bars the path, so `careers_status` is null. The count came from api.lever.co, which robots.txt allows.
- **Abnormal AI, Rebellions, Sakana AI:** these counts come from the firm's own careers-page listings, not from a board API, and `jobs_by_city` is null.
  Abnormal's page itself says '70 open roles'. Sakana's early count is the one 'business-intern' role.
- **EdgeCortix Kawasaki:** 11 postings sit in Kawasaki, Kanagawa. We hold Tokyo as the HQ; the HQ may have moved to Kawasaki, so check before adding it as a separate office.
- **Hanoi pin:** the coordinates (21.0, 105.85) come from the Hanoi page's rounded geo span, the same pin Nvidia's Hanoi office uses.

## Robots bans or no-answer robots met (sites stay out)
flappingairplanes.com, vergegenomics.com, lighton.ai (500), lexroom.ai, tabnine.com (502), boltz.com, depthfirst.com,
telexistence.com, rinna.co.jp, khealth.com, cidi.ai, xiaoi.com, joinsilicon.com, i-tage.com, guiji.cn, cloudwalk.cn
(robots did not answer); fish.audio careers page; ServiceNow AI Research. 403/429 sites: Inception (G42), OpenEvidence,
Harrison.ai, G42, Leonardo.Ai, Meshy, Snowflake AI Research, Enflame, DevRev (429).

## Not reached
- The no-count scan stopped at 103 of 164 careers pages; the rest are firms lower in targets.tsv.
- Noxtua: its Personio .de XML gave no answer; the .com feed (noxtua.jobs.personio.com/xml) was not tried.
- Workday tenants were not tested for big divisions (DeepMind, Meta Superintelligence Labs, Microsoft AI, Google Research). Prior rounds found no division board for them.
- NEURA Robotics: the job-shop listing was not counted. Leena AI and Coveo have no board path yet. Instabase's Greenhouse board answers 404 through the API.
- Chinese, Japanese and Korean job systems (zhiye, Moka, hotjob, greetinghr APIs, HERP and others) still have no count path, apart from the Rebellions links.
- JS-rendered careers pages (most 'no board link found' rows in rejected.tsv) may hide a board that a rendered page would show.
