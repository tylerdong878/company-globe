# offices_ai_a (wave 46) notes

Method: tools/s.py wraps t.py with no automatic redirects (each hop checked against robots.txt, the BRIEF barred list
and a whole-domain refusal memory in refused.txt) and near-empty/bot-check detection. tools/scan.py read each target
firm's home page, up to 5 linked contact/office/careers/about pages (plus /careers and /contact guesses), pulled
address-like lines and JSON-LD addresses, and queried any Greenhouse/Lever/Ashby/Workable/Workday board linked from
those pages. Five workers ran over targets.tsv interleaved, stopping new firms at 09:47 UTC.
Office rule applied: a city listed by the firm as an office, or 2+ non-remote postings in a city on a board linked
from the firm's own site. City pins from ../known_pins.tsv (precision "city").

## Results (wrapped up early on coordinator's order, ~09:30 UTC)

- review.jsonl: 4 records, 5 added offices (checker: 0 issues).
  - Alembic: Atlanta (2 on-site "Atlanta Perimeter" postings on its Ashby board, linked from alembic.com/careers).
  - Augment Technologies: Chicago (address pin, US Census match) and Toronto (city pin, address kept), from the
    careers page's office list. New York left out because the page calls it "coming soon".
  - ExaWizards: Fukuoka. This is the group company ExaForward Kyushu (株式会社エクサフォワード九州, est. Aug 2026), listed on
    exawizards.com/company/. **A human should confirm** that a subsidiary office counts.
  - Hyro: Tel Aviv ("Our hubs are in Tel Aviv and New York City", careers page).
- rejected.tsv: 138 firms checked and left out, each with its reason. Most were HQ-only on their own site and board.

## For a human to decide
- Tavus: "teams in London and Munich". Zhuiyi: service teams in Shenzhen, Shanghai, Beijing and Chengdu. Neither is
  stated as an office.
- Fiddler AI ("Offices in Palo Alto and India") and Triomics (4 "India Office" postings): no India city named.
  Kognic ("offices in China and Germany"): no cities named. Neurotechnology lists a U.S. office and India and Sri Lanka
  branches; I didn't extract their cities before the wrap-up.
- Mailbox or registered-agent style addresses left unpinned: Infermedica Denver (PMB 81145), Xelix Wilmington DE
  (#4006), Arintra Austin (Balcones Dr STE 4253), Hedra, Daytona, Protege.
- TensorWave's other on-site cities (Tucson, New Kensington, Miami) look like data-centre sites, so I left them out.

## Refusals met (domain refusal memory, refused.txt)
saltlux.com (HTTP 500 on /careers), imotion.ai (no answer), openevidence.com (403), siliconflow.cn (no answer),
cosine.sh (403 on /contact -> login), openscale.so and fish.audio (near-empty JS asset pages; probably over-cautious,
because my link filter followed asset URLs). Robots denials: www.pudurobotics.com (robots no answer), www.tabnine.com
(robots 502), ollama.com /teams/new, claraanalytics.com /careers. A bug in my near-empty rule briefly refused
api.ashbyhq.com after a valid small JSON reply. I fixed it, removed the refusal, and re-read the affected boards
(tennr, bland). The fix: valid JSON is exempt.
Barred firms skipped without contact: G42, humans&, Flapping Airplanes, Hark, Baichuan AI, Joinsilicon, Enflame,
CloudWalk, Silicon Intelligence (guiji.cn), Verge Genomics, Telexistence, Standard AI, Gamma, Smartex.

## Not reached
not_reached.txt lists the 174 targets.tsv firms that weren't scanned (mostly the lower half of the list) when the
wrap-up order came.
