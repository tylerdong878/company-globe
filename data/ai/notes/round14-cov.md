# ai_cov_recent, wave 11: AI firms that raised big rounds in October-December 2026 (2026-12-17)

Output: `raw.jsonl` (14 records, 15 offices; `python ../check_raw_ai.py raw.jsonl` reports 0 issues), `rejected.tsv`
(33 candidates checked and left out; HOLD marks ones that may qualify with one more fact or a human call). Scripts in
`work/` (`n1.py` TechNode/SiliconANGLE/BetaKit REST, `n2.py` Fortune/VentureBeat/tech.eu, `n4.py`/`n8.py` FinSMEs REST
excerpts, `n6.py`/`n7.py`/`n9.py` firm sites and Wikipedia, `build.py`/`build2.py` write outputs). No raw pages kept.
City pins are English-Wikipedia city centres read this round (San Francisco, New York City, San Mateo, Palo Alto,
Paris); one street pin (Runlayer, 31 Bond St, US Census geocoder match). No web searches, no barred hosts, no
background processes.

## Sources and reliability

- **TechNode WP REST** (Oct-Dec 2026, about 140 posts): works, but every China AI funding name in it was already held or
  in rejected_before (Pragmatik Labs, Imvision, Moffett, Infinigence, GenRobot, Neolix, Simplexity, Sand.ai, Kairos,
  Xilect, Huixi and others). New only: HPC-AI Tech (HOLD), RayNeo and OceanBase (out).
- **FinSMEs WP REST excerpts** (539 posts, 2026-10-01 to 2026-12-16; article pages not opened): the bulk source this
  round. Excerpts give HQ city, a one-line description and the round; good for criterion 3 but thin on founders,
  founding year and headcount. Sources cite the FinSMEs article URL because the excerpt came from it via REST.
