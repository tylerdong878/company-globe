# Quantum offices, wave 21: notes

Started 08:07 UTC and stopped at about 08:10 UTC when told to wrap up. 0 web searches. Every fetch went through tools/t.py, which checks robots.txt.

## What I did
- Re-read the live job boards for the 8 firms wave 19 confirmed (scripts/loc.py, saved to locs.json): IonQ (Greenhouse ionq), Atom Computing (Lever atomcomputing), Alice & Bob (Lever alice-bob), Maybell (Ashby/board from wave 19), Riverlane, Q-CTRL (Lever), Sygaldry (Ashby), Equal1 (Ashby). The full location strings settle the states: IonQ's Louisville is Louisville, Colorado.
- Compared each city that has 2+ on-site or hybrid postings with data/quantum/quantum_offices.csv in the repo (read only). Every one is already held, so review.jsonl is empty. The TASK's examples (IonQ Oxford, Bothell, Louisville; Maybell Singapore) were already merged.

## Borderline call for a human
- Q-CTRL: 11 hybrid postings say "Los Angeles". We hold Santa Monica, CA, which is likely the same office. I did not add it, to avoid a duplicate pin.

## Not reached
- Founders for BTQ Technologies, CIQTEK, TuringQ, Quantum Brilliance and 1QBit. scripts/fd.py, a fetch of their about pages, was still running in the background when I wrapped up. It has a 110 s cap and stops on its own. Its output was not checked, so nothing from it was written.
- Probes of Workable, Personio, Recruitee and Teamtailor boards for European quantum firms.
