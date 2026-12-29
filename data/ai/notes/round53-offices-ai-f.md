# offices_ai_f (wave 51) notes

Method: tools/t.py only (barred_hosts.txt check, no automatic redirects, robots per RFC 9309). Scripts in work/
(leads*.py, scan6-10.py, rebo.py, inw.py), all run in the foreground from this folder; no background processes.
Office rule: a city the firm's own page lists as an office, or 2+ on-site/hybrid postings in one city on a
firm-linked board.

## Order of work
1. Wave 50's unverified sweep leads (Volantis, Straiker, Watney Robotics, Nuance Labs, DatologyAI).
2. targets.tsv firms in no prior rejected/review file (30): 23 are barred or refusing in BRIEF and AMP is on hold, so
   only Gather AI, Slang AI, Zocks, ai&, Stack AV, SuperAnnotate were contacted.
3. Re-read of the 43 firm-linked Greenhouse/Ashby/Lever boards named in prior rejected reasons (boards change).

## Results
- review.jsonl: 2 records, 3 added offices (checker: 0 issues): DatologyAI London; Zocks Budapest and Denver. All
  city-centre pins from known_pins.tsv.
- rejected.tsv: 71 rows (9 contacted firms, the DatologyAI New York line, 24 barred/held firms not contacted, 37
  board rechecks).
- Zocks (written): zocks.io/careers redirects to careers.zocks.io, which says the team is 'across the US and
  Budapest, Hungary' and 'Our Budapest-based roles are on-site Monday through Thursday in District XI'; its linked
  Lever board has 12 hybrid Budapest postings and 2 hybrid Denver postings (one says 'based in the Denver area ...
  2-3 days in office').

## Sources and reliability
- Firms' own careers pages (datologyai.com, volantissemi.ai, straiker.ai, watney.com, nuancelabs.ai, gather.ai,
  stackav.com, aiand.com, superannotate.com): all answered 200; Volantis' and DatologyAI's posting detail pages give
  location and work model per role and were decisive.
- Greenhouse, Lever and api.ashbyhq.com posting APIs answered normally. Ashby's address.postalAddress and
  workplaceType fields showed that most non-HQ locations on rechecked boards are remote.

## For a human to check
- DatologyAI London (written): two London-only roles plus one 'San Mateo HQ, London' role on its own careers page;
  the London-only postings say "hybrid role based in London, UK. Once our office is up and running, the team will
  work on-site 4 days a week". It is an office being set up, not yet open; drop it if planned offices should wait.
- DatologyAI New York (not written): one 'Research Scientist | New York' posting ("based in New York. We are in the
  office 4 days a week") plus a 'Research Scientist, Post-Training' posting labelled 'San Mateo HQ' whose text says
  "based in New York". If the label is a copy error, New York meets the bar.
- ai& Tokyo (not written): 20 hybrid Ashby postings labelled 'Yokohama; Tokyo' (postal address Tokyo), descriptions
  say "presence in Tokyo, SF, Austin, and Toronto"; its own about/contact pages give only the Yokohama HQ (Queen's
  Tower A, Minatomirai).
- Zocks Denver rests on 2 hybrid Lever postings; only one states the in-office schedule (the SDR posting's text did
  not name a schedule). Budapest is stated on the careers site itself.
- Volantis: every non-SF role, including two Raleigh, NC roles, is marked 'Work model: Remote' on its own posting
  pages, so Austin/Boston/Raleigh were not added.

## Refusals met
- None. Redirects seen and not followed blindly: straiker.ai -> www.straiker.ai (followed after the barred check),
  watneyrobotics.com -> watney.com (followed), slang.ai/careers -> ats.rippling.com (barred; not contacted),
  zocks.io/careers -> zocks-careers.multiscreensite.com -> careers.zocks.io (each hop checked, then read).
- Gather AI's home page 'Chicago' mentions are a trade-show listing (ProMat 2027), not an office.

## Not reached
- Wave 50's city sweep remainder (about 20 targets.tsv firms not read by its worker 1) was not redone.
- Moka/Feishu/HERP boards (Astribot, Galbot, ShengShu, AI inside, Fourier) and JavaScript-only Chinese sites remain
  unread; Coco Robotics, AMP and the BRIEF holds were not touched.
