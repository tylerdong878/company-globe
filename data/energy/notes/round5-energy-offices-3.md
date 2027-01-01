# Wave 72, energy_offices_3

Started 19:49 UTC, 2027-01-01. Scripts in `scripts/` (copied from wv69 and repointed here). Offices from each firm's own pages only.

## Mistake in my fetching
- The second job list was written with Windows line endings, so each URL ended in a carriage return. curl rejected all of them locally (exit 3, malformed URL): only robots.txt requests went out, no page requests. The script still logged about 150 domains as "no answer (status 0)". I removed those false entries after confirming the cause, only for hosts whose robots.txt had answered 200 or 404, then fetched each once properly. Hosts whose robots.txt gave 403 stayed refused.

## Offices (review.jsonl)
- Data in `scripts/data/*.txt`, built by `scripts/build.py`. All pins are city centres (known_pins.tsv, else English Wikipedia).
- 28 firms, 172 offices; checker 0 issues.

### Borderline
- EDF: includes division offices (EDF power solutions North America, EDF Trading, EDF Innovation Lab). Statkraft is at the 15 cap; its divested-country offices were left out.
- NKT: 15 cap; only sites its own map labels "Office". Hubbell: division offices (Aclara, GAI-Tronics).
- BC Hydro, Shikoku, Kyushu, Hokkaido, Hokuriku: branch and customer offices count as offices.
- Gaon Cable: its page names LS Tower, Anyang as head office; we hold Gunpo. HQ not changed.
- NTPC Green Energy: page puts the corporate office in Greater Noida; we hold New Delhi. HQ not changed.

### Nothing usable on the pages read
- ABB, Shell (country list not in the page), GE Vernova (regions only), Eni country pages, ConocoPhillips, Orano, Reliance, JERA (both offices already held), LONGi (countries only), Nexans, Omterra, ATCO, Snam, Edison (script-only), Aggreko (depots), RTE (maintenance groups, not clearly offices), Waaree.


## New firms (raw.jsonl)
- 10 firms, 17 offices, built by `scripts/raw.py` from `scripts/raw_data.py`; checker 0 issues. Bar met by an exact dated staff figure each time.
- Energie AG Oberösterreich 5,182 (annual report 2024/25; the average FTE is 4,900), Energie Steiermark 2,288 (2025 average), Salzburg AG 2,880 (2025), enercity 3,983 (2025), Eneco 3,780 (31 March 2025), Netze BW 6,109 (December 2025), swb 2,417 (2025), ENTEGA 2,458 (2025 average), TEAG 2,368 (end 2025), Andel 3,102 (2025 average).
- HQ: Netze BW from its own locations page ("Konzernsitz" Stuttgart), ENTEGA from its own page ("Hauptsitz"), the others from the firm's own ISSUED GLEIF record.
- Wikipedia (English and German) was used only to find official sites and report links.

### Borderline
- Netze BW (parent EnBW) and swb (parent EWE): subsidiaries of firms we hold, each with its own staff figure. Netze BW's Stuttgart address is EnBW's own campus, so the pins may overlap.
- ENTEGA's 2,458 includes 121 trainees. Salzburg AG's 2,880 includes people on leave.
- Eneco: the contact page gives Marten Meesweg 5 for Eneco Consumenten; the GLEIF record of N.V. Eneco has the same address.
- Energie AG: the GLEIF address is the Linz office; a Wels subsidiary address was left out because it may be a waste plant.
- RheinEnergie left out: staff fell from 2,755 (2024) to 1,697 (2025).

## Not reached
- SGN, Enedis, EGAT, Pertamina, Snowy Hydro, LADWP, Santee Cooper's reports, Transgrid, Helen, Ellevio, ONEE, Nova Scotia Power, AusNet, Basin Electric's figures.
- Office leads: Tokyo Gas, J-Power, Mainova, SWM, TAURON, PGE, EnBW, MVV, PSEG, Dominion, Aggreko (Jeddah, Melbourne), BPCL Noida, Galp.

## Refusals
- See refused_hosts.txt (15 domains). Barred or robots-denied hosts are in rejected.tsv.
- Andel: the charging business Clever is a side business; it is tagged as a utility only. Its headquarters address (Svinninge) is from the GLEIF record and matches the annual report.
- Raw downloads (`dl/`) deleted at the end.
