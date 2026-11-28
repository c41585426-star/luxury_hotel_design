export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/AEtjO1WTw1YyMyumQDqZzLR0oQtxTn0OrTmXce79AnzDyLmSdCj5ztVI1o-U14heZ1oAjKKVA77cTBItMikbRr12k_63zy-unxQl5_ul6oab1Tsp2tsF9amkuK15JH2i7kQ1oE93LwcblMsyjVd0DdPgWsnfwIEji2c8E9jFApmTYb_bLFl3Zx6g-C6a5q_hb5xn2nTO3fyav6MBCEkd7HnhUcuFowoZE7319pdpxQnCW0h0qnR2FP4kjg6x0g';

export const LOCAL_LOGO_FALLBACK = '/assets/logo.png';

export type RoomCategory = 'lake-view' | 'garden-courtyard' | 'royal-suites' | 'plunge-pool';

export interface RoomFeature {
  icon: string;
  label: string;
}

export interface RoomItem {
  id: string;
  name: string;
  category: RoomCategory;
  badge: string;
  badgeIcon: string;
  highlightBadge?: boolean;
  price: string;
  size: string;
  rating: string;
  description: string;
  image: string;
  imageAlt: string;
  features: RoomFeature[];
}

export interface DiningVenue {
  id: string;
  name: string;
  subtitle: string;
  category: 'fine-dining' | 'lounge';
  badge: string;
  badgeIcon: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: Array<{ icon: string; label: string; value: string }>;
  drawerLabel?: string;
  drawerItems?: Array<{ name: string; tag: string; description: string }>;
  footerNote?: string;
  ctaLabel?: string;
  inRoomNotice?: { title: string; subtitle: string; badge: string };
}

