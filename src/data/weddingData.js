/**
 * Comprehensive Data Repository for Wedding Designer App ("New Decor")
 * Localized specifically for Andhra Pradesh, India with Indian Rupee (₹) Currency.
 */

export const BRAND_INFO = {
  name: "Wedding Designer App",
  tagline: "New Decor",
  description: "A premier wedding planning and decor application designed to help couples across Andhra Pradesh, India organize their dream celebrations with authentic Telugu traditions and vintage rustic elegance.",
  established: 2018,
  happyCouples: "12,400+",
  curatedVendors: "850+",
  satisfactionRate: "99.4%",
  contact: {
    phone: "+91 866 548 3326",
    email: "namaste@weddingdesignerapp.in",
    address: "Plot No. 42, Heritage Valley Road, Benz Circle, Vijayawada, Andhra Pradesh 520010, India",
    hours: "Mon - Sat: 9:00 AM – 8:00 PM IST",
    state: "Andhra Pradesh",
    country: "India",
    serviceHubs: [
      "Vijayawada",
      "Visakhapatnam",
      "Tirupati",
      "Rajahmundry",
      "Guntur",
      "Kakinada",
      "Nellore",
      "Kurnool"
    ]
  }
};

// 1. HOME & TRENDS
export const FEATURED_TRENDS = [
  {
    id: "trend-1",
    title: "Warm Honey & Terracotta Pelli Mandapams",
    category: "Stage Decor",
    tag: "Trending 2026",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    description: "Handcrafted wooden mandapam pillars adorned with yellow marigold cascades, fresh Madurai mallipoo, and brass deepams.",
    badge: "Most Loved"
  },
  {
    id: "trend-2",
    title: "Vintage Chalkboard & Brass Welcome Signage",
    category: "Stationery & Entry",
    tag: "Rustic Signature",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    description: "Calligraphed Telugu & English wedding greeting boards framed in teak wood with mango leaf toranams.",
    badge: "Eco-Friendly"
  },
  {
    id: "trend-3",
    title: "Heirloom Andhra Pattu & Zardozi Lehengas",
    category: "Bridal Attire",
    tag: "Couture",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
    description: "Pure Dharmavaram and Uppada silk drapes hand-woven with antique temple borders and sunset peach tones.",
    badge: "Artisan Handcrafted"
  },
  {
    id: "trend-4",
    title: "Canopy of 1,000 Amber Bulbs & Jasmine",
    category: "Lighting & Venue",
    tag: "Evening Magic",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
    description: "Suspended warm filament bulbs floating above royal outdoor pandiri seating along the Godavari & Krishna riverfronts.",
    badge: "Signature Vibe"
  }
];

// 2. ABOUT US
export const ABOUT_STORY = {
  headline: "Crafting Soulful Andhra Celebrations with Rustic Elegance",
  subheadline: "Honoring Telugu heritage with modern digital convenience across Andhra Pradesh.",
  paragraphs: [
    "Wedding Designer App was born out of a desire to make wedding planning across Andhra Pradesh transparent, culturally profound, and breathtakingly beautiful. From grand Pelli Pandiris in Vijayawada to oceanfront beach vows in Visakhapatnam, we celebrate the deep sanctity of Andhra weddings.",
    "Our interactive platform bridges traditional artisanal craft with digital convenience. With real-time budget forecasting in INR (₹), digital wedding invitations with Telugu & English motifs, and hand-vetted Andhra artisans, you can design every milestone stress-free."
  ],
  values: [
    {
      title: "Artisanal Craftsmanship",
      desc: "Every floral garland, wooden mandapam pillar, and brass diya arrangement is designed with intentional sacred care.",
      icon: "Sparkles"
    },
    {
      title: "Smart INR (₹) Budgeting",
      desc: "Transparent Indian Rupee estimates that calibrate to your guest count, catering, and decor scale.",
      icon: "Calculator"
    },
    {
      title: "Verified Andhra Vendors",
      desc: "Hand-vetted decorators, Nadaswaram artists, photographers, and caterers across Visakhapatnam, Vijayawada, and Tirupati.",
      icon: "ShieldCheck"
    },
    {
      title: "Complete Pelli Coordination",
      desc: "Pelli Choopulu, Mehendi, Sangeet, Muhurtham, and Reception management under one digital roof.",
      icon: "CalendarHeart"
    }
  ]
};

