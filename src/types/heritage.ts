/** Supported languages. */
export type Language = 'fr' | 'en' | 'wo';

/** Multilingual text. */
export interface TranslatedText {
  fr: string;
  en: string;
  wo: string;
}

/** Multilingual audio URLs. */
export interface TranslatedAudio {
  fr: string;
  en: string;
  wo: string;
}

/** Site types. */
export type SiteType = 'mosquée' | 'musée' | 'bibliothèque' | 'daara' | 'mausolée';

/** Object types within a site. */
export type ObjectType = 'lieu' | 'objet' | 'mausolée' | 'manuscrit' | 'architecture' | 'espace';

/** GPS coordinates. */
export interface Coordinates {
  lat: number;
  lng: number;
}

/**
 * A cultural/religious heritage site (mosque, museum, library…).
 */
export interface HeritageSite {
  id: string;               // e.g. 'grande-mosquee-touba'
  name: TranslatedText;
  type: SiteType;
  shortDescription: TranslatedText;
  fullDescription: TranslatedText;
  location: {
    city: string;
    country: string;
    coordinates: Coordinates;
  };
  coverImageUrl: string;
  thumbnailUrl: string;
  featured: boolean;
  objectCount: number;      // total objects in this site
}

/**
 * A single point of interest or item within a heritage site.
 * Can represent a minaret, a mausoleum, a manuscript, a room, etc.
 */
export interface HeritageObject {
  id: string;               // e.g. 'gmt-minaret-lamp-fall'
  siteId: string;           // parent HeritageSite.id
  qrCode: string;           // e.g. 'GMT-001'
  type: ObjectType;
  title: TranslatedText;
  shortDescription: TranslatedText;
  fullDescription: TranslatedText;
  historicalContext: TranslatedText;
  imageUrl: string;
  thumbnailUrl: string;
  audioUrl: TranslatedAudio;
  coordinates?: Coordinates; // GPS pin (for map mode)
  relatedObjects: string[]; // HeritageObject ids
  tags: string[];
  featured: boolean;
  displayOrder: number;     // order within the site
}

/** Runtime state for audio player. */
export interface AudioPlayerState {
  isPlaying: boolean;
  isLoading: boolean;
  progress: number;
  duration: number;
  speed: 0.5 | 1 | 1.5 | 2;
  volume: number;
  error?: string;
}

/** Search / filter options for objects. */
export interface SearchFilters {
  siteId?: string;
  type?: ObjectType | 'all';
  featuredOnly?: boolean;
  query?: string;
}
