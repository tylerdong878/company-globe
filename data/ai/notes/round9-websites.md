# AI round 9, sites: websites for the 59 AI firms without one

## Method
- tools/links.py: SiliconANGLE REST search for every target (except the barred General Intuition and Simile), plus the
  tech.eu, technode and dealroom articles already in our sources. It collected the outbound links each article gives
  for the firm. FinSMEs was not touched.
- tools/probe.py: fetched candidate homepages through t.py, with robots.txt checked first. Candidates came from the
  article links, an English Wikipedia infobox (K Health), HKEX listing documents (Joinsilicon, Tage iDriver), three web
  searches (ASI, Volta, Brahma) and name-based guesses. A guessed domain counted only when the homepage named the firm
  and matched our description.
- tools/deep.py: fetched each verified site's about, contact, team, careers and legal pages to find HQ, offices and
  founders.
- Geocoding:
  - US street addresses: the Census geocoder (Public_AR_Current; the ACS2026 and Census2020 benchmark names returned
    400).
  - Yokohama: GSI. London postcode: postcodes.io.
  - Everything else: city pins from English Wikipedia.
- 3 web searches, about 30 tool calls. dl/ and the page dumps have been deleted.

## Output
- `review.jsonl`: 29 records.
  - Websites set for 28 firms, each checked on its homepage.
  - Other fields:
    - founders for 6 firms (Elorian, Kai, Network Bio, Regard, Tacta, K Health)
    - founded for 5 firms (ai&, BrightAI, Marlowe, Video Rebirth, K Health)
    - products for 2 (Mathpresso, Spirit AI)
    - native_name for 2 (Nano-core Chip, Spirit AI)
    - notable_models for 1 (Recursive: Flint)
    - description for 1 (Dulo)
    - 16 office additions, 2 HQ moves, 3 aliases
  - K Health's record carries only founders and founded, from Wikipedia.
- `unverified.jsonl`: 9 websites that a solid source names but whose homepage we could not fetch. They use the same
  format, so a human can merge them after a manual look:
  - depthfirst, DevRev, Fractile, Lexroom, Outrider, Q.ANT (named by SiliconANGLE or tech.eu)
  - Joinsilicon, Tage iDriver (named in their HKEX listing documents)
  - K Health (named by Wikipedia)
- `rejected.tsv`: same-name traps and unusable candidates.

## Decisions for a human
- **ai&**: its company overview gives the HQ as Queen's Tower A, Minatomirai, Yokohama, and founding as March 2026. I
  moved the HQ to Yokohama and removed Tokyo. Tokyo came only from the funding post.
- **BrightAI**: the about page lists Palo Alto (HQ), Washington DC (briefing centre), Midland TX (field operations) and
  Minneapolis (office and lab). I moved the HQ from San Francisco to Palo Alto and removed San Francisco.
- **Regard**: the privacy policy (updated 2026-11-30) gives a New York address (432 Park Avenue South). I added New
  York as an office but left the HQ in Los Angeles. The site names no LA office, so a human should decide whether New
  York is now the HQ.
- **Dulo**: dulo.com, linked by SiliconANGLE, says "Foundation models for hardware design". Our description said
  software engineering, so I reworded it from the homepage.
- **Sail Research**: SiliconANGLE (2026-12-03) links sail-research.com, which is VinUniversity's SAIL lab. The firm's
  site is sailresearch.com: inference plus Sailboxes, an SF office, and the Koah partnership the article covers. Our
  description says "infrastructure for long-horizon AI agents". A human may want to align it with the site's
  "inference for abundant intelligence".
- **Fractile**: SiliconANGLE (2026-05) links fractile.ai and tech.eu (2026-11) links fractile.com. Both are
  robots-barred, so a human should pick one.
- **TeleAI**: teleai.com.cn is China Telecom AI Technology Co.'s 天翼AI platform, which offers the Xingchen
  (TeleChat) models. Whether it counts as TeleAI's own site is unclear, so I left it unset.
- **Snowflake AI Research**: the website is set to Snowflake's "Snowflake AI Research" page, since the division has no
  domain of its own.
- **ASI**: search results say it was formerly Air Space Intelligence. airspaceintelligence.com returned 429, so it is
  not verified.
- **Brahma AI**: a search result points to brahma.io, but its robots.txt disallows us.
- **Volta Infrastructure**: still has no site. voltainfra.com belongs to a different company: Volta AI Infra Holdings,
  a Singapore developer focused on India.

## Not resolved (22 firms; 59 = 28 set + 9 unverified + 22)
- Barred hosts, not attempted: General Intuition (generalintuition.com), Simile (simile.ai).
- Robots-barred, with no fetched source naming the domain: Fundamental (fundamental.tech), Ivo (ivo.ai), Rillet
  (rillet.com), Brahma AI (brahma.io).
- Host unreachable (DNS failure, timeout or TLS error), or a challenge or 403 page:
  - AIM (aim-im.com cert error, aim.ai TLS error)
  - Anew Labs (anewlabs.com and anewlabs.ai do not resolve)
  - Humble Robotics (timeout)
  - Imvision Innovation (imvision.com.cn timeout)
  - Moffett AI (moffett.ai 403, moffettai.com TLS error)
  - RockAI (rockai.net does not resolve)
  - Simplexity Robotics (does not resolve)
  - Rednote hi lab (hi-lab.xiaohongshu.com does not resolve)
- No credible candidate, or the candidate is a trap:
  - ASI, Volta Infrastructure, NC AI, Pragmatik Labs
  - China Mobile Jiutian (nginx default page)
  - Hello Robotaxi (JavaScript shell)
  - TeleAI (unclear)
  - vivo AI lab (only the parent's site)
- The 9 firms in unverified.jsonl also have no website in review.jsonl.

## Blocked or refused
- robots.txt disallows our crawler on: depthfirst.com, fractile.ai, fractile.com, fundamental.tech, ivo.ai,
  lexroom.ai, www.lexroom.ai, networkbio.com, qant.com, radixark.ai, rillet.com, www.rillet.com, brahma.io.
- 429 or challenge pages: devrev.ai, airspaceintelligence.com (429), www.outrider.ai (202 challenge).
- 403: moffett.ai.
- robots.txt timed out: khealth.com, joinsilicon.com, humblerobotics.com, imvision.com.cn. The cert or TLS error on
  aim-im.com and aim.ai was not bypassed.