// 3. WEDDING THEMES
export const WEDDING_THEMES = [
  {
    id: "traditional-royal",
    title: "Amaravati Royal Heritage",
    category: "Traditional",
    badge: "Timeless",
    subtitle: "Carved wooden pillars, brass kalyana deepams & fragrant marigolds",
    palette: ["#8C3E00", "#FF9644", "#FFCE99", "#562F00", "#D4AF37"],
    description: "Steeped in royal Andhra grandeur. Features temple-inspired jali work, brass Urulis with floating lotuses, fresh mango leaf toranams, and deep marigold garlands.",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
    vibe: "Sacred, Imperial & Auspicious",
    recommendedSeason: "October – March (Wedding Season)"
  },
  {
    id: "vintage-rustic",
    title: "Honey Rustic Wood Pandiri",
    category: "Rustic",
    badge: "App Signature",
    subtitle: "Solid teak structures, handwoven cotton drapes & warm amber string lights",
    palette: ["#562F00", "#FF9644", "#FFFDF1", "#7A8450", "#EEDBBE"],
    description: "Our signature 'New Decor' aesthetic. Rustic timber benches, chalkboard entry signs, clay pot floral centerpieces, and warm glowing lanterns.",
    image: "https://images.stockcake.com/public/3/2/1/321e4bff-dc8d-4ad6-b007-77d6b6a40025_large/rustic-outdoor-wedding-stockcake.jpg",
    vibe: "Intimate, Earthy & Soulful",
    recommendedSeason: "Year-Round in Andhra"
  },
  {
    id: "modern-minimalist",
    title: "Modern Botanical Mandapam",
    category: "Modern",
    badge: "Chic",
    subtitle: "Geometric brass arches, white tuberoses & pure linen",
    palette: ["#FFFDF1", "#FFCE99", "#8E9775", "#2C3531", "#E28743"],
    description: "Sleek architectural mandapam framed with fresh white lilies, eucalyptus sprays, brass accents, and minimalist aesthetic lines.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    vibe: "Contemporary, Serene & Classy",
    recommendedSeason: "November – February"
  },
  {
    id: "luxury-celestial",
    title: "Nizam & Kakatiya Palace Grandeur",
    category: "Luxury",
    badge: "Opulent",
    subtitle: "Crystal chandeliers, cascading wisteria & mirror aisle",
    palette: ["#18120C", "#FFD4A3", "#FF9644", "#F4EFE6", "#C5A059"],
    description: "An extravagant royal dreamscape with 20-foot hanging floral ceilings, kinetic chandeliers, mirrored ramp for the bridal walkway, and grand orchestral ambience.",
    image: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=900&q=80",
    vibe: "Glamorous, Grand & Majestic",
    recommendedSeason: "Winter Evenings"
  },
  {
    id: "bohemian-meadow",
    title: "Konaseema Riverfront Boho",
    category: "Boho",
    badge: "Scenic",
    subtitle: "Pampas grass plumes, rattan lanterns & warm macrame",
    palette: ["#FFCE99", "#FF9644", "#D36B39", "#A67B5B", "#FFFDF1"],
    description: "Godavari riverfront setting with cane wicker seating, dried floral arrangements, terracotta pottery, and sunset lawn ambiance.",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
    vibe: "Whimsical, Nature-Infused & Cozy",
    recommendedSeason: "December – February"
  },
  {
    id: "coastal-breeze",
    title: "Vizag Bay Sunset Shore",
    category: "Destination",
    badge: "Coastal",
    subtitle: "Driftwood mandap, seafoam silk drapes & beach torches",
    palette: ["#FFFDF1", "#FF9644", "#562F00", "#769FCD", "#F7D070"],
    description: "Oceanfront vows along Rushikonda Beach with natural wooden mandap, breezy ivory linen drapery, and sunset views over the Bay of Bengal.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    vibe: "Romantic, Calming & Coastal Andhra",
    recommendedSeason: "October – March"
  }
];

