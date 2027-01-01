# Quantum coverage, wave 46 (quantum_cov9): notes

Started about 09:23 UTC. Stopped about 09:30 UTC when the coordinator called wrap-up (usage budget), well before the
10:05 deadline. Every fetch went through tools/t.py's robots check, called from scripts/rf.py (copied from wave 45). rf.py
follows redirects by hand, checking each hop against the barred list, refused.json and robots.txt. It blocks a whole
domain after its first refusal. Scripts: scripts/g.py (regex snippets), links.py (link lists), probe.py (probes guessed
domains), scr.py (name screen against ../known_*.tsv and the prior-rejected files). No raw pages were kept. extracts/
holds only the UKQuantum member-name list and the probe snippets. Web searches: 0.

## Outcome
- review.jsonl: 1 record (ORCA Computing funding_note). check.py: 0 issues.
- raw.jsonl: 0 records (check_raw.py: 0 issues). No new firm met the notability bar.
- rejected.tsv: 11 rows plus the header line.

## Slice items
- ORCA Computing: written. The release on orcacomputing.com (2026-12-17) says the Series B "brings total funding to
  £56.3m". funding_note is now the total. funding_usd_bn is left null because the source gives pounds only, and no
  quantum record converts currency. A human can decide whether to convert it. London HQ (30 Eastbourne Terrace) and
  Austin are confirmed by /about and are already in the record.
- BTQ Technologies: no change needed. qperfect.io/contact (2026-12-26) says "A subsidiary of BTQ Technologies Corp." and
  gives "European Center for Quantum Sciences (CESQ), 23 rue du Loess, 67200 Strasbourg". BTQ's record already has
  this exact Strasbourg office.
- PicoQuant: rejected as not mainly quantum. It makes photonics instruments for life sciences, materials, quantum optics
  and metrology.
- Lake Shore Cryotronics: rejected. It makes general cryogenic, magnetic and materials-characterization instruments, and
  has been "a DwyerOmega brand" since DwyerOmega bought it on 2026-06-10.
- Infleqtion UK: rejected as a separate firm. infleqtion.com/about names its UK MD and CTO. The UK sites (Kidlington,
  Harwell) are already in Infleqtion's record, and Infleqtion's own pages give no further UK address.
- UKQuantum: robots.txt allows us (Crawl-delay 10). The home page lists 79 members as logo alt text, with no links.
  Screen result: most are held or were rejected before, or are corporates, labs or consultancies. Eight new product
  firms were probed by guessing their domains (see rejected.tsv).

## Refusals met (in refused.json; none retried)
- pxvn.com: HTTP 200 with an empty body.
- robots.txt disallows us: luminotech.co.uk, luminotech.com.
- No robots answer (status 0). These are probably wrong domain guesses: appliedquantumcomputing.com,
  coherenceengine.com, coherenceengine.ai, lumino.tech, qedtechnology.co.uk, qedtechnology.com, qed-technology.com,
  quantangle.com, kelvinnanotechnology.com, qgs.tech, qgsquantum.com, qfx.tech, qfxquantum.com.

## Same-name traps
- machq.com is a St. Louis Apple reseller, not the UKQuantum member MachQ.
- quantangle.ai is an AI diagram product, not the member Quantangle.
- spooqy.com shows only an empty directory index.

## For a human
- ORCA: whether to fill funding_usd_bn from the £56.3m total.
- Infleqtion announced a definitive agreement to acquire Rydberg Technologies (Ann Arbor, Michigan) and its Berlin
  affiliate Rydberg Photonics GmbH (infleqtion.com newsroom, December 2026). The deal has not closed. Once it closes,
  Ann Arbor and Berlin could become Infleqtion offices.
- PicoQuant and Lake Shore: rejected as not mainly quantum. Raise them again if enabling_tech should take broad
  photonics and cryogenic instrument makers.
- UKQuantum members excluded by type without being fetched (from their names and listing alone): QURECA, Amberstone
  Innovation, Anchored In, Apply Quantum, IoniQ Consulting, PA Consulting, Cambridge Consultants (consultancies);
  GQI and The Quantum Insider (market intelligence and media); Digital Catapult, Semiconductor Catapult, Fraunhofer UK,
  Jisc, NPL and QEPNT (agencies, research bodies and a university hub); eggcelerate and IoT Tribe (accelerators).
  They are not in rejected.tsv because I read no source for them.

## Not reached
- UKQuantum members whose sites were not found: MachQ, Quantangle, Spooqy, QED Technology, QGS, QFX, Kelvin
  Nanotechnology (University of Glasgow nanofab company).
- Names that the broad screen turned up as new and that I never checked: Atom Quantum Labs, Photon Force (Edinburgh),
  Qrithm, Quantum Generative Materials (GenMat), Arctic Instruments, Qu&Co (probably merged into Pasqal). "Quantum
  Circuits, Inc" was a false NEW: it is in prior-rejected as acquired by D-Wave.
- The broad screen of about 150 well-known quantum firm names found nearly all of them already held or rejected.
  Remaining sources that may still have gaps: the Quantum Delta NL ecosystem list and national lists in Asia.
