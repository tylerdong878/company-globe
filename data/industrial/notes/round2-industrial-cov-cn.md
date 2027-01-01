# industrial_cov_cn, wave 72 - notes

Scope: industrial firms in China first (Shanghai, Shenzhen and Beijing listings), then a few in India, South Africa, Nigeria and the Gulf. Airlines, railways, posts, shipping and ports were left to industrial_cov_logi2.

## Sources and how far to trust them
- **Main source**: each firm's 2025 annual report on cninfo.com.cn, the exchange's filing site. It gives the legal name, website, head office address (办公地址) and year-end headcount. Headcount was read by script: parent + subsidiaries = total, or the staff-type table sum. The reports cover the year to December 2025.
- **Own site**: opened once per firm after its robots file. A firm is in raw.jsonl only if its own site answered 200.
- **Size bar**: 2,000 staff or more in the report. Firms with `employees` null use a companiesmarketcap.com page (over $5bn), listed in their sources.
- **Non-Chinese firms** (NALCO, Jindal Stainless, Implats, Dangote Cement, Borouge): own pages plus an ISSUED GLEIF record.
- **City pins**: ../known_pins.tsv, otherwise the city's English Wikipedia page (mypins.tsv). All pins are city level.
- **Sanctions**: names were compared with the OFAC SDN and consolidated lists. UK and EU lists were not downloaded. CRCC, CCCC and China Nuclear Engineering are on the NS-CMIC list and were left out.
- English names, descriptions and categories are my wording from the report's segment table. Founding years were not collected for the Chinese firms (`founded` null).
- No web searches used.

## Borderline calls to check
- Most Chinese firms have one pin, the head office. Extra offices exist only where the firm's own page lists them (Han's Laser, Supcon, Hongfa, Neway, Bozhon, Kaishan, Topstar, STEP Electric, and the non-Chinese firms). Kaishan's page gives city names only and is undated.
- `address` is null where the head office is at or next to a plant, or where the report's layout left it unclear. Some listed street addresses may still be company campuses with a factory on them.
- Dongfang Precision: own site says head office Foshan, annual report gives Shenzhen. Foshan is HQ, Shenzhen an office.
- Sinomach Precision: registered in Luoyang, office address Zhengzhou (used).
- Lier Chemical and EM Technology: registered in Mianyang, office address Chengdu (used).
- Hengyuan Coal is in Suzhou, Anhui (宿州), not Suzhou, Jiangsu.
- Keda Industrial is filed under construction_building: overseas tiles and glass now outsell machinery.
- Boway Alloy and Shuangliang also make solar products; Hangzhou Iron & Steel also runs data centres.
- SIASUN is marked as having a defence line; offices only. Haohua was not checked for one.
- Dangote Cement: 12,227 staff leaves out the transport division. Implats: staff null, because 67,877 may include contractors.
- Shandong Gold: address from a PDF with garbled fonts, matched to its own contact page. Chalco, Zangge and Shandong Gold have staff null and use the cap bar.
- Borouge: GLEIF gives Al Sarab Tower, its own site gives Borouge Tower (used).
- Hangyang is filed under chemicals because gases are 61% of sales.
- Skshu, packaging and fibre makers are filed under chemicals_materials.
- Hongfa (relays) is included as electrical equipment, while capacitor and inductor makers (Sunlord, Jianghai, Fenghua) were left out as semi/tech. One rule should cover both.
- Jiangsu, Anhui and Shanxi coal firms are state groups' listed arms; `parent` is left null.

## Held (held.jsonl)
Complete records whose own site gave no robots answer. The site was not read, so the record rests on the annual report alone. Shanghai Construction Group is there too; its site refused. They need a human decision before use. Firms in the same position without a record are in rejected.tsv, marked "held:".

## Refusals
See refused_hosts.txt. All of those domains were left alone after the first refusal.

## Slip
Once, early on, a second cninfo.com.cn request ran while the background script was also using that site, so two requests overlapped briefly. It was not repeated.

## Not reached
Taiwan (Formosa Plastics, Nan Ya, AirTAC), Korea (Hyundai Steel, POSCO Future M), Japan (Fanuc, Yokogawa, Kuraray, NGK, Kawasaki Heavy), South-East Asia (Hoa Phat, Semen Indonesia, Vale Indonesia, Gamuda) and Turkey: looked at or listed, none finished. Northam, Valterra and Sasol need their annual reports opened.

## Leads for the automotive dataset (off-highway machinery)
Shantui (Jining, 7,247 staff), Zhejiang Dingli (Deqing, 2,592), CIMC Vehicles (Shenzhen, 9,316), XCMG (not opened). Sites answered for the first three; no records written.

## Forced-labour lists
Zhongtai Chemical is held because it is on the US UFLPA list. Xinjiang Joinworld is held because I recall it being there too (not checked). No systematic UFLPA check was made on the other records.
