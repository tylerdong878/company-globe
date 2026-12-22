# figures_ai4, wave 26 (AI firms: headcounts from UK Companies House)

Started 03:19 UTC, deadline 03:30. No web searches used. Only host fetched: find-and-update.company-information.service.gov.uk
(robots checked by tools/t.py).

## What was done
- `scripts/ch.py`, `scripts/ch2.py`: Companies House company search -> accounts filing history -> newest iXBRL
  (`format=xhtml&download=1`) accounts, regex for "average number of employees/persons". Output `scripts/ch_out.jsonl`.
- Prior-wave scan files (`prior-data/scan_out.jsonl`, `scan2_out.jsonl`) were re-checked: every founded/team-size hit in them is
  already recorded or rejected by earlier waves, so nothing new there.
- Isomorphic Labs files scanned PDF accounts (CCITT G4 images, no text layer, no pdftoppm/pypdf here). The page images were
  unpacked from the PDF with a small PIL/TIFF wrapper (dl/ch_iso/pg*.png) and read by eye.

## Sources and reliability
- Companies House accounts: audited, dated average headcounts; good. Both figures are for the financial year ended 31 Dec 2025.

## For a human
- Tractable 159: group average monthly number of persons incl. directors, FY2025 (down from 191 in 2024).
- Isomorphic Labs 225: average persons employed by ISOMORPHIC LABS LIMITED (UK company only) in FY2025; Isomorphic is an Alphabet
  subsidiary with a Lausanne office that may employ more staff through another entity. Read from a scanned page, not text.
- Runware: accounts give average 6 with an odd comparative ("2025: 4"); left out.

## InstaDeep (rejected)
- INSTADEEP LTD 09816291, FY2025 scanned accounts p22 note 8: average 106 persons in the UK company (104 in 2024). Left out because
  most InstaDeep staff work for non-UK entities; a human may still want it as a floor.

## Not reached
- Nscale (NSCALE LTD 11759852 / NSCALE PLC 16925886), Granola, Ultromics PDF accounts, Ineffable, Recursive, Olix, Agon, Callosum,
  Boltz, Inherent, SolveAI (mostly too new to have accounts).
- Japanese yuho / integrated reports (Appier, PKSHA, ABEJA, Preferred Networks), cninfo, and founded years from /press, /news,
  /blog first posts for the ~300 sites with no match: not attempted this round.
