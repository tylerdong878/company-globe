# profiles_ai_a, wave 25 (products / founders / founded for AI firms, list A)

## Method
- `tools/site2.py`: firm's own homepage, /about, /company, /about-us through t.get (robots-aware), 20 threads across hosts;
  keeps JSON-LD founder/foundingDate/numberOfEmployees and short "founded / co-founder" text snippets. Output `dl/site.jsonl`.
- `tools/wiki2.py`: en.wikipedia `/wiki/<name>` then `/wiki/<name> (company)`, >=3 s between requests, stops after two 429s.
  Infobox parse reused from wave 22 (`tools/wikiscan_parse.py`). Output `dl/wiki.jsonl`. Only infobox matches whose
  website matches ours were used.

## Sources and reliability
- Firms' own about/company pages: good for founders when the page has a "Founders" heading or names someone "Founder/Co-founder"
  of this firm. Many homepages carry customer and investor quotes with "Co-founder, <other company>" (Inception Labs, Factory,
  Giga, Eridu, Arda, Ema): all rejected as same-name traps (see rejected.tsv).
- JSON-LD on firm sites: some give founders (Tutor Intelligence, Wispr, Bay, 42AI, Forterra) but those firms already have founders
  and the JSON-LD gives no founding year, so nothing was added for them.
- Wikipedia infoboxes: Products rows are usually generic ("deep learning software"), so they were not used for `products`.
- Product links scraped from 20 homepages: most are JS-rendered (Synthesia, Stability AI, Moonvalley, Prolific, Etched: no links),
  or the labels are generic modules. Fluidstack answered 429. No products records written.

## Records (review.jsonl, 11: 9 `founders`, 2 `products`; all from the firm's own pages, read 2026-12-20)
founders: BrightAI, Pearl, NestAI, Coco Robotics, Artisan, EnCharge AI, Qure.ai, Sail Research (homepage JSON-LD), Tala Health. products: Stability AI (5 model names from its own news pages), Prolific (Taskflow, AI Task Builder).

## For a human
- Qure.ai: its about page names only Prashant Warier as "Founder & CEO". Other sources may name further co-founders; the page does not.
- BrightAI: page says "Founded in 2019 by category-defining pioneers" (plural) but names only Alex Hawkinson as founder.
- Pearl: about page names only Ophir Tanz as "Founder and CEO" and no co-founder.

## Not reached
- `products` for nearly all targets: needs per-firm product pages read by hand (homepages are mostly JS-rendered).
- `founded` for firms with no year on their own pages (Coco Robotics, Eridu, Goodfire, Runlayer, Arda Industries and others).
- Wikipedia scan covered only the first ~30-40 targets before the deadline (`dl/wiki.jsonl`); the rest not reached.
- Wikipedia scan (`tools/wiki2.py`, PID 28656) stopped by PID at 03:13 UTC after 45 targets (down to Olix); no HTTP 429s seen.
  Its infobox hits (Safe Superintelligence, StepFun, ModelBest, Momenta, Synthesia, Oxa, Insilico Medicine) had no usable missing field.
- Second homepage product-link pass (45 firms from row 79 down): labels were generic modules or a single product (Biorce: Aika;
  iPronics: iPronics ONE; Moonvalley: Marey), so nothing written. Stability AI products come from news posts on stability.ai (the
  firm's own site), not a products page.
