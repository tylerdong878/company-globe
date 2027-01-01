# wv64 tech_offices_multi NOTES (run 21:15-21:23 UTC, 2026-12-31)

## Done (review.jsonl, 5 records, 16 offices, check.py: 0 issues)
- Microsoft (+4): Cambridge US (One Memorial Drive, Census street pin), Cambridge GB two sites (Station Road, 21 Station Road CB1 2FB; Cambridge Science Park, 198 Cambridge Science Park CB4 0AB; postcodes.io pins, about 4.8 km apart), Montreal CA (city pin). Source: Microsoft Research lab pages (reliable, addresses printed on page).
- IBM (+3): Malibu US (3011 Malibu Canyon Rd, Census street pin), Gurugram IN, Petah Tikva IL (city pins). Source: research.ibm.com lab pages (reliable).
- Samsung Electronics (+6, two records): fabs Hwaseong, Pyeongtaek, Yongin (Giheung) from semiconductor.samsung.com manufacturing-sites page; R&D institutes Herzliya IL, Amman JO, Kyiv UA from research.samsung.com.
- Nokia (+3): Bell Labs Cambridge GB, Bengaluru IN, Stuttgart DE from nokia.com/bell-labs/about/locations/.

## Borderline calls for a human
- IBM Malibu: research.ibm.com lists a Malibu lab at 3011 Malibu Canyon Rd, which is also HRL Laboratories' address (HRL is co-owned by Boeing and GM). IBM's own page lists it, so added; a human may want to confirm it is an IBM site and not a partner's.
- IBM Petah Tikva: the Israel lab page gives it as the "Mailing address c/o IBM Israel" (Ofer East Tech Park). It is IBM Israel's own office, not an agent's, so added.
- IBM New Delhi IN (already held) may be the old site of IBM Research India; the lab page now names Bengaluru and Gurgaon only. Not removed.
- Samsung fabs (Giheung/Hwaseong/Pyeongtaek) belong to the DS division, which the semi dataset also holds as "Samsung Electronics Device Solutions". The tech record already holds the Austin and Taylor fabs, so added for consistency. Check this is still the policy.
- Samsung Moscow (R&D Institute Russia, AI Center Moscow) is listed on research.samsung.com; held back (status in Russia not checked).

## Blocked or refused
- New refusals (403, 2026-12-31): sony.com, ericsson.com. Don't contact them again.
- labs.oracle.com: robots.txt gave no answer, so we stay away. The oracle.com global contacts page lists only phone numbers. Oracle got nothing.
- Barred hosts (not contacted): huawei.com, quantatw.com, wistron.com, luxshare-ict.com, alibabagroup.com, metacareers.com.
- myworkdayjobs.com is refused for the whole wave, so no Workday facets were used.

## Not reached
KE Holdings, Constellation Software, Foxconn, JD.com, Flex, Jabil, Mercado Libre, ByteDance, Tencent, Meituan, Coupang, Salesforce (redirect chain from /company/ gave no locations page), ZTE, LG Electronics (no locations link on lg.com/global home), Lenovo, Xiaomi.
Leads: research.samsung.com/aicenter_* pages; Samsung Research America (Mountain View) is held. MSR AI for Science says it has sites in UK, NL and DE but gives no cities. IBM research lab pages for Ireland, Silicon Valley, Albany and Zurich were not read (those cities are held).
