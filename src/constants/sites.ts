/** Canonical site IDs. */
export const SITE_IDS = {
  GRANDE_MOSQUEE: 'grande-mosquee-touba',
  KEUR_XASSIDA:   'musee-fathul-fatah',
  DAARA_KAAMIL:   'daara-kaamil',
} as const;

export type SiteId = typeof SITE_IDS[keyof typeof SITE_IDS];

/** Touba city center coordinates (used as default map center). */
export const TOUBA_COORDINATES = { lat: 14.8667, lng: -15.8833 };

/** Default map zoom level. */
export const MAP_DEFAULT_ZOOM = 15;
