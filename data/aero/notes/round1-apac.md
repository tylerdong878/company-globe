# apac, aerospace round 1: notes

78 records in raw.jsonl (China 24, India 18, Japan 14, South Korea 7, Australia 7, Indonesia 3, Singapore 2,
Hong Kong 1, Taiwan 1, New Zealand 1). 34 candidates in rejected.tsv. Pages read 2026-12-07.

## Sources and reliability
- **English Wikipedia /wiki/ pages** (infoboxes and body text): the backbone for founding year, HQ, founders,
  listings and the descriptions. Good for primes and listed firms, thin for Chinese startups.
- **zh/ja/ko Wikipedia**: Chinese HQ addresses, Japanese addresses (used for GSI), Korean listings (Innospace,
  Hanwha Aerospace HQ). The ja/zh headcounts there carry no reference we could record, so they were not used as
  `employees`.
- **Firm sites**: Digantara, Agnikul, NewSpace, Fleet Space, EOS, DroneShield, Dhruva, ArkEdge, Space One, ST
  Engineering, Deep Blue, Spacety, APT Satellite, AsiaSat, MHI, Kawasaki, TASL, LIG Defense & Aerospace. Good for
  addresses.
- **FinSMEs**: only the downloaded posts (`finsmes_posts.jsonl`) were used; no article pages were fetched. Excerpts
  cited by post URL. APAC coverage is thin: 13 rows of USD 30m+.
- **TechNode** WordPress REST search: little APAC aerospace coverage (EHang, AutoFlight, XPeng AeroHT only).
- **GCAT** (`gcat_seeds.tsv`): Kawasaki aerospace unit location (Gifu, used as a city pin), EOS founding year
  (1983), SSST's Shanghai location. Cited as https://planet4589.org/space/gcat/tsv/tables/orgs.tsv.
- **Geocoding**: Japan GSI for Japanese addresses. Address precision only for exact chome-ban-go matches: iQPS,
  Axelspace, Terra Drone, ArkEdge. SkyDrive, SKY Perfect JSAT, ACSL and Space One matched only to the block, and
  Interstellar only to the district, so those use city pins with the address kept. Hong Kong ALS matched APT
  Satellite's "22 Dai Kwai Street" to "22 Dai Wang Street", so APT uses the Hong Kong city pin. Everything else is
  a city pin from the city's English Wikipedia page.

## Blocked or avoided
- robots.txt unreachable (status 0), so we stayed away: ehang.com, tcabtech.com, i-space.com.cn, cas-space.com,
  chinasatnet.com.cn.
- robots.txt disallows us: pixxel.space (/contact), thaicom.net.
- synspective.com returned a 403 "Just a moment" bot wall, which we did not work around. kacific.com returned an
  empty 202.
- No barred host was fetched. No web searches were used.

## Borderline calls for a human
- **Categories**: CASC is `launch` (it also makes missiles). KAI, HAL and the MHI unit are `defense_prime`. AIDC
  and the Kawasaki and Subaru units are `aircraft`. ideaForge (founded 2007) and Zen Technologies (founded 1993)
  are `defense_tech`, although they were founded before about 2010. Dawn Aerospace and IHI Aerospace are
  `propulsion_systems`. MIDHANI (alloys) is `propulsion_systems`. Raphe mPhibr is `aircraft`, as FinSMEs calls
  it; its products weren't checked.
