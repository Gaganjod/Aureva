export type SpaceCategory =
  | 'All'
  | 'Living Rooms'
  | 'Bedrooms'
  | 'Kitchens'
  | 'Luxury Apartments'
  | 'Contemporary Indian'
  | 'Minimalist Architecture';

export type MaterialTag =
  | 'Travertine'
  | 'Limewash'
  | 'Burma Teak'
  | 'Aged Brass'
  | 'Belgian Linen'
  | 'Basalt & Concrete';

export interface SpaceItem {
  id: string;
  indexNumber: string;
  title: string;
  subtitle: string;
  category: Exclude<SpaceCategory, 'All'>;
  location: string;
  coordinates: string;
  areaSqFt: string;
  year: string;
  architectName: string;
  architectId: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'tall';
  materials: MaterialTag[];
  palette: { name: string; hex: string }[];
  narrative: string;
  lightingNote: string;
  featuredOnHome?: boolean;
}

export interface DesignerItem {
  id: string;
  indexNumber: string;
  name: string;
  studio: string;
  role: string;
  city: string;
  country: string;
  specialty: 'Residential' | 'Contemporary Indian' | 'Minimalist Architecture' | 'Hospitality';
  portrait: string;
  signatureSpaceImage: string;
  signatureProjectTitle: string;
  yearsActive: string;
  completedWorks: number;
  ethos: string;
  biography: string;
  signatureMaterials: string[];
  accolades: string[];
}

export interface AITransformationPreset {
  id: string;
  indexNumber: string;
  title: string;
  styleName: string;
  roomType: string;
  locationContext: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
  architecturalNotes: string;
  materialSpecs: { element: string; specification: string }[];
  lightingCalibration: string;
  estimatedLeadTime: string;
}

export interface JournalEssay {
  id: string;
  issue: string;
  category: string;
  title: string;
  subtitle: string;
  author: string;
  readTime: string;
  publishedDate: string;
  coverImage: string;
  excerpt: string;
  paragraphs: string[];
  pullQuote: string;
}

export interface SavedAIConcept {
  id: string;
  title: string;
  styleName: string;
  beforeImage: string;
  afterImage: string;
  daylightWarmth: number;
  materialDensity: string;
  notes: string;
  createdAt: string;
}

export interface MaterialBoardSwatch {
  id: string;
  name: string;
  origin: string;
  finish: string;
  hex: string;
  application: string;
}
