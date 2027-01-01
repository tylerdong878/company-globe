# hqaddr_aero, wave 22: notes

Method: `work/crawl.py` fetched each target firm's homepage through `tools/t.py` (robots.txt obeyed per host) plus up to
four same-host contact/imprint/legal/about/locations pages linked from it, and kept only short address-like extracts
(JSON-LD `address`, `<address>` tags, lines matching street patterns) in `work/crawl.jsonl`; no raw pages kept.
Addresses were then picked by hand from those extracts and geocoded only with the allowed official geocoders.

## Sensitive firms skipped (never-pin rule)
CSSC, SpaceX (Starbase launch site), Goa Shipyard, Hindustan Shipyard, PAL Indonesia (naval yards), CBC (ammunition
plant), Roketsan, Pivdenmash (missile/rocket plants), Rafael: no fetch, no address recorded (see rejected.tsv).

## Results (cut short: deadline moved to 11:35 UTC)
- review_aero.jsonl: 5 US HQs with street addresses from the firms' own contact pages, geocoded with the US Census
  one-line geocoder (SRC Inc., Carpenter Technology, Insitu, Unusual Machines, Van's Aircraft).
- Different HQ city on the firm's own page (not moved, for a human): Amazon Leo (410 Terry Avenue North, Seattle, from
  leo.amazon.com legal pages; this is Amazon's legal address), CHAOS Industries (12831 Weber Way, Hawthorne, CA 90250,
  chaosinc.com/privacy-policy), Havoc AI (56 Broad St STE 14130, Boston, MA 02109, havocai.com/privacy-policy), Wing
  (3400 Hillview Avenue, Palo Alto, CA 94304, wing.com/terms-global).
- Unusual Machines: the Orlando address is on its sales-inquiries contact page; its IR page also lists New York and
  Palm Beach Gardens offices. Check that Orlando is the HQ.
- Blocked or empty: Blue Origin (429), Iridium and HawkEye 360 (403), Intuitive Machines (302 loop); many Webflow/JS
  sites (Relativity, Anduril, Saronic, Castelion, Boom, Skyryse, Albedo...) showed no address in static HTML.
  Honeywell Aerospace's JSON-LD holds an "[INSERT: ...]" placeholder, no real address.
- Not reached: the non-US extracts in work/crawl.jsonl (126 firms crawled) were never reviewed; the firms with no
  website in targets.tsv were not tried. A next round can start from work/crawl.jsonl without refetching.
