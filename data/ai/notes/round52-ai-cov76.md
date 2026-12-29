# ai_cov76, wave 50 (2026-12-27, 11:34-11:51 UTC)

## Outcome
- `raw.jsonl`: 6 records: Havoc AI, Gather AI, Slang AI, Zocks, Sorcero, &Truth.
  `python -I ../check_raw_ai.py raw.jsonl` gives 0 issues.
- `review.jsonl`: none (see "Review items" below).
- `rejected.tsv`: 79 rows plus the header, one per firm checked and left out.
- Web searches: 1 of 2 (Genius AI). No barred hosts, no archives, no keys, no sub-agents, no background processes.
- Scripts are in `work/` (copied from wave 49 and extended). f.py is the fetcher: refusal memory by whole domain,
  seeded with the wave 50 never-contact list in work/refused.txt, a barred list, and no automatic redirects.
  scr.py (FinSMEs title screen, held list now includes TJM Labs, UnifyApps and L&T Semiconductor) runs over
  work/fin5.jsonl (wave 49's FinSMEs WP REST titles+excerpts, 2025-07-01 to 2026-12-24). New scripts: chk.py
  (name against known_*.tsv and every rejected file), fsm.py (sitemap to funding/about pages to key lines),
  ap.py (record appender), plus geo.py (US Census), kx2.py/pg.py (page extracts), rj.py (rejected writer).

## What was screened
- Wave 49's 25 leads (USD 35-50m AI rounds, 2025-07 to 2026-12): none qualified. Each has a rejected.tsv row:
  below the bar (no stated total of USD 50m+ or 50+ staff), out of scope, robots-barred (Humyn Labs, Knit Health)
  or no confirmable own site (Whale, Lucidean, Everful). AIUC is already in known_ai.tsv, Pulley is in wave 49's
  rejected file, and TASK.md's original leads (Netic, Monaco, Enter, EloElo, Letta, Ello, Undermind, Scite,
  Handshake AI) are all known or rejected already.
- I also screened the 35-50m band for 2025-07 to 2026-06, which wave 49 had not listed. Four firms state a total
  of USD 50m+ on their own sites and were written: Gather AI ("$74 million to date"), Slang AI ("total funding to
  $68 million"), Zocks ("total funding to $65M") and Sorcero ("total capital raised to $59 million"). Others were
  rejected on the excerpt or on their own site.
- USD 50m+ rounds: after the screen, the only new AI names were Pulley (already rejected) and HavocAI. A sweep of
  the non-AI-worded names found &Truth ($70m seed, written) and Hemispheric (rejected: its site shows only its name).

## Refusals and robots
- Robots.txt bars us: www.humynlabs.ai, www.knithealth.com. lucidean.com redirects to x.com, which robots denies,
  so it was not followed.
- Near-empty HTML pages, treated as refusals and added to work/refused.txt: everful.com (6 characters) and
  www.carbonsix.ai (79 characters of text).
- No 403, 429 or bot-check pages met.

## Sources and reliability
- Firms' own sites, read 2026-12-27, for every headline fact: about, company, mission and team pages and funding
  releases. Totals are copied as the firms state them; rounds were never added up.
- FinSMEs WP REST excerpts (allowed) for round dates, sizes and HQ cities. Article pages were not used.
- api.ashbyhq.com posting API for Havoc's offices: 5 on-site postings in North Kingstown, and 1 on-site plus 3
  hybrid in San Diego. Austin, Seattle and remote postings were not counted.
- Geocoding: US Census street matches for 121 Ocean State Dr, North Kingstown RI; 5629 Copley Dr, San Diego CA;
  and 1138 River Ave, Pittsburgh PA. City pins come from ../known_pins.tsv with a matching region (Rumford RI,
  New York NY, San Francisco CA, Washington DC, Palo Alto CA, Singapore).

## Borderline calls for a human
- Havoc AI was written to the AI dataset as the TASK asked, though the name is also in known_aero.tsv (as Saronic
  and Shield AI are in both). Founded is left null: the about page says only that in 2023 the founders "spent
  their weekends building" autonomous boats, while the aero record says 2024. Employees are null because "200+
  FTEs" is a floor. The funding total of 0.2 is the about page's "$200M Total capital raised". The existing aero
  record cites a FinSMEs article page and a jobs.ashbyhq.com URL, both barred now: the aero side may need new
  sources.
- &Truth: scope call. It is a public benefit corporation building AI-assisted formal verification of code
  (founded early 2026 by Chris Hsu, Clark Barrett and Ilya Sergey; "based in Palo Alto and Singapore"; "$70 million
  of seed capital"). Its pages stress AI-era code safety and AI-assisted proofs, but they do not say it trains its
  own models. A human may judge it a verification-tools firm rather than AI-native.
- Zocks: AI-first assistant for financial advisors, founded 2022. I treated it as applied AI, not as "fintech with
  AI added". Both co-founders are named as such on its about page.
- Sorcero: the 2025-11 release says "Founded in 2018", while the site's JSON-LD says 2017; I used 2018. Two JSON-LD
  street addresses differ (1301 K St NW and 1775 Eye Street NW), so the record has a city pin with no address.
  Founders are "Dipanwita Das, and others": she is called co-founder and the others are not named. Scope
  (life-sciences evidence analytics) is borderline. Sorcero was AI-native from the start ("Language Intelligence").
- Slang AI: the $68M total includes $8M of debt, as the release states. HQ New York comes from FinSMEs ("NYC-based")
  and the release dateline. The site gives no street address.
- Gather AI: founded year not stated on the pages read. Products "Vision" and "Sage" are the platform names in the
  site's navigation.
- Rejected but worth a second look: Pixellot (AI-automated sports-production cameras; $161M Series D in 2022 plus
  a 2026 round; scope and founders unconfirmed), Sirona Medical ("$150M+ raised since inception"; AI-native
  radiology OS, judged imaging IT with AI added), Sona (over $100m in total; workforce software with AI agents),
  Genius AI (GlossGenius renamed; over $125m per the press release found by search), Sapiom (payments for AI
  agents; "Sapiom raises $50M").

## Review items (not written)
- Ultra Robotics founders: not on ultra.tech (about, home and careers; the sitemap has only 4 URLs).
- Founding years for Learn Vector and Ortet: not stated on learnvector.ai (home, about, careers) or ortet.ai
  (home, team, blog).

## Not reached
- Index, Khosla, General Catalyst and Air Street portfolio pages (original TASK).
- Firms whose own sites were not read: their rejected rows rest on FinSMEs excerpts only ("own site not read").
  A later wave could check them for a stated total or 50+ staff: NeoCognition, Poetiq, Standard Template Labs,
  Convey, Lassie and Nova Intelligence.
- Total funding for Letter AI, Archetype AI, Bespoke Labs, Flam and Dalpha: no stated total was found on the
  pages read. Their FinSMEs rounds alone are under USD 50m.
