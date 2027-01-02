"""The datasets ("verticals") the pipeline builds. Scripts pick one with `--vertical <key>`; the default is quant.

Each vertical has its own raw/, review/, overrides.json and short_names.json under `dir`, its own merged firm file and
its own logo folder. The web app's matching config is web/src/vertical.ts.

A new vertical also starts with `<key>_count.json` ({"firms": 0}) next to its firm file. merge_firms.py keeps it up to
date, and the web app leaves out any dataset whose count file says 0, so an empty dataset shows nowhere until its
first firms are merged. The older verticals have no count file and are always shown.
"""
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

VERTICALS = {
    "quant": {
        "dir": "data",
        "firms": "quant_firms.json",
        "offices_csv": "quant_offices.csv",
        "logos": "web/public/logos",
        "categories": ["quant_hedge_fund", "multi_strategy", "prop_trading", "cta", "quant_asset_manager", "crypto_quant"],
    },
    "ai": {
        "dir": "data/ai",
        "firms": "ai_firms.json",
        "offices_csv": "ai_offices.csv",
        "logos": "web/public/logos-ai",
        "categories": ["frontier_lab", "model_builder", "applied_ai", "ai_infra", "ai_hardware", "embodied_ai"],
    },
    "aero": {
        "dir": "data/aero",
        "firms": "aero_firms.json",
        "offices_csv": "aero_offices.csv",
        "logos": "web/public/logos-aero",
        "categories": ["launch", "spacecraft", "aircraft", "defense_prime", "defense_tech", "propulsion_systems"],
    },
    "semi": {
        "dir": "data/semi",
        "firms": "semi_firms.json",
        "offices_csv": "semi_offices.csv",
        "logos": "web/public/logos-semi",
        "categories": ["fabless", "idm", "foundry_osat", "equipment", "eda_ip", "materials"],
    },
    "quantum": {
        "dir": "data/quantum",
        "firms": "quantum_firms.json",
        "offices_csv": "quantum_offices.csv",
        "logos": "web/public/logos-quantum",
        "categories": ["superconducting", "atoms_ions", "photonic_spin", "software", "sensing_networking", "enabling_tech"],
    },
    "tech": {
        "dir": "data/tech",
        "firms": "tech_firms.json",
        "offices_csv": "tech_offices.csv",
        "logos": "web/public/logos-tech",
        "categories": ["big_tech", "enterprise_software", "consumer_internet", "fintech", "dev_cloud", "security"],
    },
    "bio": {
        "dir": "data/bio",
        "firms": "bio_firms.json",
        "offices_csv": "bio_offices.csv",
        "logos": "web/public/logos-bio",
        "categories": ["big_pharma", "biotech", "generics_specialty", "cdmo_cro", "tools_dx", "techbio"],
    },
    "finance": {
        "dir": "data/finance",
        "firms": "finance_firms.json",
        "offices_csv": "finance_offices.csv",
        "logos": "web/public/logos-finance",
        "categories": ["investment_bank", "universal_bank", "asset_manager", "private_capital", "hedge_fund", "market_infra"],
    },
    "consulting": {
        "dir": "data/consulting",
        "firms": "consulting_firms.json",
        "offices_csv": "consulting_offices.csv",
        "logos": "web/public/logos-consulting",
        "categories": ["strategy", "audit_advisory", "tech_consulting", "economic_litigation", "engineering_design", "hr_actuarial"],
    },
    "auto": {
        "dir": "data/auto",
        "firms": "auto_firms.json",
        "offices_csv": "auto_offices.csv",
        "logos": "web/public/logos-auto",
        "categories": ["automaker", "ev_maker", "supplier", "battery", "truck_offhighway", "autonomy_mobility"],
    },
    "energy": {
        "dir": "data/energy",
        "firms": "energy_firms.json",
        "offices_csv": "energy_offices.csv",
        "logos": "web/public/logos-energy",
        "categories": ["oil_gas", "utility_power", "renewables", "nuclear_fusion", "grid_storage", "climate_tech"],
    },
    "medtech": {
        "dir": "data/medtech",
        "firms": "medtech_firms.json",
        "offices_csv": "medtech_offices.csv",
        "logos": "web/public/logos-medtech",
        "categories": ["device_major", "cardio_surgical", "diagnostics_imaging", "digital_health", "hospital_supplies",
                       "wearables_neuro"],
    },
    "consumer": {
        "dir": "data/consumer",
        "firms": "consumer_firms.json",
        "offices_csv": "consumer_offices.csv",
        "logos": "web/public/logos-consumer",
        "categories": ["food_drink", "personal_care", "fashion_luxury", "retail", "restaurants_hospitality", "leisure_home"],
    },
    "industrial": {
        "dir": "data/industrial",
        "firms": "industrial_firms.json",
        "offices_csv": "industrial_offices.csv",
        "logos": "web/public/logos-industrial",
        "categories": ["machinery_automation", "chemicals_materials", "metals_mining", "construction_building",
                       "logistics_transport", "conglomerate"],
    },
    "media": {
        "dir": "data/media",
        "firms": "media_firms.json",
        "offices_csv": "media_offices.csv",
        "logos": "web/public/logos-media",
        "categories": ["telecom_operator", "telecom_infra", "broadcast_studios", "publishing_information",
                       "music_live_sports", "advertising_marketing"],
    },
}


def pick(argv: list[str] | None = None) -> tuple[str, dict]:
    """The vertical named by `--vertical <key>` (or `--vertical=<key>`) in argv, with its paths resolved."""
    argv = sys.argv if argv is None else argv
    key = "quant"
    for i, a in enumerate(argv):
        if a == "--vertical" and i + 1 < len(argv):
            key = argv[i + 1]
        elif a.startswith("--vertical="):
            key = a.split("=", 1)[1]
    if key not in VERTICALS:
        sys.exit(f"unknown vertical {key!r}; choose from {', '.join(VERTICALS)}")
    v = dict(VERTICALS[key])
    d = ROOT / v["dir"]
    v.update(key=key, data=d, raw=d / "raw", review=d / "review", overrides=d / "overrides.json",
             short_names=d / "short_names.json", firms_path=d / v["firms"], offices_path=d / v["offices_csv"],
             count_path=d / f"{key}_count.json", logos_dir=ROOT / v["logos"])
    return key, v