export interface CulinaryExperience {
  id: string;
  title: string;
  venueKey: string;
  tag: string;
  description: string;
  metaIcon: string;
  metaText: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface SignatureEncounter {
  id: string;
  title: string;
  category: 'lake' | 'wellness';
  badge: string;
  scheduleLabel: string;
  scheduleIcon: string;
  price: string;
  description: string;
  highlights: Array<{ icon: string; label: string }>;
  bookingKey: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  label: string;
  category: 'palace-grounds' | 'royal-suites' | 'dining-bar' | 'stepwell-pool';
  image: string;
  alt: string;
  featured?: boolean;
}

export const HOME_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCgBOM_g2UngWEGnkdxytTXaE2JXNjFR3kqQxPVmqp0lmXbjXlGUef5ZIy8E0vBvTMmX2890nGfeElYGDe9QVkaWK9tCZLRa_j2Tzl06e8JSDiJP-0I0OqvKrHOY-mVkGwLy5dChC9HK-BoK5t4RBNHqy3bAlTNhhm2KzAuZ5_VStxwJaea_KrIVz6KltX5XFMYUolCJnmA6EvOYSvJZNYAzwgk8tXfzdgTALKxFHk5LYBPTDmFGAjF';

export const OVERVIEW_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBCeQr0aW1qwBbaA-HNMjRxu6Nqm2Un9U_nhXGEZDiiHKMf5s9tmpeK6Whng9Ly8Y0divDDOmU6UOBjN_cFfZBbn8LQc1gifvMdkk3AZ1k-asqUvo9KOK8Bi_sf5uLlciDXeCcTKw70x9tKxr7Otw8flNr4lMu-quZsu_klojUBWqNvjVXfu095CUNfkS7zY-tgZkrCfvcTUuTWz-PiIAEsSnhMUJPd7GdYkbUXWT5TppVU3XuVbP0q';

export const HOME_FEATURED_SUITES = [
  {
    id: 'mewar-royal-suite',
    name: 'The Mewar Royal Suite',
    badge: 'Lakefront View',
    description: 'Ornate scalloped arches, private jharokha balcony & lake panorama.',
    price: '₹14,999',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCNrNEhlrWXi8YKjt5pvdxenDrBf0WqOiOWJGy9l8UzHBpuD0nvfMmOYYruuEV5VXJg_VJRQWp6mbxlUNOaaHzRd2T7rPwot33Aw7w8teUdWdQ4yQl1cmLIpg4bGY1ESxunHMOFmg-M8o8hPx6OsmH65s9am0Pua6Z8obv5bBQg7W0sOfidCUOLyIW6T9If0FGTVYWranWfwSZEcEFUIU3Wk0wq7ZaYygp6AAtxXiL0AdyH6qlnFIvb',
    imageAlt:
      'A breathtaking heritage Udaipur hotel royal suite with ornate cusped arches, fine Persian carpets, a canopied king bed with brass inlays, antique wooden writing bureau, and sunbeam lighting through traditional colored glass windows.',
    specs: [
      { icon: 'aspect_ratio', label: '650 sq.ft' },
      { icon: 'bathtub', label: 'Clawfoot Tub' },
      { icon: 'balcony', label: 'Jharokha' },
    ],
  },
  {
    id: 'heritage-courtyard-chamber',
    name: 'Heritage Courtyard Chamber',
    badge: 'Courtyard Serenity',
    description: 'Original 18th-century fresco walls overlooking the central lotus fountain.',
    price: '₹8,499',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCaDFeew_Czyr-LRUhPPv3DqJGmv0dYcnh0wg8SJ_7n7ru1HdEpfP3wbxFv7M-DpBemUgY13FQYOHU4IuPsWpCod14r5qi8I8M0-9KexX0yQJ6yut-MnSjlj2jEarcz7HRzlQa3qJsB1lMl3B6rJf_F4P-G0bMsDDK7SrIxKZkviuXzt7Ut5BgqAThf0cY3faaGg4VF3PgEZ5lCe3UcyZSWO4tEXkeXXRw8coV-dR-G_BFbjxXy0y1u',
    imageAlt:
      'An opulent heritage haveli courtyard suite with hand-painted fresco murals depicting Rajput kings, warm lighting, luxurious linen bedding, teakwood furniture, and an arched doorway opening to a quiet jasmine courtyard fountain.',
    specs: [
      { icon: 'aspect_ratio', label: '480 sq.ft' },
      { icon: 'yard', label: 'Fountain Vista' },
      { icon: 'wifi', label: 'High-Speed' },
    ],
  },
];

export const ROOMS_DATA: RoomItem[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'garden-courtyard',
    badge: 'Garden Wing',
    badgeIcon: 'potted_plant',
    price: '₹8,499',
    size: '420 sq ft',
    rating: '4.9',
    description:
      'Peaceful garden retreat adorned with authentic Mewari frescoes, custom carved king bed, a private sunlit balcony, and an Italian white marble ensuite.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBijYF2jkC6DO4Xg0zbeFdwDcBdCFLPdRJUrmcfb4hr7PonhnOxYl3ieocmux-g87UejpON645iiet7if6sIXkgWP8BcsMoHDa82F4obwY3Yea-pLLN7WIFMC7OiTG1OXi1aYCQ949SyxIRL88F-kOnYbusN0ubeWW8dXBm7oCEyIgnX8qs3Axu1lWLs3KhOec3lrUIokd7XuPBi4fIZ7rwDTqBULvsp4GUXFlTe4JFMZm837nXQez',
    imageAlt:
      'Opulent heritage hotel deluxe bedroom in Udaipur with traditional Mewari floral frescoes, antique carved dark teakwood king bed, silk ochre throw pillows, private sunlit garden balcony overlooking blooming bougainvillea.',
    features: [
      { icon: 'king_bed', label: 'King Bed' },
      { icon: 'balcony', label: 'Private Balcony' },
      { icon: 'bathtub', label: 'Marble Ensuite' },
      { icon: 'yard', label: 'Garden View' },
    ],
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    category: 'lake-view',
    badge: 'Pichola View',
    badgeIcon: 'water',
    price: '₹12,999',
    size: '580 sq ft',
    rating: '4.95',
    description:
      'Immersive Lake Pichola panoramas framed by a hand-chiseled jharokha alcove, lavish royal king bed, deep soaking tub, and custom artisan pantry mini-bar.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQq9OVeosbkj3ZBrZnMT_3IuP1aPOKBTmU23m-B1Wo_TBEkHc9s8YaH9oQ2UZP4upTfOAf3GiXOOZzPA2kMFKUOfxniYYw5TfScknvJS8UaxnfvfhsI3IvhBk4OSBaDCtkDLpGdLFYj_0i7PKKmHkgFgqpfEtZLqiHZTusRRbKTq1ZuNABHYBR-itlJeVGcGdlm4YjNECCAwM0LabeiOoa5Lil38zcLRPG7EzGk-lh-9-eHvRJ_6yY',
    imageAlt:
      'Splendid luxury hotel bedroom in Udaipur overlooking sparkling Lake Pichola through an authentic carved sandstone Jharokha window, gold silk bolsters, chandelier, king size bed with brass inlay headboard.',
    features: [
      { icon: 'sensor_window', label: 'Jharokha Alcove' },
      { icon: 'hot_tub', label: 'Bespoke Soaking Tub' },
      { icon: 'wine_bar', label: 'Artisan Mini-Bar' },
      { icon: 'waves', label: 'Direct Lake Front' },
    ],
  },
  {
    id: 'executive-plunge-pool',
    name: 'Executive Room with Plunge Pool',
    category: 'plunge-pool',
    badge: 'Private Plunge',
    badgeIcon: 'pool',
    highlightBadge: true,
    price: '₹18,500',
    size: '750 sq ft',
    rating: '5.0',
    description:
      'Private open-air terrace lounge with a temperature-controlled heated plunge pool, grand 4-poster mahogany bed, and complimentary evening royal high-tea service.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqMcNPj8d4UX2c-NNPeF2rvC2czLRo0_iczKGB332kA0xAsepicNcG8IdN3qfzZm9bljUbG9bDLfDNohSjI38lyWlp78fNp5dQNo8Ogyenk9EeUS5nvxa5Ix9XbBn2suM5IrVY4LUHwkQv1or7wvRnR17MDUwLiqsb21BX6ndNWLpGVHG7jI9HeMdls58LZrDf4etyoDijA3rRNCPSNPEtcSWJfiXZOUheXO4gn7mT7m2i0dyzKBDC',
    imageAlt:
      'Exclusive Udaipur heritage suite private terrace with shimmering heated turquoise plunge pool, stone sun loungers under white linen canopies, carved Rajasthani sandstone parapet.',
    features: [
      { icon: 'pool', label: 'Heated Plunge Pool' },
      { icon: 'deck', label: 'Terrace Lounge' },
      { icon: 'bed', label: '4-Poster Bed' },
      { icon: 'coffee', label: 'Royal High-Tea' },
    ],
  },
  {
    id: 'maharaja-family-suite',
    name: 'Maharaja Family Suite',
    category: 'royal-suites',
    badge: 'Palace Flagship',
    badgeIcon: 'crown',
    highlightBadge: true,
    price: '₹27,000',
    size: '1,150 sq ft',
    rating: '5.0',
    description:
      'Two expansive master bedrooms connected to a lavish central living pavilion, dedicated 24-hour royal butler, and an uninterrupted panoramic Pichola terrace.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBNXtBNAPi8fpOM60g2NnkZOyLes6LayuDkKexcLK8zoQy15fd0pZTgwZo4y3JxKSz3Sa0QprIzdnrns4enrYe7rUi1sl_Ngdvr_D8-CK0ey1NxTwRi7MwHIhN4j8Vwt7O9S7aqgnUaB1W06oDPnrrFhyufUY9rULKR7-MLTGdHtV6Z0y3ugMkg5t22x1_M4KRBGplA5Ce_YAkPUugq5nobXmcbgDy_Tdv4JR9Hybv16OTUj9vbxoF',
    imageAlt:
      'Grand royal presidential suite interior in a palace hotel Udaipur, two majestic interconnected master bedrooms, high vaulted painted ceilings, antique Belgian crystal chandeliers.',
    features: [
      { icon: 'meeting_room', label: '2 Master Suites' },
      { icon: 'room_service', label: 'Private Butler' },
      { icon: 'chair', label: 'Living Pavilion' },
      { icon: 'landscape', label: 'Pichola Terrace' },
    ],
  },
];

