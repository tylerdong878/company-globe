# Company Globe web app

One map of the quant-firm dataset (`../data/quant_firms.json`) that runs from a 3D globe down to street level, plus a
list of every firm and a tier list. Tabs at the top switch between the three views.

```
cd web
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in web/dist/
```

- **Map** (`src/MapView.tsx`, MapLibre globe projection with free OpenFreeMap tiles):
  - **Bubbles.** Offices are grouped into bubbles whose ring shows the category mix: `clusterProperties` counts per
    category, and the donut images are drawn on demand by `setMissingStyleImageResolver`. Click a bubble to zoom in.
  - **Labels.** At region zoom, single offices get firm-name labels. From city zoom, offices in the same building share
    one marker. The most prominent firms get a logo chip with a short name, then a logo-only bubble where a chip won't
    fit, and the rest stay dots. The layout is in `layoutMarkers`.
  - **Hollow dots** are offices where only the city is known.
  - **Selecting a firm** dims everything else and draws great-circle lines from its HQ, with the office cities
    labelled. A firm whose offices circle the world can't be seen at once on a globe, so it switches to the flat world
    map (mercator) with bowed lines; closing it or moving elsewhere brings the globe back.
  - **Bubbles claim their space**, so the base map's place names move out from under them instead of being cut off.
  - **Hovering a firm in the list** rings its street-level marker and darkens the rest.
  - **Show** in the panel filters the map and list by tier: ranked firms, any tier on one board, one board's tier
    ("Global tier S") or firms not ranked. It is the same filter as the List's tier menu: set it on either page and
    the other shows it (`tier=` in the link, on both pages). Boards stay apart because they measure different things; the China board ranks size. The
    locate button (bottom right) frames the area around you, so "Global tier S near me" is two clicks.
  - **Filters** in the panel unfolds the List's place, size, founded, listing and careers menus and "Hiring interns or
    grads" (`src/Facets.tsx`). They thin the bubbles and the panel's list, and they are the same filters as the
    List's: set one on either page and the other shows it. Each option counts the firms it would show with the other
    filters in force (categories, tier and the other menus). Their chips stay in view while the menus are folded;
    "Clear all" clears them with the tier menu and the category chips. When nothing matches, the panel says so and
    offers "Clear filters".
