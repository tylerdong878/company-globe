"""The datasets ("verticals") the pipeline builds. Scripts pick one with `--vertical <key>`; the default is quant.

Each vertical has its own raw/, review/, overrides.json and short_names.json under `dir`, its own merged firm file and
its own logo folder. The web app's matching config is web/src/vertical.ts.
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
             logos_dir=ROOT / v["logos"])
    return key, v
