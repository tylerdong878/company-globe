# Quant firm dataset — schema

Raw research lives in `data/raw/<segment>.jsonl`: **one firm per line**, each line a complete JSON object.
Segments are produced independently and later merged/deduplicated into `data/quant_firms.json`.

## Inclusion criteria

Include a firm if its **core business** is one of:

| `category`            | What it covers                                                                                 |
|-----------------------|------------------------------------------------------------------------------------------------|
| `quant_hedge_fund`    | Systematic / quantitative / stat-arb / ML-driven hedge funds                                   |
| `multi_strategy`      | Multi-manager / multi-strat platforms with significant quant or systematic businesses (Citadel, Millennium, Point72, Balyasny, ExodusPoint...) |
| `prop_trading`        | Proprietary trading, HFT, electronic market makers, options market makers                     |
| `cta`                 | CTAs, managed futures, systematic macro / trend following                                     |
| `quant_asset_manager` | Systematic / factor / quantitative long-only or institutional asset managers                   |
| `crypto_quant`        | Crypto market makers, crypto HFT/prop shops, crypto quant funds                               |

Exclude: banks and bank trading desks, retail brokers, exchanges, pure data/software vendors, purely discretionary funds,
family offices without a known quant trading business. Include only **currently active** firms (if a firm was acquired,
list it under the acquirer unless it still operates as a distinct brand).

Distinct, named quant divisions of large *non-bank* asset managers (e.g. BlackRock Systematic, PGIM Quantitative Solutions)
may be included with the tag `division`. Bank quant arms (e.g. Goldman Sachs QIS) are excluded.

Segments are assigned by **HQ location** (except `crypto`, which is global). A firm's foreign offices are listed in the
same record as its HQ — e.g. Optiver's Chicago office goes in Optiver's record in the Europe segment, not in a Chicago one.

## Line format

```json
{
  "name": "Jane Street",
  "aliases": ["Jane Street Capital", "Jane Street Group"],
  "native_name": null,
  "website": "https://www.janestreet.com",
  "category": "prop_trading",
  "tags": ["market_maker", "etf", "options", "fixed_income"],
  "founded": 2000,
  "hq_city": "New York",
  "hq_country": "United States",
  "description": "One or two sentences on what the firm does.",
  "aum_usd_bn": null,
  "employees": 3000,
  "offices": [
    {
      "city": "New York",
      "region": "NY",
      "country": "United States",
      "country_code": "US",
      "address": "250 Vesey St, New York, NY 10281",
      "lat": 40.7146,
      "lng": -74.0156,
      "precision": "address",
      "is_hq": true
    },
    {
      "city": "London",
      "region": null,
      "country": "United Kingdom",
      "country_code": "GB",
      "address": null,
      "lat": 51.5072,
      "lng": -0.1276,
      "precision": "city",
      "is_hq": false
    }
  ],
  "sources": ["https://www.janestreet.com/contact-us/"],
  "confidence": "high"
}
```

### Field rules

- `name`: the firm's common English name. `native_name`: name in local script if relevant (e.g. Chinese), else `null`.
- `website`: canonical homepage URL (used for dedup and logo lookup). `null` only if genuinely none exists.
- `tags` (free-form, lowercase snake_case), e.g. `hft`, `market_maker`, `options`, `etf`, `stat_arb`, `ml`, `fixed_income`,
  `commodities`, `fx`, `crypto`, `trend_following`, `factor`, `multi_manager`, `futures`.
- `aum_usd_bn` / `employees`: best recent estimate or `null`. Never guess wildly. Optional `aum_note` says what the
  figure is and how old it is, e.g. "Form ADV regulatory AUM (gross), 2026" or "AMAC band RMB 10-20bn, midpoint".
- `founders`: optional list of the people who founded the firm, as the firm or a sourced reference names them (not
  later executives). Divisions leave it out.
- `products`: optional list of up to five current flagship products or services, by the names the firm uses (for AI
  companies, apps and platforms; model families go in `notable_models`).
- `offices`: **every** known office worldwide (HQ plus all satellites, including small research/dev offices).
  - `country_code`: ISO 3166-1 alpha-2.
  - `lat` / `lng`: decimal degrees, 4 dp. Use the building's coordinates when the address is known (`precision: "address"`),
    otherwise the city centre (`precision: "city"`).
  - Exactly one office should have `is_hq: true`.
- `sources`: 1–4 URLs actually used (firm contact/careers/locations page preferred; also news, LinkedIn, regulator filings).
- `confidence`: `high` (verified on firm site or multiple sources), `medium` (one secondary source), `low` (unverified / inferred).

### Fields the merge adds

`scripts/merge_firms.py` writes these into `quant_firms.json`; research records don't set them.

- `id`: URL-safe slug of the name, unique.
- `aum_basis`: how `aum_usd_bn` was measured, read from `aum_note`: `regulatory` (SEC Form ADV regulatory AUM, gross),
  `band_floor` (bottom of an AMAC size band) or `reported`. `null` when there's no AUM.
- `short_name`: curated map label from `data/short_names.json`, only for names the app can't shorten well itself.
- `segments`: which raw files the record came from.

## Review records (`data/review/*.jsonl`)

Corrections to firms that already exist, applied after the merge (before `overrides.json`). One object per line:

- `{"name", "website", "action": "update", "set": {...}, "add_offices": [...], "remove_offices": [...], "set_coords": [...], "add_aliases": [...], "hq_city", "rename", "reason", "sources"}`
- `{"name", "website", "action": "drop", "reason", "sources"}`

A record matches a firm by exact name or alias, falling back to website. Allowed `set` keys: `website`, `aum_usd_bn`,
`aum_note`, `employees`, `founded`, `confidence`, `description`, `category`, `tags`, `native_name`, `founders`,
`products` (and the AI fields `funding_usd_bn`, `funding_note`, `parent`, `notable_models`). Offices in
`add_offices` are appended, or upgrade an existing office in the same city when they're more precise. They never
become the HQ; use `hq_city` to move it.

- `rename` gives the name a firm now trades under; the old name becomes an alias, so search still finds it. The
  firm's `id` follows the new name.
- `remove_offices` lists city names to drop. It skips the HQ unless the same record moves the HQ with `hq_city`.
  A city that is removed and re-added in one record is replaced, which is how to fix a non-HQ office's pin when the
  new one isn't more precise.
- `set_coords` overwrites `lat`, `lng` and optionally `address` / `precision` of an existing office, HQ included,
  matched by `city` + `country_code` (`scripts/check_addresses.py` finds candidates).

## Several sites in one city; office caps

An office may carry an optional `"site"`: a short neighbourhood, campus or building name such as `"Kendall Square"`
or `"Building 92"` (not the city's name; at most 60 characters). Offices are one per city, except that a firm may keep
two or more offices in one city when every one of them has a different `site` and a street-level pin
(`"precision": "address"`, the building's coordinates) more than about 150 m from the others. Anything else in one
city (no label, a city-centre pin, pins closer than 150 m) collapses into one office. In a new firm's record, list
each site as its own office. To add a second site in a city a firm already has, use one review record: a
`set_coords` entry that gives the existing office its `site`, street `address`, `lat`, `lng` and
`"precision": "address"`, and the new office in `add_offices` with its own `site` and street pin. A `set_coords`
entry with a `site` targets that site (or labels the city's unlabelled office); without one it targets the city's
first office. `remove_offices` still drops every office in the city. Offices besides the HQ are capped by employees:
15; 25 at 10,000 or more; 50 at 50,000 or more; 100 at 150,000 or more (staging trims extra adds and the checkers
flag them).
