# profiles_semi_q, wave 47 - notes

Started 09:41 UTC (deadline 10:15). Tools: tools/g.py (wave-46 wrapper over t.py: no automatic redirects, each hop
checked against the barred list + whole-domain refusal memory in work/refusals.tsv + robots.txt; wave-47 barred hosts
added; near-empty-200 rule now skips JSON replies), scripts copied from wave 46 with paths changed.

## Sources (read 2026-12-26)
- Tokyo Seimitsu: the JSON product list its English product pages load (accretech.com/en/api/prod/semicon_class_json.json;
  robots.txt allows it). Model names only; five main machines picked across dicing, laser dicing, probing, CMP, grinding.
- iPronics: homepage names one product, iPronics ONE (TASK rule: one named product -> that one).
- Speedata (C200), Volantis (Volantis A-1), KESM (founded 1978): taken offline from the wave-46 scan logs
  (work/p*.log, work/f*.log), which quote the firms' own pages read 2026-12-26.

## Wrap-up
Told to wrap up at about 09:45 UTC. I sent no web requests after that, and I stopped my two background scans by PID
(prod p3 = 1982, scan f3 = 1983; recorded in work/pids.txt). The Wikipedia batch (scripts/wk.py, work/wk1.tsv) was
written but never ran: no Wikipedia requests and no web searches this wave.

## Refusals met
- None new this wave. work/refusals.tsv holds the same entries as wave 46's (ydme, jjwdz, sitronix, kla, bluetrum).
  From the wave-46 logs: SFA Semicon (sfasemicon.com) served an anti-bot security page, SiCarrier's robots.txt gave
  502, and ALi/Nata robots.txt gave no answer.

## Borderline calls for a human
- KESM founded 1978: the homepage says the firm "has been engaged in specialized electronic manufacturing activities
  since 1978", not "founded in". An earlier wave rejected this because the corporate overview gave only the 1994 Bursa
  listing date.
- Speedata, Volantis and iPronics get one product each, under the TASK rule for firms with one named product.
- Tokyo Seimitsu: I picked five models from about 45 semiconductor models. Other main lines are the SS-series dicers,
  UF2000 prober, PG3000RMII polish grinder and W-GM edge grinders.
- Beneq: "leader since 1984" is not a founding year, so I did not write it.

## Not reached
- Partial product scan (work/p3.log, not reviewed in depth): ALT, Canatu, Tri Chemical, GigaVis, Exicon. Tri
  Chemical's pages list compound names only. Not scanned: IntelliEPI, Salience Labs, Advanced Echem Materials,
  YoungTek, YEST (its homepage shows VF-300, NEXUS 1000, FLEX 120; I did not check them).
- Founded scan reached Raith, Beneq, Corintis, AttoTude, Axiado with no year found. Not scanned: Electro Static
  Technology, Eridu, Ferroelectric Memory Company, Gallant Precision Machining, HyperLight, JI Tech, LandMark
  Optoelectronics, Canatu, ALT.
- Wikipedia founded years (queued, not sent): Ultra Clean Holdings, Inari Amertron, Shanghai Fudan Microelectronics,
  Raith, Beneq, Canatu, Ferroelectric Memory Company, HyperLight.
- Still no names in the wave-46 logs for: Giantec, ADTechnology, Dosilicon, Gallant Micro Machining, Mecaro, Sapien,
  Synic, TEMC, Velaura AI, Imagis, Neosem, Niko, Sagence AI, WinWay, VIA Technologies.

## Outcome
- review.jsonl: 5 records (4 products, 1 founded). Checker: 0 issues.
- rejected.tsv: 13 rows plus header.
