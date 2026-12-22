# figures_ai5, wave 27 (AI firms: founded + headcounts)

Started 03:34 UTC, deadline 03:43 (about 8 minutes of working time). No web searches used. Hosts fetched (robots via tools/t.py):
find-and-update.company-information.service.gov.uk (+ its S3 document host), www.nscale.com, www.appier.com, www.ultromics.com.

## What was done
- Of the TASK's Japanese list only Appier is still a target (ABEJA, PKSHA, Preferred Networks already have employees in known_ai.tsv).
  appier.com/en/about-us returned 404; the Japanese IR pages / yuho were not reached.
- Nscale: Companies House search lists NSCALE PLC 16925886 (inc. 22 Dec 2025) and several NSCALE DC HOLDINGS entities, all
  incorporated 2025-26 with no accounts yet. NSCALE LTD 11759852 (named in wave-26 notes) is a Reading company dissolved in 2021, not
  the current Nscale; don't retry it. nscale.com/about has no headcount or founded year.
- Ultromics: ULTROMICS LIMITED 10684811 filed group accounts to 31 Dec 2025 on 7 Aug 2026 (49 pages), saved as dl/ch_ult/aa.pdf.
  It is a scanned PDF (CCITT G4 images, no fonts). scripts/pdfimg.py wraps each G4 stream in a TIFF for PIL but libtiff reports
  "Bad code word" after ~20 lines, so pages come out blank. The /Length values are indirect refs; the script now reads to
  `endstream`. Possible fixes: trim a trailing CR/LF before endstream, or set FillOrder/T6Options. The employee note is
  probably in the notes section around pages 25-35.

## For a human
- Ultromics headcount is in the scanned FY2025 group accounts above (Companies House filing dated 07 Aug 2026).
- Ultromics `founded`: the register gives incorporation on 22 Mar 2017; the firm's own about page (404) didn't confirm it.

## Not reached
- Appier yuho / integrated report on its IR site (TSE 4180), the rest of the UK AI targets in targets.tsv, and founded years from
  firms' own sites for the ~300 remaining targets.

- 03:37 update: trimming the CR/LF before endstream removed the libtiff errors, but pages still come out blank except for a top strip (same on the Isomorphic PDF that wave 26 read). So the wrapper is still wrong: probably row count or tag order, or the images are drawn in strips. Next agent: install/use a real PDF rasteriser if one is available, or read the page content streams to see how each image is placed.
