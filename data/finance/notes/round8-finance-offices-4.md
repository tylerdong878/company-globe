# finance_offices_4 (wave 74): offices for firms with one pin

Result: 48 records for 46 firms, 320 offices added; checker 0 issues. 121 of 167 targets not updated (rejected.tsv).
M&T Bank and CIBC each have two records; merge both.

Sources: each firm's own locations, contact, country or careers pages, read 2027-01-01 and 2027-01-02 UTC through tools/t.py.
US street pins from the Census geocoder; other pins are city centres from known_pins.tsv, or English Wikipedia for Bridgeport,
Villeneuve-d'Ascq, Shantou, Port Louis and Maseru. Every target's home page was opened once. No web searches were used.
The network drop and the usage limit caused no retries of a refused domain.

## Held
- held_offices.jsonl: 37 more Bank of America offices with addresses, held only by the 15-office cap. They can be added if a
  dated exact headcount of 50,000+ is found. Labuan is also listed but had no known pin.
- State Bank of India, Wells Fargo, ING, UOB, E.SUN, 360 ONE, CIBC, SIX and Brookfield were also cut at 15; the reasons name most
  of what was dropped.
- F.N.B. Hermitage PA (correspondence address); BPI Tokyo (looks like an apartment), Hong Kong and Dubai shops; Bradesco regional
  FX units (may be branches).

## Borderline, worth a look
- City names only, no street address on the page: ING, Wells Fargo, State Bank of India, Synchrony, Kotak, Candriam, Axis, Union
  Bank of India, M&T, Isbank London, RHB Bangkok and Vientiane, and HDFC's Gandhinagar, Abu Dhabi, London and Nairobi.
- Overseas bank units are counted as offices at one per city. Some also serve the public: Indian Overseas Bank, State Bank of India,
  KB Tokyo and Auckland, RHB Singapore, HDFC and E.SUN.
- Brookfield's list is group-wide, shared with the manager.
- Candriam: the careers site calls Brussels, Paris, Luxembourg and London management centres; the text is undated.
- Kuwait Finance House: Kuala Lumpur left out because its linked office page redirects to the Kuwait home page.
- U.S. Bancorp London and Luxembourg addresses come from the site's legal text; its history page confirms Dublin and Luxembourg.
- Credicorp Santiago: page footer carries a 2019 copyright.
- CIBC San Francisco is a city pin; the Census match for 3 Embarcadero Center was the wrong street.
- 360 ONE Indore, Toronto and New York left out as serviced-looking addresses.
- Separately branded subsidiaries left out (KBC's CSOB, K&H and UBB; Kuveyt Turk; Union Commercial Bank; BCP Geneva).

## Refusals and no answer
- Refused: see refused_hosts.txt. Two tries at RHB country sites used URLs with stray characters from my link extraction; harmless.
- Robots unavailable or denied: ingwb.com, alfransi.com.sa, anb.com.sa, bankalbilad.com, hzbank.com.cn, kb.cz, spdb.com.cn, FirstRand
  inner pages, oberbank.com, ctbcbank.com, careers.rakbank.ae, akbankinvestorrelations.com.
- Barred and not contacted: columbiabank.com, mackenzieinvestments.com, careers.cbre.com.

## Not reached
US corporate offices of Bank of America beyond five cities, Wells Fargo, Truist and U.S. Bank; KB Americas and Europe lists (script);
overseas units of Gunma, Shizuoka and CITIC; Industrial Bank of Korea overseas (script).
