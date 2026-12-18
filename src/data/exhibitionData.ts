export type ArtworkStatus = 'Available' | 'Reserved';

export type BespokeArtworkKey =
  | 'silent-bloom'
  | 'beyond-the-horizon'
  | 'fragments-of-life'
  | 'the-last-sunset'
  | 'colours-of-solitude'
  | 'studio-workbench';

export interface ArtworkItem {
  id: string;
  plateNo: string;
  accessionNo: string;
  title: string;
  medium: string;
  category: 'oil' | 'acrylic' | 'watercolour';
  year: string;
  dimensions: string;
  price: string;
  status: ArtworkStatus;
  rating: string;
  image?: string;
  bespokeKey?: BespokeArtworkKey;
  aspectClass: string;
  alt: string;
  description: string;
  provenance: string;
  showInMainGallery?: boolean;
}

export interface VisitorReview {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
}

export interface TicketTier {
  id: 'general' | 'guided' | 'collector';
  name: string;
  price: number;
  priceFormatted: string;
  subtitle: string;
  includes: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  label: string;
  spotsLeft: number;
}

export interface BookedTicketPass {
  reference: string;
  visitorName: string;
  visitorEmail: string;
  dateIso: string;
  dayLabel: string;
  dateFormatted: string;
  timeSlot: string;
  tierName: string;
  guests: number;
  totalAmount: number;
  createdAt: string;
}

export const ARTIST_PORTRAIT_IMAGE =
  '/src/assets/images/artist_aarav_menon_1797572236062.jpg';

export const STUDIO_WORKBENCH_IMAGE =
  '/src/assets/images/studio_workbench_1797572659648.jpg';

export const HERO_ARTWORK: ArtworkItem = {
  id: 'dawn-over-stillness',
  plateNo: 'Centerpiece',
  accessionNo: 'ACC. 2026.00',
  title: 'DAWN OVER STILLNESS',
  medium: 'Oil on Raw Belgian Linen',
  category: 'oil',
  year: '2026',
  dimensions: '46 × 34 in',
  price: '₹68,000',
  status: 'Available',
  rating: '5.0',
  image: '/src/assets/images/hero_dawn_stillness_1797572235232.jpg',
  aspectClass: 'aspect-[4/3]',
  alt: 'Dawn Over Stillness — original contemporary oil painting on raw Belgian linen featuring warm terracotta, antique gold ochre, and muted sage brushstrokes',
  description:
    'Painted during the quiet hour before monsoon sunrise in South Mumbai, sweeping horizontal layers of terracotta clay, antique gold ochre, and muted sage emerge across exposed Belgian linen weave.',
  provenance: 'Artist Studio, Kala Ghoda · Exhibition Centerpiece',
};

export const FEATURED_MASTERPIECE: ArtworkItem = {
  id: 'solstice-reverie',
  plateNo: 'Masterpiece',
  accessionNo: 'ACC. 2026.09',
  title: 'SOLSTICE REVERIE',
  medium: 'Oil & Cold Wax on Linen',
  category: 'oil',
  year: '2026',
  dimensions: '48 × 36 in',
  price: '₹78,000',
  status: 'Available',
  rating: '5.0',
  image: '/src/assets/images/painting_solstice_reverie_1797572235094.jpg',
  aspectClass: 'aspect-[4/3]',
  alt: 'Solstice Reverie — monumental oil and cold wax painting on raw Belgian linen with burnt terracotta, charcoal dusk, and antique gold leaf',
  description:
    'Painted across fourteen weeks of late-monsoon twilight, Solstice Reverie captures the exact moment warm terracotta light dissolves into quiet charcoal dusk. Layer upon layer of translucent oil glazes allow the raw Belgian linen weave to breathe beneath antique gold highlights.',
  provenance: 'Monsoon Horizon, Deccan · Studio Archive 2026',
};

