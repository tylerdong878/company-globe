# semi_cov30 wave 46: remaining semiconductor leads (continuation of wv45/semi_cov29)

Started about 09:23 UTC. Stopped fetching at about 09:30 UTC when the coordinator ordered a wrap-up. All fetches went through work/r.py. It is wave 45's wrapper with every wave-46 never-contact host added to BANNED, plus a near-empty-200 refusal rule. Redirects are not followed automatically: each hop is checked first, and this was tested on one URL (nissin-ion.co.jp, http to https) before any batch. UA company-globe-research/0.1. No web searches. No background processes. work/pg.jsonl holds text extracts and work/geo.jsonl the geocoder answers.

## Screen
- Wave 45's work/handlist.txt was not in prior-tools, so the TASK's names were checked by hand against known_*.tsv and the prior-rejected files.
- Already held, so skipped: Gigaphoton, Mirae Corporation, Gallant Precision Machining, Grand Plastic Technology (held as Grand Process Technology), XinTec and NuFlare. Auros Technology (Oros) is also held, but this was noticed only after its site had been read.
- Shinkawa was rejected in wave 41 (no robots answer).

## Sources and reliability
- anelva.canon: company overview (founded 21 Oct 1967, wholly owned by Canon, 1,065 staff at 31 Dec 2025, sales JPY 41.7bn for 2025) and site list. Reliable.
- nissin-ion.co.jp: company information (founded 1 Apr 1999, 354 staff at 1 Apr 2026, 100% owned by Nissin Electric) and site list. Reliable.
- Japan GSI geocoder: full or block-level street-and-number matches for every Japanese address except Narusawa (Canon Anelva's Fuji works) and Koka Hinokigaoka (Nissin's Shiga works). It matched only the village or district for those two, so they have city precision with English Wikipedia coordinates.
- US Census geocoder: Austin (12332 Ranch Rd 620 N) and North Billerica (34 Sullivan Rd) both matched.

## raw.jsonl (2 records; check_raw_semi: 0 issues)
- Canon Anelva (equipment, Kawasaki): parent Canon, 1,065 staff, meets criterion 2 (and 4). 9 Japanese sites: HQ, Fuji works, 2 area offices and 5 service bases. The overseas contacts on its site are Canon group companies (Canon U.S.A., Canon Europa and others), so they were left out.
- Nissin Ion Equipment (equipment, Kyoto): parent Nissin Electric, 354 staff, meets criterion 2. HQ, Shiga works, 4 service centres, plus Singapore, Hsinchu, Shanghai, Hwaseong, Austin and Billerica.

## Human calls
- Nissin Ion Equipment makes implanters for both semiconductor and FPD production, and the split between them was not read (confidence medium). Its Kuze works sits inside Nissin Electric's Kuze plant and was left out. Its Hsinchu and Shanghai entities are listed on its site as affiliates (関係会社).
- Canon Anelva's equipment also serves magnetic-device (HDD) and electronic-device production. Tags are deposition and etch.
- Kaijo: not written. Its staff figure is "約320名" (about 320), and its largest line (bonders or ultrasonic/cleaning equipment) was not established. It may qualify if Shibuya's segment data shows bonders are the largest line.
- A wrapper false positive: the GSI geocoder's short JSON answer (under 200 characters, with a valid match) tripped the new near-empty-200 rule once. The rule now skips JSON bodies, and GSI was taken back off the refusal list because its answer held the expected content. No HTML page was near-empty.

## Refusals met
- www.micoceramics.com: robots.txt bars us.
- No answer to the robots.txt request (status 0), so I stayed away: www.apicyamada.co.jp, www.tokyo-cathode.co.jp, www.skenpulse.com, www.hanwhasemitech.com, www.shiher.com.tw, www.sdi.com.tw, www.semisysco.com. Every domain except apicyamada was a guess and may simply be wrong.
- No 403, 429, bot check or empty 202 was met.

## Not reached
- Kanto Chemical: only its home page was read; it stresses reagents, and its share from semiconductor electronic chemicals was not read.
- Tokyo Cathode Laboratory, SK enpulse, Hanwha Semitech, Shih Her Technologies, SDI Corporation and Semi Sysco: the right domains are needed (the guessed ones did not answer).
- Not opened: Nissin Ion and Anelva English pages (not needed), Okamoto Machine Tool, SK Trichem, SMIT, Taiwan Specialty Chemicals (4772), Kosem, STI, Fujifilm Electronic Materials (a criterion-4 unit candidate) and Kaijo's parent segment data.
- JMicron: still no source for its listing or headcount (its home page shows neither).
