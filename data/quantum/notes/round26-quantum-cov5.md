# Quantum coverage, wave 32 (quantum_cov5): notes

Started 08:58 UTC, deadline 09:22 UTC. All fetches went through tools/t.py, which checks robots.txt first. Scripts are in
scripts/: f.py is the wave-31 keyword extractor, repointed to this folder; tqi3.py and tqi4.py pull funding-post titles
from The Quantum Insider's WordPress REST search; filt.py and filt2.py compare those titles with known_*.tsv and every
prior-rejected file; rej.py appends rejections. I kept no raw pages: the funding-tracker HTML was deleted after
parsing. Title/date/link extracts are in extracts/ (437 + 193 post titles).

## Sources and reliability
- eu.36kr.com (allowed): read 3726874411989385 (Q1 2026 overview), 3978313800285187, 3379383363576585 (Huayi Series A,
  2025-07-15), 3784400375553033 (TuringQ, which we hold), 3988267049155330 (Huguang/Arc Quantum) and 3927694656018308
  (this one is Youzheng Quantum, which is out). Reliable for round names; amounts are usually vague.
- thequantuminsider.com (allowed): the funding-tracker page shows the 25 latest rounds (to 17 Dec 2026). WordPress REST
  search for "raises", "secures" and "closes" covered posts from 2024-01 to 2026-12. This is a good bulk source for
  checking coverage.
- Web searches: 3 of 3 used (Qike/QUDOOR; Jiuzhang/Zhongchuangwei on Chinese news sites; recent quantum Series A/B rounds).
- No answer to robots.txt (status 0, so I stayed away): qudoor.com, qudoor.cn, qc82.com, qc82.io,
  quantumexponential.com and bra-ket.com.
- ephos.io serves a SiteGround captcha even for robots.txt. I did not work around it.
- quantumconsortium.org/members/ (QED-C) answered 200, but member names are rendered by script; none were extracted.

## Findings
- **Coverage looks saturated for funded firms.** Every company in TQI's 25 latest rounds with a round of US$20M or more
  is already held: ORCA, QphoX, Monarch Quantum, QuamCore, Quobly, Atom Computing, IQM, Nord Quantique, Quandela,
  Riverlane, Bluefors and planqc (barred). Beacon Photonics and QIZ Security were rejected before. The same holds for
  every TQI post title from 2024 to 2026 with a US$20M+ amount, including QBoson (held as Bose Quantum), Photonic Inc.,
  Horizon Quantum and Quantum Circuits.
- None of the Chinese leads from the 36Kr Q1 2026 overview qualified. Jiuzhang Quantum, Zhengze Quantum, Micro Era and
  Zhongchuangwei have no amount, total, headcount or website in any source reached. Huguang (Arc) Quantum raised over
  100 million yuan, about US$14M, which is below the bar.
- QuantLR is now HEQA Security (quantlr.com redirects to heqa-sec.com), and its site gives no qualifying figure.
- Qike Quantum was already rejected as "Qudoor (Guokaike Quantum)" before wave 25. I noticed this only after writing my
  row, which repeats the rejection and adds the 2021 angel round (50 million yuan).

- A second TQI REST pass ("series b", "series c" and "funding round", 2024 to 2026, 600 titles, in extracts/) found no
  unheld firm with a qualifying round. Liquid Instruments (US$50M Series C) was rejected before because quantum is not
  its main business. Qilimanjaro, Nord Quantique, Equal1 and Diraq are held.
- UK ProQure (TQI 2026-12-05) funds 11 firms with £140M. The article names Aegiq, Quantum Motion and ORCA. Quantum
  Motion and ORCA are held. Aegiq was rejected before, and its £/US$18.2M ProQure grant (TQI tracker, 2026-12-05) is a
  grant, not an equity round, so I did not re-check it.

## For a human
- Huayi Quantum (rejected before wave 25 on a US$14M seed): 36Kr (2025-07-15, eu.36kr.com/en/p/3379383363576585) reports
  a Series A of "hundreds of millions of yuan". It also gives expected 2025 revenue above 50 million yuan and a core team
  of "dozens of doctors and post-doctors". A web-search result also shows a Series A extension led by JIC Investment. No
  stated total or 50+ headcount, so it still fails under the vague-funding project call.
- Jiuzhang Quantum: 36Kr says a photonic firm founded by members of the Jiuzhang team raised a Pre-A in January 2026
  (Baidu Ventures, Hillhouse, Zhangjiang Haocheng), but does not name it. That may be a different company.

## Not reached
- Full QED-C, NQCC/NQTP, Quantum Delta NL and Q-NEXT member lists. QED-C's list is script-rendered, and the others were
  not tried.
- A Chinese-language search (九章量子 融资) for Jiuzhang Quantum's round, because the search budget was used up.

## Results
- raw.jsonl: 0 records (check_raw: {'records': 0}, 0 issues).
- rejected.tsv: 14 rows plus the header line.
