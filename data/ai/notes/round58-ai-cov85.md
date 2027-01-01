# ai_cov85, wave 58 (2026-12-30, 06:40 UTC start; stopped early at 06:48 on the coordinator's wrap-up call)

## Outcome
- raw.jsonl: 0 records (not created, so check_raw_ai.py had nothing to check). review.jsonl: none.
- rejected.tsv: 16 rows plus the header.
- Web searches: 3 of 3 used (迪智伟奥/DIGIVIO: nothing; 竹简智能 Zhuhai-13B: showed "Zhujian" is 竹间智能/Emotibot;
  上海数珩信息科技: firm facts but no website).
- Every request went through tools/t.py. New refusal this wave: iyiou.com (HTTP 202; now in refused_hosts.txt).
  No robots answer (stayed away): www.emotibot.com, emotibot.com, www.emotibot.cn, xiaoyuzhineng.com,
  www.xiaoyuzhineng.com, www.payue.com, m.jfdaily.com, blog.moontak.com, www.digivio.com, www.digivio.cn,
  www.commandzero.io. dl/ holds only t.py's robots files; no page bodies were saved. No background processes.
- Scripts in scripts/ (paths point at this folder): peek.py, mid.py, w1.py (copied from wave 57, path changed),
  g.py (fetch and grep), ep.py (Epoch CSV links for named orgs), scr.py (screens Epoch orgs against known_*.tsv
  and all prior rejected names).

## What I found
- Epoch's all_ai_models.csv `Link` column gives a source for most of the small Chinese firms. Most point to news
  pages or archive copies (archives barred), not the firms' sites. Two point to sites: Xiaoyu (xiaoyuzhineng.com)
  and Shuchi (payue.com). Neither gave a robots answer.
- Zhujian Intelligence = 竹间智能 (Emotibot). Not in known_ai.tsv. It is a sizeable Shanghai conversational-AI firm
  and would likely qualify (Epoch credits Zhuhai-13B, 2023-12). None of its hosts gave a robots answer.
- Chengdu Tasi = 成都它思科技, a Tsinghua speech-lab spin-out incubated in Chengdu Hi-tech Zone (stdaily.com, 2025-02-22).
  Its sites are tasi.ai (refused in wave 57) and tasiai.cn (script shell).
- Shanghai Shuheng = 上海数珩信息科技股份有限公司 (数珩科技). pedaily.cn (2024-10) says founded 2017, HQ Shanghai,
  enterprise marketing AI. Hengwei Technology (恒为科技, 603496) agreed in 2026 to take 51% (m.tech.china.com,
  2026-08-02). No website found.
- Wuxi Sixiang's Jinshi model serves FMCG, retail and e-commerce firms (m.thepaper.cn, 2025-01-15). No website found.
- Troy Information Technology is 创意信息技术, a listed Chengdu IT firm: rejected by name as an established software firm.
- The Epoch source for Beijing Zhijing Yunchuang is a tianyushuke.com page (天娱数科, a listed digital-marketing
  firm), now 404. It may be that firm's subsidiary.

## Borderline calls for a human
- Emotibot (竹间智能): it probably qualifies, but we had no robots answer from its sites. A human could check whether
  another official host serves it.
- Troy Information Technology: I rejected it by name without fetching, matching its English name to 创意信息技术.
- Shanghai Shuheng: now 51% owned by Hengwei Technology, so even with a site found it may belong under the acquirer
  unless it still runs as a distinct brand.

## Wave 15 task list
- Every lead is already in known_*.tsv or prior rejected files: Netic, Monaco, Enter, EloElo, Letta, Ello, Undermind,
  Scite, Handshake AI, and the Air Street names wave 28 had not probed. Of the AI-looking a16z names after
  "Inductive Bio", only these were open: Deeptune (rejected: joining Mercor, July 2026), Command Zero (no robots
  answer), Conway, Cotool, Datanomik, Morta Security, Probook, Specter, Talaria, Variadic (not reached; likely seed stage).

## Not reached
- Epoch re-screen (scripts/scr.py, all 2023+ models) left one unlisted AI-native lead: Yayi (Wenge), i.e. 中科闻歌
  (Wenge Technology, Beijing). Epoch credits it with 5 YAYI models, the latest YAYI-Ultra (2025-02). I had not yet
  checked it against the lists by Chinese name or found its site when told to wrap up. Other unlisted orgs from the
  screen are out of scope (fintechs CreditEase and Du Xiaoman, biotechs, telcos, research bodies, communities,
  NIO, Hisense, Bloomberg, NCSOFT, LINE, TAL; MTS is Russian).
- The remaining small Chinese Epoch firms (CarrotAI/Jiangsu Huizhi, Zhixin Shuchuang, Zhejiang Lianxin, Shanghai
  Xingzhi, Shanghai Lingyi, Suzhou Jueqing): each still needs a search for its own site.
- The open a16z names listed above.