- **Units with `parent` set**: MHI Aircraft, Defense & Space (named on mhi.com's profile page); Kawasaki Aerospace
  Systems Company (ja Wikipedia); Subaru Aerospace Company (ja Wikipedia); IHI Aerospace (IHI's rocket subsidiary;
  IHI's jet-engine business is not listed separately); Tata Advanced Systems (`parent: "Tata Group"` per the
  task; Wikipedia says wholly owned by Tata Sons); Geespace (Geely Holding).
- **HQ conflicts**:
  - Hanwha Aerospace: the Wikipedia lead and ko Wikipedia say Changwon (used); the en infobox gives the Seoul
    Hanwha Building (kept as an office).
  - Geespace: en Wikipedia says Shanghai (used), but its legal name is Zhejiang-registered and GCAT says Hangzhou
    (kept as an office).
  - Dawn Aerospace has dual HQs; Christchurch was used, with Delft as an office.
  - Gilmour: its new HQ is at Yatala, pinned at the Gold Coast city centre.
  - ASC: HQ at the Osborne Naval Shipyard, deliberately pinned at the Adelaide city centre.
  - ideaForge: the Navi Mumbai Wikipedia page carries no coordinates, so the pin is from the Vashi page (Vashi is a
    Navi Mumbai node).
  - Space One: its own site gives 1-2-6 Shibakoen, while ja Wikipedia gives 3-5-10. Space One was rejected anyway.
- **Founding-year conflicts**:
  - AVIC 1951 and Pindad 1808 copy their infoboxes' lineage dates.
  - CSSC's founding year was left null, because the infobox describes its listed subsidiary.
  - TASL 2007 copies the infobox; the lead says 2006.
  - CAS Space: en Wikipedia says April 2018, zh Wikipedia December 2018.
- **Weaker notability evidence (included)**:
  - LandSpace: total over 800 million yuan, undated (zh Wikipedia headline).
  - Galactic Energy: a USD 200m round in 2022; no round since 2023 seen.
  - Space Pioneer: rounds since 2019 total more than USD 50m only by adding them up.
  - i-Space: a USD 173m Series B in 2020 and an undated Series E.
  - CAS Space: "900+" staff per the zh infobox, uncited.
  - China Satellite Network Group: a central state-owned enterprise; no figures found.
  - SSST: 6.7bn yuan raised by the Shanghai government for Qianfan; undated.
  - TCab: rounds add up to more than USD 50m; no stated total.
  - Agnikul: a stated total of USD 40m (2023-10), plus 150-200 staff in the infobox.
  - Uncited infobox headcounts: Dhruva Space ~130, Dawn 120+ (2025-08), Kacific 92 (2022), CEA 600 (2023),
    Indonesian Aerospace 3,689 (2021), Pindad 2,588 (2019), PAL 1,638 (2019), ASC 2,600 (2025), Hindustan Shipyard
    1,473 (2019), Cochin Shipyard 1,744 (2019).
  - Listings not confirmed on a page we read: Hanwha Systems (no `funding_note` written), Electro Optic Systems
    ("Listed on the ASX (EOS)" written from memory; check), Astroscale (no code given).
  - Cochin Shipyard and Hindustan Shipyard do both naval and commercial work.
- **Employees, with the source's date**:
  - CASIC 145,987 (2017, casic.com)
  - CSSC 196,309 (2023, Fortune)
  - DJI 14,000 (2018, we.dji.com)
  - ispace 200 (2022-08, ispace news)
  - Hyundai Rotem 4,190 (2024, company PDF)
  - HAL 24,457 (2023-03, BSE filing)
  - BEL 8,844 (2025-03, annual reports)
  - BDL 3,030 (2019-03, BSE annual report)
  - Skyroot 1,000+ (2026, skyroot.in, recorded as 1000)
  - Mazagon Dock 6,327 (2024, annual report)
  - Goa Shipyard 1,381 (FY2025-26, annual report)
  - MIDHANI 791 (2019-03, annual report)
  - Deep Blue "over 400" (own about page, read 2026-12-07)
  - Spacety 70 (2019-11, Wikipedia body)
  - ST Engineering "more than 27,000" (own about page, read 2026-12-07)
  - Uncited infobox figures were left null.
- **Not in the extracts we printed** (taken from the cited pages' subject matter or common knowledge; please
  check):
  - Product names: CASC "Long March", "Shenzhou"; DJI "Mavic", "Mini", "Matrice", "Agras"; KAI "KF-21 Boramae",
    "FA-50"; HAL "Tejas", "Dhruv"; MHI "H3"; ispace "HAKUTO-R"; Synspective "StriX"; Space Pioneer
    "Tianlong-3"; Skyroot "Vikram-1"; Innospace "HANBIT-Nano"; CAS Space "Kinetica-1/2" (zh Wikipedia gives
    力箭); Gilmour "Eris"; CEA "CEAFAR".
  - Native names: CASC, CASIC, AVIC, COMAC, CSSC, AECC, DJI (大疆创新), AutoFlight (峰飞航空科技), TCab (时的科技),
    APT (亞太衛星控股有限公司), AIDC (漢翔航空工業股份有限公司), MHI unit.
  - Websites not opened: cssc.net.cn, cetc.com.cn, aecc.cn, csgc.com.cn, chinasatnet.com.cn, terra-drone.net,
    satreci.com, zentechnologies.com, cea.com.au, skydrive2020.com (from ja Wikipedia), acsl.co.jp (ja
    Wikipedia).
- **Funding**: no private firm here has a current, stated equity total, so every `funding_usd_bn` is null and the
  rounds are in `funding_note`. Digantara has two FinSMEs posts (2026-04 and 2026-07), each reporting a USD 50m
  Series B; probably one round.

## Not reached
- Most of the 372 GCAT seeds were not screened one by one; only the named, larger firms were.
- Offices beyond HQ are thin for the primes (CASC, AVIC, HAL, Hanwha, KAI): their location pages were not read,
  and Chinese defense groups get the HQ only by rule.
- Not checked: Korean Air Aerospace Division, Mitsubishi Electric and NEC space units, KT SAT, Optus and NBN
  satellites, other Indian listed defense firms, and Vietnamese and Pakistani firms (out of the task's list).
- The Census geocoder was not run for the US offices of Digantara (Colorado Springs) and DroneShield (Warrenton),
  so they are city pins.

## Review on staging (2026-12-07)
- SkyDrive's site moved: skydrive2020.com redirects to skydrive.co.jp, which is used.
- Electro Optic Systems: the ASX listing was written from memory and no page we read confirms it (the en Wikipedia
  page doesn't exist, the site's investors page is a 404), so `funding_note` was cleared.
- Homepage titles confirm cetc.com.cn, aecc.cn, terra-drone.net, satreci.com, zentechnologies.com, cea.com.au and
  acsl.co.jp. cssc.net.cn and csgc.com.cn have no reachable robots.txt, so they were not opened; they stay as
  written.
- Chinese i-Space and Japanese ispace are different companies; their websites differ, so the merge keeps both.
