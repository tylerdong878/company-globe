# Finance dataset

**361 companies · 2,620 offices · 344 cities · 85 countries** (8 research rounds, 2026-12-31 to 2027-01-02)

| Category | Companies |
|---|---|
| Universal and commercial banks | 176 |
| Private equity, credit and venture | 67 |
| Asset and wealth managers | 73 |
| Exchanges and market infrastructure | 13 |
| Investment banks and brokers | 22 |
| Discretionary hedge funds | 10 |

HQ countries: United States 81, China 16, United Kingdom 9, Japan 9, France 7, Canada 7, Germany 5, India 5, others 77.

Banks, brokers, asset and wealth managers, private-capital firms, discretionary hedge funds, and exchanges and
market infrastructure. `SCHEMA.md` has the inclusion rule. In short, a company must be in one of six categories
(`investment_bank`, `universal_bank`, `asset_manager`, `private_capital`, `hedge_fund`, `market_infra`) and be
notable, meaning any of these:
- listed, with a market capitalisation of $5bn or more at some date in 2025 or 2026
- assets under management of $100bn or more (asset managers), $20bn or more (private capital) or $5bn or more (hedge
  funds), as a dated figure from the firm or a filing other than the SEC's
- 2,000+ staff, as a dated figure

Quant, systematic, multi-strategy and prop-trading firms stay in the quant dataset, and fintech, payments and crypto
companies in the tech dataset. Insurers, credit unions, small regional and retail banks, consulting and accounting
firms, Russian, Belarusian and Iranian state banks and sanctioned firms are out. Retail branches, ATMs and
wealth-advisor storefronts are never mapped.

The app hides a dataset while its count file says it has no firms; `python scripts/merge_firms.py --vertical finance`
keeps `finance_count.json` up to date.

## Round 1 (2026-12-31, wave 63)

Eight agents, one per slice: investment banks, banks in the Americas, in Europe/Middle East/Africa and in Asia-Pacific,
asset managers, private capital, hedge funds, and market infrastructure. Notability came mostly from dated market caps
on companiesmarketcap.com and AUM figures on the firms' own pages. HQs come from a page calling a site the
headquarters, or an active GLEIF headquarters address.

Held back at merge, to retry with better sources: banks whose own sites refused us (UBS, BNP Paribas, UniCredit, QNB,
AIB, Saudi National Bank, Saudi Awwal Bank, Riyad Bank, Sabadell, China Construction Bank, National Australia Bank);
banks whose HQ came only from a registered or postal address (Barclays, Lloyds, SEB) or a foreign branch record
(Mizrahi Tefahot); seven hedge funds with several offices and none called the HQ (Viking, Lone Pine, King Street,
Monarch, Diameter, Redwood, RA Capital). AUM stated only as a floor (Capital Group, Wellington, Vanguard) is kept in
`aum_note` with `aum_usd_bn` null. Many records have only an HQ pin and no headcount: banks rarely state an exact,
dated one outside SEC filings.

## Round 2 (2027-01-01, wave 66)

Two agents. 22 more banks, all above USD 5bn in market value at the 2026-12-31 close: China CITIC Bank, BOC Hong Kong, Abu Dhabi Islamic Bank, Boubyan, Israel Discount, Commercial Bank of Dubai, Luzerner Kantonalbank, Garanti BBVA, Old National, Mizrahi-Tefahot, Banque Cantonale Vaudoise, Credem, RAKBANK, Gunma Bank, HDBank, Bank Muscat, Millennium bcp, IDFC FIRST, Oberbank, Bank Millennium, Union Bank of India and Bank of Chengdu. Société Générale gained 11 offices from its locations page. 14 asset managers and private-capital firms: Investcorp, Hayfin, ESR Group, IFM Investors, Vontobel, Azimut, St. James's Place, Rathbones, Principal Asset Management, Generali Investments, Union Bancaire Privée, Lord Abbett, Baillie Gifford and Aviva Investors. Each `aum_note` keeps the firm's own wording where the figure is client assets or assets under management and administration. Held: PGIM (HQ unclear between New York and Newark), Barclays, Lloyds and SEB (still no HQ page), Columbia Threadneedle, M&G (insurer scope), KakaoBank (scope) and Bank of Baroda. Several Indian, Greek and regional banks refused us and stay out.

