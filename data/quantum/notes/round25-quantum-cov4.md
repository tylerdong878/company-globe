# Quantum coverage, wave 31 (quantum_cov4): notes

Started 08:27 UTC, deadline 08:46 UTC. All fetches through tools/t.py (robots-checked); scripts in scripts/ (f.py keyword
extractor, n.py name counter). No raw page downloads kept (dl/ holds only t.py's robots cache).

## Sources
- eu.36kr.com (36Kr English): allowed us; good for Chinese rounds, but most articles give only "hundreds of millions of
  yuan" with no exact amount, total or headcount. Read: 3954561144683657 (Zhongwei Daxin), 4019481090838661 (Taiyi,
  already held), 3946560900185480 (MatriQ, held), 3867790191695105 (June 2026 "big month"), 3726874411989385 (Q1 2026
  overview), 3780309339542535 (top-10 valuations), 3996716314677382, 3805641110511367, 4084553221630343, 3940103536491910.
- Own sites: miraex.com, qc.design, xairos.com, qubitcore.jp, falqonsystems.com (via q-bird.com), iceberg-quantum.com,
  conductorquantum.com. Robots-denied: aquantum.co.jp (A*Quantum), neqxt.com, casca.cn. aleaquantum.com is a parked domain.
- Web searches used: 4 of 4 (Logic Bit, Fuxi Quantum, Qubitcore funding, Logic Bit Series A).

## Decisions (no record qualified)
- Zhongwei Daxin, Logic Bit: rejected under the same project call as Youzheng Quantum (vague "hundreds of millions of
  yuan" funding is not enough). For a human: Logic Bit is named among China's top-10 quantum firms by valuation (36Kr,
  3780309339542535, April 2026 IT Juzi data) and 36Kr says in-year financing "exceeded 300 million RMB" (about US$42M)
  before a later Series A of "hundreds of millions"; if a source ever states a total above US$50M or 50+ staff, it
  qualifies. Zhongwei Daxin (founded 2017, Series B Aug 2026, cryo-CMOS control chips "Shushan" series) is similar.
- Fuxi Quantum: angel rounds only, no amounts. Qubitcore: seed JPY 1.53bn (~US$9.6M), below the bar.
- Q*Bird is now Falqon Systems (Delft); "30+" specialists, below 50.
- Miraex is now "a SEALSQ company" (footer); SEALSQ was rejected before.
- Huayi Quantum (Beijing trapped-ion, Duan Luming) and Guoce Quantum (CQMTEK, Huzhou) appear in the 36Kr top-10
  valuation article but were rejected in earlier waves; not re-checked. A human may want Huayi re-checked for a 2025-26
  round, since 36Kr ranks it in China's top 10 by valuation.

## Not reached / leads
- Chinese names in the 36Kr Q1 2026 overview with no amounts read: Jiuzhang Quantum (USTC photonic), Arc Quantum
  (quantum EDA/control software), Zhengze Quantum (Tsinghua photonic), Qike Quantum (ion trap + communication, Beijing),
  Zhongchuangwei Quantum (QKD networks, Beijing), Ocean Quantum, Guosheng Quantum, Micro Era (Hefei).
- Zhongke Kuyuan (Wuhan neutral atom, Hanyuan 2): no website or figure found; rejected for now, a lead if a figure turns up.
- Unchecked small names: Ephos, QuantLR, QC82, Quantum Exponential, Quantum Transistors, Bra-Ket, Quantopticon.

## Results
- raw.jsonl: 0 records (checker: {'records': 0}, 0 issues).
- rejected.tsv: 19 rows.
