# wv52 offices_tech_c notes

Started 12:43 UTC with a 13:00 UTC deadline, so this run is short.

## Written
- Playtech (+15): own locations pages (www.playtech.com/locations/ plus 15 per-country pages). Each country page names
  its office city; Romania ("Romania Office") and Israel ("Israel Office") pages name no city, so they are left out.

## Barred hosts among targets.tsv (t.barred true; never contacted)
Quanta Computer, Wistron, LY Corporation, Transsion, Hexagon AB, Dahua Technology, Revolut, Flink, Check Point, Swiggy,
Coolblue, Capcom, Arista Networks, Inspur, Akamai, Autodesk, Futu, Nykaa, Roper Technologies, CoinDCX, Getir, Kalshi,
Zepto. Also barred when reached via redirects/links: metacareers.com (Meta), careers.envestnet.com (Envestnet).

## Sources and how reliable they were
- Playtech's own location pages: good. The index lists 18 countries; each per-country page names its office cities and
  the subsidiary running it (Videobet/Quickspin in Stockholm, Playtech Live in Riga, PTS UA Services in Kyiv, Rarestone and
  Reelweb in Sydney, Eyecon in Brisbane, Generation Web in Wollongong, Quickspin Malta in St Julian's). Pages show image
  upload paths dated 2023-2026. Pins: ../known_pins.tsv city centres; Tartu and Latsia from English Wikipedia (one
  request each).
- Contact pages of Unity, Edenred, Software AG, Constellation, Cars24, Zerodha, Udaan, Animoca: nothing new to add
  (see rejected.tsv).
- Homepage link scans (TOTVS, Nuvemshop, Creditas, Groww, Dream Sports, CloudWalk, Zepz, DiDi, Kaspi.kz) found no
  office/location page links; not followed further.

## For a human to check
- Playtech: the locations index says "Playtech, headquartered in the UK"; we hold Douglas, Isle of Man as HQ. Not
  changed; a human may want to review the HQ city.
- Playtech's 15-site cap left out sites its own pages list: live studios in Atlantic City NJ, Bensalem PA and Southfield
  MI; Generation Web in Wollongong; Eyecon in Brisbane; Quickspin Malta in St Julian's; Gibraltar (country tile only).
  The Germany page also names Malmo, Nicosia and Ipswich staff locations for the sports-betting unit (not used).
- Animoca Brands' Australian address (Princes Hill, VIC) looks residential; left out.

## Blocked or refused
- ifs.com answered HTTP 429 on the first request (refusal memory marked it; not contacted again).
- Robots-barred: careers.paychex.com (Paychex careers), acer.com (/us-en/about).

## Not reached
- Annual-report office lists on investor sites (Meituan, ASUS, Lufax, Kuaishou, Bilibili, Kakao, Garmin, Paychex,
  Hundsun, East Money, Kanzhun): not read, no time (run began 12:43 UTC).
- Not tried at all: Huawei, KE Holdings, OPPO, Shein, M3, Amadeus (refused a prior wave with a 1 KB page), Eternal,
  PagBank, Nexon, Naver, Hithink, Giant Network, Full Truck Alliance, PDD, Physics Wallah, Qihoo 360, Toss, Bitso,
  Polymarket, OpenSea, Deel, Consensys, BharatPe, CRED, ShareChat, VerSe, Mobile Premier League, Loft, Ualá, Sorare,
  Bilt, Chainguard, JumpCloud, Webflow (several of these were checked by wave 51's board scan; see its notes).
- Stopped new requests at 12:50 UTC to finish before the deadline. Scratch scripts and page texts are in work/.
