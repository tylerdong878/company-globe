# ai_cov86, wave 59 (2026-12-31, 15:11 UTC start; stopped at about 15:23 on the coordinator's wrap-up call)

## Outcome
- raw.jsonl: 0 records (not created, so check_raw_ai.py had nothing to check). review.jsonl: none.
- rejected.tsv: 34 rows plus the header.
- Web searches: 3 of 3 used (Emotibot official host; CarrotAI's site; Zhejiang Lianxin's site).
- Every request went through tools/t.py. No new refusals (refused_hosts.txt was not written). No robots answer
  (stayed away): www.myemotibot.com, myemotibot.com, www.huizhihuyuai.com, huizhihuyuai.com, www.gnomic.cn.
  conway.tech's robots.txt bars us. dl/ holds only t.py's robots files; t.pdf_text deletes its PDF itself. No
  background processes.
- Scripts in scripts/ (paths point at this folder; g.py copied from wave 58 with the path changed): a16c.py (a16z
  portfolio JSON fields per name), idx2.py/idx3.py (Index Ventures JSON-LD list and company pages), kh.py (Khosla
  descriptions to names), scr3.py (name/domain screen against known_*.tsv and all rejected files), ch.py/chpdf2.py
  (Companies House filing list and accounts PDF via the checked S3 redirect).

## What I found
- Wenge AI (中科闻歌, YAYI) is already in known_ai.tsv: done.
- a16z open names: Conway (robots bar), Cotool (no figures), Datanomik (fintech), Morta Security (acquired by Palo
  Alto Networks), Probook ($40M total per Fortune 2026-06-23: below bar), Specter (no figures), Talaria (acquired by
  Google), Variadic ($4M seed), Command Zero (no figures; HQ Austin), plus Inductive Bio ($25M A), Doxel, Kaizen.
- Index Ventures' current list (JSON-LD on indexventures.com/companies/, 335 names) re-screened: no open AI-native
  firm met the bar; 13 checked names are out of scope, Hoop/Beside/Tactic show no figures.
- Khosla's current portfolio: every AI name maps to a firm already listed or rejected.
- Air Street's current portfolio: only Avartha ($7M) and Alta Ares were still open.
- Companies House: Limbic Limited (11093861, inc. 2017-12-04) files scanned accounts with no text layer, so no
  headcount could be read (pdftotext only; no OCR).

## Borderline calls for a human
- Zhejiang Lianxin Digital (连信数字): own site www.lx-tech.com (a JS app; its aboutUs chunk) gives one address,
  Hangzhou Binjiang, labelled only 地址, so it does not meet the wave 57 HQ rule. Epoch credits 洞见人和 (2024-04).
  Some press ties it to Quzhou, so the HQ city is itself uncertain.
- Doxel: doxel.ai/company states "$57 million Funding raised", but I found no 2023+ round; Menlo Park address on
  /contact is not called an HQ.
- Alta Ares (Paris, air defence, "€50M Series A"): probably an aero lead, not AI. Check whether the wave 51
  interceptor rule applies.
- Emotibot: still no own-site page readable (two more hosts gave no robots answer).

## Not reached
- Shanghai Xingzhi (Aha), Shanghai Lingyi (Baigong), Zhixin Shuchuang (Phoenix), Suzhou Jueqing: each still needs a
  search for its own site (no search budget left).
- General Catalyst's current portfolio page (only the old wave 15 extract was screened, not refetched).
- Limbic: its headcount would need a text-layer accounts filing or another source.
