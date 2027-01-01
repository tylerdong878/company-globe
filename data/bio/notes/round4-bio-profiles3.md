# Wave 56, bio_profiles3: products and founders for biotech and pharma firms

## What happened
- The deadline passed before most of the work got done. At 23:20 UTC the session's clock read about 45 minutes to go.
  The next check read 01:30 UTC: the machine had stalled, likely suspended, while a tool call was running. I then
  stopped my Wikipedia sweep (PID 2370, the only process I started) and wrapped up.
- review.jsonl: 1 record (Bausch Health products). The checker reports 0 issues.
- rejected.tsv: 20 firms checked and left unchanged, with reasons.
- No web searches. Raw downloads deleted (dl/robots); no page HTML was saved.

## Method
- scripts/wiki2.py: English Wikipedia /wiki/ pages through tools/t.py get(), 3.2 s apart, no 429s. Order: the
  TASK-named groups, then other targets missing products, then targets missing founders. It saved parsed infobox
  fields, the lead and founding sentences to wiki.jsonl, one line per firm. It reached 69 firms, a little past Aspen
  Pharmacare, before I stopped it.
- scripts/pg.py and scripts/fg.py check single pages for registered-mark brands, product links and founding
  sentences. Both go through t.get, follow redirects only on the same site, and save nothing raw.

## Findings
- English Wikipedia infobox "Products" fields for the named big groups (Gedeon Richter, Krka, Lupin, Viatris,
  Elanco, Dr. Reddy's, Shimadzu, AstraZeneca, Bayer, Novartis) give only generic categories, not brands. This route
  is a dead end for big-group products.
- Hikma's infobox lists Amoclan, Prograf and Suprax. Prograf is an in-licensed Astellas brand, so I wrote nothing.
- Bausch Health: the products page of Salix Pharmaceuticals (Bausch Health's GI business) names marked brands.
  I wrote Xifaxan, Trulance, Relistor and Uceris. Check for a human: Xifaxan (rifaximin, from Alfasigma) and
  Relistor (from Progenics) are US rights that Salix in-licensed but markets itself. Uceris came with Santarus.
- Founded-date clashes, not written: Wikipedia gives Chugai as 8 March 1943 (company form) where we have 1925, and
  Otsuka Pharmaceutical as 1964 (company) with the brand from 1921. Our values were left as they are.
- Most founder hits were for targets that already have founders. The only new one, Novartis, is a merger group
  (none by rule).
- Blocked: tigermedgrp.com (robots.txt denies us). otsuka-us.com and hanmi.co.kr serve script shells with no text.

## Not reached
- Founders and founded for most targets without them (sweep group 3, from Aspen Pharmacare on). wiki.jsonl keeps
  the 69 parsed pages for reuse.
- Products for the named groups through other-language Wikipedia infoboxes (hu: Richter, sl: Krka, es: Werfen),
  which may name brands.
- Own-site founder pages for Recipharm (about-us / our-leadership links found), WuXi AppTec, Pharmaron, Henlius and
  Zhifei.