export const STAY_INCLUSIONS = [
  { icon: 'breakfast_dining', title: 'Royal Breakfast', subtitle: 'Courtyard spreads' },
  { icon: 'directions_boat', title: 'Lake Boat Transfer', subtitle: 'Vintage mahogany vessel' },
  { icon: 'spa', title: 'Ayurvedic Botanicals', subtitle: 'Forest essentials bath set' },
  { icon: 'wifi', title: 'Wi-Fi 6 Ultra', subtitle: 'Estate-wide coverage' },
];

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'sheesh-mahal',
    name: 'Sheesh Mahal',
    subtitle: 'Royal Mewari Fine Dining',
    category: 'fine-dining',
    badge: 'Mewari Heritage',
    badgeIcon: 'award_star',
    description:
      'Shimmering mirror-inlaid dining room featuring slow-cooked royal Mewari recipes, Mathania-chili Laal Maas, Dum Biryani in clay vessels, fragrant saffron curries, and hand-curated cellar wines.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbP3B7VahL3ztfVTkpoSwS5Z8qCrVreNxXysP42lzzznNtCciYp8q7KDZkqu0Ebu9IGRnpXPzHWwqzpZgLCKKgmojEzwenA3PAIwdSTz1IChjrN3MlPmfRpEJo_HTOgtio5E7yR9FqUaC6NDabPa695LQglCXS15srxl2GNa4AToK7eyOWrsXQhErDcpTTMCuM9ntfYPDRP5ifxHGIPvOwA9-DLYCdMi2nUBmFEoqAwQgWnU0TfjHd',
    imageAlt:
      'Lavish royal dining room inside an authentic Indian haveli in Udaipur with intricate Thikri convex mirror mosaic glasswork walls, candlelit crystal chandeliers, velvet seating.',
    specs: [
      { icon: 'schedule', label: 'Timings', value: 'Lunch & Dinner' },
      { icon: 'checkroom', label: 'Dress Code', value: 'Formal / Heritage' },
    ],
    ctaLabel: 'Reserve a Table',
    drawerLabel: 'Specialties',
    drawerItems: [
      {
        name: 'Mewari Junglee Maas',
        tag: 'Signature',
        description:
          'Slow-braised organic lamb with charred Mathania red chilies and pure clarified butter.',
      },
      {
        name: 'Kesar Kasturi Shrikhand',
        tag: 'Dessert',
        description:
          'Whipped hung curd infused with Kashmiri saffron threads and pistachio slivers.',
      },
    ],
  },
  {
    id: 'jharokha-lounge',
    name: 'Jharokha Lounge',
    subtitle: 'High Tea & Artisanal Sunset Libations',
    category: 'lounge',
    badge: 'Lakeside Panorama',
    badgeIcon: 'water_drop',
    description:
      "Perched on the lake's edge with open-air carved arches, signature royal high-tea with silver samovars, single-origin coffees, and botanical craft cocktails designed for twilight reflections.",
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBMXc93L8fugsZdYdGR963Glz0lsYiVZREqMwooPjNdjlKwpiYjXrfI0wrG3f5astRooWnEYeEuK-F30mGS_psmzhqPBb_yJRgAwCMHD4gbzzK1ASe0s8mPBIAXDfmSIprEbO8s4ssXrRSnGCjQIJ870tIOFEFHFHHJyv1WDJ1HqzWyexAqUg7Txiq4-qYAAFsbtANKwTfnpP_yWvhQKx7IPn4nSojUxbTcEk1b8pcDOgfKLxBNDfZk',
    imageAlt:
      'Intricately hand-carved Jharokha stone balconies overlooking the sunlit tranquil waters of Lake Pichola at sunset, plush silk cushions, copper tea sets.',
    specs: [
      { icon: 'schedule', label: 'Hours', value: '11:00 AM – 11:00 PM' },
      { icon: 'local_bar', label: 'Experience', value: 'Sunset Cocktails' },
    ],
    ctaLabel: 'Reserve Table',
    drawerLabel: 'Beverages',
    drawerItems: [
      {
        name: 'Mewari Spiced Gin Tonic',
        tag: 'Mixology',
        description:
          'Infused with green cardamom, vetiver grass, star anise, and organic dry tonic.',
      },
      {
        name: 'The Maharani High-Tea Tray',
        tag: 'Patisserie',
        description:
          'Rose-scented almond scones, date tartlets, and cucumber-mint finger brioche.',
      },
    ],
  },
  {
    id: 'darbari-poolside',
    name: 'Darbari Poolside Deck',
    subtitle: 'Woodfired Charcoals & Private Cabanas',
    category: 'fine-dining',
    badge: 'Alfresco & Grills',
    badgeIcon: 'flare',
    description:
      "Alfresco woodfired pizzas, fragrant tandoori skewers straight from clay ovens, chilled regional botanical sodas, and secluded cabana candlelit dining under Rajasthan's stars.",
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDAFp7qJQHxeeKRig_MVe40LIpS_ZfaSphqGW9YSbT83b7odD2uP5QFaBhzi4Zsdr_5j535k-YztAE6OO-QNCdAO9fO8biA0Bo2WvkELHx0gw7a5UPGQR_WmGqgLfvNz2bA1ibAWIyUry8MvMUJU25VjRRl13Kw2N3Jax3uuxXvhel501CdqZLVbG7DA1leyV3a5ZtxDhGuO01rDz1hESEFtySvU-HNqnWcPQH5RHLlPjWfc5Xz_vn',
    imageAlt:
      'Romantic alfresco poolside stone deck adorned with private white canopy cabanas, glowing candle lanterns, woodfired copper pizza oven.',
    specs: [
      { icon: 'schedule', label: 'Dinner Service', value: '06:30 PM – 11:30 PM' },
      { icon: 'deck', label: 'Seating', value: 'Private Cabanas' },
    ],
    ctaLabel: 'Reserve a Table',
    footerNote: 'Cabanas Limited',
  },
  {
    id: 'in-suite-dining',
    name: '24/7 In-Suite Dining',
    subtitle: 'Bespoke Heritage Sanctuary Service',
    category: 'fine-dining',
    badge: 'Personal Butler',
    badgeIcon: 'room_service',
    description:
      'Bespoke private dining arranged inside your royal chamber or upon your private jharokha balcony. Available continuously with personalized multi-course arrangements.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1_gKYwtVMWP1AQX4J8geWikUM4myhQ4a8FOuvA7u7JvVzLXIltEGDtJ7GDLNTGDU4kOq5vbFsp_hfXmfG2oHlInkiTxEbGdmv-RK2hAwEtsAlB9lJFlDRqVluB0NplOI5sLn23_yURL_TVb1HnltCuXGkAADPS4aBIncu9NRJRAshpsXMHI8hhMkJXgkmHifXKpWRABJ-2rbUleGlbGhNLJUnraPmPWKYN2mp5kRL8J6_F1vaywzB',
    imageAlt:
      'Opulent private hotel suite terrace breakfast in Udaipur overlooking Lake Pichola with an antique silver cloche, fresh pomegranate bowls, royal flatbreads.',
    specs: [],
    inRoomNotice: {
      title: "Dial '0' from Suite Phone",
      subtitle: 'Instant Butler Dispatch',
      badge: '24 Hours',
    },
  },
];

