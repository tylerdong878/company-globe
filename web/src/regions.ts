/** World regions for the List's place filter, by ISO country code. Broadly the UN's grouping, with the Caucasus and
 *  Turkey in Europe as most employers' regional offices count them. A code missing here falls under "Other". */
export const REGIONS: { key: string; label: string; codes: string }[] = [
  { key: 'na', label: 'North America', codes: 'US CA BM' },
  { key: 'la', label: 'Latin America & Caribbean', codes: 'AR BO BR BS CL CO CR DO EC GF GT KY MX PA PE PR TT UY VC VE VG' },
  {
    key: 'eu',
    label: 'Europe',
    codes:
      'AD AL AM AT AZ BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GE GG GI GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SK SM TR UA VA XK',
  },
  {
    key: 'mea',
    label: 'Middle East & Africa',
    codes: 'AE BH CI CM DZ EG ET GH IL IQ IR JO KE KW LB LY MA MU NG OM PS QA RW SA SN TN TZ UG ZA ZM ZW',
  },
  {
    key: 'apac',
    label: 'Asia-Pacific',
    codes: 'AU BD BN CN FJ HK ID IN JP KG KH KR KZ LA LK MM MN MO MY NP NZ PH PK SG TH TJ TM TW UZ VN',
  },
];

const BY_CODE = new Map(REGIONS.flatMap((r) => r.codes.split(' ').map((c) => [c, r.key] as const)));

/** A country code's region key ('other' when it isn't listed). */
export const regionOf = (cc: string) => BY_CODE.get(cc) ?? 'other';

/** A region's label, for filter chips. */
export const regionLabel = (key: string) => REGIONS.find((r) => r.key === key)?.label ?? 'Other';
