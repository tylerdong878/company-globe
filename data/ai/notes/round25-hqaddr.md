# hqaddr_ai, wave 22 (deadline moved to 11:35 UTC)

Method: scripts/crawl.py fetched each target's homepage plus up to 6 linked contact/legal/privacy/about/terms pages
(robots-aware t.get), extracted JSON-LD PostalAddress and US/UK/FR/CA address patterns; scripts/build.py kept a
street address only when its city equals our HQ city, geocoded US rows in one US Census batch POST
(Public_AR_Current, then Census2020 for misses) and UK postcodes via postcodes.io. 299 of 305 targets crawled.

Dropped as mail drops (not office locations): 2261 Market St STE 5378 SF (Decagon, Artisan, Tavus, Domu),
548 Market St PMB SF (Rad AI, Braintrust), 169 Madison Ave PMB NY (AssemblyAI, Mirage), HiddenLayer's Box address.
A human should check: Niantic Spatial (1 Ferry Building Suite 200, no Census match, city precision kept);
the UK address strings (Runware HA3 postcode is Harrow, check it is the HQ and not a registered-office agent).
Not reached: the ~280 other targets had no same-city street address on fetched pages (many JS-rendered sites,
Chinese/Korean/Israeli firms need manual reading); not crawled: Apollo Go, Nano-core Chip, OrionStar, Robotera,
West Lake Xinchen, X Square Robot. FR/CA/JP/CH geocoders were prepared (scripts/geo.py) but not used in time.
Barred/not-own sites skipped: humans&, Odyssey, Upstage, Motif Technologies, Nanbeige (Hugging Face pages).

Runware dropped (Dns House, Harrow is an accountant registered-office address). Isomorphic Labs pinned at its stated registered office, 280 Bishopsgate EC2M 4AG: a human should confirm that it is also the working HQ.