export const CULINARY_EXPERIENCES: CulinaryExperience[] = [
  {
    id: 'royal-thali',
    title: 'Royal Thali Tasting Menu',
    venueKey: 'Royal Thali Tasting',
    tag: '12-Course Degustation',
    description: 'A majestic chronological tasting through Udaipur, Jaipur, and Marwar palaces.',
    metaIcon: 'timer',
    metaText: '2.5 Hours',
    ctaLabel: 'Inquire Tasting',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyQjSMTAnw0IHhzvZHihSiae4reBN2uk6n9fWPWDn_UH8lrstx6XYpyF39LQtKkTL6OPe1H0_Cf1T0PNE9dphru9aEmZwwTb-Ja2dCbyej9a8Fpkm0ndRi35jQ8vB-Cld6hDN29NAqpt3iQb_lb9lqCa8rC_WZxIBRvLoNnI9D_C2B5bfYZXXqPuedPBBedg9GZ55bwI2o72TUCWfzovBiY_x8zzm9ofNcquGHW4KxU3oJKMV03mjk',
    imageAlt:
      'Magnificent 24-karat gold-plated royal Rajasthani Thali dish surrounded by handcrafted silver katoris.',
  },
  {
    id: 'private-pier',
    title: 'Private Pier Candlelight',
    venueKey: 'Private Pier Candlelight',
    tag: 'Exclusive 1 Couple / Eve',
    description: 'Intimate waterside dining accompanied by live classical Jal-Tarang musicians.',
    metaIcon: 'favorite',
    metaText: 'Custom 5 Courses',
    ctaLabel: 'Reserve Pier',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBKD9sAfwjXWYeEmyi50ahLOxSNRw298b7wurRgZF9-Qr0NtaFsODpmHkTycZMJOhuiDII7GCO4A_coKbF35FMtBuUyZH_4x6jiQU3gCwGvoKDSbINelSJgeAJiyRGyuLkoqZkO4iFEjzGc2OOC2Bl1LDHatxCt8xFG9Hab0Z3HGZFLfZ_T0LS-WCh-6sZ3AHpIGiJq0qaXO5coRx-t1DnfFe2kVZTutT850ijXzhxrUi-8OlV31rcS',
    imageAlt:
      'Extremely romantic single dining table positioned at the tip of a private marble pier jutting into Lake Pichola at twilight.',
  },
  {
    id: 'spice-masterclass',
    title: 'Heritage Spice Masterclass',
    venueKey: 'Heritage Masterclass',
    tag: 'Interactive Culinary Session',
    description:
      'Learn secret spice tempering and slow-roasting techniques directly from our Khansamas.',
    metaIcon: 'skillet',
    metaText: 'Morning Session',
    ctaLabel: 'Join Class',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD-iDTt9XxBXGDbSpgiQN5q-Ca6sXGYQG3OuEEG57hPvxPAIrYRKBFEAWe0ocaEV-2HITxd-v2WKVTj36h6T0xzbxYBsBczWmgTRbRcA9o-Mev43eLtcrod4QSMy7cx6tl8788wZSeddT1UMBYcuMPbRsDTUtfVwjtGaz_6m6V57j8peZARVojbRaNqCNhTbFnIpwbnOU7fKSJ3MejLwnOumrBSzwYu5snxQnugeYk_BjXb-oAcR_EY',
    imageAlt:
      'An expert royal Indian master khansama chef demonstrating fragrant whole spices and simmering clay pots.',
  },
];