- **Firm sites**: datologyai.com/about (founders), brain.co release (dateline, round), valkai.com (total "$250M+
  raised"), runlayer.com JSON-LD (street address), pangram.com JSON-LD (founded 2023), kalepa.com, arda.ai,
  broccoli.com, viktor.com (no HQ). **English Wikipedia**: Pangram_(AI_detector) (founders).

## Blocked or skipped

- siliconangle.com REST 403; fortune.com REST 403; venturebeat.com REST 429 (stopped); tech.eu REST 404 and its feed
  robots-disallowed; betakit.com REST and api.axios.com feeds robots-disallowed.
- Firm sites whose robots.txt disallows us: allpurpose.ai / allpurpose.com, whitecircle.ai, astrocade.com. No answer
  to robots.txt (stayed away): hpc-ai.com, nevis.ai, fragment.co.

## Borderline calls for a human

- **Low-confidence records resting on one FinSMEs excerpt** (website null): All Purpose (HQ taken as San Francisco, named
  first in "San Francisco and NYC-based"; NYC added as a second office), Astrocade, Fragment, Nevis, Casap (casap.com
  is an unrelated French product). White Circle also rests on FinSMEs alone (Paris; Dover, DE read as incorporation).
- **funding_usd_bn** set only where a total is stated: Valkai 0.25 (own site "$250M+ raised"), Arda Industries 0.232
  (FinSMEs "raised $232M in funding, including..."), Fragment 0.056 ("$56M in total funding"). Others carry the round
  in `funding_note` with funding null.
- **Categories**: Runlayer and White Circle as `ai_infra` (AI control/safety layers); the rest `applied_ai`. Pangram
  trains its own detector models, so `model_builder` is arguable.
- **Arda Industries founders** not recorded: the site's team bios (an ex-Adept co-founder) don't say who founded Arda,
  and "Matt Grimm co-Founder & COO" on the page is a customer testimonial, not an Arda founder.
- HOLDs worth a second look: viktor.com (needs an HQ), HPC-AI Tech (needs a total and HQ), ZaiNar, Foundry Robotics,
  Harmonic Security, Reach Security, Mueon, Spines, Terray Therapeutics, Elucid, Zipher.

## Per-record sources and dates
- **Valkai**: Total: valkai.com home page "Valkai launches with $250M+ raised" (read 2026-12-17); FinSMEs 2026-12-10 excerpt: NYC-based, raised over $250M. HQ city from FinSMEs.
- **All Purpose**: FinSMEs REST excerpt 2026-12-15: "a San Francisco and NYC-based provider of a safe collective intelligence and multi-agent AI platform, raised $180M". Its site (allpurpose.ai) robots.txt disallows us, so website left null; San Francisco taken as HQ because it is named first.
- **Brain Co.**: Brain Co. release dated "SAN FRANCISCO, Dec. 8, 2026": $150 million Series B led by Kleiner Perkins at a $1 billion valuation; FinSMEs 2026-12-10 says San Francisco-based AI agent deployment platform. No total stated.
- **DatologyAI**: Founders: datologyai.com/about lists co-founders Ari Morcos (CEO), Bogdan Gaza (CTO) and Matthew Leavitt (read 2026-12-17). FinSMEs 2026-12-07: San Mateo, CA-based AI data curation platform, $100M Series B at $1B valuation. No total stated.
- **Runlayer**: Address from runlayer.com JSON-LD PostalAddress (read 2026-12-17), geocoded by the US Census geocoder (matched 31 BOND ST, NEW YORK, NY, 10012). Site banner: "We raised $90M"; FinSMEs 2026-12-11: NYC-based, $90M Series B. No total stated.
- **White Circle**: FinSMEs REST excerpt 2026-12-08: "a Paris, France and Dover, DE-based provider of an AI safety research lab and control platform ... raised $60m in Series A funding at a $500m valuation". Dover, DE read as incorporation, not an office. whitecircle.ai robots.txt disallows us, so website null.
- **Pangram**: Founded 2023: pangram.com JSON-LD foundingDate and "Founded in Brooklyn, NY, in 2023"; founders Max Spero and Bradley Emi per English Wikipedia (History section, read 2026-12-17). FinSMEs 2026-12-03: NYC-based, $50M Series A. No total stated.
- **Astrocade**: FinSMEs REST excerpt 2026-12-10: Palo Alto, CA-based AI-powered platform for games and interactive content, $60M Series B-1. astrocade.com robots.txt disallows us, so website null; nothing else read.
- **Arda Industries**: FinSMEs REST excerpt 2026-10-21: San Francisco-based AI platform for manufacturing engineering, "raised $232M in funding, including a $160M Series A ... at a $1.5B valuation and a $72M Seed round". arda.ai title "Arda Industries - AI for Manufacturing" (read 2026-12-17).
- **Kalepa**: kalepa.com banner "Kalepa raises $75M Series B at a $470M valuation" (read 2026-12-17); FinSMEs REST excerpt 2026-11-05: NYC-based, professional grade AI for insurance, $75M Series B.
- **Broccoli**: FinSMEs REST excerpt 2026-10-28: San Francisco-based AI platform for home-services businesses, "raised $52M in Series A and Series B financing". broccoli.com title "Broccoli AI", banner "Broccoli Raises Series B" (read 2026-12-17).
- **Fragment**: FinSMEs REST excerpt 2026-10-28: San Francisco-based enterprise AI platform for direct procurement, "raised $56M in total funding, including a Series A and a Seed financing". fragment.co robots.txt gave no answer, so website null.
- **Nevis**: FinSMEs REST excerpt 2026-10-26: NYC-based AI operating system for wealth management, $70M Series B. nevis.ai robots.txt gave no answer, so website null.
- **Casap**: FinSMEs REST excerpt 2026-10-29: NYC-based AI agent platform for financial services, $56M Series B. casap.com is an unrelated French real-estate product; website not found.

## Not reached

Founders, founding years and headcounts for most FinSMEs-only firms; Axios, VentureBeat and Fortune article pages
(no bulk route open); FinSMEs posts without "AI"/"Series" in their text; job boards for office evidence.
