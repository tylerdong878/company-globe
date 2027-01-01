# Wave 9b: offices for tech firms held at HQ only (tech_offices_new)

Checked 2026-12-15. Stopped early on the coordinator's request. Output: `review.jsonl` (12 update records, 100
`add_offices`; `python ../check.py review.jsonl tech`: 0 issues), `rejected.tsv`. Scripts in `work/` (probe.py,
scan.py, pages.py, pages2.py, build.py + dec.py); probe results in `out/`, page text in `out/pages/`, Wikipedia pins in
`out/wikicoords.json`. No background processes started.

## Sources
- Workday location facets (`t.workday`), tenants named for the firm: Motorola Solutions (869 postings), F5 (264),
  SS&C (402), Broadridge (301), Trimble (177), Ciena (171), SailPoint (105), Manhattan Associates (39). Remote/field/
  offsite facets left out; ranked by posting count; 15-site cap because `employees` is null for all of them.
- Own pages: Bentley contact page (Europe HQ Dublin, APAC HQ Singapore), Bending Spoons careers (London, Madrid,
  Warsaw), Nexthink careers (Madrid, Bengaluru hubs), DraftKings careers blog titles (new Dublin office, Raleigh).
- Pins: city centres from the repo's datasets or the city's English Wikipedia page. No geocoder.

## Borderline calls for a human
- Motorola: "Penang" pinned to the repo's Penang point; Salt Lake City facet is a factory (hardware maker, allowed).
- Ciena: Baltimore (19) left out as the Hanover HQ area; "Quebec" (8) and Thai sites (Pathum Thani, Pattaya) left out.
- Broadridge: Edgewood NY (90 postings, its largest site) left out: no reliable Wikipedia pin (the "Edgewood, New
  York" page gave upstate coordinates). Manila filed as Manila with "6805 Ayala Ave" (in Makati) as address.
- F5 "Dublin" read as Ireland (Ireland facet 11). DraftKings evidence is blog-post titles only.
- Raleigh pin (35.854, -78.762) is the repo's existing value.

## Leads not used (pages already read, no pins fetched before the stop)
- Procore careers homepage lists offices: Austin, Heredia (CR), San Francisco, Tampa, Toronto, Cairo, Dubai, Dublin,
  London, Stavanger, Bengaluru, Pune, Sydney.
- Allegro jobs page: offices Poznań, Warsaw, Prague, Kraków, Wrocław, Gdańsk (warehouses/depots listed separately).
- Klarna careers has /international/careers/our-locations/; Visma has /contact/locations.

## Blocked or empty
See rejected.tsv: many Workday tenant guesses answered 422; netapp.com, akamai.com, supermicro.com, deliveryhero.com
answered 403; 3ds.com contact page 503; Zebra's locations list loads by script.
