# auto_cov_4 notes (wave 69, 2027-01-01)

49 new firms in raw.jsonl. None repeats a name or alias in ../known_*.tsv. No review.jsonl was written.

## Sources
- Headcounts and HQ addresses: each firm's own company-profile page or annual report, listed in the record's sources.
- HQ from an ISSUED GLEIF record where the firm's own page does not label one: Hyundai Transys, Eberspächer, Jungheinrich, Mahle, Škoda Auto, Bajaj Mobility, Huf Group, Slate Auto (Zenobē and Verkor have both).
- Market caps from companiesmarketcap, read 2027-01-01: Sany Heavy $27.78bn end 2025, Kion $10.32bn end 2025, Terex $6.74bn 2026, BRP $5.20bn end 2025.
- City pins: ../known_pins.tsv, otherwise English Wikipedia coordinates. No street pins (the NRCan geocoder redirects and was not followed).
- Web searches used: 3 (Slate funding, Verkor funding, Terawatt HQ).

## How the private firms qualify
- Slate Auto: about $1.4bn raised in total (Wikipedia; news sites with the release were barred or refused us).
- Verkor: own release of 14 Sep 2023: more than EUR 2bn, of which at least EUR 850m is Series C equity. No equity total is stated, so funding_usd_bn is null and the checker warns.
- Zenobē: own page says over GBP 3.2bn raised in debt and equity since 2017. No equity-only total and no dated round was read, so funding_usd_bn is null and the checker warns. Please confirm a round since 2023 before merging.

## Borderline calls
- Zenobē: runs electric bus and truck fleets but also owns grid batteries; could belong in energy.
- Toyota Boshoku: its page calls the Toyoda-cho address "Global Mainstay Hub", not HQ, and its GLEIF record is LAPSED (medium).
- NTN: reports only regional segments, so the automotive share is assumed (medium).
- NSK: automotive plus steering is larger than industrial in the first half of fiscal 2026.
- GS Yuasa: the two automotive battery lines together are the largest.
- Nifco: automotive share not read (medium).
- Piolax: the 2,784 headcount has no date of its own; the sales and capital lines beside it are dated 31 March 2026 (medium).
- Huf Group: "6.600 employees in 2025" looks rounded (medium). Ichikoh 3,800 also looks rounded.
- Sango: 8,527 employees is for March 2026 by the page's footnote. Aoyama's 5,495 is dated 2025 only.
- Sany Heavy Industry: own overview page says headquartered in Beijing; its contact page calls Changsha the global headquarters. Beijing was kept.
- Terex: the REV Group merger makes older segment text stale (medium).
- Kion, Jungheinrich: forklifts, filed as truck_offhighway.
- Hino Motors also supplies military trucks, and BRP has a defence vehicle line: offices only, no plants. BRP is tagged military_vehicles.
- Parents not in our auto list: see the parent field of Kawasaki Motors (Kawasaki Heavy Industries), JATCO (Nissan, 75%) and Nidec Mobility (Nidec).
- Slate Auto: Wikipedia's infobox lists Re:Build Manufacturing as parent, but the text says it spun out. Parent left null.
- Approximate or floor headcounts were left null and never used as the bar.

## Left out on purpose
- Test and proving grounds: Toyo Tire (Miyazaki, Saroma), Toyota Boshoku, JATCO (Motegi). Logistics centres of Piolax.

## Refusals
See refused_hosts.txt (every 403, 401, 202, block page and near-empty reply). robots.txt bars are in rejected.tsv. techcrunch.com and siliconangle.com are in barred_hosts.txt and were not contacted.

## Held (one fact short)
See the lines starting "held" in rejected.tsv: NHK Spring, Sogefi, Topy, ShinMaywa, Mitsuboshi Belting, Motherson Yutaka, Forvia Hella, Hyundai Motor India, Thor Industries, LISI Automotive, Terawatt, ACC.

## Not reached
Seres, Geely, Changan, GAC, JAC, VinFast, CALB and other large Chinese makers; Maxion, Nemak, Tupy, Randoncorp, Metalsa, Rassini, Flex-N-Gate, Aludyne (fetched, no dated headcount found in time); Mubea, Preh, Kostal (no exact headcount found); Advics, Cataler, Mikuni, Park24, Pacific Industrial, Toyo Denso, Kojima (pages read, no headcount found). Regional offices beyond the HQ were not looked up for NSK, Mahle, Jungheinrich, Hyundai Transys, Hino, Kawasaki Motors and most one-office records.
