# hqaddr_aero2, wave 23: notes

Started 11:45 UTC with only about 10 minutes before the 11:55 deadline, so this round is short.

## Method
- Read the non-US extracts in `prior-tools/wave22-work/crawl.jsonl` (no refetch). Only 19 non-US firms there had any
  address-like extract; the rest had none in their static HTML.
- Geocoded with allowed geocoders only: France IGN Geoplateforme (data.geopf.fr/geocodage, housenumber match) and
  postcodes.io (full-postcode centroid). Both fetched through tools/t.py (robots.txt obeyed).
- Retried four contact pages (hispasat.com/en/contact, pldspace.com/en/contact, kepler.space/contact,
  bombardier.com/en/contact-us): all 200, none has a street address in static HTML (JS-rendered or no address).

## Results (review_aero.jsonl, 3 records, checker: 0 issues)
- Parrot: 174 quai de Jemmapes, 75010 Paris, precision address (IGN score 0.98).
- Uforce: 5 New Street Square, London EC4A 3TW, precision address (postcode centroid). For a human: the site calls this
  its "Registered address"; it may be a registered-office service address rather than the working office.
- Deutsche Aircraft: "Junkersstrasse 2" from its contact page, Oberpfaffenhofen city pin kept (no allowed German
  geocoder). The extract gives the street line without postcode or town; the town is our HQ city.

## Different HQ city on the firm's own page (not moved, for a human)
- Eutelsat: 32 boulevard Gallieni, 92130 Issy-les-Moulineaux (eutelsat.com JSON-LD); our HQ city is Paris.
- Exotrail: 3 Rue Galvani, 91300 Massy (exotrail.com/legal-notice); our HQ city is Palaiseau.
- Tata Advanced Systems: 28 Barakhamba Road, New Delhi (tataadvancedsystems.com/contact); our HQ city is Hyderabad.

## Skipped under the never-pin rule
- Heckler & Koch (firearms plant at the HQ address), Hellenic Aerospace Industry (Tanagra, beside an air base),
  Kawasaki Heavy Industries Aerospace Systems Company (Gifu works beside an air base; not fetched).
- TUSAŞ Engine Industries: several addresses, no HQ label; military engine plant; left for a human.

## Not reached
- The other ~100 non-US firms in crawl.jsonl had no address extract; they need JS-free legal/imprint pages or
  registers (Companies House for GB firms such as Agon, Kraken Technology, Cambridge Aerospace).
- MDA Space, Synspective, H55, Escribano, Cambridge Aerospace, Kraken Technology (no website in targets or not tried).
- The US retry of /contact and legal pages for sites that gave no address in wave 22 was not started.
- CHAOS Industries, Havoc AI, Wing and Amazon Leo skipped as instructed (pending a human HQ-city call).
