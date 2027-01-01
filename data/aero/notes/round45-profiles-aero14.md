# profiles_aero14, wave 45: notes

Started 08:59 UTC on 2026-12-26 (deadline 09:40). Every fetch goes through work/rf.py: a wave-45 wrapper around
tools/t.py's robots check that sends curl WITHOUT -L and follows each redirect by hand, re-checking the DENY list
(barred and refusing domains from BRIEF waves 26-45), the per-domain refusal memory (work/refused_hosts.tsv) and the
target host's robots.txt before every hop. UA company-globe-research/0.1, 1.1 s per host.

## Offline step: wave 44's 39-firm headcount extracts (prior-tools/wave44-work/ab*.jsonl)
- Scanned all five files (scan.py -> scan_out.txt). Every dated, non-floor figure there already matches our record
  (Austal 4479 homepage counter; ULA ~2,700; Leidos 50,000; Elbit 21,000 is a floor "over"; ORBCOMM 800; KNDS
  "over 11,000"; Kongsberg "more than 7,500"; GA "over 14,000"; Exail "more than 2,200"; ICEYE "over 1,500";
  Fincantieri "over 24,000"; Nammo "more than 5 000"; Saab "30,000+"; QinetiQ "More than 7,500"; Avio "more than
  1,500"; Crane A&E "2,000+"; Oshkosh Defense "More than 3,500"; Pilatus "mehr als 3000 Vollzeitbeschäftigte";
  Baykar "9000 +"). Floors stay null and matching values need no record, so nothing was written from it.
- Airbus, MTU and GE Aerospace headcounts from those extracts were already written by wave 44.
- Rheinmetall's German homepage counter text is garbled ("51819813 Beschäftigte**", Stand 31.12.2025): not usable
  as is; re-read live below.

## Processes
- 09:02 UTC: work/cr.py batch c1 (products, 12 firms, work/p1.txt) PIDs 3330 (timeout 400) and 3332 (python);
  batch c2 (investor/headcount pages, 9 firms, work/p2.txt) PIDs 3333 (timeout 400) and 3335 (python).
- 09:08 UTC: work/cr.py batch c3 (7 smaller firms, work/p3.txt) PIDs 5712 (timeout 300) and 5714 (python).
- 09:09 UTC: wrap-up order received. All batches (3330/3332, 3333/3335, 5712/5714) had already ended on their own
  (checked by PID, none running), so nothing had to be stopped. No web request sent after the order. Downloaded SES
  PDFs (dl/ses, dl/ses2) were deleted after pdftotext parsing. The robots.txt copies in dl/robots were left in place.

## Outcome
- review.jsonl: 7 records, checker clean (0 issues).
  - employees: Hensoldt 10000 (own release dated 07/12/2026: "currently has around 10,000 employees"; we had 6316);
    SES 3845 (own 2025 Annual Report, ESRS S1-6: "SES numbered 3,845 employees by the end of 2025"; we had 2134).
  - products: Woodward, Mercury Systems, Howmet Aerospace, SSC Space, Kongsberg Satellite Services.
- rejected.tsv: 26 rows (matching figures, floors, category-only product pages, refusals, 404s, same-name traps).
- Wikipedia: 7 requests (6 en, 1 it), no 429s. Web searches: none used.

## Sources and reliability
- Own sites, read through work/rf.py: reliable. The SES annual report PDF (ses.com investor files) is the best
  headcount source found this wave. Hensoldt's release boilerplate is dated by the release's own dateline.
- Rheinmetall's live German key figures read "Beschäftigte** ≈ 38.000" (Stand 31.12.2025), which matches our 38000.
  The garbled counter number in wave 44's extract came from the page's animated counters.

## Borderline calls for a human
- Hensoldt 10,000 is "around"; SES 3,845 includes Intelsat staff from July 2025 on.
- Woodward: the products page shows only industrial lines (GS16, TecJet, MicroNet XT, easYgen-3000XT, MFR-300), no
  aerospace model names. A human may prefer to leave Woodward's products empty.
- Mercury Systems: "Rugged multi-function and head-up displays" and "OpenVPX embedded processing boards" are closer
  to product lines than brand names; BuiltSECURE, RelianceOne and the Mercury Processing Platform are named.
- Howmet: four of the 22 fastener brands on its products page (Huck, Camloc, Voi-Shan, Kaynar) plus Alcoa Wheels. The
  choice of which fastener brands to keep was mine.
- SSC Space and KSAT products are named service offerings (SSC Space Go, SubOrbital Express, KSATmax, KSATlite...),
  not hardware. Earlier waves rejected SSC for listing only services.
- Indra: the homepage names the IndraMind and Minsait business brands. I did not write them as products.
- Norinco: products not attempted because it also makes firearms (held category).

## Refusals and blocks met (wave 45)
- dassault-aviation.com: the homepage answered, then the group, about and finance pages returned an 80-character
  HTTP 200 page. Treated as a refusal and recorded in work/refused_hosts.tsv.
- bombardier.com and herouxdevtek.com: each homepage returned an 81- or 80-character HTTP 200 page, also treated as
  a refusal.
- tkmsgroup.com: /en/ and /en/investor-relations returned 404 (not a refusal).
- No 403, 429 or robots bans were met. indragroup.com /en/defence-and-space and /en/air-traffic-and-mobility returned
  near-empty pages (111 chars), which I took as script-rendered rather than a refusal; only one request each.

## Not reached
- Dated headcounts: Renk (no IR page found from renk.com), TKMS (IR URL unknown), Dassault Aviation, Bombardier and
  Héroux-Devtek (refused this wave). Textron's "approximately 34,000" matches our value.
- Products: CETC, CSSC (Chinese state groups, not attempted), Norinco (held), Teledyne (script-rendered site, flir.com
  barred), Indra (only business brands found), SKY Perfect JSAT (English URL serves Japanese). Aerostructure
  suppliers Senior, Sonaca, Aernnova, Latécoère and Figeac list only categories or customer programmes, so they
  should probably stay without products.
- Founders for young firms (XTEND, Stark, Digantara, AutoFlight, Aalyria, BlackSky and others): no time left after the
  wrap-up order.