export const SIGNATURE_ENCOUNTERS: SignatureEncounter[] = [
  {
    id: 'sunset-cruise',
    title: 'Private Lake Pichola Sunset Cruise',
    category: 'lake',
    badge: 'Lake Activity',
    scheduleLabel: 'Daily at 5:00 PM • 90 Mins',
    scheduleIcon: 'schedule',
    price: '₹8,500',
    description:
      "Glide upon the tranquil waters of Pichola aboard our restored royal wooden barge. Savor chilled vintage champagne and artisanal Mewari hors d'oeuvres while a live bansuri (flute) maestro plays ragas beneath the pink-amber sunset.",
    highlights: [
      { icon: 'wine_bar', label: 'Champagne' },
      { icon: 'music_note', label: 'Live Flute' },
    ],
    bookingKey: 'Sunset Cruise',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZFA25zH0Ek6PC90lZ48SEfRa2QmLf66yol9B0ztHzZoTg1LnkmOHNGRqYFVlNsVzidpQ-xfZ51xnFL20JeFVOzm5Nt9q-HLBHV7oqvpGKP-TEXwURyJ6LBNZZxq1uYxBNZ7Da0SG3T1GK7yHVhFzQgAlAEwDFN7M0eA5JqZ8RymRT7iUBLjD8izZelh_z36z8EMkYtt_AwjTX9LtWBg_5C6Kg60Q8tO_pZ7ZAq5jOFUMBrWIZk14G',
    imageAlt:
      'Golden hour photograph of a traditional hand-carved royal wooden boat gliding gently across Lake Pichola in Udaipur.',
  },
  {
    id: 'jiva-spa',
    title: 'Jiva Ayurvedic Spa & Thermal Stepwell',
    category: 'wellness',
    badge: 'Wellness & Spa',
    scheduleLabel: 'Holistic Rituals • 120 Mins',
    scheduleIcon: 'spa',
    price: '₹6,200',
    description:
      'Surrender to millennial-old healing Vedic therapies, warm herb-infused Abhyanga massages, and sound baths. Conclude your rejuvenation by floating inside our subterranean heated stepwell pool overlooking the lake horizon.',
    highlights: [
      { icon: 'pool', label: 'Stepwell Pool' },
      { icon: 'self_improvement', label: 'Abhyanga' },
    ],
    bookingKey: 'Ayurvedic Spa',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDEXzCQHA0doyxaDZlAVPGyULWrmuVsQE0GKj_MmgvL0PquRqLfxaexjRnwwNCJS4CTfbmWDVI1-Bzk9OXSwqDfU5ZUX5yq-WB5UZ0FgAb5tUwI5aDHG_5DmRnyUTjFODp6rLs1_qxeHrhwcA7MRae_NtvysEqcBOFVQM7eK_9U9ZsvpvpzghQ7ja3HLDmewr8qENkq8jdPrqdOXsMTyiXp8TzwaLmA2XC4j9m1uNeC2ieP1NQ3atRK',
    imageAlt:
      'Serene luxury Indian palace spa sanctuary in Udaipur featuring a heated sandstone stepwell baori infinity pool reflecting Lake Pichola.',
  },
  {
    id: 'haveli-walk',
    title: 'Heritage Architectural Haveli Walk',
    category: 'wellness',
    badge: 'Heritage Walk',
    scheduleLabel: 'Morning Walk • 60 Mins',
    scheduleIcon: 'explore',
    price: 'Complimentary',
    description:
      'Uncover the palace secrets led by our resident royal historian. Discover untouched 18th-century frescos, secluded Zenana courtyards, subterranean armories, and the dazzling mirror mosaics of the private Sheesh Mahal gallery.',
    highlights: [
      { icon: 'menu_book', label: 'Historian Guide' },
      { icon: 'museum', label: 'Frescos' },
    ],
    bookingKey: 'Haveli Walk',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAGz4cgUZv1KgnJstHWPxgR2Xhnp-VZD_JzTaYZrmJR-vb2gdV3irgw0s8ZHK5ovyIEr70X8BiJYO-CXa38JbTTg-SHEAQL-jE0mUvRMJDT-3TiAVTDsFdSmrrSdMXUpkZ7NZuU8yVVGwyt9blsttoNGmqkZaALEg-llQJ94HoyWAfFEzlqvc0iY0-2VSMz7q-kFuiTCbTKJz_Pkz2Iaqy7L00q8I0RJ8aJzTlZ-zQ80yq7fF-MG-T_',
    imageAlt:
      'Interior courtyard and mirror-encrusted Sheesh Mahal hall in an 18th century Udaipur palace haveli.',
  },
];

