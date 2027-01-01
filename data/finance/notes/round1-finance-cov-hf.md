# finance_cov_hf (wave 63): discretionary hedge funds

## Method
- No prior notes, prior tools or rejected_before.tsv in this folder (first finance round). Checked every known_*.tsv:
  Maverick (as Maverick Quantitative), Marshall Wace, Dymon Asia, Kapitalo, Pinpoint, Tudor, Rokos, Brevan Howard,
  HBK, Hudson Bay, Garda, Capula, Graham, Whitebox, Magnetar, Polymer, LMR, BlueCrest are in quant and were skipped.
- Homepages and about/contact pages fetched with tools/t.py get() only (scripts/scan.py). AUM taken only where the
  firm's own page states a figure with a date. No SEC/ADV figures used.
- HQ: most hedge-fund sites list offices without the word "headquarters". Where so, HQ = the first-listed office on
  the firm's own site, confirmed by GLEIF fund records whose headquartersAddress is "c/o <manager>, <that address>"
  (Viking: Stamford; Lone Pine: Greenwich; King Street: New York, although its contact page lists Singapore first;
  Monarch, Diameter, Redwood, Saba: New York; Whale Rock: Boston; RA Capital: Boston). Elliott's own page says
  "Florida headquarters"; GLEIF gives 360 S. Rosemary Ave, West Palm Beach. Egerton: "based in London"; Whale Rock:
  "Headquartered in Massachusetts". A human may want to confirm the GLEIF-plus-first-office HQ calls.
- Coordinates: US Census geocoder (street-and-number matches only), postcodes.io (full UK postcodes, given address
  precision), Japan GSI (King Street Tokyo, block-level match of 6-10-1 Roppongi). Census misses (2 Greenwich Plaza
  matched a different street; 50 Hudson Yards; 2 International Place) got city pins from ../known_pins.tsv with the
  street address kept. Singapore, Dublin, Dubai and Shanghai offices are city pins.

## Borderline calls
- Lone Pine employees 105: the Story page gives it "as of January 1, 2027, pro forma based on known changes".
- Viking AUM "USD 54bn+" and Lone Pine "USD 19bn+", RA Capital "USD 14.4bn+": stored as 54, 19 and 14.4 (the stated
  figure), noted as "more than" in aum_note.
- Redwood (USD 10.3bn) and Saba (USD 7bn) include uncalled commitments, as their footnotes say; both still clear
  USD 5bn on any reading (Redwood's NAV part is about USD 7.9bn; Saba's split is not given, so Saba is the weaker case).
- RA Capital: healthcare investor with a hedge fund and Nexus venture funds; written as hedge_fund (confidence
  medium). The private-capital agent may also hold it as a venture firm: dedupe at merge.
- Monarch founded 2002 from "Since 2002, Monarch has invested..."; Diameter AUM USD 25bn is from its November 2025
  press release (the latest dated figure on its site).
- King Street, Monarch, Diameter, Redwood and Saba are credit/event-driven hedge funds; Silver Point, GoldenTree,
  Napier Park, CVC Marathon, Sculptor and Cheyne were left out as likely private-credit slice or held (rejected.tsv).
- Farallon (USD 44bn, undated) and Canyon (USD 29bn+, undated) were rejected only for the missing date.

## Dead ends (don't repeat)
- UK Companies House accounts for AKO Capital LLP (OC312612), Lansdowne Partners (UK) LLP (OC388966) and Caxton
  Associates LLP (OC345117), made up to 31 March 2026, are image-only PDFs (no text layer; no OCR available).
- Script-rendered shells with no readable text: dkpartners.com, oasiscm.com, sandgrovecapital.com,
  aspexmanagement.com, verdeasset.com.br, greenwoodsasset.com. SPX Capital's figures render by script.
- aristeia.com is an unrelated software consultant's site, not Aristeia Capital. matrixcapital.com is Corient (wealth).
- Refusals this run (added to refused_hosts.txt by t.py): pershingsquareholdings.com (403), sorobancapital.com and
  snowlakecapital.com and hengistburyinvestment.com (near-empty), trium-capital.com and chenavari.com (202), algebris.com (403).
- No robots answer (stayed away): glenviewcapital.com, d1capital.com, arinicapital.com, suvretta.com,
  eminencecapital.com, alphadyneim.com, sonaim.com, tybournecap.com, corvexcap.com, beachpointcapital.com,
  kirkoswaldcapital.com, kitelakecapital.com, valinorcap.com. robots.txt denies us: tcifund.com, anchoragecap.com,
  pentwater.com, regalpartners.com, contrariancapital.com, glendoncap.com, autonomycapital.com.

## Family offices / out of scope noted
- Soros Fund Management, Duquesne, Appaloosa, Paulson & Co and Omega now run as family offices: excluded by schema.

## Later checks (same run)
- Lansdowne Partners: its UK Stewardship Code report 2026 gives "c. $10.5bn" but says its products are equity
  long-only and venture capital funds, so it was rejected as no longer a hedge fund (and under the asset-manager bar).
- AKO Capital: 2025 TCFD report and MIFIDPRU 8 disclosure give no AUM figure. Caxton's TCFD and Stewardship PDFs
  have almost no text layer (3.6k and 2.5k characters, no AUM).
- Elliott's What We Do page calls its approach "multi-strategy" (equity-oriented, distressed and non-distressed debt,
  hedge/arbitrage, private equity and credit, real estate securities, commodities). Kept as hedge_fund because it is
  discretionary (activist and distressed) and the TASK names it; a human may want to confirm against the
  quant-dataset "multi-strategy" exclusion, which seems aimed at pod platforms.
- Saba tagged activist from its own site (closed-end fund strategy, activist award, investment-trust campaigns).
- Web searches used: 1 of 4 (ranking pages gave only names already checked).
- Sources' reliability: firm sites (high for stated figures; most hedge-fund sites state no AUM), GLEIF (good for
  addresses, but these are fund entities c/o the manager), Census/postcodes.io/GSI (high).

## Not reached
- Davidson Kempner, Third Point, Tiger Global, Baupost, Coatue, Farallon, Canyon, Brigade, Caxton, Cevian, AKO:
  no dated AUM from an allowed source on their own sites; a non-SEC filing or fund prospectus with a dated firm AUM
  could qualify them.
- Pershing Square: pershingsquareholdings.com refused (403); PSH reports elsewhere were not tried.
- Chinese discretionary private-fund managers (Gaoyi, Jinglin/Greenwoods, Danshuiquan, Chongyang), Japanese and Korean
  activists (Effissimo, 3D Investment Partners), Brazilian macro managers (SPX, Legacy, Verde: figures script-rendered).
- Credit managers that may be hedge funds or private credit (Sculptor, Cheyne, Hildene, CarVal, Silver Point,
  GoldenTree, Napier Park): left to the private-capital slice or a human.
- Offices beyond the HQ for Elliott (its site lists none) and Whale Rock (none listed besides Boston).