export const GALLERY_ARTWORKS: ArtworkItem[] = [
  {
    id: 'whispers-of-the-earth',
    plateNo: 'Plate 01',
    accessionNo: 'ACC. 2026.01',
    title: 'WHISPERS OF THE EARTH',
    medium: 'Oil on Linen',
    category: 'oil',
    year: '2026',
    dimensions: '36 × 48 in',
    price: '₹48,000',
    status: 'Available',
    rating: '4.9',
    image: '/src/assets/images/painting_whispers_earth_1797572236601.jpg',
    aspectClass: 'aspect-[3/4]',
    alt: 'Whispers of the Earth — impasto oil painting on linen of windswept dry grasses in raw umber and terracotta clay',
    description:
      'Rich impasto layers of raw umber, terracotta clay, and warm ivory evoke windswept dry grasses and ancient soil after the first summer rain.',
    provenance: 'Artist Studio, Mumbai · Framed in Smoked Walnut',
    showInMainGallery: true,
  },
  {
    id: 'the-golden-hour',
    plateNo: 'Plate 02',
    accessionNo: 'ACC. 2026.02',
    title: 'THE GOLDEN HOUR',
    medium: 'Acrylic on Canvas',
    category: 'acrylic',
    year: '2026',
    dimensions: '40 × 30 in',
    price: '₹42,000',
    status: 'Available',
    rating: '4.8',
    image: '/src/assets/images/painting_golden_hour_1797572234902.jpg',
    aspectClass: 'aspect-[4/3]',
    alt: 'The Golden Hour — luminous acrylic painting of antique gold and amber light over calm coastal water at dusk',
    description:
      'Luminous washes of antique gold and amber settle over tranquil water at dusk, celebrating the fleeting warmth of late afternoon light.',
    provenance: 'Malabar Coast Study · Gallery Floater Frame',
    showInMainGallery: true,
  },
  {
    id: 'dreams-in-blue',
    plateNo: 'Plate 03',
    accessionNo: 'ACC. 2026.03',
    title: 'DREAMS IN BLUE',
    medium: 'Watercolour & Ink on Cotton Paper',
    category: 'watercolour',
    year: '2026',
    dimensions: '24 × 32 in',
    price: '₹34,000',
    status: 'Available',
    rating: '5.0',
    image: '/src/assets/images/painting_dreams_blue_1797572235944.jpg',
    aspectClass: 'aspect-[3/4]',
    alt: 'Dreams in Blue — atmospheric watercolour and ink on deckle-edged cotton rag paper in Prussian blue and muted sage',
    description:
      'Fluid atmospheric washes of Prussian blue and muted sage drift across textured cotton rag, leaving generous ivory negative space for quiet contemplation.',
    provenance: 'Hand-milled 420gsm Cotton Rag · Archival Float Mount',
    showInMainGallery: true,
  },
  {
    id: 'monsoon-echo',
    plateNo: 'Plate 04',
    accessionNo: 'ACC. 2026.04',
    title: 'MONSOON ECHO',
    medium: 'Oil & Charcoal on Raw Linen',
    category: 'oil',
    year: '2026',
    dimensions: '44 × 33 in',
    price: '₹56,000',
    status: 'Available',
    rating: '5.0',
    image: '/src/assets/images/painting_monsoon_echo_1797573418679.jpg',
    aspectClass: 'aspect-[4/3]',
    alt: 'Monsoon Echo — contemporary oil and charcoal painting in deep emerald forest, midnight Prussian slate, and verdigris rain light',
    description:
      'Vertical strokes of deep botanical emerald, midnight Prussian slate, and luminous verdigris capture the cadence of coastal monsoon rain moving through dense groves.',
    provenance: 'Western Ghats Rain Study · Smoked Ash Frame',
    showInMainGallery: true,
  },
  {
    id: 'silent-bloom',
    plateNo: 'Plate 05',
    accessionNo: 'ACC. 2025.05',
    title: 'SILENT BLOOM',
    medium: 'Oil on Linen',
    category: 'oil',
    year: '2025',
    dimensions: '30 × 30 in',
    price: '₹38,500',
    status: 'Reserved',
    rating: '4.9',
    image: '/src/assets/images/painting_silent_bloom_1797572657759.jpg',
    bespokeKey: 'silent-bloom',
    aspectClass: 'aspect-square',
    alt: 'Silent Bloom — botanical oil study of dried wild poppies in an unglazed terracotta vessel against muted sage',
    description:
      'A quiet botanical study of dried wild poppies and ivory petals resting inside an unglazed terracotta vessel against a muted sage backdrop.',
    provenance: 'Private Collection Hold · Kala Ghoda Preview',
    showInMainGallery: true,
  },
  {
    id: 'terracotta-hymn',
    plateNo: 'Plate 06',
    accessionNo: 'ACC. 2026.06',
    title: 'TERRACOTTA HYMN',
    medium: 'Natural Earth Pigment & Gold Leaf on Linen',
    category: 'acrylic',
    year: '2026',
    dimensions: '30 × 40 in',
    price: '₹46,500',
    status: 'Available',
    rating: '4.9',
    image: '/src/assets/images/painting_terracotta_hymn_1797573416101.jpg',
    aspectClass: 'aspect-[3/4]',
    alt: 'Terracotta Hymn — earth pigment and antique gold leaf painting of arched sunlit colonnades in warm sienna and plaster',
    description:
      'Hand-ground burnt sienna, raw plaster relief, and burnished antique gold leaf trace the rhythm of sunlit heritage archways at golden hour.',
    provenance: 'Fort Heritage Quarter Series · Walnut Float Frame',
    showInMainGallery: true,
  },
  {
    id: 'beyond-the-horizon',
    plateNo: 'Plate 07',
    accessionNo: 'ACC. 2026.07',
    title: 'BEYOND THE HORIZON',
    medium: 'Oil & Cold Wax on Canvas',
    category: 'oil',
    year: '2026',
    dimensions: '54 × 36 in',
    price: '₹64,000',
    status: 'Available',
    rating: '5.0',
    image: '/src/assets/images/painting_beyond_horizon_1797572658836.jpg',
    bespokeKey: 'beyond-the-horizon',
    aspectClass: 'aspect-[3/2]',
    alt: 'Beyond the Horizon — oil and cold wax mountain ridges emerging from warm ivory mist with antique gold crest highlights',
    description:
      'Sweeping mountain ridges disappear into warm ivory mist, punctuated by subtle antique gold light along the distant crest.',
    provenance: 'Western Ghats Dawn Series · Unframed Deep Edge',
    showInMainGallery: true,
  },
  {
    id: 'fragments-of-life',
    plateNo: 'Plate 08',
    accessionNo: 'ACC. 2025.08',
    title: 'FRAGMENTS OF LIFE',
    medium: 'Mixed Media & Oil on Linen',
    category: 'oil',
    year: '2025',
    dimensions: '32 × 42 in',
    price: '₹52,000',
    status: 'Available',
    rating: '4.8',
    image: '/src/assets/images/painting_fragments_life_1797572659193.jpg',
    bespokeKey: 'fragments-of-life',
    aspectClass: 'aspect-[3/4]',
    alt: 'Fragments of Life — architectural palette-knife composition of terracotta, charcoal, and delicate gold leaf on linen',
    description:
      'An architectural composition of layered terracotta, charcoal, and delicate gold leaf fragments built with expressive palette-knife textures.',
    provenance: 'Fort Heritage Quarter Series · Artist Studio',
    showInMainGallery: true,
  },
  {
    id: 'velvet-nocturne',
    plateNo: 'Plate 09',
    accessionNo: 'ACC. 2025.09',
    title: 'VELVET NOCTURNE',
    medium: 'Oil & Cold Wax on Birch Panel',
    category: 'oil',
    year: '2025',
    dimensions: '36 × 36 in',
    price: '₹54,000',
    status: 'Available',
    rating: '5.0',
    image: '/src/assets/images/painting_velvet_nocturne_1797573418251.jpg',
    aspectClass: 'aspect-square',
    alt: 'Velvet Nocturne — nocturnal oil and cold wax painting in deep lapis indigo, obsidian forest, and moonlit gold reflections',
    description:
      'Layered glazes of deep lapis lazuli and forest obsidian hold a quiet shimmer of moonlit antique gold drifting across calm backwater.',
    provenance: 'Backwater Nocturne Series · Smoked Walnut Frame',
    showInMainGallery: true,
  },
  {
    id: 'the-last-sunset',
    plateNo: 'Plate 10',
    accessionNo: 'ACC. 2026.10',
    title: 'THE LAST SUNSET',
    medium: 'Oil on Canvas',
    category: 'oil',
    year: '2026',
    dimensions: '42 × 32 in',
    price: '₹45,000',
    status: 'Available',
    rating: '4.9',
    image: '/src/assets/images/painting_last_sunset_1797572660532.jpg',
    bespokeKey: 'the-last-sunset',
    aspectClass: 'aspect-[4/3]',
    alt: 'The Last Sunset — coastal twilight sky in burnt terracotta, vermilion, and deep charcoal shadows',
    description:
      'A dramatic coastal twilight sky rendered in burnt terracotta, deep vermilion, and charcoal shadows.',
    provenance: 'Alibaug Dusk Study · Natural Ash Frame',
    showInMainGallery: true,
  },
  {
    id: 'colours-of-solitude',
    plateNo: 'Plate 11',
    accessionNo: 'ACC. 2026.11',
    title: 'COLOURS OF SOLITUDE',
    medium: 'Acrylic & Oil Pastel on Wood Panel',
    category: 'acrylic',
    year: '2026',
    dimensions: '24 × 36 in',
    price: '₹36,000',
    status: 'Available',
    rating: '4.9',
    image: '/src/assets/images/painting_colours_solitude_1797572659247.jpg',
    bespokeKey: 'colours-of-solitude',
    aspectClass: 'aspect-[2/3]',
    alt: 'Colours of Solitude — warm afternoon sunlight across a linen-draped interior in muted sage and warm ivory',
    description:
      'Warm afternoon sunlight falls across a quiet linen-draped interior, capturing stillness and solitude in muted sage and warm ivory.',
    provenance: 'Birch Cradle Panel · Sealed Matte Beeswax',
    showInMainGallery: true,
  },
  {
    id: 'amber-sanctuary',
    plateNo: 'Plate 12',
    accessionNo: 'ACC. 2026.12',
    title: 'AMBER SANCTUARY',
    medium: 'Oil & Gold Leaf on Raw Linen',
    category: 'oil',
    year: '2026',
    dimensions: '40 × 30 in',
    price: '₹49,500',
    status: 'Available',
    rating: '5.0',
    image: '/src/assets/images/painting_amber_sanctuary_1797573720203.jpg',
    aspectClass: 'aspect-[4/3]',
    alt: 'Amber Sanctuary — luminous oil and gold leaf painting on raw Belgian linen with saffron ochre archway, deep emerald shadows, and warm courtyard light',
    description:
      'Glowing saffron ochre, deep botanical emerald shadows, and burnished gold leaf illuminate a quiet arched courtyard on exposed Belgian linen.',
    provenance: 'Kala Ghoda Courtyard Series · Dark Walnut Frame',
    showInMainGallery: true,
  },
];

