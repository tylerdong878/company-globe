# careers_tech9, wave 37 (12:03-12:15 UTC, 2026-12-22)

Method: targets.tsv firms that no earlier wave had tried (Foxconn, Western Digital, Seagate, StoneCo, AUTO1, BMC, Bitso,
OfBusiness, PagBank, Coda, CoinDCX, HighRadius, Innovaccer, MoMo, VerSe, Talabat, PhonePe, Tabby, Kingdee, Sangfor, Alibaba
Health, Delivery Hero). work/s1.py crawled homepages and careers links through tools/t.py (robots-aware) and probed
Greenhouse/Lever/Ashby slugs; s2-s6 saved and parsed lead pages; wk.py read 5 Wikipedia city pages (3.2 s apart, no 429);
w1.py wrote all lines. Web searches: 0. Raw pages (dl/pages) deleted.

## Outcome
- careers.jsonl: 13 lines. Counts: HighRadius (Greenhouse 62, embedded on its careers page), AUTO1 Group (Greenhouse EU
  auto1group 502; its jobs page says 496), StoneCo (Greenhouse 'stone' 208), Coda Payments (Lever Coda 21), Bitso (BambooHR 3),
  BMC Software (Avature jobs.bmc.com 76), Delivery Hero (group careers site 639, all brands), Talabat (existing line + 114 from
  the talabat brand filter), PagBank (Gupy pagseguro 878), MoMo (momo.careers 73). Link-only: Western Digital
  (SmartRecruiters), Seagate Technology (SuccessFactors).
- review.jsonl: 3 records, 20 offices: AUTO1 Group +10 (country HQ offices from posting site records, addresses kept),
  BMC Software +5 (New York, Warsaw, Bengaluru, London, Guadalajara), Talabat +5 (Cairo, Doha, Muscat, Manama, Amman).
- rejected.tsv: 22 rows.

## For a human
- StoneCo: the Greenhouse board is named 'Stone - Linkedin' and is not linked from Stone's site; all 208 descriptions name
  Stone. Jornada's own area counts (Comercial 135, Logistica 36, Tecnologia 19...) are close in scale.
- Delivery Hero count 639 is the whole group site (foodpanda 213, PedidosYa 135, talabat 114, Glovo 42, Delivery Hero 36...).
  Talabat (114) and Glovo (42) are subsets; Glovo not written (its own site has no board).
- AUTO1: Pristina 'XK - Kosovo' site (9 postings) left out; Vienna address copied as given ('Erdberger Länder 26a').
- BMC: Sydney (2 Product Account Manager), Montreal (2), 'Mexico, Mexico' (2) left out; BMC now at 14 offices (cap 15).
- Talabat: Cairo merges Cairo 21 + Maadi 14 + 2 from the facet.
- Bitso BambooHR list has only 3 postings (bitso.com/jobs also mentions Greenhouse in its script; no 'bitso' Greenhouse board answers).

## Not reached
- Seagate count (try the SuccessFactors sitemap), Worldline's SuccessFactors sitemap, Comarch's paginated list, MoMo
  jobs_by_city (7 pages), Chinese own recruiting APIs (Kingdee, Sangfor, Alibaba Health, Hello), Innovaccer/Tabby/PhonePe
  script-loaded lists, and every remaining "no count" firm that earlier waves already marked as a dead end.
