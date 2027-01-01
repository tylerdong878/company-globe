# Quantum fill, wave 22 (quantum_fill4): notes

Started 11:26 UTC; the coordinator moved the deadline to 11:35 UTC, so this was a short run. 0 web searches, about 10 tool calls. Every fetch went through tools/t.py (robots-checked). Scripts in scripts/ (c1.py crawl, w1.py write). No background processes. Extracted page texts in dl/txt/ (text only, no raw HTML).

## Results
- review.jsonl: 3 records. Products: Quantum Art (Perspective), Qilimanjaro (SpeQtrum Cloud, QiliSDK, QiliOS). Founders: Quantum Brilliance (Mark Luo).
- rejected.tsv: 9 lines (gaps checked and not filled).

## Sources
- Firm sites, fetched 2026-12-19: reliable when they name something. ciqtek.com/about is a 404; turingq.com returned an empty body.

## Borderline calls for a human
- Quantum Brilliance: the about page also mentions "the CTO and Co-founder" (in Liz Bridge's bio) and lists Dr. Marcus Doherty as Chief Technology Officer, so Doherty is likely a co-founder too. I left him out because the page never names him as founder directly.
- Quantum Art: Perspective is named in a press release as the 1,000-qubit system under development, so it may not have shipped yet.
- Qilimanjaro: QiliSDK and QiliOS are software layers. SpeQtrum Cloud is its cloud service. Its hardware systems are not named on the pages I read.
- Headcounts: Diraq's about page says "Employees 150 +" and Quantum Art's team page says "90+ Team Members". These match the 150 and 90 we hold, so nothing changed.

## Not reached
- Founders: CIQTEK (try zh.wikipedia 国仪量子 or an about page linked from the Chinese homepage), TuringQ (try zh.wikipedia 图灵量子), 1QBit, Qilimanjaro (its company page loads "Leading the climb" dynamically; try es/ca Wikipedia).
- Headcounts for quantum firms missing `employees` (Companies House for UK firms such as Universal Quantum, Quantum Motion, Arqit): not started.
- Job-board probe (prior-tools wave17 j1.py): still not run.
