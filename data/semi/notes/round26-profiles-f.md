# profiles_semi_f, wave 30 - notes

Started 08:06 UTC against a 08:22 deadline. Began with the TASK's named rows (Jih Lin ... ASICLAND), then rows 166-200 of targets.tsv.

## Method
- scripts/q.py (pattern hits + menu links or a text slice), scripts/u.py (unique model-name regex matches + context),
  scripts/wk.py (en.wikipedia /wiki/ infobox reader, 3 s between requests, stops after two 429s). All fetches go through tools/t.py (robots-aware).
- Records written by scripts/w1-w4.py as each batch finished. No raw pages were saved; dl/ holds only t.py's robots.txt cache.
- Wikipedia: 10 /wiki/ requests, no 429s.

## Sources and reliability (all own sites unless noted; read 2026-12-20)
- leraintech.com/production/: model list (JYS13002UE20 ... JYS15002CE00). Good.
- axell.co.jp/en/business/semiconductor.html + /en/company/outline/: AG6R, AG903, AG901, Rapic6; AXIP from the history table. Good.
- ramtech.co.kr/m11.php: 설립일 2001년 10월 25일, 임직원수 88명 (matches ours); m21.php product table. Good.
- jihlin.com.tw: product menu of lead frames by package; 成立於西元2000年 (matches ours). Good.
- generalplus.com: homepage product menus (GPM32F9010RLQ, GPM32FD8006D, GPMQ8112A, GPMQ9019B, GPCE2064A). Good.
- sic.co.th/history/: 'Founded by Mr. Manop Dhamsirianunt'. Good.
- obducat.com product portfolio: EITRE, SINDRE. Good.
- lotvacuum.com/business/semiconductor.php: XD/HD/DD Series. Good.

## Borderline calls for a human
- Silicon Craft: the same page also says 'Established in 2002 by Silicon Valley veterans' (plural) but names only Manop Dhamsirianunt as founder; I set him alone, without 'and others'.
- Jih Lin products are lead-frame package families (TO-3P/TO-247 etc.) rather than brand names; taken from its product menu.
- Ram Technology products (Al Stripper, Cu Stripper, BOE) are chemical product names from its own table; near-generic.
- Mimasu: own history says 'December 1963 Mimasu Industrial Sales Co., Ltd. is founded'; ours says 1969. Not changed.
- Holtek: en.wikipedia /wiki/Holtek infobox says Founded 1983; ours says 1998. Not changed (holtek.com blocked by an Incapsula challenge).
- AXELL: AXIP is middleware, included as a named product line from its history.

## Blocked / dead ends (don't repeat)
- robots.txt denies: orientalsemi.com, pixelworks.com.
- Empty or near-empty bodies: ajinextek.com (http/https), dongjin.com, eugenetech.co.kr, techwing.co.kr, telechips.com; tck.co.kr no answer.
- holtek.com: Incapsula challenge. asmedia.com.tw/product: 403. egistec.com/en/: 404.
- en.wikipedia 404: Egis_Technology, Eugene_Technology, QuickLogic, Obducat.
- Infoboxes without founders: Faraday_Technology, ASMedia_Technology, Valens_Semiconductor, Telechips, Pixelworks (Pixelworks lead names Allen Alley as co-founder; founders already set in ours).

## Not reached
- AblePrint (no website), KOSES, ISTE, Foxsemicon, Hana Materials, BCnC, DI Corporation, ENF Technology, Haechitech/Iron Device/Fine Semitech products (script-rendered), NEMStek, Pro2000, Sonix, UNISEM, and all targets.tsv rows after ~200.
- Founders for TESEC, AXELL, ASICLAND, Ram Technology (history names only the first CEO), Grand Process Technology.

## Outcome (stopped ~08:15 UTC)
- review.jsonl: 8 records (check.py semi: 0 issues): products for LeRain, AXELL, Ram Technology, Jih Lin, Generalplus, Obducat, LOT Vacuum; founded for Ram Technology (2001); founders for Silicon Craft Technology.
- rejected.tsv: 22 data rows (some rows group several firms).
- rejected.tsv: firms checked and left out, with reasons.