// 4. STAGE DECORATION
export const STAGE_DESIGNS = [
  {
    id: "stage-1",
    title: "Terracotta Lotus Kalyana Mandapam",
    type: "Traditional Mandapam",
    capacity: "Up to 30 On-Stage Guests & Priests",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
    highlights: ["Hand-carved wooden jalis", "Fresh Madurai jasmine & marigold malas", "Brass urulis with floating red lotuses", "Warm ambient footlights & deepams"],
    priceRange: "₹2,50,000 – ₹4,50,000"
  },
  {
    id: "stage-2",
    title: "Whispering Wisteria & Rose Backdrop",
    type: "Reception Backdrop",
    capacity: "Panoramic 35ft Stage Width",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    highlights: ["Over 5,000 fresh blossom stems", "Warm amber LED fairy light curtain", "Velvet royal couple sofa", "Raised stage with beige luxury carpet"],
    priceRange: "₹1,80,000 – ₹3,20,000"
  },
  {
    id: "stage-3",
    title: "Geometric Brass & Glass Chandelier Stage",
    type: "Grand Lighting Stage",
    capacity: "Indoor AC Kalyana Mandapam",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
    highlights: ["16 vintage crystal chandeliers", "Warm amber dimmer control", "Gold-leaf geometric framing", "Custom illuminated couple monogram"],
    priceRange: "₹3,50,000 – ₹6,00,000"
  },
  {
    id: "stage-4",
    title: "Rustic Teak Pelli Pandiri with Natural Greens",
    type: "Outdoor Lawn Stage",
    capacity: "Lawn & Courtyard Setup",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    highlights: ["Natural teak wood construction", "Eucalyptus & rose climbing vines", "Hand-loomed cotton drapes", "Chalkboard Telugu Muhurtham plaque"],
    priceRange: "₹1,50,000 – ₹2,80,000"
  }
];

// 5. VENUE DECORATION (Andhra Pradesh Locations)
export const VENUE_SETUPS = [
  {
    id: "venue-indoor",
    title: "Amaravati Grand Ballroom & Royal Mandapam, Vijayawada",
    setting: "Indoor AC Kalyana Mandapams",
    guestCapacity: "300 – 1,200 Guests",
    image: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=900&q=80",
    features: ["Acoustic-treated pillarless hall", "Grand ceiling draping & crystal fixtures", "Custom wooden stage & mandap platform", "Dedicated Andhra Vindu Bhojanam hall"]
  },
  {
    id: "venue-outdoor",
    title: "Konaseema Coconut Grove & Riverfront Pavilion, Rajahmundry",
    setting: "Outdoor Lawns & Resorts",
    guestCapacity: "200 – 700 Guests",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
    features: ["Lush green coconut tree canopies", "Festoon fairy light network", "River-view mandapam platform", "Open-air live cooking stalls"]
  },
  {
    id: "venue-garden",
    title: "Tirupati Foothills Heritage Courtyard & Kalyana Vedika",
    setting: "Garden & Temple Setups",
    guestCapacity: "150 – 500 Guests",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyMf5_sAvxypELT52KSuL-I06zlQK9SJFTtVZvxNg8gZCTWen0MsQdC1M&s=10",
    features: ["Sacred temple architecture background", "Brass diya avenue lighting", "Traditional floral mandapam with lotus ponds", "Serene spiritual ambience"]
  },
  {
    id: "venue-beach",
    title: "Rushikonda Cove & Varun Bay Oceanfront, Visakhapatnam",
    setting: "Andhra Beach Weddings",
    guestCapacity: "150 – 600 Guests",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    features: ["Raised teak barefoot walkway", "Bamboo cabanas with flowing silk drapes", "Bay of Bengal sunset panoramic backdrop", "Nightfall fireworks permission"]
  }
];

