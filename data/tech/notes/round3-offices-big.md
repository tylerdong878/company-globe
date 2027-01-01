# Wave 9: more offices for the biggest tech companies (tech_offices_big)

**Output:** `review.jsonl` (10 update records, 86 `add_offices`; `python ../check.py review.jsonl tech` reports 0 issues),
`rejected.tsv`, scripts in `work/` (`f1.py` fetches, `orc.py` Oracle postings, `b.py` builds the review file).

## Scope choice
`targets.tsv` overlaps heavily with the two sibling agents (`tech_offices_world` and `tech_offices_us` list the same
HQ-only firms: JD.com, Huawei, SAP, Ericsson, Xiaomi, Infor, Arista, Dell, Meta and others). To avoid duplicate
`add_offices` for the same firm, I worked only on the firms that appear in my list alone, biggest gaps first:
Amazon, Cisco, Google, HPE, HP Inc., Samsung Electronics, Oracle, Logitech, Sony Group, Intuit. A human merging wave 9 should
expect no overlap from me on the HQ-only firms.

## Sources (all read 2026-12-15)
- **Google:** its own office list, https://about.google/company-info/locations/ (street addresses copied into `address`).
  Picked engineering hubs we lacked: Tokyo, Sydney, Paris, Tel Aviv, Haifa, Warsaw, Hyderabad, Singapore, Kitchener.
- **Amazon:** amazon.jobs `search.json` city facet (10,000 hits). Took the nine highest-count cities we lacked, skipping
  towns that look like data-centre or fulfilment sites.
- **Workday location facets** via `t.workday`: Cisco (1,467 postings), HP Inc. (868), HPE (1,711), Samsung (`sec`
  tenant, 592; addresses come from the facet labels), Logitech (175), Sony Global (131). Two or more on-site postings per
  city; highest counts first; capped at 25 sites (Logitech at 15).
- **Oracle:** the Oracle Cloud recruiting API (site CX_45001), primary locations of the 1,400 newest requisitions.
  oracle.com/corporate/contact/global.html lists phone numbers only.
- **Intuit:** the city filter on https://jobs.intuit.com/search-jobs (618 jobs). Added Charlotte (44), Oakland (43,
  Credit Karma's base) and Frisco (25). Many state capitals show exactly 7 postings each, which looks like one
  multi-location government-relations posting, so those (and Boston, Denver, Chicago at 7-8) were left out.
- **Coordinates:** city centres. Cities already in the round-8 cache (`prior-tools/citycoords.json`, from English
  Wikipedia) reused; new ones read from English Wikipedia `/wiki/` pages (`wgCoordinates`), stored in
  `work/coords_new.json`. No geocoding of the street addresses.

## Borderline calls for a human
- **Puerto Rico:** HPE's San Juan and Aguadilla are coded `country: Puerto Rico`, `country_code: PR`.
- **Cisco Tokyo:** the facet says "Minato, Japan"; filed as Tokyo with "Minato, Tokyo" in `address`.
- **Cisco RTP:** filed as city "Research Triangle Park" (NC), matching the existing round-8 cache key.
- **HP Tlaquepaque:** filed as "Tlaquepaque" (Jalisco), the facet's spelling; Wikipedia page "Tlaquepaque".
- **Oracle Sydney:** postings say North Ryde; filed as Sydney with "North Ryde, NSW" in `address`.
- **Samsung:** Taylor and Austin (TX) are chip fabs, Newberry (SC) and Beni Suef (Egypt) factories; the schema
  allows factories for hardware makers. Samsung's `sec` board is its Americas/global Workday tenant; the postings
  name Samsung units.
- **Amazon Redmond and Dublin:** large posting counts; Redmond includes Project Kuiper roles, Dublin may include some
  data-centre roles, though Amazon has corporate offices in both.
- **Intuit Charlotte and Frisco:** sizeable posting clusters, but I found no Intuit page naming them as offices;
  a human may confirm.
- **Oracle data-centre towns** (Abilene, Port Washington, Saline, Anthony and others) were left out; see rejected.tsv.

## Blocked or not reached
- Wikipedia returned 429 on a few city pages; retried after a pause and all resolved.
- Not reached: Apple (jobs.apple.com is JavaScript), Alibaba, LG Electronics (lg.com page 404), Nokia
  (Workday guess returned 422), Sony R&D locations pages (403), Rakuten (board too small), Epic, Nubank (Greenhouse empty), Lenovo (24 sites already).
