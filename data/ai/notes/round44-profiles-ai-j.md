# profiles_ai_j, wave 42 (products / founders / founded, AI list B, continuation of wv39/profiles_ai_i)

Started 04:24 UTC; told to wrap up at about 04:31 UTC, so this was a short run. No web searches used.

## Method and sources
- tools/g.py: a wrapper around t.get. Before every request it checks a never-contact list (the BRIEF's barred and
  refusing hosts) and a per-host refusal file (dl/refused.json). After a 403, 429, 430, empty 202 or a short
  bot-check page it records the host and sends nothing more to it.
- tools/wk.py: Wikipedia /wiki/ infobox scan (one request per 3.2 s) for the 62 largest firms that lack founded or
  founders. It was stopped by the wrap-up after 43 firms. Most titles were 404. The pages that matched the firm's site (G42, Xiao-i,
  Neurotechnology, Nebius Group) give only founding years that we already store and no founder field.
- tools/site.py: own-site scan (homepage and /about) for link labels, "founded" phrases and JSON-LD
  foundingDate/founder. A Git Bash path-conversion bug turned the "/" path argument into "C:/Program Files/Git/",
  so the homepage requests in both runs went to malformed hosts and fetched nothing. The /about pages were fetched
  correctly. The fix (MSYS_NO_PATHCONV=1) was ready, but the rerun was cancelled by the wrap-up. The malformed hosts also left
  empty stray robots files, which I deleted.
- Extracts (no raw pages) are in dl/ex/site.jsonl and dl/ex/wk.jsonl.

## Records (review.jsonl, 1)
- Abacus.AI founded 2019: abacus.ai/about JSON-LD "foundingDate": "2019" (fetched 2026-12-25).

## For a human
- Definely: definely.com/about JSON-LD has a founder list and "employees": 120. Both are already stored. Someone could check
  whether that page's JSON-LD also carries a foundingDate. My extract did not show one.
- Fireworks AI: fireworks.ai/about lists at least eight co-founders: Lin Qiao, Benny Chen, Dmytro Dzhulgakov, Pawel
  Garbacki, Dmytro Ivchenko, James Reed, Chenyu Zhao and more. A human could check our stored list against it.
- Wikipedia titles Gray_Swan_AI, Lightblue, Alembic, Giga_(company), Valkai and Aaru returned pages that were not
  confirmed as the firm (no founded or founder fields matched). None were used.

## Refusals met
- None. dl/refusals.log is empty and no host answered 403, 429, 430, empty 202 or a bot check. Hosts on the
  BRIEF's never-contact list (g42.ai, metax-tech.com, enflame-tech.com, xiaoi.com, insilico.com, joinsilicon.com,
  standard.ai, lovable.dev) were not contacted.
- Robots denials: none on real hosts. The ROBOTS_DENY(0) lines in the scan output came from the malformed homepage
  URLs. verge genomics' http://vergegenomics.com/about was robots-denied (ROBOTS_DENY(200)).

## Not reached
- Products for every product-gap firm: Momenta, Freetech, Wenge AI, iMotion, Synthesia, CiDi, Unisound, Tier IV, Etched,
  Oxa, Cognite, PhysicsX, CloudWalk, NestAI, Assort Health, Ubie, Tennr, Verda, Neural Concept, Domyn, Orbital,
  voize, Resolve AI, Outset, Surge AI, Turing, Bland AI, Moonvalley, Avoca, Broccoli AI, Vahan, Datasaur, Prosper AI,
  Sixfold, Arintra, Luminai, Vapi, Firecrawl, Reducto. Their homepage scan fetched nothing because of the path bug. To rerun:
  `MSYS_NO_PATHCONV=1 python -I tools/site.py dl/plist.txt "/"`.
- Wikipedia scan rows 44-62 of the founded/founders gap list.
- Founders still missing: ExaWizards, SmartMore, Synyi, Saltlux, Luminance, Konan Technology, Tage iDriver, Airdoc,
  AI inside, Spellbook, OpusClip, Xelix, Silicon Intelligence, Infermedica, Aiforia, Lightblue, Collaborative Robotics.
- Founded still missing: Nebius, Etched, Pano AI, Tutor Intelligence, Collaborative Robotics, Definely, Fireworks AI,
  Deep Origin, OpusClip, Xelix, Weaviate, Gray Swan AI, Recall.ai, plus the Y-gap firms listed in wave 39's notes.
- The press-release "About <firm>" route (sitemaps and newsrooms) was not tried this wave.