// 6. BRIDAL COLLECTION
export const BRIDAL_COLLECTION = [
  {
    id: "bride-1",
    name: "Saffron Rust Zardozi Wedding Lehenga",
    category: "Lehenga",
    material: "Hand-spun Raw Silk & Organza",
    color: "Deep Honey & Rust Orange",
    price: "₹1,85,000",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    description: "Detailed with antique bullion embroidery, gota patti borders, and double dupatta with honey peach veil."
  },
  {
    id: "bride-2",
    name: "Heirloom Dharmavaram & Kanjeevaram Gold Silk Saree",
    category: "Saree",
    material: "Pure Mulberry Silk & Real Zari",
    color: "Warm Gold & Terracotta Red",
    price: "₹1,25,000",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80",
    description: "Woven by master weavers with peacock motifs, contrasting honey borders, and heavy maggam work blouse."
  },
  {
    id: "bride-3",
    name: "Handcrafted Champagne Raw Silk Reception Gown",
    category: "Reception Dress",
    material: "French Corded Lace & Pure Raw Silk",
    color: "Warm Ivory & Honey Cream",
    price: "₹1,45,000",
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=900&q=80",
    description: "Featuring delicate zardozi detailing, sweeping royal train, and paired with custom silk stole."
  },
  {
    id: "bride-4",
    name: "Traditional Temple & Polki Bridal Jewelry Set",
    category: "Jewelry",
    material: "22K Gold Vermeil & Uncut Kundan Polki",
    color: "Antique Gold & Emerald Accents",
    price: "₹2,10,000",
    image: "",
    description: "Includes Guttapusalu choker, matching jhumkas, maang tikka, and vadanam (waist belt) with pearls."
  },
  {
  id: "bride-5",
  name: "Antique Bronze Diamond-Embroidered Sheer Net Saree",
  category: "Sarees",
  material: "Soft Sheer Net with Sequin, Cutdana & Beadwork",
  color: "Antique Bronze & Champagne Gold",
  price: "₹34,500",
  image: "https://media.samyakk.in/pub/media/catalog/product/o/l/olive-brown-stone-embroidered-net-designer-saree-with-full-sleeve-readymade-blouse-gj2280.jpg",
  description: "Sheer antique bronze net wedding saree heavily adorned with intricate geometric diamond borders, shimmering champagne sequins, and delicate scattered buttis, paired with a matching full-sleeve embellished scoop-neck blouse."
},
{
  id: "bride-6",
  name: "Zohra Royal Crimson Zardozi Dual-Drape Bridal Saree",
  category: "Sarees",
  material: "Pure Chiffon & Silk with Handcrafted Zardozi, Resham & Sequin Embroidery",
  color: "Deep Cranberry Red & Antique Gold",
  price: "₹1,15,000",
  image: "https://www.aaliyadeeba.com/cdn/shop/files/Untitleddesign-19.jpg?v=1757276803",
  description: "Regal deep crimson dual-drape bridal saree ensemble featuring intricate gold zardozi borders, delicate scattered floral buttis, a heavily hand-embroidered full-sleeve blouse, and a sheer matching embroidered bridal veil dupatta."
}

];