export const WEDDING_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDPVJz5pl4l0cC6MNrq7yAxIleDkz2TIrPUCoF_tRYgSXSG9FyD354m9hGwhELQ2JHLT98h0LkolB5hO4GVwl1lVzS3YeWmslfeuKxLXuW-I4MLXIM9kA2EGqIW8kCcVkmfIJL9u3KhF2HV39jLAL0mRRix2MLJ-TFFdyhs0cFk_vqZmY6nlhaELJQztA_Oi29yK08sK4hnTUot_VaqywDFE0iU_MQ0lK0zdSojmyw8HSKuNxb2dEX2';

export const HOTEL_AMENITIES = [
  {
    icon: 'wifi',
    title: 'High-Speed Wi-Fi',
    description: 'High-bandwidth 1 Gbps fiber throughout courtyard, suites & pool.',
  },
  {
    icon: 'concierge',
    title: '24/7 Front Desk',
    description: 'Around-the-clock royal butler assistance and seamless check-ins.',
  },
  {
    icon: 'ev_station',
    title: 'Valet & EV Charging',
    description: 'Secure shaded parking with rapid Level-2 EV charging ports.',
  },
  {
    icon: 'fitness_center',
    title: 'Fitness Sanctuary',
    description: 'Technogym cardio, free weights, and lakefront sunrise yoga deck.',
  },
  {
    icon: 'directions_car',
    title: 'Vintage Car Fleet',
    description: '1938 Rolls-Royce & classic Jaguar transfers from airport or station.',
  },
  {
    icon: 'currency_exchange',
    title: 'Currency Exchange',
    description: 'Authorised multi-currency cash counter and concierge vault.',
  },
];

export const OVERVIEW_FACILITIES = [
  { icon: 'wifi', title: 'Free Wi-Fi', subtitle: 'Ultra-fast optical fiber coverage property-wide.' },
  { icon: 'restaurant', title: 'Sheesh Mahal', subtitle: 'Royal Mewari fine dining and mirrored terrace.' },
  { icon: 'room_service', title: 'Room Service', subtitle: '24/7 silver-service gourmet in-room dining.' },
  { icon: 'ev_station', title: 'Valet Parking', subtitle: 'Complimentary EV charging & private parking.' },
  { icon: 'concierge', title: '24/7 Front Desk', subtitle: 'Bespoke concierge for boat charters & tours.' },
  { icon: 'pool', title: 'Stepwell Pool', subtitle: 'Temperature-controlled pool with lake horizon.' },
  { icon: 'diversity_3', title: 'Darbar Hall', subtitle: 'Imperial banquet & conference hall up to 450.' },
  { icon: 'spa', title: 'Ayurvedic Spa', subtitle: 'Holistic treatments with royal herbal oils.' },
];

