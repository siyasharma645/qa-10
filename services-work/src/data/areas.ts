/**
 * The 25 verified service areas (unchanged from the original list). Every city links to its entry on the
 * redesigned Service Areas page (/service-areas/#slug); no link points to the old website.
 */
export const SERVICE_AREAS_PATH = '/service-areas/';

export type Area = { name: string; slug: string; href: string };
const slugify = (name: string) => name.toLowerCase().replace(/\s+/g, '-');
const a = (name: string): Area => ({ name, slug: slugify(name), href: `${SERVICE_AREAS_PATH}#${slugify(name)}` });

export const snohomishCounty: Area[] = [
  a('Everett'), a('Mukilteo'), a('Mill Creek'), a('Marysville'), a('Lynnwood'), a('Edmonds'), a('Lake Stevens'),
  a('Snohomish'), a('Arlington'), a('Monroe'), a('Mountlake Terrace'), a('Brier'), a('Bothell'),
];

export const kingCounty: Area[] = [
  a('Shoreline'), a('Kenmore'), a('Woodinville'), a('Kirkland'), a('Redmond'), a('Bellevue'), a('Issaquah'),
  a('Duvall'), a('Maple Valley'), a('Seattle'), a('Lake City'), a('West Seattle'),
];

export type County = { id: string; title: string; short: string; areas: Area[] };
export const counties: County[] = [
  { id: 'snohomish-county', title: 'Snohomish County Cities We Serve', short: 'Snohomish County', areas: snohomishCounty },
  { id: 'king-county', title: 'King County and Seattle Neighborhoods We Serve', short: 'King County and Seattle', areas: kingCounty },
];