// 7. GROOM COLLECTION
export const GROOM_COLLECTION = [
  {
  id: "groom-1",
  name: "Royal Purple Embroidered-Lapel Three-Piece Tuxedo Suit",
  category: "Suits & Tuxedos",
  material: "Premium Terry Rayon & Tone-on-Tone Beaded Embroidery",
  color: "Royal Purple & Midnight Black",
  price: "₹3,35,995",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXPkK7r9-5IH8czN9N7zBkCxn_0NoNBWSFoWtESbJnZg&s=10",
  description: "Tailored royal purple three-piece wedding tuxedo featuring intricate black beaded lapel embroidery, a contrast black V-neck four-button waistcoat, crisp white dress shirt, black bow tie, and matching pocket square."
  },
  {
    id: "groom-2",
    name: "Warm Chestnut Velvet Bandhgala Suit",
    category: "Traditional Suit",
    material: "Velvet with Silk Lining",
    color: "Deep Brown & Antique Brass",
    price: "₹85,000",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    description: "Sculpted structured jacket paired with tapered trousers, hand-embroidered crest, and pocket square."
  },
  {
    id: "groom-3",
    name: "Raw Silk & Linen Kurta Tuxedo Ensemble",
    category: "Modern Suit",
    material: "Pure Handloom Linen & Raw Silk",
    color: "Peach Tan & Caramel",
    price: "₹65,000",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
    description: "Breathable textured jacket, waistcoat, and silk kurta designed for outdoor riverfront or beach receptions."
  },
  {
    id: "groom-4",
    name: "Royal Heritage Pelli Turban, Kalgi & Zari Stole",
    category: "Accessories",
    material: "Chanderi Zari Silk & Kundan Brooch",
    color: "Sunset Orange & Honey Cream",
    price: "₹88,000",
    image: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=900&q=80",
    description: "Hand-tied wedding turban crowned with an heirloom kalgi brooch, matching zari kanduva, and mojari footwear."
  },
  {
  id: "groom-6",
  name: "Espresso Brown Peak-Lapel Three-Piece Suit",
  category: "Suits & Tuxedos",
  material: "Worsted Merino Wool & Silk Satin Tie",
  color: "Espresso Brown & Ivory Cream",
  price: "₹1,38,500",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyjzp460N0zdQ50dPadsJ1yYn9Av9XfePTfuzT3s-biJHJerBbbqrsWI8&s=10",
  description: "Tailored espresso brown three-piece wedding suit featuring a peak-lapel jacket, matching five-button waistcoat, crisp white shirt, ivory silk tie, white pocket square, and champagne rose boutonniere."
},
{
  id: "groom-7",
  name: "Ivory White Ribbed-Shawl Mandarin Tuxedo Suit",
  category: "Suits & Tuxedos",
  material: "Pure Linen Blend & Pleated Satin Shawl Collar",
  color: "Crisp White & Midnight Black",
  price: "₹2,32,000",
  image: "https://www.bagteshfashion.com/public/storage/uploads/images/product/product_image/MSU267.jpg",
  description: "Tailored crisp white wedding suit featuring a structured stand-up pleated shawl collar,contrast black pocket trim,patterned silk pocket square, and matching slim-fit trousers."
}



];

// 8. INVITATION DESIGNER TEMPLATES
export const INVITATION_PRESETS = [
  {
    id: "inv-rustic-chalk",
    name: "Vintage Chalkboard Pelli Patrika",
    style: "Chalkboard",
    background: "#221D17",
    textColor: "#F4EFE6",
    accentColor: "#FF9644",
    borderStyle: "dashed",
    motif: "Temple Mango Leaf Wreath",
    fontFamily: "'Playfair Display', serif"
  },
  {
    id: "inv-honey-warmth",
    name: "Amaravati Golden Parchment",
    style: "Parchment",
    background: "#FFFDF1",
    textColor: "#562F00",
    accentColor: "#E68A00",
    borderStyle: "double",
    motif: "Kalyana Deepam Filigree",
    fontFamily: "'Cinzel', serif"
  },
  {
    id: "inv-terracotta-sunset",
    name: "Konaseema Terracotta Charm",
    style: "Terracotta",
    background: "#FFF4E8",
    textColor: "#421E06",
    accentColor: "#D36B39",
    borderStyle: "solid",
    motif: "Marigold & Jasmine Garland",
    fontFamily: "'Playfair Display', serif"
  }
];