export const ALL_INSPECTABLE_ARTWORKS: ArtworkItem[] = [
  ...GALLERY_ARTWORKS,
  HERO_ARTWORK,
  FEATURED_MASTERPIECE,
];

export const GALLERY_WINGS = [
  {
    wing: 'Wing I · Earth & Obsidian',
    works: '8 Originals',
    description: 'Tactile oil, cold-wax, and nocturnal lapis works on raw Belgian linen and birch.',
    filter: 'oil' as const,
  },
  {
    wing: 'Wing II · Sunlit Heritage',
    works: '3 Originals',
    description: 'Warm sienna archways, golden coastal light, and sunlit interior stillness.',
    filter: 'acrylic' as const,
  },
  {
    wing: 'Wing III · Paper & Rain',
    works: '1 Study',
    description: 'Atmospheric Prussian blue watercolour and ink on hand-milled cotton rag.',
    filter: 'watercolour' as const,
  },
];

export const INITIAL_REVIEWS: VisitorReview[] = [
  {
    id: 'rev-1',
    name: 'Kavita Deshmukh',
    date: 'March 18, 2026',
    rating: 5,
    text: 'Standing in front of Whispers of the Earth felt deeply meditative. The texture of the raw linen and terracotta impasto carries a rare honesty.',
  },
  {
    id: 'rev-2',
    name: 'Rohan Kulkarni',
    date: 'March 21, 2026',
    rating: 5,
    text: 'An extraordinary debut solo show. Dreams in Blue held my attention for twenty minutes—the balance of Prussian blue and warm ivory is unforgettable.',
  },
  {
    id: 'rev-3',
    name: 'Ananya Sen',
    date: 'March 25, 2026',
    rating: 5,
    text: 'Quiet, intimate, and deeply moving. Every canvas truly feels like a chapter from a personal journal.',
  },
];