## Round 3 (2027-01-01, wave 67)

One agent. Sumitomo Mitsui Trust Group and Banca Generali, plus 62 offices from the firms' own location pages: Edmond de Rothschild +15, Crédit Agricole +15 (its corporate and investment bank), Bank of China +15 and Agricultural Bank of China +14 (overseas branches), Handelsbanken +2 and Baillie Gifford +1. Held: E Fund (undated AUM), KGI Financial (insurer scope), Lion Finance Group (London holding office) and FinecoBank (scope). Banca Mediolanum and Mirae Asset refused us; Banco Sabadell, Saudi Awwal Bank and Riyad Bank bar us in robots.txt.

## Round 4 (2027-01-01, wave 69)

One agent. 27 more firms: American Express, Synchrony, CITIC Securities, Huatai, Guotai Haitong, CSC Financial, China Galaxy, Barclays, Lloyds, SEB, Bank of Ireland, BAWAG, Banco do Brasil, Bank of Shanghai, Bank of Changsha, Indian Bank, IDBI Bank, Indian Overseas Bank, Federated Hermes, Victory Capital, Dodge & Cox, Amova, APG, Fiera Capital, Barings, Bosera and Conning. Barclays, Lloyds and SEB, held in round 1, now have a current GLEIF headquarters address. 210 offices for 20 firms we held: Amundi, Apollo, ABN AMRO, DBS and ESR +15 each, OCBC and LSEG +14, PJT Partners and NatWest +13. Held: Edward Jones, DekaBank and Zürcher Kantonalbank (no exact headcount), Guggenheim, CVC, Vista, PAG and Silver Lake (no HQ statement), and Golub. Left for a person: ESR (Hong Kong or Singapore) and SIX's head office address.

## Round 5 (2027-01-01, wave 70)

Two agents, plus a shared offices agent. 67 more firms, 39 of them American: 26 private-capital firms, 23 asset managers, 11 banks, six hedge funds and one broker. Among them Absa, Techcombank, mBank, Mediobanca, Dexus, Santander Asset Management, First Eagle, GQG Partners, Monarch, 3i and AEW. 69 offices for seven firms we held: American Express, Scotiabank and TD +15 each, Fidelity +14.

## Round 6 (2027-01-01, wave 72)

One agent. 13 more firms: IG Group, ODDO BHF, Clarion Partners, Kennedy Wilson, L Catterton, MEAG, Industrial Securities, Changjiang Securities, Soochow Securities, Hartford Funds, Achmea Investment Management, MN and Harvest Partners. 230 offices for 15 firms we held: Mizuho +46, Deutsche Bank and HSBC +41 each, Sumitomo Mitsui +15. Held: Cetera (its asset figure looks regulatory) and TP ICAP (its report names only a UK and EMEA headquarters), and Castlelake, PGIM and J. Safra Sarasin. One wrong pin fixed: Sallie Mae was in Newark, New Jersey.

## Round 7 (2027-01-01, wave 73)

One agent, no new firms: careers links and missing facts. 267 firms now have a careers link taken from their own homepage, and 13 an open-role count (a job board's, or the total the firm's own results page prints). Products, founders, founding years or headcounts for 125 firms. Synchrony's count is left blank: the 12 roles its page printed look too low.

## Round 8 (2027-01-02, wave 74)

One agent, no new firms: 316 offices for 45 firms we held with a single pin, among them Bank of America, Wells Fargo, ING, UOB, SIX, State Bank of India, CIBC and Brookfield. Several banks name only the city. Bank of America stops at the 15-office cap because we hold no dated exact headcount. Indian Overseas Bank's overseas units were left out as branches.