// 9. FLORAL DESIGN
export const FLORAL_DESIGNS = [
  {
    id: "floral-1",
    title: "Heirloom Marigold & Madurai Jasmine Jaimalas",
    category: "Pelli Dhandalu (Garlands)",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80",
    flowers: ["Fresh Madurai Jasmine", "Deep Orange Marigolds", "Lotus Buds", "Gold Zari Tassels"],
    fragrance: "Rich, Divine & Sacred",
    popularFor: "Exchange of Vows / Muhurtham"
  },
  {
    id: "floral-2",
    title: "Terracotta & Peach Rose Bridal Bouquet",
    category: "Bouquets",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80",
    flowers: ["Bangalore Roses", "Peach Ranunculus", "Baby's Breath", "Eucalyptus Twigs"],
    fragrance: "Fresh Citrus & Botanical",
    popularFor: "Bride's Grand Entry (Poola Jada & Entry)"
  },
  {
    id: "floral-3",
    title: "Traditional Toranam & Moon-Gate Welcome Arch",
    category: "Entrance Arches",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    flowers: ["Mango Leaves", "Yellow Chrysanthemums", "Orange Marigolds", "Cascading Ivy"],
    fragrance: "Earthy Auspicious",
    popularFor: "Grand Entrance Welcome Pandiri"
  },
  {
    id: "floral-4",
    title: "Brass Uruli & Jasmine Dining Centerpieces",
    category: "Table Runners",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    flowers: ["Floating Lotuses", "Mogra Petals", "Olive Branches", "Brass Candle Diyas"],
    fragrance: "Calming Jasmine & Ghee Lamp",
    popularFor: "Vindu Bhojanam Banquet Tables"
  },
  {
  id: "floral-5",
  title: "Ivory & Blush Garden Bridal Bouquets",
  category: "Bridal Bouquets",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6zRBKpOkJori95PQF_5lYl_MXFIK5W90hgLSx4L_UhQ&s=10",
  flowers: [ "Ivory & Cream Roses","White Panda Anemones","Blush Pink Ranunculus",
    "Blush Spray Roses","Silver Dollar Eucalyptus & Olive Branches" ],
  fragrance: "Sweet Rose & Fresh Eucalyptus",
  popularFor: "Garden & Estate Wedding Ceremonies"
 },
 {
  id: "floral-6",
  title: "Royal Blue Lily & Cream Rose Luxury Bouquet",
  category: "Hand-Tied Bouquets",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk5wTFHBryDyfAnjo430YeBnq-1njFx0w9Spte0UgHN4ZbfqO4H_uEUPut&s=10",
  flowers: ["Tinted Turquoise-Blue Oriental Lilies","Deep Teal-Blue Roses",
    "Soft Cream Standard Roses","White Stock (Matthiola) Blossoms"],
  fragrance: "Sweet Oriental Lily & Spicy Clove-Like Stock",
  popularFor: "Cocktail Receptions, Sangeet Nights & Gifting"
}

  
];

// 10. PHOTOGRAPHY
export const PHOTOGRAPHY_STYLES = [
  {
    id: "photo-candid",
    title: "Warm Candid Andhra Wedding Storytelling",
    focus: "Unscripted Real Moments & Rituals",
    cameraKit: "Sony FX3 + Sony G-Master Prime Lenses",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    description: "Capturing emotional Talambralu moments, stolen smiles, and energetic Baraat celebrations without artificial poses.",
    deliverables: "1,200+ Color Graded RAW & JPG Photos + Private Cloud Gallery"
  },
  {
    id: "photo-regal",
    title: "Cinematic Royal Telugu Portraits",
    focus: "Editorial Light & Jewelry Highlights",
    cameraKit: "Hasselblad Medium Format + Studio Lighting",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
    description: "High-fashion portraits highlighting intricate Kanjeevaram silks, temple jewelry details, and grand mandapam architecture.",
    deliverables: "Handcrafted Italian Leather Heirloom Album + 3 Framed Canvas Portraits"
  },
  {
    id: "photo-drone",
    title: "Aerial 4K Drone & Cinematic Teaser",
    focus: "Grand Scale Lawns & Beachfront Views",
    cameraKit: "DJI Mavic 3 Pro Cinema 4K",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
    description: "Spectacular bird's-eye views of grand entry processions, beach sunset mandapams, and festive crowd energy.",
    deliverables: "4-Min Cinematic Wedding Teaser + 45-Min 4K Documentary Wedding Film"
  }
];

