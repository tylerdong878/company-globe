# careers_aero13, wave 45 (2026-12-26)

I started at 08:59 UTC. The coordinator called wrap-up at about 09:09 UTC, and I sent no web requests after that. Every fetch went through work/f.py, which wraps tools/t.py so that robots.txt is obeyed. For wave 45 I rewrote its get() so it never follows redirects automatically: it calls curl without -L, and checks every redirect hop against the refusal memory, the BRIEF bar list and that host's robots.txt before following it. Before that change, four early fetches went through t.get, which follows redirects. Those redirects were www.skyrora.com -> skyrora.com, helibras.com.br/ -> /pt-br, prodrone.com/ -> /en and astronics.com (same host). None led to a barred host.

I used no web searches, no sub-agents, no geocoders and no Wikipedia. I deleted the raw downloads after parsing. My last background command (task bz852is1g, which read six careers pages) finished on its own before wrap-up, so nothing is left running.

## Outcome
- careers.jsonl has 7 lines:
  - **Amca:** 35 roles (El Segundo 29, Corona 4, Washington 2); jobs_early 1 (intern). The cities come from each role page's JobPosting JSON-LD. This is a new line.
  - **Aviointeriors:** 5 roles (Latina 5, all marked "On-site"); jobs_early 1 ("Engineering Graduate" role). New line.
  - **Prodrone:** 4 roles, all labelled "Aichi". That is a prefecture, so jobs_by_city is null. jobs_early 0. New line.
  - **Helibras:** 15 roles from Airbus's Workday board (ag.wd3, site Airbus), filtered on the Company facet "1322 Helicopteros do Brasil S/A - Helibras". The board is linked from helibras.com.br/pt-br/carreiras. By city: Itajubá 9, Sao Paulo Area 5, Rio De Janeiro 1. jobs_early 1 (an Estágio). New line.
  - **Bittium:** 7 distinct postings (Oulu 6, Kajaani 2; one posting is listed in both cities) on bittium.rekrytointi.com, linked from bittium.com/jobs/. jobs_early 0.
  - **Denel:** 0. The page reads "There are currently no vacancies available."
  - **DefTech:** 1 role (Shah Alam).
- review.jsonl is empty. Every posting city is already among our offices: Astronics, Amca, Aviointeriors, Bittium and DefTech have them, and the ELAC SONAR roles are all in Kiel. check.py reports 0 issues.
- rejected.tsv has 13 rows (plus the header).

## TASK leads
- **ELAC SONAR** (/career/alle-stellen): 16 roles plus an Initiativbewerbung (speculative application), all in Kiel. Cohort already has Kiel. A group count still needs Chess Dynamics and EM Solutions, which refuse us, so Cohort has no line (see rejected.tsv).
- **Astronics:** we already list Redmond, Clackamas, Orlando, Kent, Kirkland, Lebanon and Irvine. Waukegan is the only posting city we lack, and neither astronics.com/contact nor /subsidiaries names Waukegan or Illinois in its server-rendered HTML. I added no office.
- **Wisk Aero:** Workday cxs again gave HTTP 200, total 0, no facets, and 0 for the search "engineer". wisk.aero/careers still links this board. I wrote no line; it is in rejected.tsv for a human to decide.
- **Link-but-no-count firms that no earlier wave rejected:** there were none. All 148 had been rejected before. Instead I re-tried the wave-25 rejections whose reason was only "no ATS found", and the 6 no-line firms that had never been rejected.

## Sources and reliability
- The firms' own careers pages (Amca, Aviointeriors, Prodrone, Bittium, Denel, DefTech, ELAC SONAR) are server-rendered and list each role. Reliable.
- Airbus Workday's Company facet is an exact legal-entity filter. Reliable for Helibras.

## Human checks
- **Helibras:** "Sao Paulo Area" has 5 postings. Workday does not say whether they are on-site, and the label is an area rather than a city, so I added no São Paulo office. Someone should check whether Helibras has a São Paulo office.
- **Bittium:** posting jid 229 appears under both Oulu and Kajaani, so the city counts add up to 8 while the total is 7.
- **Aviointeriors:** I counted only the role that explicitly seeks an Engineering Graduate as early-career. "Certification Engineer Junior" is not counted as early.
- **Prodrone:** the board gives only the prefecture (Aichi), so jobs_by_city is null.
- **Wisk Aero:** see TASK leads. It has read 0 on three checks (2026-12-09, 12-21, 12-26).

## Refused or blocked (met this wave)
- None. No host answered 403, 429, 430, 202 or a bot check. I contacted no host on the BRIEF list. aeroedge.co.jp's careers link points to aeroedge-recruit.com, which is barred, so I did not follow it.

## Not reached
- **Milkor:** the careers page does list positions under Centurion/Pretoria, but wrap-up came before I parsed them. It is easy for a later wave.
- **Jamco, ASMAR, TUSAŞ Engine Industries (/tr/kariyer), Avibras and SKY Perfect JSAT:** their pages were fetched just before wrap-up and not parsed.
- **Mercury Systems and Albany Engineered Composites** (ADP MyJobs), **GMV**, **Naval Group**, **Elbit** and **Aernnova:** not tried.
- **AeroEdge:** its own recruit site is barred. **Nippi:** barred.
- Carried over from earlier waves: Magellan Europe page 2, Creotech, ELT (blocked host), Eldis Pardubice.
