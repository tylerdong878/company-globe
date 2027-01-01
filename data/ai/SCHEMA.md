# AI labs and AI-native companies: schema

Raw research lives in `data/ai/raw/<segment>.jsonl`, **one firm per line**, each line a complete JSON object.
`python scripts/merge_firms.py --vertical ai` merges and deduplicates the segments into `data/ai/ai_firms.json`.
Review records (`data/ai/review/*.jsonl`) and `data/ai/overrides.json` work exactly as in the quant dataset
(`data/SCHEMA.md`).

## Inclusion criteria

A firm is in scope if its **core product is AI it builds itself**, or infrastructure built specifically for AI:

| `category` | What it covers |
|---|---|
| `frontier_lab` | Trains general-purpose large models (language or multimodal) in-house: OpenAI, Anthropic, Google DeepMind, Mistral, DeepSeek. |
| `model_builder` | Trains specialised models of its own: image, video, audio, speech, code, science and biology models (Midjourney, ElevenLabs, Black Forest Labs, Isomorphic Labs). |
| `applied_ai` | AI-native applications, where the product is the AI and wouldn't exist without it: coding agents, AI search, legal and medical AI, AI customer support (Cursor, Perplexity, Harvey, Abridge, Sierra). |
| `ai_infra` | Infrastructure and tooling built for AI: GPU clouds and inference platforms, training data and labelling, model hubs, evals, vector databases, agent frameworks (CoreWeave, Together AI, Scale AI, Hugging Face). |
| `ai_hardware` | AI accelerators and AI systems: chips, photonics and servers made for AI workloads (Nvidia, Cerebras, Groq, Etched, Tenstorrent). |
| `embodied_ai` | Robots and autonomous vehicles driven by learned models (Figure, Physical Intelligence, Wayve, Waymo). |

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is credited with a model released since 2023 in Epoch AI's model database (`epoch.ai/data`).
2. It has 50 or more employees, as stated by the firm, a company register or its YC profile.
3. Solid news reports it raised at least USD 50m in total, with at least one round since 2023.
4. It is a distinct, named AI lab of a large company (see divisions below).

**Exclude:**
- universities, academic labs and government research institutes
- IT services and consultancies that sell "AI services"
- established software companies that added AI features (a CRM with an assistant)
- VC funds and accelerators
- general data-centre landlords and hardware resellers
- crypto "AI" tokens
- firms with no product or public release yet, unless they meet criterion 3

Include only **currently active** firms. List an acquired firm under its acquirer, unless it still operates as a
distinct brand.

**Divisions:** big diversified companies are included only through their distinct, named AI labs or units, tagged
`division` with `parent` set. Examples: Google DeepMind (`parent: "Alphabet"`), Meta Superintelligence Labs, Microsoft
AI, Amazon AGI, Apple's foundation-models team, ByteDance Seed, Alibaba's Qwen team (Tongyi Lab), Tencent Hunyuan.
List only the division's own offices, not every office of the parent. A company whose main business is AI, such as
Nvidia, is listed whole, not as a division.

**Segments** are assigned by HQ, except `labs`, which covers frontier labs and big-company AI divisions outside China
wherever they are. A firm's foreign offices go in the same record as its HQ.

## Line format

```json
{
  "name": "Anthropic",
  "aliases": ["Anthropic PBC"],
  "native_name": null,
  "website": "https://www.anthropic.com",
  "category": "frontier_lab",
  "tags": ["llm", "safety_research", "api", "agents"],
  "founded": 2021,
  "hq_city": "San Francisco",
  "hq_country": "United States",
  "description": "One or two sentences on what the firm builds.",
  "parent": null,
  "funding_usd_bn": null,
  "funding_note": null,
  "employees": null,
  "notable_models": ["Claude"],
  "offices": [
    {
      "city": "San Francisco", "region": "CA", "country": "United States", "country_code": "US",
      "address": null, "lat": 37.7749, "lng": -122.4194,
      "precision": "city", "is_hq": true
    }
  ],
  "sources": ["https://www.anthropic.com/company"],
  "confidence": "high"
}
```

This shows the shape only. The values aren't checked facts, and the office is a city-level pin; every real record
must come from its own sources.

### Field rules

All fields are as in `data/SCHEMA.md`, except:

- **No AUM.** Don't use `aum_usd_bn` or `aum_note`.
- `funding_usd_bn` / `funding_note`: total equity funding raised, in USD billions, as solid news or the firm reports
  it, with the date in the note ("Total raised per TechCrunch, 2026-05"). Use `null` for public companies, divisions,
  or when unknown. Never estimate.
- `parent`: the owning company for divisions and subsidiaries, else `null`.
- `notable_models`: up to five model or product-family names the firm releases (from Epoch or the firm), else `[]`.
- `founders` / `products`: as in `data/SCHEMA.md`. Products are what customers use (ChatGPT, Claude Code, Cursor);
  model families stay in `notable_models`.
- `employees`: as stated by the firm, a register, its YC profile, or a Wikipedia infobox figure that cites a dated
  source (record that source's URL, not just Wikipedia's). Put the date in `sources` or `reason`. Job-board posting
  counts are not headcount.
- `offices`: every office the firm lists. Its job boards' location lists are good evidence, but a remote-only posting
  isn't an office.
- `tags`: lowercase snake_case, for example:
  - models and data: `llm`, `multimodal`, `open_weights`, `image_generation`, `video_generation`, `speech`, `music`,
    `code`, `biology`, `drug_discovery`, `data_labelling`
  - products and platforms: `agents`, `search`, `legal`, `healthcare`, `customer_support`, `enterprise`, `consumer`,
    `inference`, `gpu_cloud`, `training`, `devtools`, `evals`, `vector_db`
  - hardware, robotics and organisation: `chips`, `photonics`, `humanoid`, `autonomous_driving`, `safety_research`,
    `nonprofit`, `division`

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