// 11. CATERING & CAKES
export const CATERING_OFFERINGS = [
  {
    id: "cater-1",
    title: "Authentic Andhra Vindu Bhojanam & Royal Thali",
    cuisine: "Traditional Telugu Royal Feast",
    dietary: "100% Pure Vegetarian / Jain / Customized",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80",
    menuHighlights: [
      "Gutti Vankaya Kura",
      "Kaju Dum Pulao with Raita",
      "Gongura Rice & Avakaya Pachadi",
      "Special Bobbatlu with Ghee & Pootharekulu"
    ],
    pricePerGuest: "₹850 – ₹1,400 per plate"
  },
  {
    id: "cater-2",
    title: "South-Indian Fusion & Live Tawa Counters",
    cuisine: "Contemporary Andhra & Coastal Delicacies",
    dietary: "Vegetarian & Non-Vegetarian Options Available",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    menuHighlights: [
      "Live Dosa & Pesarattu Counter",
      "Paneer Ghee Roast",
      "Kodi Vepudu (Chicken Fry) for non-veg counters",
      "Elaneer (Tender Coconut) Payasam"
    ],
    pricePerGuest: "₹1,200 – ₹2,100 per plate"
  },
  {
    id: "cake-1",
    title: "Terracotta & Saffron 4-Tier Fusion Cake",
    cuisine: "Artisan Wedding Confectionery",
    dietary: "100% Eggless Available",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgIJrxg0g7iMeJAjK0B2ocRDIqpewZuS8nvjuUNmjCTw&s=10",
    menuHighlights: [
      "Spiced Mango & Cardamom Sponge",
      "Saffron Pistachio Buttercream",
      "Edible Marigold & Rose Petal Accents",
      "Honey Caramel Glaze"
    ],
    pricePerGuest: "₹18,000 – ₹35,000 per multi-tier cake"
  }
];

// 12. BUDGET PLANNER BASE ITEMS (in INR)
export const BUDGET_CATEGORIES = [
  { id: "decor", name: "Stage & Venue Decor (Mandapam & Pandiri)", basePercent: 30, icon: "Sparkles", minCost: 150000 },
  { id: "venue", name: "Kalyana Mandapam / Lawn Rental", basePercent: 25, icon: "Building", minCost: 120000 },
  { id: "catering", name: "Andhra Vindu Bhojanam & Catering", basePercent: 20, icon: "Utensils", minCost: 100000 },
  { id: "attire", name: "Pattu Sarees & Pelli Sherwanis", basePercent: 12, icon: "Shirt", minCost: 80000 },
  { id: "photo", name: "Candid Photography & Cinematography", basePercent: 8, icon: "Camera", minCost: 60000 },
  { id: "misc", name: "Pelli Patrikalu & Thamboolam Favors", basePercent: 5, icon: "Gift", minCost: 30000 }
];

// 13. GALLERY ITEMS (Andhra Pradesh Destinations)
export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Oceanfront Sunset Mandapam Ceremony",
    category: "Decor",
    couple: "Ananya & Kalyan",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    likes: 842,
    location: "Novotel Varun Beach, Visakhapatnam, Andhra Pradesh"
  },
  {
    id: "gal-2",
    title: "Heritage Pattu & Zardozi Pelli",
    category: "Attire",
    couple: "Pooja & Rohan",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    likes: 1215,
    location: "The Gateway Hotel, Vijayawada, Andhra Pradesh"
  },
  {
    id: "gal-3",
    title: "Amber Lantern & Nightfall Pandiri Feast",
    category: "Decor",
    couple: "Sravani & Harsha",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
    likes: 764,
    location: "Grand Fortune Mandapam, Tirupati, Andhra Pradesh"
  },
  {
    id: "gal-4",
    title: "Terracotta 4-Tier Saffron Fusion Cake",
    category: "Catering",
    couple: "Tejaswi & Vamsi",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnVdHGW5rhUsckRGWBgAkOG1CLTKLBo4dOID8NvujoLg&s=10",
    likes: 928,
    location: "River Bay Resort, Rajahmundry, Andhra Pradesh"
  },
  {
    id: "gal-5",
    title: "Traditional Brass & Jasmine Invitation Suite",
    category: "Stationery",
    couple: "Lavanya & Srinivas",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    likes: 512,
    location: "Haailand Heritage Resort, Guntur, Andhra Pradesh"
  },
  {
    id: "gal-6",
    title: "Rushikonda Golden Hour Couple Portraits",
    category: "Moments",
    couple: "Deepika & Aditya",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    likes: 1430,
    location: "Rushikonda Cove, Visakhapatnam, Andhra Pradesh"
  }
];