- **Panel** (`src/App.tsx`):
  - Search covers firms and cities: grouped results, the matched text highlighted, suggestions on focus, and `/` to
    jump to it. It also finds a firm by a product, model or founder ("ChatGPT" → OpenAI, "Jensen" → Nvidia) and says
    which one matched. It forgives the usual slips: spacing and dots ("deshaw", "janestreet"), initials ("hrt", "ctc"), and
    one typo in a longer name ("citidel"), which only fills in when the exact matches run short. Results rank exact
    name and alias matches first, then names that start with the query, then word starts, then the rest, each group
    by prominence (`src/match.ts`, shared with the List's name box).
  - Category chips start with none selected (everything shown) and narrow as you pick.
  - The list covers firms in the visible part of the map only, not the area under the panel or behind the globe.
    It has a "World › country › city" trail and a sort menu; the figure column is labelled (AUM, Offices, Founded).
  - AUM shows its basis: "gross" for SEC regulatory AUM, "≥" for a China size-band floor, with an explanation on the
    firm card.
  - Firm details (`src/FirmDetail.tsx`) open in the same panel. The browser's Back button closes them.
  - **The firm card** leads with what the firm is: the description, its strategy tags (click one to list every firm
    with it), its products, model families and founders where known, the key figures (a listed AI company shows
    "Public company" rather than a funding total, with the funding note printed below), then its tier with the evidence, hiring, recruiting, offices and **similar firms**
    (`src/similar.ts`: same kind of firm, shared office cities and strategies, a nearby tier on the same board, a
    similar size). The header shows the tier as a chip.
- **Phones:** the panel becomes a bottom sheet you can drag between three heights.
- **Logo poster** (`src/CityMap.tsx`): when zoomed into a city, a button under the breadcrumb (floating at the bottom
  on phones) opens a poster-style map with firm chips around the edges and leader lines to street-level offices. The
  layout is in `src/labelLayout.ts`; labels are ordered around the pins' own middle so lines rarely cross, and the
  framing ignores stray suburban pins. Offices that only have a city-level location go in the "Exact address unknown"
  strip rather than pointing at a made-up spot.
- **List** (`src/Directory.tsx`): every firm in one table.
  - Filters: name or tag ("options", "hft"), the category chips (shared with the map), and "any office in" or
    "headquartered in" a region (North America, Latin America & Caribbean, Europe, Middle East & Africa,
    Asia-Pacific; `src/regions.ts`), country or city. Once a place is chosen, "+ Or another place…" adds more: a
    firm with an office (or its HQ) in any of them counts, and each place gets its own chip ("Office in London, GB",
    "or office in New York, US"). Choosing "Anywhere" clears them all.
  - A second row filters by **size** (headcount bands, or "Staff not known"), **founded** (2020 or later, 2010 or
    later, a decade, before 1990), **listed or not** and **careers** (hiring now, has a careers page, has a students
    page). Each option, the place menus' too, shows how many firms it would show given the search and every other
    filter in force (so "1,000+ staff (12)" means twelve rows if you pick it). Whether a company is listed is known only where
    its figure is funding raised, so the quant firms drop out when that filter is set (its tooltip says so).
  - **Search ranking:** with a search in the default order, the best matches come first (exact name or alias, then
    names that start with it, then word starts, then the rest; `src/match.ts`) and the count line says "best match
    first"; a column sort you pick keeps its own order. Letters run together only count inside a name for queries of
    five or more ("ionq" finds IonQ, not "Duration Quantitative"). A row found by an alias, product, model or founder
    says which ("product ChatGPT"). Enter in the box opens the first row.
  - Every filter in force shows as a chip under the categories; click one to remove it. "Clear all" clears the
    search, every filter and the category chips. When nothing matches, the list says so and offers the same chips
    and a "Clear all filters" button.
  - **Links keep the filters:** the hash holds the List's search, filters, sort and view, and the category chips
    (`#v=list&in=r:eu&staff=1000-&founded=2010-&careers=open&cat=cta`), so a filtered list survives a reload and can
    be shared. `founded` and `staff` take any range (`founded=2015-2018`, `staff=-49`); several places repeat `in`
    (`#v=list&in=k:London|GB&in=k:New York|US`). The place, size, founded, listing and careers filters are shared
    with the map panel, so a map link keeps them too (`#in=r:eu&staff=1000-`).
  - Click a column to sort it; blanks always go last. The Sort menu (desktop and phones) also has orders without a
    column: fewest staff first, early-career roles and number of countries; a column clicked into reverse shows
    there as, say, "Founded (lowest first)". A firm's card opens on the right, with "Show on the map".
  - **Grad pay** and **Intern** columns: graduate pay (Quantt's total-pay range, else the base posted in job ads,
    marked `total` or `base`) and intern pay per hour (posted in US job ads, else reported by eFinancialCareers). They sort by the number `scripts/build_tiers.py`
    stores beside each pay line (`usd`); the CSV has them too.
  - "Download CSV" saves the filtered rows, named after the dataset (`file` in `src/vertical.ts`: `quant-firms.csv`,
    `companies.csv` for All). On phones the table becomes a compact list with a sort menu, long names
    take two lines, and the place, tier, size, founded, listing, careers and view controls fold behind a Filters
    button (its badge counts the active ones, several places as one; the chips of filters in force stay in view).
  - A tier filter (ranked only, any tier or one tier on a board, or not ranked), shared with the map's Show menu
    (`src/TierOptions.tsx`; App keeps it, as `tier=` in the hash on both pages).
  - **Recruiting calendar** (`src/Calendar.tsx`): the same filtered firms, laid out by the month their internship
    applications opened (Summer 2027 or 2026 cycle, from public trackers), best tier first within a month.
- **Tier list** (`src/TierList.tsx`): firms as employers, in tiers of logo tiles, on Global, Europe, India,
  Australia and China boards. Every source's weight and the reason for it are listed under the tiers.
  - It is built by `scripts/build_tiers.py` from the public sources in `data/tiers/`; see `data/tiers/README.md`.
  - Hovering a tile shows a card: tier, how stable the placement is, the top placements, pay. Clicking opens the firm
    card, which lists every placement, pay, size and awards, and the firm's tier on the other boards.
  - Dashed tiles are borderline: they stay in their tier in under 60% of 300 resampled refits.
  - "Show" switches to any single source's own tiers, drawn with our logos; names we don't list appear as text.
  - Tiers use one neutral ramp (brightest is top) because hue already means category.
- **Careers** (`src/careers.ts`, `data/careers.json`): Careers and Students buttons on the firm card, a "Hiring" line
  with open roles (the firm's job board or Kadoa's open quant jobs data, MIT licence), an Open roles column and a
  "Hiring interns or grads" filter in the list. The Open roles count (or "Careers" where there's no count) links
  straight to the firm's careers page in a new tab.
- **Shortlist** (`src/saved.ts`): star firms on their card, in the list or on the tier list; the list's "Saved"
  filter shows them, and Download CSV exports them. It is kept in this browser's storage only.
  - A saved firm's card has a status picker (Interested, Applied, Interviewing, Offer, Closed), so the shortlist
    doubles as an application tracker. The status shows as a pill in the list, as a row in Compare and as
    `your_status` in the CSV. Unsaving a firm clears it.
- **Compare** (`src/Compare.tsx`): "Compare saved" in the list puts up to six saved firms side by side: tier and its
  stability, pay (posted graduate base, graduate total pay, intern pay), net trading revenue, open roles, footprint.
- The map panel's list shows each firm's tier as a small badge after its name.
- **Data:** the app fetches `data/quant_firms.json` as built by `scripts/merge_firms.py`. Rebuild that file and reload;
  there's nothing to copy.
- **Logos:** `python scripts/fetch_logos.py` downloads one icon per firm into `public/logos/`, with an `index.json`
  manifest. It tries the site's web-app manifest and icon links, then DuckDuckGo's icon service. Google's favicon
  service isn't used, because google.com's robots.txt disallows `/s2` for every bot; the 207 icons taken from it
  earlier were dropped in round 14 and refetched from firms' own sites where possible. It only
  fetches firms that are missing; `--retry-small` also retries icons under 48 px (never replacing one with a smaller
  one), and `--refresh` refetches all. Blank (fully transparent) icons are rejected, and white icons are marked
  `tone: light` so the app puts them on a dark tile; `--retone` re-checks the saved ones. Icons that belong to a
  platform rather than the firm (GoDaddy and Wix placeholders, Vercel, WordPress, LinkedIn, Google's default) are
  rejected by their fingerprints in `scripts/generic_icons.json`; 32 such logos were removed in round 11. Firms with no usable icon
  (no website, blank, or under 32 px) show their initials.
- **Tab titles** follow the page and the open firm ("Optiver · List · Company Globe"). `index.html` carries share
  metadata and `public/og.png`, a preview image of the globe.
- **Links:** the URL hash keeps the view, the selected firm, the camera and the category chips, e.g.
  `#firm=man-group&at=51.513,-0.090,12.00`, `#v=tiers&firm=jane-street` or `#cat=cta,crypto_quant`; on the map and
  the List, also the shared filters and the tier filter (`tier=`), and on the List its own search, sort and view (above). A link pasted into
  an open tab applies its filters.
- **Loading:** `src/main.tsx` is a small entry that starts fetching the firm data straight away and loads the app
  (`src/start.tsx`) alongside it, instead of fetching the data only after the app's code has run. MapLibre (with
  `src/MapView.tsx`, about 1.1 MB of the 1.4 MB of code) is its own chunk: the entry requests it at once when the first
  page is the map, while a List or tier-list link shows its rows without it and fetches it in the background 1.5 s
  after the data is in; the map mounts the first time it is opened (`src/camera.ts` holds the home camera so the app
  doesn't need MapLibre to start).
  The Tier list and Compare code load when first opened (the tier list's is fetched in the background 1.5 s after
  the map is up, or at once for a tier-list link). The build writes the data files without their whitespace (`minifyJsonAssets` in `vite.config.ts`).
  Add `?debug` to expose the map as `window.__map`.

Category colours are fixed and checked with a palette validator on the dark background. Multi-strat uses violet
because green was too close to Quant AM's aqua. Six hues can't all be told apart under every colour-vision deficiency,
so every view also shows the category name and colour never carries it alone.

## Verticals

The app opens on **all companies**: quant firms, AI companies, aerospace and defense companies, semiconductor
companies, quantum technology companies and tech and software companies on one map and in one list.
`?vertical=quant`, `?vertical=ai`, `?vertical=aero`, `?vertical=semi`, `?vertical=quantum` and `?vertical=tech` show one dataset alone, with its own category
colours. The switcher beside the brand reloads the page on another view.

- **Filtering the combined view:** the category chips come in one row per dataset. Each row starts with a button
  ("Quant", "AI", "Aero", "Semis", "Quantum", "Tech") that adds or removes that whole dataset, so any mix can be shown:
  click Quant, then AI, for quant firms and AI companies together. The first click from "everything" shows only
  that dataset; removing the last one shows everything again. Single category chips still add or remove one
  category, and the mix is kept in the link (`#cat=`).
- **Colour:** thirty category colours can't be told apart, so in the combined view pins and cluster rings show
  the dataset (blue for quant, orange for AI, mint for aerospace, lavender for semiconductors, yellow for quantum, green for tech),
  and each category keeps its text label. Mint, lavender, yellow and green are off the categorical palette: its aqua is too
  close to blue for tritanopes, and its violet too close to blue for protanopes. Across all six, the closest pair
  stays 9.2 OKLab units (×100) apart under every simulated colour-vision deficiency (yellow and lavender, tritanopia)
  and 15.7 with normal vision (yellow and mint); green's own closest are 10.2 (protanopia, against yellow) and 10.1
  (deuteranopia, against orange).
- **Companies in two datasets** (11 are in both AI and aerospace, the AI chip companies are also in
  semiconductors, and Multiverse Computing is in both AI and quantum): the combined view shows one entry. Copies match
  on website host, or on name when neither website contradicts it (so VAST, the data company, and Vast, the space
  station builder, stay apart). A unit never merges into its parent, though they may share a host (Microsoft
  Research, in AI, and Microsoft, in tech, are both at microsoft.com). The entry keeps the first dataset's id, takes its look and figures from the copy that
  isn't AI (a defense company that uses AI reads as defense, and Nvidia reads as a chip designer), fills gaps from the other copy, and lists both
  datasets' offices, categories and sources. Either dataset's button and chips find it, and `#firm=` links with
  either copy's id open it. Saving it writes both datasets' shortlists, under each copy's id.
- **Money:** each firm shows its own figure, AUM for quant firms and funding raised for the other datasets.
  The list's column is "AUM / funding", and the CSV has both sets of columns plus `sector`.
- **Tier list:** quant firms only, so its chips show only the quant row.
- **Similar firms** stay within the firm's own dataset.
- **`src/vertical.ts`** holds each view's:
  - label and categories, with their colours
  - firm file and logo folder (`public/logos/`, `public/logos-ai/`, `public/logos-aero/`, `public/logos-semi/`,
    `public/logos-quantum/`, `public/logos-tech/`); the combined view loads all six (`parts`)
  - money figure: AUM for quant, funding raised for the others
  - tier list and careers data, if it has them; only quant has a tier list, so the other views have no Tier list tab
    or pay columns
- **The pipeline's matching config** is `scripts/verticals.py`. Firm ids are unique across datasets: a firm whose id
  a dataset earlier in `VERTICALS` (quant, then AI, aerospace, semiconductors, quantum, tech) already has gets a suffix, and the earlier
  dataset's merge reports a new collision.
- **Shortlists and statuses** are kept per dataset (`cg-saved`, `cg-ai-saved`, `cg-aero-saved`, `cg-semi-saved`,
  `cg-quantum-saved`, `cg-tech-saved`). The combined view
  reads all of them and writes each firm back to its own dataset's list, so every view shows the same shortlist.

## Accessibility

The map, list, tier list and firm card (desktop and phone) pass axe-core's checks with no violations (checked
2026-12-02), as do the List with filters set, its empty state and its phone Filters panel (2026-12-13), and the map
panel with its Filters menus open and several places chosen (2026-12-14). The new
filter menus are native selects with text labels, and a set filter is named in a chip, never shown by colour alone.
The map and its overlays sit in a `main` landmark, search is an ARIA combobox, and the live region
announces how many firms are in view.