export const OVERVIEW_ROOMS = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    badge: 'Garden Courtyard',
    highlight: false,
    price: '₹8,499',
    description:
      'Peaceful garden retreat decorated with authentic Mewari frescoes, carved teakwood furnishings, and modern amenities.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDGz6qwHMb2xNaFS6d8sRvzZUUYg-jFJVj-qwloPTwYQ3U2R0zURWqe6tQMwqTkHKfq80oTP-oa5NaDaJd-lTWYd7RbcdOFfuSAa2oXWwq-LR3rOikBUP7qE2ReI9rfTIwQTSxPrkjDQWYsv81W0zckfKv-7M8gKrkAMFhTXGvqRhA-BX6jIpknCwkNPDQ0oAZmp7X_aAbAGY3LzKLAYL6KwrapOWAb-BDv8l6iRoZnqK77XFMc24Ik',
    specs: [
      { icon: 'king_bed', label: 'King Bed • 420 sq ft' },
      { icon: 'balcony', label: 'Private Balcony' },
      { icon: 'bathtub', label: 'Marble En-suite' },
      { icon: 'wifi', label: 'Free High-speed Wi-Fi' },
    ],
  },
  {
    id: 'premium',
    name: 'Premium Room',
    badge: 'Lake View',
    highlight: true,
    price: '₹12,999',
    description:
      'Features a hand-chiseled Jharokha alcove with uninterrupted vistas across sparkling Lake Pichola and the City Palace.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQsRnb4nGGsegdotJk2uY3hFHOBtX72MeGzS_hgMgax43zoklI6HpTg4zZSOjlgCJjyaIZ-CXF8mOlLBq6VAnvh1c9m_VKeR6IBD6rC0OZychILUl80cVRz23SwNgxI-zCgypHuNwD_uM1uSNNL4lYxOVn62jqnQ9zwykYt04QZCSLD9cV48IHGdJuezm6fPU3dL-JuZYaEVP0isOjYze-eTx4AkyJgEtL1ezJDK1gbldRM17Gs4py',
    specs: [
      { icon: 'bed', label: 'Royal King • 580 sq ft' },
      { icon: 'window', label: 'Jharokha Seating' },
      { icon: 'hot_tub', label: 'Deep Soaking Tub' },
      { icon: 'local_bar', label: 'Artisan Mini-Bar' },
    ],
  },
  {
    id: 'executive',
    name: 'Executive Room',
    badge: 'Plunge Pool Access',
    highlight: false,
    price: '₹18,500',
    description:
      'Grand four-poster antique bed with private terrace lounge and curated daily evening royal chai & sitar service.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC10BbRbeEVXduR6SPvuJuTN4bXwTtJbTj9fgz-fZZ4105lo-gMLkiHXxgaSfpXeSzK47VJHErr7qcfAMfST78wXFfOoQRAEOWGZ7HaS6KQlmhTBFFqdRvKrsgYC-UPC_lTnG0jcpvy6U6cfwq6sAFsa5ZArSPBkvAtBGIE3rOgnUdYi6GADz6cWe3ROWAgFL94eS7Yti7uV8KeKR8Y2OFak8fxElqvgqQVkM2GLFVBVw_eU_zplHar',
    specs: [
      { icon: 'bedroom_parent', label: '720 sq ft • 2 Guests' },
      { icon: 'deck', label: 'Private Terrace' },
      { icon: 'pool', label: 'Plunge Pool' },
      { icon: 'coffee', label: 'Daily Royal Tea' },
    ],
  },
  {
    id: 'family',
    name: 'Family Suite',
    badge: 'Butler Included',
    highlight: true,
    price: '₹27,000',
    description:
      'Two expansive master bedrooms connected by an imperial living pavilion, private pantry, and 24/7 dedicated butler service.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbgEAVXa4RPA3Y0QNW5H2UTfVx6o0VeZLPMGCbLX_nRDOUxFxHu36KaH1NExTNGTRk7CZzQtyBC--NGatFadPn-bUUtEq1GNT0ff4VvXpTvA8P_wYanMJYkXeW8OKQ2nk3jys66TvDU4L6sKqwYXWY2CYFpe51LbWIpxfwr8hGAlxG8eKGHEhvGULGtx5QqjncCr_XtOK_yo23BPJwDQAVRzEE6yt1uZ9pSJPg3ZMd35yt8OjFH1jG',
    specs: [
      { icon: 'family_restroom', label: '1,150 sq ft • 5 Guests' },
      { icon: 'living', label: 'Living Pavilion' },
      { icon: 'room_service', label: 'Dedicated Butler' },
      { icon: 'panorama', label: 'Lake Panorama' },
    ],
  },
];

