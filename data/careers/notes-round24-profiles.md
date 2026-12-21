# quant_profiles, wave 14 (deadline moved to 10:46 UTC)

Approach: one robots-aware pass over en.wikipedia.org/wiki/<name> for the 400 targets (t.get, 1.1 s/host),
parsing infobox Founded / Founders / Number of employees and the lead. A page is used only when its infobox
website (or page text) carries the firm's own domain, to avoid same-name traps.

## Sources and reliability
- en.wikipedia.org /wiki/ pages (robots-aware, one pass over all 400 names): low yield; most targets have no
  article, and many names hit unrelated pages (Galaxy, Caladan, Cumberland, Parhelion, Superfund, Besseggen, OLZ,
  Lucida). Only pages whose infobox website or text carries the firm's domain were used.
- Firm sites (homepage plus up to two about/team links, then /team, /about, /about-us, /our-team, /leadership,
  /people): source of 5 founder records. JSON-LD mostly gave foundingDate only (all for firms that already have a year).
- UK Companies House (find-and-update site, iXBRL download): only two UK targets were not divisions or robots-denied;
  Selini Capital has no matching company; EverestQuant LLP (inc. 2024) gave no average-headcount tag.

## Blocked / left out
- 52 targets whose own site robots.txt denies our agents (or gives no answer): listed in rejected.tsv, left out per
  TASK (includes Jump Trading, BHFT, Teza, Wintermute, III Capital Management, 3Red Partners).

## For a human
- Belvedere Trading: firm page names only Tom Hutchinson as Founder; other sources may name more co-founders.
- QCP Capital: firm page labels only Darius Sit "Founder" (Melvin Deng is shown as CEO); some press calls both co-founders.
- Research Affiliates: founder taken from the Wikipedia article on Robert D. Arnott (redirect target); firm site
  styles him "Rob Arnott".
- Headlands Technologies: Wikipedia says founded July 2009; our data says 2010 (not changed).
- Elequin Capital (Phani Valasa or Pete Gutierrez as Founder & CEO?) and Hillsdale Investment Management
  (Founding Partner, name truncated) could be read by hand from their team pages.

## Not reached
- Firm press releases and news for headcounts; Wikipedia in other languages (Chinese firms); deadline moved to 10:46.