export const ARTIST_MILESTONES = [
  {
    kicker: '2023 · RESIDENCY',
    title: 'Kochi Monsoon Sketchbooks',
    description:
      'Completed forty-two plein air watercolour and ink studies along the Malabar coast during the height of the southwest monsoon.',
  },
  {
    kicker: '2025 · GROUP SHOW',
    title: 'Quiet Forms, Mumbai',
    description:
      'Exhibited six early mineral-pigment panels exploring heritage terracotta facades and afternoon light in South Mumbai.',
  },
  {
    kicker: '2026 · SOLO DEBUT',
    title: 'The Art Sanctuary',
    description:
      'First full-scale solo exhibition at The Courtyard Gallery, Kala Ghoda, bringing together eighteen months of original oil and wax paintings.',
  },
];

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'general',
    name: 'General Timed Entry',
    price: 250,
    priceFormatted: '₹250',
    subtitle: 'Full access to all three gallery wings',
    includes: 'Timed 90-minute viewing · Printed gallery floor map',
  },
  {
    id: 'guided',
    name: 'Curator’s Guided Walkthrough',
    price: 650,
    priceFormatted: '₹650',
    subtitle: 'Intimate small-group curatorial tour',
    includes: '45-minute walkthrough · Exhibition monograph booklet',
  },
  {
    id: 'collector',
    name: 'Collector’s Private Preview',
    price: 1500,
    priceFormatted: '₹1,500',
    subtitle: 'Quiet salon session & acquisition consultation',
    includes: 'Private viewing · Signed artist plate · Artisanal tea',
  },
];

export const TIME_SLOTS: TimeSlot[] = [
  {
    id: 'slot-1030',
    time: '10:30 AM – 12:00 PM',
    label: 'Morning Light',
    spotsLeft: 14,
  },
  {
    id: 'slot-1230',
    time: '12:30 PM – 2:00 PM',
    label: 'Midday Viewing',
    spotsLeft: 9,
  },
  {
    id: 'slot-1430',
    time: '2:30 PM – 4:00 PM',
    label: 'Afternoon Curated',
    spotsLeft: 6,
  },
  {
    id: 'slot-1630',
    time: '4:30 PM – 6:30 PM',
    label: 'Golden Hour Finale',
    spotsLeft: 4,
  },
];
