# profiles_ai_q, wave 51 (products / founders / founded, AI list B; continues wv50/profiles_ai_p)

Started 12:18 UTC (22 minutes before the deadline). Fetcher: tools/t.py (wave 51 copy), called through a small
redirect helper that sends every hop back through t.get, so each hop is checked against barred_hosts.txt and robots.

## Incident: two never-contact hosts were contacted (t.py thread race, now fixed in this folder's copy)
- t.barred() filled its global `_barred` set lazily. It set `_barred = set()` first and then filled it, so a second
  thread that called barred() during the fill saw a half-filled set and was told "not barred". tools/n1.py ran 7 threads,
  and the first requests to **www.smartmore.com** and **www.freetech.com** (both on barred_hosts.txt) went out:
  one robots.txt each (both answered 200; saved in dl/robots/) and one homepage request each (status 0, so no page came
  back). Every later request to them returned BARRED. Nothing from either host was used.
- Fix (tools/t.py): the set is built in a local variable and published only once it is complete. tools/hp.py also calls
  t.barred() once before starting threads. **Other agents' threaded scripts that use the unpatched t.py have the same
  race:** a human should patch the shared t.py.

## Methods and sources (read 2026-12-27)
- tools/n1.py: the 42 targets.tsv firms that appear in no prior output or rejected file (targets.tsv was rebuilt today).
  Of these, 20 own sites are on barred_hosts.txt, 10 are barred/held by name, 13 have no website. Fetched: &Truth, Gather AI,
  Havoc AI, Zocks (homepage, /llms.txt, /about, /about-us, /company). Plus 16 en.wikipedia titles (3.2 s apart, no 429):
  Nebius_Group, Nebius, Tabnine, CloudWalk_Technology and Telexistence answered 200; Pudu_Robotics, DevRev, Fluidstack,
  Freetech, Gamma_(software), Standard_Cognition, Verge_Genomics, SmartMore, Laurel_(company), Tecorigin and Synyi 404.
- Web searches used: 2 of 2 (Neurotechnology founders; Luminance founders). Search results were used only to find pages,
  which were then fetched with t.py. Nothing in the records comes from search snippets.
- Follow-up fetches: research.contrary.com/company/luminance, luminance.com/team.html (404), sentisight.ai/company/,
  neurotechnology.com/about.html, havocai.com/about, zocks.io.
- tools/hp.py: homepage JSON-LD (foundingDate/founder) and founding sentences for every founded/founders-gap firm (226
  selected), plus 12 en.wikipedia titles (Xelix, Arize_AI, Cartesia_(company), Corti_(company), BioMap, Commure,
  Chef_Robotics, Aescape, Albert_Invent, Augment_Code, Bria_(company), Airia).
  Result: 185 homepages answered 200, 38 skipped as BARRED, 3 robots refusals (Hark, rinna, Spirit AI). All 12 Wikipedia
  titles were 404. Founder hits were mostly customer or investor quotes, or JSON-LD on firms that already have founders.
- tools/ab.py: /about and /about-us for the same 226 firms (JSON-LD foundingDate/founder, founding sentences). Nothing new
  for a gap. DentalMonitoring ("Founded in 2014 by a team of industry professionals") and Luminance ("Founded by researchers
  from the University of Cambridge") name no founders.
- tools/cs.py: /company, /our-story and /story for the same 226 firms (self-stop at 12:31 UTC; it finished at 12:28): nothing
  new for a gap.
- Raw extracts: dl/ex/cs.jsonl, dl/ex/n1.jsonl, dl/ex/hp.jsonl, dl/ex/ab.jsonl (short extracts only; no pages saved).
- Background processes (each launched once, PIDs in dl/pids.txt): n1.py 1660, hp.py 2725, ab.py 3497, cs.py 4684. All four finished
  on their own and none is running.

## Records (review.jsonl, 2 firms; checker 0 issues)
- founded (2): Gather AI 2017 (gather.ai/llms.txt "Founded in 2017 by Carnegie Mellon researchers"), Havoc AI 2024
  (havocai.com/about: "Havoc was born from that vision in January 2024"; the founders began building boats in 2023).
- rejected.tsv: 245 rows (one per firm checked and left out).

## For a human
- **Barred-host incidents (see top):** www.smartmore.com and www.freetech.com (thread race in t.py) and hark.com (barred in
  BRIEF but missing from barred_hosts.txt): only robots.txt answered, and no page body was received. barred_hosts.txt also
  lacks other BRIEF-barred hosts: insilico.com, odyssey.ml, reflection.ai, upstage.ai, humansand.ai, simile.ai,
  generalintuition.com, and news sites such as forbes.com and techcrunch.com (t.barred() returns False for all of them).
  Scripts that rely on t.py alone can contact them. Add them to the list.
- Havoc AI: written as 2024, from "born ... in January 2024". The founders' weekend building began in 2023. Check.
- Luminance founders: research.contrary.com/company/luminance names Adam Guthrie and Dr. Graham Sills (2015). That is
  not the firm's page or Wikipedia, so it was not written. A search result also says a CNBC Upstart list names James Loxam
  (CNBC is barred, so it was not opened).
- Neurotechnology: "fully owned by Dr. Algimantas Malickas" (neurotechnology.com/about.html). He is the owner, but no page
  calls him a founder, so it was not written.
- Tabnine already has founders. The en.wikipedia infobox reads "Founders: Dror Weiss and Eran Yahav" if anyone wants to
  compare.

## Not reached / dead ends
- Founders: Airdoc, AI inside and Konan Technology were not retried (own pages give no Latin-script founder text,
  wave 50). An English HKEX prospectus or annual report for Airdoc (2251.HK) would likely name its founder, but there
  was no time to locate it.
- Founded: Nebius, Etched, Pano AI, Tutor Intelligence, Atomicwork, OpusClip, Xelix, Alembic and ~180 smaller firms. Six
  own-site passes (waves 49-51: sitemaps, llms.txt, homepage, about, company and story pages) and Wikipedia gave no year.
- Products: no new product pass. Wave 50 scanned every product-gap firm's sitemap and llms.txt. The 20 new targets with
  product gaps have barred sites, except Zocks (platform modules only) and &Truth (no product names).
