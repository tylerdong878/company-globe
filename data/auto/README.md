# Automotive and mobility dataset

**139 companies · 899 offices** (7 research rounds, 2026-12-31 to 2027-01-01)

Automakers, EV and new-energy makers, parts and systems suppliers, batteries and charging, trucks and off-highway
machinery, and autonomy and mobility. `SCHEMA.md` has the inclusion rule. In short, a company must be in one of six
categories (`automaker`, `ev_maker`, `supplier`, `battery`, `truck_offhighway`, `autonomy_mobility`) and be notable,
meaning any of these:
- listed, with a market capitalisation of $5bn or more at some date in 2025 or 2026
- 2,000+ staff, as a dated figure
- private, and valued at $1bn or more since 2021, or with $300m or more raised in total and a round since 2023

A firm already in another dataset stays there: self-driving developers such as Waymo, Aurora, Pony.ai and WeRide are
in the AI dataset, Mobileye and the automotive chip makers in the semiconductor one, military-vehicle makers in the
aerospace and defense one, and Uber, DiDi, Grab and other mobility apps in the tech one. Dealers, parts retailers,
lenders and leasing companies, rail, ship and aircraft makers, miners and battery-material makers are out. Test
tracks and proving grounds are never mapped, and makers of military vehicles get their offices only.

The app leaves this dataset out (no entry in the dataset switcher, no group in "All companies") while
`auto_count.json` says it has no firms; `python scripts/merge_firms.py --vertical auto` keeps that file up to date.

## Round 1 (2026-12-31, wave 65)

One short agent run. Toyota, General Motors (offices only: it makes military vehicles), Volvo Group, Continental, CATL, Samsung SDI and Volkswagen. Ford, Stellantis, PACCAR, Denso, XPeng, NIO, Li Auto, Forvia and Schaeffler refused us (HTTP 403); BMW and Nissan gave no robots.txt answer. Mercedes-Benz, Daimler Truck, Bosch, LG Energy Solution, Magna, BorgWarner, Michelin and ZF clear a bar but no page of theirs called an address the headquarters yet.

## Round 2 (2027-01-01, wave 66)

Two agents. 17 automakers and motorcycle and EV makers (BYD, Hyundai, Kia, Honda, Suzuki, Mazda, Mitsubishi Motors, Isuzu, Maruti Suzuki, Mahindra & Mahindra, Rivian, Bajaj Auto, TVS Motor, Hero MotoCorp, Yamaha Motor, Ather Energy and Dongfeng), and 31 suppliers, tyre makers, battery makers and truck and machinery makers: Bosch, Aisin, BorgWarner, Magna, Lear, Allison Transmission, JTEKT, Koito, Stanley Electric, Sumitomo Riko, TS Tech, Toyoda Gosei, Exedy, Niterra, Bharat Forge, Minth, Uno Minda, Bridgestone, Michelin, Pirelli, Yokohama Rubber, Sumitomo Rubber, LG Energy Solution, Daimler Truck, Traton, CNH, Komatsu, Kubota, Isuzu, Ashok Leyland and Deere. Makers with military lines got HQ and office pins only. Held: Sandvik (segment not confirmed), Sumitomo Electric, Toyota Industries, Knorr-Bremse, Weichai and Forvia Hella. Panasonic, Cummins, Hitachi Construction Machinery, Epiroc, Motherson, Hyundai Mobis and Iveco refused us.

## Round 3 (2027-01-01, wave 67)

One agent. Volvo Cars, Autoliv, Zoomlion, Avis Budget Group, Tokai Rika, AGCO (with its regional HQs and main plants), Scania (HQ only: it makes defence trucks), Gentex, Hankook Tire, Liebherr and MRF, plus 12 offices for Exedy. Held: Gotion (its site stopped answering after its home page), MAN Truck & Bus, Caterpillar, Sumitomo Electric, Aptiv, Eicher, CLAAS and Ford Otosan. XCMG bars us in robots.txt; JCB, Localiza and QuantumScape refused us.

## Round 4 (2027-01-01, wave 68)

Offices only: Komatsu +9 (offices; its plants are left out because it has a defence line) and Bridgestone +9 (regional head offices, technology centres and tyre plants; no proving grounds).

## Round 5 (2027-01-01, wave 69)

Two agents. 38 more firms, mostly Japanese and German suppliers with a dated headcount: Sumitomo Wiring Systems, Mahle, Škoda Auto, Hino Motors and Kawasaki Motors, NSK, Mitsuba, Toyota Auto Body, KYB, Daihatsu, GS Yuasa, Hyundai Transys, Toyo Tire, JATCO, Eberspächer, Bajaj Mobility (KTM), Iseki, Sany Heavy Industry, Verkor and others. 301 offices and plants for 14 firms we held: Honda +47, Kubota +44, Stanley Electric, Toyoda Gosei and Yokohama Rubber +25 each, Tokai Rika and TS Tech +24 each, Koito +21, Mazda +17. Held: Toyota Boshoku (no HQ statement), NTN and Nifco (automotive share not confirmed), Piolax, Huf and Ichikoh (undated or rounded headcounts) and Slate Auto (funding total only on Wikipedia). Kion, Jungheinrich and Terex went to the industrial dataset. ZF, Tata Motors, Oshkosh and Yanmar refused us.

## Round 6 (2027-01-01, wave 70)

One agent, plus a shared offices agent. 36 more firms: Audi, JLR, Gestamp, Linamar, CIE Automotive, NHK Spring, MANN+HUMMEL, Mabuchi Motor, Apollo Tyres, Advics, Nippon Seiki, Grammer, CLAAS, Toyota Motor Kyushu and others. 152 offices and plants for 13 firms we held: Mahle +50, Vuteq +15, Kasai Kogyo +14, Ahresty and Aoyama Seisakusho +12 each. Logisnext and Manitou went to the industrial dataset and BRP is a consumer lead. Toyoda Iron Works refused us.

## Round 7 (2027-01-01, wave 73)

One agent, no new firms: careers links and missing facts. 112 firms now have a careers link taken from their own homepage, and 12 an open-role count (a job board's, or the total the firm's own results page prints). Products, founders, founding years or headcounts for 78 firms. Toyota, Honda, Hyundai and Kia link no careers page in their homepage's HTML. BYD and JTEKT refused us.