export const OVERVIEW_OFFERS = [
  {
    badge: 'Save 20%',
    meta: 'Min. 2 Nights',
    title: 'Weekend Royal Escape',
    description:
      'Includes a complimentary private sunset heritage boat cruise, breakfast in bed, and late 4:00 PM checkout.',
    price: 'From ₹14,999',
  },
  {
    badge: 'Family Special',
    meta: 'Kids Under 10 Free',
    title: 'Family Heritage Package',
    description:
      'Complimentary cooking masterclass with master chefs, evening puppet show, and spacious interconnected suites.',
    price: 'From ₹21,500',
  },
  {
    badge: 'Romantic Ritual',
    meta: 'All Inclusive',
    title: 'Couple & Honeymoon Sanctuary',
    description:
      'Private candlelit pavilion dinner with live flute, sparkling wine, and 60-minute signature couples spa ritual.',
    price: 'From ₹32,000',
  },
  {
    badge: 'Work & Wellness',
    meta: '7+ Nights',
    title: 'Long Stay & Remote Retreat',
    description:
      '35% savings for extended stays, ergonomic workstation, high-speed dedicated bandwidth, and daily laundry service.',
    price: 'From ₹6,500/nt',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'stone-filigree',
    label: 'Stone Filigree',
    category: 'palace-grounds',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXurt-AtTotibpCe3zOYNyFhhhtC4wmGFOUTg-JxiYNod-tg-hMupTNabVdgPQ3VFRaJB_yPGwSZjHzXlsnlk78rFyxpmsP8zPrh5HVWclriJxv-cHVuTPFgRBpFEloKGdHcFNyLzo8dIJZXJ4pBBN4W2B65YaplZG679w39fK7rubaJcQCOEM5JVXR7PCQbXB9-JdFpZQKA-buG20VaTbEu57XBJa2_0Yxzp-Ynr0TRzZPp3sTVui',
    alt: 'Intricate golden sandstone carved Jharokha window at The Haveli Udaipur framed with blooming pink bougainvillea.',
  },
  {
    id: 'stepwell-pool',
    label: 'Stepwell Pool',
    category: 'stepwell-pool',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCmiluybIAp-3atfpqg2Yh-enFlnN5ChRQcWpDK3QueZT1Y8rr2OCgMKKj3CQciQLs0zFLfUfCNK4QepBqV78JGYrCqcdsp3zcZOihBeRtCECk-1oGhPFrlDbTVP37xxtGhUQTvdoRTo1TvM89r0an4wYY73dSPlmhk2VxjT5zpuV3GCkkI8RZ-sT-eqxLy8wY59usd52r2kLOQiLSOMzEyYoI1w3x3jxSnTj7Gw3OKCuWQw_62Dpsa',
    alt: 'Traditional Rajasthani stepwell swimming pool with clear turquoise water, carved stone steps, and antique sun loungers.',
  },
  {
    id: 'private-jetty',
    label: 'Private Lakeside Jetty at Dusk',
    category: 'palace-grounds',
    featured: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvQvl8jxgE2op4Gmm-8TZmkO1EGVWIKFBGh8r2PWbnxgAcAoUrLGaYeD7i3XONlfTjMcIJpYXU_jFO9kftqSn8iz6ZmRJtWWWKopciePPJk4cfMN61DUqUxo-AATgyGyLS-2R7xK15kJ-KUWioZBuS7n7fdVR6Gr9Z4_mmf5OlkcKBtsMwY9bASUYRqF7HN-C7MX69jPAqn7hTkdt45jh89cX0KT7SOEW9t1mgFMP0s7TylYW7nfB5',
    alt: 'Panoramic sunset across Udaipur Lake Pichola showing The Haveli Grand Heritage hotel glowing with amber lights.',
  },
  {
    id: 'weddings',
    label: 'Weddings',
    category: 'royal-suites',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDirhXd5TgQA_SAz-__dD3qZaSNeo7eVQz3NjXPXC9e7JYotbxXCmxq-Ts0erRdHaOaQgnVpBVN2FVcRAjekMeZvLbvg6IybtIHuXxotzWB5GRqnb5fwvUWtikJ0Kw4-BdHnlQVSNc85K1qjic2d12H0MYAuwr_uk2dFwN3XRtct4-QYbNuu34h7-qTOGYb2shxagdmbyO2ohBgV0fiL2qAq-jZZNGAhArdwAEMb2NWdZyq3BB4d0iS',
    alt: 'Luxury wedding mandap decorated with marigold garlands inside the palatial marble courtyard of The Haveli.',
  },
  {
    id: 'bespoke-dining',
    label: 'Bespoke Dining',
    category: 'dining-bar',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCEN9oI_g8KZK7ckawENWOAi_T76tU6V10ai58RLxRl7HyglcFLuHSLbo-J7coHSd5V5LQayKEkWbOr_GCeRMKIUyxOtx7onmPQU6As9eC1z2QePpmkjOW0_d4ltrXCG7fO-AhH4FF3dmDI2rlP_CFq4y5hX68GnJOcZn41RYlYdQRRgTyjHWCLGTFsys_cMR-c9Ze8vFyyOFMjiHPKBMicAnpGDK6xueBSuQ5nM4k4g0YXRix_w0D7',
    alt: 'Intimate candlelit royal dining room table laid out with handcrafted copper tableware and rose petals.',
  },
];

export const OVERVIEW_REVIEWS = [
  {
    date: 'Stayed Sept 2024',
    quote:
      '“The hospitality in Udaipur is world-famous, but The Haveli takes it to a celestial level. The sunset boat pickup was unforgettable, and breakfast overlooking the palace was surreal.”',
    author: 'Ananya & Vikram Sharma',
    location: 'Mumbai, India',
    badge: 'Verified Stay',
  },
  {
    date: 'Stayed Aug 2024',
    quote:
      '“Felt like royalty from the minute we arrived. The heritage details, jali stone carvings, and the rooftop Sheesh Mahal dinner made our 10th anniversary magical.”',
    author: 'David & Sarah Miller',
    location: 'London, United Kingdom',
    badge: 'Verified Stay',
  },
  {
    date: 'Stayed Oct 2024',
    quote:
      '“Exceptional corporate retreat. Seamless high-speed Wi-Fi, magnificent conference rooms, and staff who anticipate your every need.”',
    author: 'Rajesh Singhania',
    location: 'Delhi, India',
    badge: 'Executive Patron',
  },
  {
    date: 'Stayed Oct 2024',
    quote:
      '“The stepwell infinity pool and the morning flute recital in the courtyard gave such peace. Truly a spiritual and luxurious refuge.”',
    author: 'Priya Deshmukh',
    location: 'Bangalore, India',
    badge: 'Verified Stay',
  },
];