// 14. PRICING PACKAGES (in INR)
export const WEDDING_PACKAGES = [
  {
  id: "pkg-bronze",
  name: "Bronze Traditional Intimate",
  tier: "Budget-Friendly",
  tagline: "Ideal for close-knit family weddings up to 100 guests across Andhra Pradesh",
  price: "₹1,65,000",
  features: [
    "Classic bamboo & marigold floral mandapam with banana leaf accents",
    "Printed traditional welcome board with custom Telugu & English names",
    "10 dining table centerpieces with brass lamps & fresh jasmine strings",
    "Traditional & candid photographer (4 hours single-event coverage)",
    "Custom WhatsApp digital Pelli Patrika video & static invite",
    "On-site setup supervisor for smooth ceremony execution"
  ],
  recommended: false,
  cta: "Select Bronze Package"
  },
  {
    id: "pkg-silver",
    name: "Silver Rustic Intimate",
    tier: "Essential",
    tagline: "Ideal for cozy celebrations up to 150 guests across Andhra Pradesh",
    price: "₹2,75,000",
    features: [
      "Natural teak wood mandapam / arch setup with fresh marigolds",
      "Chalkboard welcome sign with Telugu & English calligraphy",
      "15 dining table centerpieces with brass urulis & floating lotuses",
      "Senior candid photographer (6 hours coverage)",
      "Digital invitation suite (Pelli Patrika) with RSVP manager",
      "Dedicated on-site decor coordinator"
    ],
    recommended: false,
    cta: "Select Silver Package"
  },
  {
    id: "pkg-gold",
    name: "Gold Royal Signature",
    tier: "Most Popular",
    tagline: "Our benchmark 'New Decor' experience for 250 – 500 guests",
    price: "₹6,50,000",
    features: [
      "Custom terracotta/floral royal mandapam with brass deepams",
      "Full venue fairy light canopy (up to 4,000 sq ft)",
      "35 floral centerpiece arrangements with fresh Madurai jasmine",
      "Complete bridal & groom floral package (jaimalas + poola jada)",
      "2 senior photographers + 1 cinematic drone pilot (10 hrs)",
      "Interactive 3D stage mockups & personalized color grading",
      "VIP lounge setup with vintage velvet seating & brass lanterns"
    ],
    recommended: true,
    cta: "Select Signature Gold"
  },
  {
    id: "pkg-platinum",
    name: "Platinum Celestial Grandeur",
    tier: "Full Luxury",
    tagline: "Grand palace & destination celebrations up to 1,000+ guests",
    price: "₹14,50,000",
    features: [
      "Palatial custom-built mandapam with kinetic lighting",
      "Infinite crystal chandeliers & 40ft floral waterfall backdrop",
      "Complete indoor & outdoor thematic venue transformation",
      "Full 4K cinematography film crew with live LED wall broadcast",
      "Bespoke physical silk-box invitations with brass seals",
      "Head floral master + team of 12 on-site stylists",
      "Handcrafted Italian leather heirloom photo album & canvas suite"
    ],
    recommended: false,
    cta: "Select Platinum Grandeur"
  }
];

// 15. FAQS FOR CONTACT PAGE
export const FAQS = [
  {
    q: "Do you provide wedding decor services across all districts of Andhra Pradesh?",
    a: "Yes! Our primary design studios and logistics hubs are based in Vijayawada and Visakhapatnam, and we execute luxury wedding decor across Tirupati, Rajahmundry, Guntur, Kakinada, Nellore, and Kurnool."
  },
  {
    q: "Can I customize the mandapam design for Telugu rituals like Talambralu and Jeelakarra Bellam?",
    a: "Absolutely! All our mandapams are thoughtfully designed with spacious sacred platforms, fire-retardant havan kund areas, and elevated seating so all guests have clear visibility of sacred rituals."
  },
  {
    q: "Are prices all-inclusive in Indian Rupees (INR)?",
    a: "Yes, all our package rates and itemized estimates are presented in Indian Rupees (₹), inclusive of design blueprinting, logistics across Andhra Pradesh, setup, and on-site coordination."
  },
  {
    q: "Can I download and print the digital invitations in Telugu or English?",
    a: "Yes! The digital invitation tool generates high-resolution, print-ready PDFs with crop marks for local printers as well as instant WhatsApp-ready PNGs."
  }
];
