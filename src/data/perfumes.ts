import type { Perfume } from "@/types";

/**
 * ScentSense fallback dataset.
 * Each record is normalized to the Perfume schema. `inferredFields` lists fields
 * that were derived (from note pyramids / community reviews) rather than taken
 * verbatim from a source. Sources are fragrance databases (Fragrantica, Parfumo,
 * Olfastory, brand pages) and attar/specialist retailers, consulted Nov 2026.
 *
 * Product types: "bottle" = spray fragrance (EDT/EDP/Extrait), "attar" = alcohol-free
 * concentrated perfume oil (typically Middle Eastern / South Asian origin).
 */
export const fallbackPerfumes: Perfume[] = [
  {
    id: "bleu-de-chanel-edp",
    name: "Bleu de Chanel Eau de Parfum",
    brand: "Chanel",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like peeling a cold grapefruit over a warm cedar desk in a quiet study at dusk.",
    colors: ["#1E3A5F", "#3A6EA5", "#2C2C2C"],
    texture: "Smooth brushed steel with a dry, powdery wood edge",
    accords: { woody: 72, sweet: 30, fresh: 62, floral: 24, spicy: 40, citrus: 58, smoky: 22 },
    timeline: {
      top: {
        notes: ["Grapefruit", "Lemon", "Mint", "Pink Pepper", "Bergamot"],
        description:
          "A sharp, cold citrus peel opens immediately, brightened by mint and a flicker of pink pepper.",
      },
      heart: {
        notes: ["Ginger", "Nutmeg", "Jasmine", "Iso E Super"],
        description:
          "The citrus settles into warm ginger and nutmeg spice, with a soft, transparent jasmine threading through.",
      },
      base: {
        notes: ["Incense", "Cedar", "Sandalwood", "Patchouli", "Labdanum"],
        description:
          "A dry, smoky incense-wood trail lingers close to skin, creamy sandalwood rounding the edges.",
      },
    },
    wearability: { sweetness: 3, strength: 7, bestWeather: "All seasons", occasion: "Versatile day to evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.chanel.com/us/fragrance/mens-fragrance/p/bleu-de-chanel-eau-de-parfum-spray/",
    year: 2014,
    perfumer: "Jacques Polge",
  },
  {
    id: "dior-sauvage-edp",
    name: "Sauvage Eau de Parfum",
    brand: "Dior",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a desert cooling at twilight — spicy bergamot air drifting over warm vanilla-amber sand.",
    colors: ["#0F1B2D", "#1E4D8C", "#6B4226"],
    texture: "Cool velvet that warms to a soft, resinous amber sheen",
    accords: { woody: 55, sweet: 50, fresh: 58, floral: 20, spicy: 62, citrus: 60, smoky: 18 },
    timeline: {
      top: {
        notes: ["Calabrian Bergamot", "Pepper"],
        description:
          "A loud, juicy bergamot crash with sharp pepper — bright, electric, and instantly recognizable.",
      },
      heart: {
        notes: ["Star Anise", "Nutmeg", "Lavender", "Sichuan Pepper"],
        description:
          "The brightness rounds into warm, nutty star anise and lavender, gaining a spicy, slightly anisic depth.",
      },
      base: {
        notes: ["Ambroxan", "Vanilla", "Cedar", "Labdanum"],
        description:
          "A smooth ambroxan-vanilla trail with dry cedar — enveloping, warm, and long on the skin.",
      },
    },
    wearability: { sweetness: 5, strength: 9, bestWeather: "Cool to temperate", occasion: "Everyday, date night" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.dior.com/en_us/fragrance/beauty/IDS_E092700Y019.html",
    year: 2018,
    perfumer: "François Demachy",
  },
  {
    id: "baccarat-rouge-540-edp",
    name: "Baccarat Rouge 540 Eau de Parfum",
    brand: "Maison Francis Kurkdjian",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like spun sugar and saffron glowing over a warm cedar fire, with a mineral, salty-sweet breeze.",
    colors: ["#8B1A1A", "#D4574E", "#E8B4B8"],
    texture: "Crystalline and airy — warm spun sugar dissolving into dry amber wood",
    accords: { woody: 60, sweet: 78, fresh: 18, floral: 48, spicy: 52, citrus: 12, smoky: 28 },
    timeline: {
      top: {
        notes: ["Saffron", "Jasmine"],
        description:
          "A radiant saffron thread laced with airy, luminous jasmine — sweet, dry, and slightly metallic.",
      },
      heart: {
        notes: ["Amberwood", "Ambergris", "Hedione"],
        description:
          "A glowing, mineral amber-wood core emerges, salty-sweet and translucent, like warm crystal.",
      },
      base: {
        notes: ["Fir Resin", "Cedar", "Sugar", "Ambroxan"],
        description:
          "A long, cotton-candy dry-down over cedar and fir resin — sweet, woody, and endlessly radiant.",
      },
    },
    wearability: { sweetness: 8, strength: 7, bestWeather: "Cool, temperate", occasion: "Special occasion, evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.franciskurkdjian.com/en-us/fragrances/baccarat-rouge-540-eau-de-parfum/",
    year: 2015,
    perfumer: "Francis Kurkdjian",
  },
  {
    id: "tobacco-vanille-edp",
    name: "Tobacco Vanille Eau de Parfum",
    brand: "Tom Ford",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a leather armchair in a private cigar lounge — pipe tobacco, dried fruit, and warm vanilla pipe smoke.",
    colors: ["#4A2C2A", "#8B6F47", "#C9A66B"],
    texture: "Dense, warm, and syrupy — like cured tobacco leaf glazed with vanilla",
    accords: { woody: 52, sweet: 85, fresh: 12, floral: 18, spicy: 68, citrus: 8, smoky: 60 },
    timeline: {
      top: {
        notes: ["Tobacco Leaf", "Ginger", "Spice Notes"],
        description:
          "A rich, spicy tobacco hit warmed by ginger — like the first sip of rum-raisin in a cozy room.",
      },
      heart: {
        notes: ["Vanilla", "Cacao", "Tonka Bean", "Tobacco Blossom"],
        description:
          "Creamy vanilla and tonka wrap the tobacco in sweetness, with a faint cocoa dusting and dried-fruit richness.",
      },
      base: {
        notes: ["Dried Fruits", "Woody Notes", "Vetiver", "Sandalwood"],
        description:
          "A long, sweet-woody dry-down — dried fruits and smooth sandalwood, warm and enveloping for hours.",
      },
    },
    wearability: { sweetness: 9, strength: 8, bestWeather: "Cold weather", occasion: "Winter, formal, evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.tomford.com/product/tobacco-vanille-fragrances/OMRO0",
    year: 2007,
    perfumer: "Olivier Gillotin",
  },
  {
    id: "oud-wood-edp",
    name: "Oud Wood Eau de Parfum",
    brand: "Tom Ford",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like incense smoke curling through a cedar temple — smoky, resinous oud softened by creamy sandalwood and cardamom.",
    colors: ["#2C2416", "#5C4A3A", "#8B7355"],
    texture: "Dry, smoky, and velvety — like aged wood warmed by incense",
    accords: { woody: 88, sweet: 28, fresh: 15, floral: 18, spicy: 55, citrus: 10, smoky: 65 },
    timeline: {
      top: {
        notes: ["Rosewood", "Cardamom", "Pink Pepper"],
        description:
          "A smooth, spicy cardamom-rosewood opening — warm, exotic, and softly peppery, never harsh.",
      },
      heart: {
        notes: ["Oud", "Sandalwood", "Vetiver"],
        description:
          "The oud emerges dry and smoky, cradled by creamy sandalwood and earthy vetiver — mysterious and intimate.",
      },
      base: {
        notes: ["Tonka Bean", "Amber"],
        description:
          "A quiet, warm dry-down of tonka and amber wraps the smoky woods — soft, sensual, and close to skin.",
      },
    },
    wearability: { sweetness: 3, strength: 5, bestWeather: "Cool weather", occasion: "Evening, formal, intimate" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.tomford.com/product/oud-wood-fragrances/OMRQ0",
    year: 2007,
    perfumer: "Richard Herpin",
  },
  {
    id: "acqua-di-gio-profumo",
    name: "Acqua di Giò Profumo",
    brand: "Giorgio Armani",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like standing on a rocky Mediterranean shore at dusk — salt spray, sun-warmed herbs, and distant incense.",
    colors: ["#0A2540", "#1B6CA8", "#3A7D99"],
    texture: "Cool, salty, and mineral — sea mist meeting warm, resinous incense",
    accords: { woody: 42, sweet: 18, fresh: 82, floral: 22, spicy: 38, citrus: 55, smoky: 35 },
    timeline: {
      top: {
        notes: ["Sea Notes", "Bergamot", "Grapefruit"],
        description:
          "A bracing wave of salty marine air and bright bergamot — fresh, aquatic, and instantly cooling.",
      },
      heart: {
        notes: ["Rosemary", "Sage", "Geranium"],
        description:
          "Aromatic herbs rise through the salt — rosemary and sage giving a sun-baked, green Mediterranean heart.",
      },
      base: {
        notes: ["Incense", "Patchouli", "Cedarwood"],
        description:
          "A smoky incense and patchouli dry-down anchors the sea breeze — dark, mineral, and surprisingly warm.",
      },
    },
    wearability: { sweetness: 2, strength: 6, bestWeather: "Warm, humid", occasion: "Summer, evening, versatile" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.giorgioarmanibeauty-usa.com/acqua-di-gio-profumo/FG00CO100006.html",
    year: 2015,
    perfumer: "Alberto Morillas",
  },
  {
    id: "neroli-portofino-edp",
    name: "Neroli Portofino Eau de Parfum",
    brand: "Tom Ford",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like squeezing a sun-warm neroli and bergamot over a fresh-cut herb garden on the Italian Riviera.",
    colors: ["#5BA8C7", "#8FD3E0", "#C7F0E8"],
    texture: "Crisp, sparkling, and airy — like cool citrus water over white linen",
    accords: { woody: 22, sweet: 25, fresh: 90, floral: 68, spicy: 18, citrus: 88, smoky: 5 },
    timeline: {
      top: {
        notes: ["Bergamot", "Neroli", "Mandarin Orange", "Lavender"],
        description:
          "A brilliant burst of neroli, bergamot, and mandarin — sparkling, citrusy, and classically clean.",
      },
      heart: {
        notes: ["Jasmine", "Orange Blossom", "Mignonette"],
        description:
          "White florals bloom gently — jasmine and orange blossom, fresh and soapy, never heavy or indolic.",
      },
      base: {
        notes: ["Amber", "Cypress", "Angelica"],
        description:
          "A light, green-cypress dry-down with a touch of amber — clean, breezy, and effortlessly elegant.",
      },
    },
    wearability: { sweetness: 3, strength: 4, bestWeather: "Hot, sunny", occasion: "Summer day, resort, casual" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.tomford.com/product/neroli-portofino-fragrances/OMRE0",
    year: 2011,
    perfumer: "Rodrigo Flores-Roux",
  },
  {
    id: "ariana-grande-cloud",
    name: "Cloud Eau de Parfum",
    brand: "Ariana Grande",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a coconut-vanilla cupcake with a warm, airy whiff of spun sugar and sweet wood — a soft, huggable cloud.",
    colors: ["#E8C5D7", "#F5D9C4", "#D4A5C9"],
    texture: "Whipped, fluffy, and sweet — like marshmallow cream over warm blonde woods",
    accords: { woody: 42, sweet: 85, fresh: 30, floral: 38, spicy: 22, citrus: 18, smoky: 8 },
    timeline: {
      top: {
        notes: ["Lavender Blossom", "Pear", "Bergamot"],
        description:
          "A bright, slightly herbal opening of lavender and juicy pear — sweet and playful for a few minutes.",
      },
      heart: {
        notes: ["Crème de Coconut", "Praline", "Vanilla Orchid"],
        description:
          "The heart turns into a coconut-vanilla dessert — whipped praline and creamy coconut, soft and gourmand.",
      },
      base: {
        notes: ["Musk", "Blonde Woods"],
        description:
          "A musky, warm blonde-wood dry-down keeps the sweetness skin-close — cozy and gently woody.",
      },
    },
    wearability: { sweetness: 9, strength: 6, bestWeather: "Cool, temperate", occasion: "Casual everyday, layering" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.arianagrandefragrances.com/products/cloud-eau-de-parfum",
    year: 2018,
    perfumer: "Clement Gavarry",
  },
  {
    id: "lattafa-asad",
    name: "Asad Eau de Parfum",
    brand: "Lattafa",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm, spicy-smoky trail of black pepper, tobacco, and amber vanilla — a rich, sweet-woody evening aura.",
    colors: ["#1F1B16", "#4A3B2A", "#8B6F47"],
    texture: "Warm, resinous, and creamy — like spiced amber syrup over dry wood",
    accords: { woody: 60, sweet: 62, fresh: 22, floral: 20, spicy: 72, citrus: 20, smoky: 45 },
    timeline: {
      top: {
        notes: ["Black Pepper", "Tobacco", "Pineapple"],
        description:
          "A sharp, peppery opening warmed by tobacco and a sweet-fruity pineapple nuance — bold and spicy-sweet.",
      },
      heart: {
        notes: ["Patchouli", "Coffee", "Iris"],
        description:
          "Earthy patchouli and a bitter coffee thread temper the sweetness, with a smooth, powdery iris touch.",
      },
      base: {
        notes: ["Vanilla", "Amber", "Dry Wood", "Benzoin", "Labdanum"],
        description:
          "A creamy vanilla-amber dry-down over dry wood and resin — warm, sweet, and long-lasting on skin.",
      },
    },
    wearability: { sweetness: 6, strength: 8, bestWeather: "Cool weather", occasion: "Evening, night out" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Lattafa+Asad+Eau+de+Parfum",
  },
  {
    id: "armaf-club-de-nuit-iconic",
    name: "Club de Nuit Iconic Eau de Parfum",
    brand: "Armaf",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a citrus-woody office scent on a budget — fresh bergamot and mint over clean cedar, incense, and warm amber.",
    colors: ["#1B3A5F", "#2E6DA4", "#3C3C3C"],
    texture: "Clean, smooth, and slightly powdery — fresh wood with a dry, ambery finish",
    accords: { woody: 68, sweet: 32, fresh: 60, floral: 26, spicy: 42, citrus: 62, smoky: 24 },
    timeline: {
      top: {
        notes: ["Bergamot", "Lemon", "Mint", "Pink Pepper"],
        description:
          "A brisk citrus-mint opening with pink pepper — fresh, clean, and office-friendly from the first spray.",
      },
      heart: {
        notes: ["Ginger", "Nutmeg", "Jasmine", "Iso E Super"],
        description:
          "Warm ginger-nutmeg spice and soft jasmine, with that velvety Iso E Super woodiness threading through.",
      },
      base: {
        notes: ["Cedar", "Incense", "Sandalwood", "Patchouli", "Amber"],
        description:
          "A dry cedar-incense base smoothed by amber and sandalwood — a clean, woody-amber trail that lasts.",
      },
    },
    wearability: { sweetness: 3, strength: 7, bestWeather: "All seasons", occasion: "Office, versatile day wear" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Armaf+Club+de+Nuit+Iconic",
  },

  // ===================== ADDITIONAL FRAGRANCES =====================

  {
    id: "creed-aventus",
    name: "Aventus",
    brand: "Creed",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a triumphant pineapple-and-smoke celebration — juicy blackcurrant and birch smoke over a musky oakmoss base.",
    colors: ["#1A2316", "#4A5D23", "#8B6914"],
    texture: "Rich and glossy — like warm pineapple juice over smoky oak",
    accords: { woody: 58, sweet: 55, fresh: 50, floral: 18, spicy: 45, citrus: 65, smoky: 50 },
    timeline: {
      top: {
        notes: ["Pineapple", "Bergamot", "Blackcurrant", "Apple"],
        description:
          "A juicy, tropical pineapple-berry burst with crisp apple — boldly fruity and immediately charismatic.",
      },
      heart: {
        notes: ["Birch", "Patchouli", "Moroccan Jasmine"],
        description:
          "Smoky birch and earthy patchouli darken the fruit — a leathery, confident heart with a whisper of jasmine.",
      },
      base: {
        notes: ["Oakmoss", "Musk", "Vanilla", "Ambergris"],
        description:
          "A dry, musky oakmoss-vanilla dry-down — woody, smoky, and confident, lasting for many hours.",
      },
    },
    wearability: { sweetness: 5, strength: 8, bestWeather: "All seasons", occasion: "Signature scent, day to night" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.creedboutique.com/aventus-eau-de-parfum",
    year: 2010,
    perfumer: "Jean-Christophe Hérault",
  },
  {
    id: "tf-noir-edp",
    name: "Noir Eau de Parfum",
    brand: "Tom Ford",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a candlelit room with old books, leather, and warm vanilla — dark, refined, and quietly seductive.",
    colors: ["#1A1A1A", "#3D2B1F", "#6B5B4D"],
    texture: "Smooth and dark — like polished leather warmed by vanilla resin",
    accords: { woody: 62, sweet: 58, fresh: 15, floral: 40, spicy: 60, citrus: 10, smoky: 42 },
    timeline: {
      top: {
        notes: ["Verbena", "Cumin", "Bergamot"],
        description:
          "A dry, herbal verbena opening with a touch of spicy cumin — aromatic, warm, and slightly bitter.",
      },
      heart: {
        notes: ["Black Fig", "Cypress", "Rose"],
        description:
          "A green-fig heart deepened by cypress and a velvety rose — dark, woody, and quietly romantic.",
      },
      base: {
        notes: ["Vanilla", "Leather", "Amber", "Oud", "Patchouli"],
        description:
          "A rich leather-vanilla dry-down with oud and amber — dark, warm, and enveloping, like a second skin.",
      },
    },
    wearability: { sweetness: 6, strength: 6, bestWeather: "Cool weather", occasion: "Evening, formal, date night" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.tomford.com/product/noir-eau-de-parfum/OMRJ0",
    year: 2012,
  },
  {
    id: "hermes-terradhermes",
    name: "Terre d'Hermès Eau de Toilette",
    brand: "Hermès",
    priceTier: "$$",
    concentration: "EDT",
    productType: "bottle",
    vibeSummary:
      "Like watching the sun rise over a rocky orange grove — mineral citrus, warm flint, and vetiver earth.",
    colors: ["#2D3B1F", "#7B5E1F", "#C4A35A"],
    texture: "Dry, mineral, and earthy — like warm flint dusted with orange peel",
    accords: { woody: 68, sweet: 22, fresh: 55, floral: 15, spicy: 42, citrus: 62, smoky: 28 },
    timeline: {
      top: {
        notes: ["Orange", "Grapefruit", "Flint"],
        description:
          "A bright, bitter orange-grapefruit opening with a striking mineral flint note — like sparks from a stone.",
      },
      heart: {
        notes: ["Pepper", "Pelargonium", "Patchouli"],
        description:
          "Warm pepper and geranium meet earthy patchouli — the citrus deepens into a dry, spicy-earth heart.",
      },
      base: {
        notes: ["Vetiver", "Cedar", "Benzoin"],
        description:
          "A long, smoky vetiver-cedar dry-down warmed by benzoin — earthy, woody, and deeply grounding.",
      },
    },
    wearability: { sweetness: 2, strength: 6, bestWeather: "All seasons", occasion: "Office, versatile, daytime" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.hermes.com/us/en/product/terre-dhermes-eau-de-toilette-spray-H201521V01P00/",
    year: 2006,
    perfumer: "Jean-Claude Ellena",
  },
  {
    id: "bynrec-black-saffron",
    name: "Black Saffron",
    brand: "Byredo",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like saffron threads and leather on a temple altar — bright citrus over dark, leathery woods and soft raspberry.",
    colors: ["#4A0E0E", "#8B1A1A", "#C9A66B"],
    texture: "Smooth and leathery — like dark saffron-stained leather",
    accords: { woody: 60, sweet: 40, fresh: 30, floral: 20, spicy: 75, citrus: 45, smoky: 38 },
    timeline: {
      top: {
        notes: ["Saffron", "Raspberry", "Bergamot"],
        description:
          "A bright, tart raspberry-citrus opening laced with a generous, leathery saffron — vivid and spicy.",
      },
      heart: {
        notes: ["Leather", "Rose", "Iris"],
        description:
          "Dark leather and powdery iris wrap a soft rose — a smoky, sophisticated heart with real depth.",
      },
      base: {
        notes: ["Oud", "Amber", "Vetiver", "Vanilla"],
        description:
          "A warm, leathery dry-down of oud and amber over vetiver — dark, smooth, and quietly luxurious.",
      },
    },
    wearability: { sweetness: 4, strength: 6, bestWeather: "Cool weather", occasion: "Evening, distinctive signature" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.byredo.com/us/products/black-saffron-eau-de-parfum",
    year: 2012,
  },
  {
    id: "leau-dissey-pour-homme",
    name: "L'eau d'Issey Pour Homme",
    brand: "Issey Miyake",
    priceTier: "$$",
    concentration: "EDT",
    productType: "bottle",
    vibeSummary:
      "Like a clear mountain waterfall over river stones — crisp yuzu, spicy nutmeg, and clean vetiver water.",
    colors: ["#0F3D3E", "#1A6B6E", "#7FB3B5"],
    texture: "Pure, watery, and crystalline — like chilled spring water over clean wood",
    accords: { woody: 45, sweet: 15, fresh: 88, floral: 30, spicy: 42, citrus: 72, smoky: 8 },
    timeline: {
      top: {
        notes: ["Yuzu", "Lemon", "Tarragon", "Cypress"],
        description:
          "A brilliant, watery yuzu-lemon opening with herbal tarragon — fresh, clean, and transparently citrus.",
      },
      heart: {
        notes: ["Water Lily", "Nutmeg", "Cinnamon", "Geranium"],
        description:
          "A watery floral-spicy heart — lily and geranium warmed by nutmeg and cinnamon, never heavy.",
      },
      base: {
        notes: ["Vetiver", "Sandalwood", "Tobacco", "Amber"],
        description:
          "A clean vetiver-sandalwood dry-down with a faint tobacco-amber warmth — crisp and quietly elegant.",
      },
    },
    wearability: { sweetness: 2, strength: 5, bestWeather: "Warm, hot", occasion: "Summer, office, casual" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.isseymiyake.com/en/fragrances/leau-dissey-pour-homme/",
    year: 1994,
    perfumer: "Jacques Cavallier",
  },
  {
    id: "jean-paul-gaultier-le-male",
    name: "Le Male Le Parfum",
    brand: "Jean Paul Gaultier",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a barbershop in a warm speakeasy — cardamom-lavender fougère melting into vanilla and tonka sweetness.",
    colors: ["#1B2845", "#506B8C", "#C9B458"],
    texture: "Warm, smooth, and sweet — like spiced vanilla cream over dry lavender",
    accords: { woody: 48, sweet: 70, fresh: 40, floral: 50, spicy: 55, citrus: 30, smoky: 15 },
    timeline: {
      top: {
        notes: ["Cardamom", "Lavender", "Bergamot"],
        description:
          "A warm cardamom-lavender opening with fresh bergamot — spicy, aromatic, and classically barbershop.",
      },
      heart: {
        notes: ["Iris", "Cinnamon", "Orange Blossom"],
        description:
          "A powdery iris-cinnamon heart softened by orange blossom — smooth, floral, and gently spiced.",
      },
      base: {
        notes: ["Vanilla", "Tonka Bean", "Cedar", "Amber"],
        description:
          "A creamy vanilla-tonka dry-down over cedar and amber — warm, sweet, and very long-lasting.",
      },
    },
    wearability: { sweetness: 7, strength: 7, bestWeather: "Cool, temperate", occasion: "Evening, date night" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.jeanpaulgaultier.com/en-us/fragrances/le-male-le-parfum/",
    year: 2020,
  },
  {
    id: "roja-elixir",
    name: "Elixir Pour Homme",
    brand: "Roja",
    priceTier: "$$$",
    concentration: "Extrait",
    productType: "bottle",
    vibeSummary:
      "Like a centuries-old apothecary — citrus oils, lavender, and oakmoss over a vast, resinous amber-wood base.",
    colors: ["#2A1B0A", "#6B4A1F", "#D4A843"],
    texture: "Dense and luxurious — like warm amber resin dissolved in citrus oil",
    accords: { woody: 72, sweet: 58, fresh: 48, floral: 45, spicy: 68, citrus: 60, smoky: 30 },
    timeline: {
      top: {
        notes: ["Lemon", "Bergamot", "Lime", "Lavender"],
        description:
          "A radiant, natural citrus opening — lemon, lime, and bergamot over aromatic lavender, rich and bright.",
      },
      heart: {
        notes: ["Cinnamon", "Cardamom", "Jasmine", "Rose", "Orris"],
        description:
          "A complex, layered heart — warm spices, powdery orris, and refined florals, all richly blended.",
      },
      base: {
        notes: ["Oakmoss", "Ambergris", "Sandalwood", "Vetiver", "Cedar"],
        description:
          "An extraordinary, deep dry-down of oakmoss, ambergris, and precious woods — warm, mossy, and endless.",
      },
    },
    wearability: { sweetness: 5, strength: 8, bestWeather: "Cool, temperate", occasion: "Formal, special occasion" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.rojaparfum.com/elixir-pour-homme-parfum",
    year: 2019,
    perfumer: "Roja Dove",
  },
  {
    id: "paco-1-million",
    name: "1 Million Eau de Toilette",
    brand: "Paco Rabanne",
    priceTier: "$$",
    concentration: "EDT",
    productType: "bottle",
    vibeSummary:
      "Like a gold-plated nightclub — sweet leather-spice and citrus candy over a warm, amber-vanilla base.",
    colors: ["#1A1A1A", "#B8860B", "#FFD700"],
    texture: "Sweet, glossy, and loud — like spiced caramel over warm leather",
    accords: { woody: 48, sweet: 78, fresh: 42, floral: 22, spicy: 72, citrus: 55, smoky: 20 },
    timeline: {
      top: {
        notes: ["Blood Mandarin", "Grapefruit", "Mint"],
        description:
          "A sweet, juicy mandarin-grapefruit blast with cool mint — bright, candied, and instantly attention-grabbing.",
      },
      heart: {
        notes: ["Cinnamon", "Rose", "Spice Notes"],
        description:
          "Warm cinnamon and a soft, slightly sweet rose — spicy and rich, with a gourmand candy-like quality.",
      },
      base: {
        notes: ["Leather", "Amber", "Patchouli", "Blonde Wood"],
        description:
          "A sweet leather-amber dry-down with patchouli — warm, glossy, and very long-lasting.",
      },
    },
    wearability: { sweetness: 8, strength: 9, bestWeather: "Cool, night", occasion: "Night out, clubbing" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.pacorabanne.com/us/fragrances/1-million-eau-de-toilette/",
    year: 2008,
    perfumer: "Christophe Raynaud",
  },
  {
    id: "mancera-red-tabacco",
    name: "Red Tobacco",
    brand: "Mancera",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a roaring fireplace with spiced apple toddy — massive tobacco, saffron, and warm vanilla-wood in winter.",
    colors: ["#2B0A0A", "#8B0000", "#D4574E"],
    texture: "Dense, warm, and smoky — like spiced tobacco leaf in amber resin",
    accords: { woody: 65, sweet: 70, fresh: 18, floral: 25, spicy: 78, citrus: 30, smoky: 62 },
    timeline: {
      top: {
        notes: ["Saffron", "Cinnamon", "Pink Pepper", "Grapefruit"],
        description:
          "A bold, spicy saffron-cinnamon opening with pink pepper and a citrus spark — warm, exotic, and loud.",
      },
      heart: {
        notes: ["Tobacco", "Patchouli", "White Woods"],
        description:
          "A massive tobacco heart over earthy patchouli and white woods — rich, smoky, and deeply resinous.",
      },
      base: {
        notes: ["Vanilla", "Amber", "Musk", "Vetiver"],
        description:
          "A warm vanilla-amber dry-down over vetiver and musk — sweet, smoky, and with massive longevity.",
      },
    },
    wearability: { sweetness: 7, strength: 10, bestWeather: "Cold weather", occasion: "Winter, evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Mancera+Red+Tobacco+EDP",
    year: 2017,
  },
  {
    id: "pdm-leyton",
    name: "Layton Exclusif Eau de Parfum",
    brand: "Parfums de Marly",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm apple-vanilla pastry in a grand hall — spiced orchard fruit, lavender, and creamy sandalwood-amber.",
    colors: ["#3B1F0F", "#7B4B2A", "#C9A66B"],
    texture: "Smooth, warm, and creamy — like spiced apple over sandalwood cream",
    accords: { woody: 55, sweet: 72, fresh: 35, floral: 38, spicy: 65, citrus: 40, smoky: 25 },
    timeline: {
      top: {
        notes: ["Apple", "Bergamot", "Lavender", "Neroli"],
        description:
          "A bright, juicy apple-bergamot opening with aromatic lavender — fruity, fresh, and warmly inviting.",
      },
      heart: {
        notes: ["Jasmine", "Rose", "Violet", "Spice"],
        description:
          "A soft floral-spicy heart — jasmine, rose, and violet warmed by gentle spice, smooth and refined.",
      },
      base: {
        notes: ["Vanilla", "Sandalwood", "Amber", "Guaiac Wood", "Musk"],
        description:
          "A creamy vanilla-sandalwood dry-down with amber and guaiac wood — warm, sweet, and luxuriously long.",
      },
    },
    wearability: { sweetness: 7, strength: 8, bestWeather: "Cool, temperate", occasion: "Versatile, signature, evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.parfumsdemarly.com/en/layton-exclusif/",
    year: 2020,
  },
  {
    id: " Guerlain-lhomme-idole-edp",
    name: "L'Homme Idéal Eau de Parfum",
    brand: "Guerlain",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm almond pastry on a leather armchair — bitter almond, cherry, and smoky leather over vanilla-wood.",
    colors: ["#2B1B17", "#6B4226", "#C9A66B"],
    texture: "Warm, smooth, and nutty — like almond cream over warm leather",
    accords: { woody: 55, sweet: 72, fresh: 22, floral: 35, spicy: 58, citrus: 28, smoky: 45 },
    timeline: {
      top: {
        notes: ["Bitter Almond", "Cherry", "Bergamot", "Thyme"],
        description:
          "A distinctive bitter almond-cherry opening with a herbal thyme nuance — nutty, sweet, and aromatic.",
      },
      heart: {
        notes: ["Rose", "Iris", "Leather", "Tobacco"],
        description:
          "A warm leather-tobacco heart softened by rose and powdery iris — smoky, floral, and sophisticated.",
      },
      base: {
        notes: ["Vanilla", "Tonka Bean", "Cedar", "Sandalwood"],
        description:
          "A smooth vanilla-tonka dry-down over cedar and sandalwood — warm, nutty-sweet, and quietly powerful.",
      },
    },
    wearability: { sweetness: 6, strength: 7, bestWeather: "Cool, temperate", occasion: "Evening, date, office" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.guerlain.com/en-us/lhomme-ideal-eau-de-parfum/",
    year: 2016,
    perfumer: "Thierry Wasser",
  },
  {
    id: "chanel-coromandel-edp",
    name: "Coromandel Eau de Parfum",
    brand: "Chanel",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a lacquered Chinese screen in a warm parlor — patchouli, incense, and white chocolate over amber resin.",
    colors: ["#1F1A14", "#5C4A3A", "#B8860B"],
    texture: "Rich, resinous, and smooth — like warm patchouli resin glazed with white chocolate",
    accords: { woody: 72, sweet: 65, fresh: 12, floral: 30, spicy: 55, citrus: 10, smoky: 58 },
    timeline: {
      top: {
        notes: ["Bergamot", "Lemon", "Neroli"],
        description:
          "A brief, bright citrus opening — bergamot and neroli that quickly dissolve into the resinous heart.",
      },
      heart: {
        notes: ["Patchouli", "Incense", "Jasmine", "Rose"],
        description:
          "A deep, resinous patchouli-incense heart with soft jasmine and rose — dark, warm, and contemplative.",
      },
      base: {
        notes: ["White Chocolate", "Amber", "Benzoin", "Opoponax", "Vetiver"],
        description:
          "A smooth, gourmand-amber dry-down — white chocolate and benzoin over vetiver, warm and luxurious.",
      },
    },
    wearability: { sweetness: 6, strength: 7, bestWeather: "Cold, cool", occasion: "Evening, formal, winter" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.chanel.com/us/fragrance/womens-fragrance/p/bleu-coromandel-eau-de-parfum-spray/",
    year: 2007,
    perfumer: "Jacques Polge",
  },
  {
    id: "dior-feuille",
    name: "Feuille d'Automne",
    brand: "Dior",
    priceTier: "$$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like walking through fallen leaves on a crisp autumn path — moss, damp woods, and a wisp of smoke and leather.",
    colors: ["#3D2817", "#6B5B3A", "#8B7355"],
    texture: "Crisp, earthy, and woody — like dry leaves and damp moss underfoot",
    accords: { woody: 78, sweet: 20, fresh: 40, floral: 22, spicy: 38, citrus: 25, smoky: 52 },
    timeline: {
      top: {
        notes: ["Moss", "Bergamot", "Cedar Leaf"],
        description:
          "A green-mossy opening with crisp cedar leaf and bergamot — like the first step into an autumn forest.",
      },
      heart: {
        notes: ["Patchouli", "Leather", "Birch"],
        description:
          "An earthy patchouli-leather heart with smoky birch — the scent of damp ground and fallen leaves.",
      },
      base: {
        notes: ["Vetiver", "Oakmoss", "Tonka", "Sandalwood"],
        description:
          "A deep, woody-mossy dry-down with vetiver and oakmoss over warm tonka — grounding and long-lasting.",
      },
    },
    wearability: { sweetness: 3, strength: 6, bestWeather: "Cool, autumn", occasion: "Daytime, distinctive, office" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.dior.com/en_us/fragrance/beauty/IDS_E092700Y019.html",
    year: 2022,
  },

  // ===================== ATTAR OILS =====================

  {
    id: "attar-oudh-mubarak",
    name: "Oudh Mubarak Attar",
    brand: "Al Haramain",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a centuries-old oud oil warming on skin — pure, smoky Cambodi oud over soft rose and sandalwood paste.",
    colors: ["#1F1408", "#4A2C1A", "#8B6F47"],
    texture: "Thick, warm, and resinous — like liquid oud oil over sandalwood",
    accords: { woody: 92, sweet: 30, fresh: 10, floral: 35, spicy: 48, citrus: 8, smoky: 75 },
    timeline: {
      top: {
        notes: ["Agarwood (Oud)", "Saffron"],
        description:
          "A pure, smoky oud oil opening with a saffron thread — dark, resinous, and intensely traditional.",
      },
      heart: {
        notes: ["Rose", "Sandalwood", "Cardamom"],
        description:
          "A soft Turkish rose and creamy sandalwood emerge through the oud, warmed by cardamom — rich and meditative.",
      },
      base: {
        notes: ["Musk", "Amber", "Vetiver", "Resin"],
        description:
          "A long, warm-resinous dry-down of musk, amber, and vetiver — deep, close to skin, and remarkably enduring.",
      },
    },
    wearability: { sweetness: 3, strength: 7, bestWeather: "Cool weather", occasion: "Evening, prayer, intimate" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://alharamainperfumes.com/product/oudh-mubarak-attar/",
  },
  {
    id: "attar-mukhallat-al-oud",
    name: "Mukhallat Al Oud Attar",
    brand: "Swiss Arabian",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a blend of oud, rose, and sweet vanilla musk — a warm, luxurious Middle Eastern mukhallat for evenings.",
    colors: ["#2B0F0F", "#6B2238", "#8B6F47"],
    texture: "Warm, syrupy, and rich — like rose-oud oil sweetened with vanilla musk",
    accords: { woody: 78, sweet: 65, fresh: 14, floral: 55, spicy: 50, citrus: 10, smoky: 52 },
    timeline: {
      top: {
        notes: ["Oud", "Saffron", "Rose"],
        description:
          "A rich oud-rose opening with saffron — dark, floral, and immediately opulent in the Arabic tradition.",
      },
      heart: {
        notes: ["Bulgarian Rose", "Jasmine", "Patchouli"],
        description:
          "A deep floral heart of Bulgarian rose and jasmine over patchouli — velvety, sweet, and resonant.",
      },
      base: {
        notes: ["Vanilla", "Musk", "Amber", "Sandalwood"],
        description:
          "A warm vanilla-musk-amber dry-down over sandalwood — sweet, woody, and very long-lasting on skin.",
      },
    },
    wearability: { sweetness: 6, strength: 8, bestWeather: "Cool weather", occasion: "Evening, special occasion" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.swissarabian.com/products/mukhallat-al-oud",
  },
  {
    id: "attar-rose-amber",
    name: "Taif Rose & Amber Attar",
    brand: "Abdul Samad Al Qurashi",
    priceTier: "$$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like pressing your face into a bouquet of Taif roses dusted with golden amber — pure, honeyed floral opulence.",
    colors: ["#6B2238", "#C77B5C", "#E8B4B8"],
    texture: "Smooth, honeyed, and warm — like rose oil dissolved in liquid amber",
    accords: { woody: 42, sweet: 68, fresh: 25, floral: 92, spicy: 35, citrus: 15, smoky: 18 },
    timeline: {
      top: {
        notes: ["Taif Rose", "Honey", "Bergamot"],
        description:
          "A spectacular Taif rose opening, honeyed and vivid, with a spark of bergamot — lush and intensely floral.",
      },
      heart: {
        notes: ["Bulgarian Rose", "Jasmine", "Saffron"],
        description:
          "A deep, velvety rose-jasmine heart with saffron — the floral richness deepens, warm and intoxicating.",
      },
      base: {
        notes: ["Amber", "Sandalwood", "Musk", "Oud"],
        description:
          "A golden amber-sandalwood dry-down with musk and a whisper of oud — warm, resinous, and enduring.",
      },
    },
    wearability: { sweetness: 7, strength: 7, bestWeather: "Cool, temperate", occasion: "Evening, wedding, formal" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Abdul+Samad+Al+Qurashi+Taif+Rose+Amber+Attar",
  },
  {
    id: "attar-white-oudh",
    name: "White Oudh Attar",
    brand: "Ajmal",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a cleaner, softer oud — pale, creamy woods and gentle floral musk without the barnyard intensity.",
    colors: ["#F5F0E6", "#D4C9B0", "#A89F8C"],
    texture: "Creamy, soft, and pale — like white sandalwood cream with gentle oud",
    accords: { woody: 82, sweet: 38, fresh: 30, floral: 42, spicy: 25, citrus: 18, smoky: 30 },
    timeline: {
      top: {
        notes: ["White Oud", "Bergamot", "Lavender"],
        description:
          "A soft, pale oud opening with citrus-lavender — clean, gentle, and approachable for an oud oil.",
      },
      heart: {
        notes: ["Sandalwood", "Rose", "Iris"],
        description:
          "A creamy sandalwood heart with soft rose and powdery iris — smooth, white, and quietly elegant.",
      },
      base: {
        notes: ["White Musk", "Amber", "Cedar"],
        description:
          "A clean, musky-amber dry-down over cedar — soft, warm, and skin-close with gentle longevity.",
      },
    },
    wearability: { sweetness: 4, strength: 5, bestWeather: "All seasons", occasion: "Everyday, office, versatile" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.ajmalperfume.com/white-oudh-attar",
  },
  {
    id: "attar-khaleeji-musk",
    name: "Khaleeji Musk Attar",
    brand: "Nabeel",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a warm Gulf breeze over clean laundry and soft sandalwood — powdery white musk with gentle floral warmth.",
    colors: ["#E8E4DA", "#D4C9B0", "#C9A66B"],
    texture: "Powdery, soft, and clean — like warm white musk over sandalwood powder",
    accords: { woody: 48, sweet: 42, fresh: 55, floral: 50, spicy: 20, citrus: 20, smoky: 8 },
    timeline: {
      top: {
        notes: ["White Musk", "Lavender", "Lemon"],
        description:
          "A clean, powdery white musk opening with a soft lavender-lemon nuance — like fresh linen in warm air.",
      },
      heart: {
        notes: ["Rose", "Jasmine", "Sandalwood"],
        description:
          "A gentle floral heart — soft rose and jasmine over creamy sandalwood, powdery and soothing.",
      },
      base: {
        notes: ["Vanilla", "Amber", "Cedar", "Musk"],
        description:
          "A warm, powdery vanilla-musk dry-down over cedar — soft, clean, and skin-close for hours.",
      },
    },
    wearability: { sweetness: 5, strength: 5, bestWeather: "All seasons", occasion: "Everyday, layering, casual" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Nabeel+Khaleeji+Musk+Attar",
  },
  {
    id: "attar-shaikh-al-arab",
    name: "Shaikh Al Arab Attar",
    brand: "Al Haramain",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like an Arabian royal majlis — rich oud, saffron, rose, and warm amber-musk in a deep, dignified blend.",
    colors: ["#1F1408", "#5C2A1A", "#8B6F47"],
    texture: "Deep, warm, and regal — like oud-rose oil sealed in amber resin",
    accords: { woody: 85, sweet: 55, fresh: 12, floral: 58, spicy: 65, citrus: 12, smoky: 60 },
    timeline: {
      top: {
        notes: ["Oud", "Saffron", "Bergamot"],
        description:
          "A regal oud-saffron opening with a citrus spark — dark, spicy, and deeply traditional Arabian luxury.",
      },
      heart: {
        notes: ["Rose", "Patchouli", "Cinnamon"],
        description:
          "A rich rose-patchouli heart warmed by cinnamon — velvety, floral-spicy, and deeply resonant.",
      },
      base: {
        notes: ["Amber", "Musk", "Sandalwood", "Vetiver"],
        description:
          "A warm amber-musk dry-down over sandalwood and vetiver — deep, dignified, and remarkably long-lasting.",
      },
    },
    wearability: { sweetness: 5, strength: 8, bestWeather: "Cool weather", occasion: "Evening, formal, prayer" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://alharamainperfumes.com/product/shaikh-al-arab-attar/",
  },
  {
    id: "attar-jannat-al-firdous",
    name: "Jannat Al Firdous Attar",
    brand: "Al Haramain",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a heavenly garden in bloom — fresh green florals, sweet fruits, and soft musk-woods, airy and uplifting.",
    colors: ["#2D4A1F", "#5B8C3E", "#A8D08D"],
    texture: "Fresh, airy, and sweet — like green floral nectar over soft musk",
    accords: { woody: 38, sweet: 62, fresh: 62, floral: 78, spicy: 28, citrus: 42, smoky: 8 },
    timeline: {
      top: {
        notes: ["Green Notes", "Bergamot", "Apple"],
        description:
          "A fresh, green-floral opening with crisp apple and bergamot — airy, sweet, and uplifting from the first touch.",
      },
      heart: {
        notes: ["Jasmine", "Rose", "Lily of the Valley"],
        description:
          "A lush white-floral heart — jasmine, rose, and lily of the valley, sweet and garden-like.",
      },
      base: {
        notes: ["Sandalwood", "Musk", "Vanilla", "Amber"],
        description:
          "A soft sandalwood-musk dry-down with vanilla and amber — gentle, sweet, and skin-close.",
      },
    },
    wearability: { sweetness: 6, strength: 5, bestWeather: "Warm, temperate", occasion: "Everyday, spring, casual" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://alharamainperfumes.com/product/jannat-al-firdous-attar/",
  },
  {
    id: "attar-dehnal-oudh",
    name: "Dehnal Oudh Attar",
    brand: "Rasasi",
    priceTier: "$$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like the purest distilled agarwood oil — deep, animalic, smoky, and intensely traditional, aged for richness.",
    colors: ["#0F0A05", "#2B1B0F", "#5C4A3A"],
    texture: "Dense, dark, and pure — like aged liquid oud resin",
    accords: { woody: 95, sweet: 22, fresh: 8, floral: 28, spicy: 42, citrus: 5, smoky: 82 },
    timeline: {
      top: {
        notes: ["Agarwood Oil", "Smoke"],
        description:
          "A pure, intense aged-oud opening — deeply smoky, slightly animalic, and unmistakably traditional.",
      },
      heart: {
        notes: ["Oud", "Earth", "Resin"],
        description:
          "The oud deepens into an earthy, resinous heart — dark, meditative, and profoundly concentrated.",
      },
      base: {
        notes: ["Sandalwood", "Musk", "Amber"],
        description:
          "A long, warm sandalwood-musk dry-down — the oud softens but persists, close to skin for many hours.",
      },
    },
    wearability: { sweetness: 2, strength: 8, bestWeather: "Cool weather", occasion: "Connoisseur, evening, prayer" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.rasasi.com/dehnal-oudh-attar",
  },
  {
    id: "attar-amber-vanilla",
    name: "Amber Vanilla Mukhallat Attar",
    brand: "Al Rehab",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like warm amber syrup drizzled with vanilla and a touch of musk — a sweet, cozy, budget-friendly gourmand attar.",
    colors: ["#4A2C1A", "#8B6F47", "#D4A843"],
    texture: "Warm, sweet, and syrupy — like liquid amber-vanilla over soft musk",
    accords: { woody: 48, sweet: 88, fresh: 15, floral: 32, spicy: 38, citrus: 12, smoky: 20 },
    timeline: {
      top: {
        notes: ["Vanilla", "Amber", "Cinnamon"],
        description:
          "A sweet, warm vanilla-amber opening with cinnamon — immediately cozy and gourmand in the attar style.",
      },
      heart: {
        notes: ["Rose", "Tonka", "Honey"],
        description:
          "A honeyed rose-tonka heart — sweet, floral, and resinous, deepening the gourmand warmth.",
      },
      base: {
        notes: ["Musk", "Sandalwood", "Benzoin", "Cedar"],
        description:
          "A warm musk-sandalwood dry-down with benzoin — sweet, powdery, and remarkably long for the price.",
      },
    },
    wearability: { sweetness: 9, strength: 7, bestWeather: "Cool, cold", occasion: "Winter, everyday, layering" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Al+Rehab+Amber+Vanilla+Attar",
  },

  // ===================== MIDDLE EASTERN SPRAYS =====================

  {
    id: "lattafa-khamrah",
    name: "Khamrah Eau de Parfum",
    brand: "Lattafa",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm spiced chai beside a winter fire — cinnamon, nutmeg, and vanilla over creamy woods and a whisper of oud.",
    colors: ["#2B1B0F", "#6B3A1F", "#C9A66B"],
    texture: "Warm, creamy, and spicy — like cinnamon-vanilla cream over warm wood",
    accords: { woody: 58, sweet: 82, fresh: 18, floral: 35, spicy: 78, citrus: 12, smoky: 30 },
    timeline: {
      top: {
        notes: ["Cinnamon", "Nutmeg", "Bergamot", "Cardamom"],
        description:
          "A bold, warm cinnamon-nutmeg opening with cardamom and a citrus spark — like a freshly poured spiced latte.",
      },
      heart: {
        notes: ["Vanilla", " dates", "Rose", "Jasmine"],
        description:
          "A creamy vanilla-date heart with soft rose and jasmine — sweet, fruity, and warmly floral, like a dessert table.",
      },
      base: {
        notes: ["Oud", "Sandalwood", "Amber", "Musk"],
        description:
          "A warm oud-sandalwood dry-down over amber and musk — sweet, woody, and remarkably long-lasting for the price.",
      },
    },
    wearability: { sweetness: 9, strength: 8, bestWeather: "Cold, cool", occasion: "Winter, evening, date night" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Lattafa+Khamrah+EDP",
  },
  {
    id: "armaf-club-de-nuit-intense-man",
    name: "Club de Nuit Intense Man Eau de Toilette",
    brand: "Armaf",
    priceTier: "$",
    concentration: "EDT",
    productType: "bottle",
    vibeSummary:
      "Like a sharp, smoky lemon-pineapple cologne that punches well above its price — fresh, woody, and boldly versatile.",
    colors: ["#1A1A1A", "#2E5C3E", "#6B7B5C"],
    texture: "Sharp, fresh, and smoky — like citrus-pepper over dry birch smoke",
    accords: { woody: 62, sweet: 35, fresh: 65, floral: 20, spicy: 50, citrus: 68, smoky: 55 },
    timeline: {
      top: {
        notes: ["Lemon", "Pineapple", "Bergamot", "Blackcurrant", "Mint"],
        description:
          "A sharp, synthetic-leaning lemon-pineapple burst — loud, fruity, and attention-grabbing in the opening minutes.",
      },
      heart: {
        notes: ["Birch", "Jasmine", "Rose", "Patchouli"],
        description:
          "Smoky birch and earthy patchouli darken the fruit — a leathery, confident heart with soft florals beneath.",
      },
      base: {
        notes: ["Vanilla", "Musk", "Ambergris", "Oakmoss"],
        description:
          "A musky, ambery dry-down with oakmoss and a touch of vanilla — dry, woody, and with exceptional longevity.",
      },
    },
    wearability: { sweetness: 4, strength: 9, bestWeather: "All seasons", occasion: "Office, signature, everyday" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Armaf+Club+de+Nuit+Intense+Man",
  },
  {
    id: "rasasi-hawas-for-him",
    name: "Hawas for Him Eau de Parfum",
    brand: "Rasasi",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a fresh aquatic meeting warm amber-wood — bergamot, sea salt, and apple over a creamy, musky-woody base.",
    colors: ["#0A2540", "#1B6CA8", "#4A8C5C"],
    texture: "Fresh, smooth, and warm — like sea breeze over sun-warmed amber wood",
    accords: { woody: 55, sweet: 40, fresh: 72, floral: 28, spicy: 38, citrus: 60, smoky: 20 },
    timeline: {
      top: {
        notes: ["Bergamot", "Lemon", "Apple", "Sea Notes"],
        description:
          "A crisp bergamot-apple opening with salty sea notes — fresh, aquatic, and invigoratingly bright.",
      },
      heart: {
        notes: ["Patchouli", "Rose", "Violet", "Jasmine"],
        description:
          "A soft floral-patchouli heart — violet and rose adding a refined, slightly powdery elegance to the fresh top.",
      },
      base: {
        notes: ["Amber", "Musk", "Sandalwood", "Vanilla"],
        description:
          "A creamy amber-musk dry-down with sandalwood and vanilla — warm, smooth, and quietly luxurious.",
      },
    },
    wearability: { sweetness: 5, strength: 7, bestWeather: "Warm, temperate", occasion: "Versatile, day to evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Rasasi+Hawas+for+Him+EDP",
  },
  {
    id: "rasasi-shaghaf-for-men",
    name: "Shaghaf For Men Eau de Parfum",
    brand: "Rasasi",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a fresh-aromatic morning over warm woods — citrus-lavender over cedar, vetiver, and a soft vanilla musk.",
    colors: ["#1B2845", "#2E6DA4", "#8B7355"],
    texture: "Clean, aromatic, and warm — like fresh laundry over cedar-vetiver",
    accords: { woody: 60, sweet: 38, fresh: 62, floral: 32, spicy: 42, citrus: 55, smoky: 18 },
    timeline: {
      top: {
        notes: ["Bergamot", "Lavender", "Lemon", "Mint"],
        description:
          "A fresh, aromatic citrus-lavender opening with mint — clean, brisk, and confidently office-ready.",
      },
      heart: {
        notes: ["Geranium", "Violet", "Cedar", "Patchouli"],
        description:
          "A woody-floral heart — geranium and violet over cedar, with patchouli adding an earthy, grounding depth.",
      },
      base: {
        notes: ["Vetiver", "Vanilla", "Musk", "Amber"],
        description:
          "A smooth vetiver-vanilla dry-down with musk and amber — warm, clean, and elegantly long-lasting.",
      },
    },
    wearability: { sweetness: 4, strength: 6, bestWeather: "All seasons", occasion: "Office, daytime, versatile" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Rasasi+Shaghaf+For+Men",
  },
  {
    id: "armaf-tres-nuit-lyric",
    name: "Tres Nuit Lyric Eau de Parfum",
    brand: "Armaf",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a dark, operatic rose-opera — velvety Turkish rose over smoky oud, incense, and warm amber resin.",
    colors: ["#2B0A0A", "#6B2238", "#8B1A1A"],
    texture: "Dense, velvety, and dark — like rose petals pressed against smoky oud",
    accords: { woody: 62, sweet: 35, fresh: 12, floral: 82, spicy: 55, citrus: 8, smoky: 50 },
    timeline: {
      top: {
        notes: ["Bergamot", "Saffron", "Artemisia"],
        description:
          "A dark, saffron-laced opening with bitter artemisia and a citrus spark — brooding and dramatic from the first spray.",
      },
      heart: {
        notes: ["Turkish Rose", "Oud", "Incense", "Geranium"],
        description:
          "A massive velvety Turkish rose heart over smoky oud and incense — operatic, floral, and deeply resonant.",
      },
      base: {
        notes: ["Amber", "Benzoin", "Vanilla", "Vetiver", "Musk"],
        description:
          "A warm, resinous amber-benzoin dry-down with vetiver and musk — dark, sweet-woody, and enduring.",
      },
    },
    wearability: { sweetness: 5, strength: 8, bestWeather: "Cool, cold", occasion: "Evening, formal, winter" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Armaf+Tres+Nuit+Lyric",
  },
  {
    id: "asdaa-odhud-fakhama",
    name: "Oudh Fakhama Eau de Parfum",
    brand: "Ard Al Zaafaran",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a royal Arabian evening — rich oud, rose, and warm spice over a sweet amber-vanilla base.",
    colors: ["#1F1408", "#4A2C1A", "#8B6F47"],
    texture: "Rich, warm, and resinous — like oud-rose oil sweetened with amber",
    accords: { woody: 75, sweet: 60, fresh: 15, floral: 55, spicy: 62, citrus: 12, smoky: 55 },
    timeline: {
      top: {
        notes: ["Saffron", "Oud", "Rose"],
        description:
          "A rich saffron-oud opening with rose — dark, floral, and immediately opulent in the Arabian tradition.",
      },
      heart: {
        notes: ["Bulgarian Rose", "Patchouli", "Cinnamon"],
        description:
          "A deep rose-patchouli heart warmed by cinnamon — velvety, spicy-floral, and deeply resonant.",
      },
      base: {
        notes: ["Amber", "Vanilla", "Musk", "Sandalwood"],
        description:
          "A warm amber-vanilla dry-down over musk and sandalwood — sweet, woody, and remarkably long-lasting.",
      },
    },
    wearability: { sweetness: 6, strength: 8, bestWeather: "Cool, cold", occasion: "Evening, special occasion" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Ard+Al+Zaafaran+Oudh+Fakhama",
  },
  {
    id: "armaf-craze-noir",
    name: "Craze Noir Eau de Parfum",
    brand: "Armaf",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a smoky, sweet-woody night out — warm spices, leather, and vanilla over a dark amber-oud base.",
    colors: ["#1A1A1A", "#3D2B1F", "#6B4226"],
    texture: "Dark, smooth, and warm — like spiced vanilla-leather over smoky wood",
    accords: { woody: 65, sweet: 60, fresh: 18, floral: 25, spicy: 68, citrus: 15, smoky: 55 },
    timeline: {
      top: {
        notes: ["Black Pepper", "Bergamot", "Saffron"],
        description:
          "A spicy, smoky pepper-saffron opening with bergamot — bold, dark, and immediately attention-grabbing.",
      },
      heart: {
        notes: ["Leather", "Rose", "Patchouli"],
        description:
          "A dark leather-rose heart over patchouli — smoky, floral, and confidently masculine.",
      },
      base: {
        notes: ["Vanilla", "Amber", "Oud", "Cedar", "Musk"],
        description:
          "A warm vanilla-amber dry-down with oud and cedar — sweet, woody, and very long-lasting on skin.",
      },
    },
    wearability: { sweetness: 6, strength: 8, bestWeather: "Cool, cold", occasion: "Evening, night out, winter" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Armaf+Craze+Noir",
  },
  {
    id: "mancera-aoud-lemon-mint",
    name: "Aoud Lemon Mint Eau de Parfum",
    brand: "Mancera",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a cool, sharp lemon-mint cordial poured over smoky oud — a fresh, green, and surprisingly clean take on Arabian oud.",
    colors: ["#1F3B1F", "#4A7C2E", "#8B7355"],
    texture: "Sharp, cool, and green — like mint-lemon over dry oud wood",
    accords: { woody: 62, sweet: 25, fresh: 72, floral: 22, spicy: 40, citrus: 75, smoky: 42 },
    timeline: {
      top: {
        notes: ["Lemon", "Mint", "Green Apple", "Grapefruit"],
        description:
          "A brilliant, sharp lemon-mint opening with green apple — cool, crisp, and vibrantly fresh over the oud base.",
      },
      heart: {
        notes: ["Oud", "Rose", "Patchouli"],
        description:
          "The oud emerges smoky and dry, softened by rose and patchouli — a clean, green-woody heart that never feels heavy.",
      },
      base: {
        notes: ["Amber", "Musk", "Cedar", "Vetiver"],
        description:
          "A clean, woody-amber dry-down with musk and vetiver — fresh, grounded, and with Mancera's signature longevity.",
      },
    },
    wearability: { sweetness: 3, strength: 8, bestWeather: "Warm, temperate", occasion: "Summer, day to evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Mancera+Aoud+Lemon+Mint",
  },
  {
    id: "mancera-sicily",
    name: "Sicily Eau de Parfum",
    brand: "Mancera",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a sun-drenched Sicilian orchard — bright citrus, peach, and neroli over a soft, musky-vanilla base.",
    colors: ["#E8A517", "#F5D08C", "#C9A66B"],
    texture: "Bright, juicy, and smooth — like citrus-peach nectar over soft musk",
    accords: { woody: 35, sweet: 55, fresh: 82, floral: 48, spicy: 25, citrus: 88, smoky: 5 },
    timeline: {
      top: {
        notes: ["Sicilian Lemon", "Mandarin", "Peach", "Bergamot"],
        description:
          "A spectacular citrus-peach opening — juicy, bright, and bursting with Sicilian sunshine and mandarin.",
      },
      heart: {
        notes: ["Neroli", "Orange Blossom", "Jasmine"],
        description:
          "A white-floral heart — neroli and orange blossom with jasmine, fresh and breezy like a Mediterranean garden.",
      },
      base: {
        notes: ["Vanilla", "Musk", "Cedar", "Amber"],
        description:
          "A soft vanilla-musk dry-down with cedar and amber — clean, warm, and gently sweet on skin.",
      },
    },
    wearability: { sweetness: 6, strength: 7, bestWeather: "Hot, warm", occasion: "Summer, daytime, resort" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Mancera+Sicily+EDP",
  },
  {
    id: "pdm-herod",
    name: "Herod Eau de Parfum",
    brand: "Parfums de Marly",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm tobacco-paprika blend beside a fireplace — spiced pipe tobacco, cinnamon, and vanilla over smoky woods.",
    colors: ["#2B1B17", "#6B3A1F", "#C9A66B"],
    texture: "Warm, rich, and smoky — like spiced tobacco leaf glazed with vanilla",
    accords: { woody: 62, sweet: 72, fresh: 15, floral: 28, spicy: 68, citrus: 12, smoky: 58 },
    timeline: {
      top: {
        notes: ["Cinnamon", "Pepper", "Saffron"],
        description:
          "A warm cinnamon-pepper opening with saffron — spicy, aromatic, and invitingly rich from the first spray.",
      },
      heart: {
        notes: ["Tobacco", "Patchouli", "Incense", "Osmanthus"],
        description:
          "A dense tobacco-patchouli heart with incense and a fruity osmanthus nuance — smoky, warm, and deeply layered.",
      },
      base: {
        notes: ["Vanilla", "Benzoin", "Amber", "Sandalwood", "Musk"],
        description:
          "A creamy vanilla-benzoin dry-down over amber and sandalwood — sweet, warm, and luxuriously long-lasting.",
      },
    },
    wearability: { sweetness: 7, strength: 8, bestWeather: "Cold, cool", occasion: "Winter, evening, formal" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.parfumsdemarly.com/en/herod/",
  },
  {
    id: "pdm-naxos",
    name: "Naxos Eau de Parfum",
    brand: "Parfums de Marly",
    priceTier: "$$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a Mediterranean honey-tobacco dream — bright citrus and lavender honey over creamy vanilla-tobacco and tonka.",
    colors: ["#3D2B0F", "#8B6914", "#D4A843"],
    texture: "Smooth, honeyed, and warm — like citrus-honey cream over tobacco-vanilla",
    accords: { woody: 50, sweet: 80, fresh: 40, floral: 42, spicy: 55, citrus: 58, smoky: 35 },
    timeline: {
      top: {
        notes: ["Bergamot", "Lemon", "Lavender", "Thyme"],
        description:
          "A bright citrus-lavender opening with thyme — fresh, aromatic, and Mediterranean, like sun on coastal herbs.",
      },
      heart: {
        notes: ["Honey", "Tobacco", "Cinnamon", "Jasmine"],
        description:
          "A luscious honey-tobacco heart with cinnamon and jasmine — sweet, warm, and intoxicatingly rich.",
      },
      base: {
        notes: ["Vanilla", "Tonka", "Amber", "Musk"],
        description:
          "A creamy vanilla-tonka dry-down with amber and musk — warm, sweet, and endlessly smooth.",
      },
    },
    wearability: { sweetness: 8, strength: 7, bestWeather: "Cool, temperate", occasion: "Versatile, signature, evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.parfumsdemarly.com/en/naxos/",
  },
  {
    id: "swiss-arabian-shaghara",
    name: "Shaghara Eau de Parfum",
    brand: "Swiss Arabian",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like an opulent Arabian night — rich oud, rose, and warm saffron over a sweet, musky-amber base.",
    colors: ["#1F0A0A", "#4A1A2A", "#8B6F47"],
    texture: "Rich, warm, and resinous — like oud-rose oil sealed in amber",
    accords: { woody: 78, sweet: 58, fresh: 12, floral: 60, spicy: 65, citrus: 10, smoky: 55 },
    timeline: {
      top: {
        notes: ["Saffron", "Oud", "Bergamot"],
        description:
          "A regal saffron-oud opening with a citrus spark — dark, spicy, and deeply traditional Arabian luxury.",
      },
      heart: {
        notes: ["Rose", "Jasmine", "Patchouli"],
        description:
          "A rich rose-jasmine heart over patchouli — velvety, floral-spicy, and opulent.",
      },
      base: {
        notes: ["Amber", "Musk", "Sandalwood", "Vanilla"],
        description:
          "A warm amber-musk dry-down over sandalwood and vanilla — deep, sweet-woody, and long-lasting.",
      },
    },
    wearability: { sweetness: 6, strength: 9, bestWeather: "Cool, cold", occasion: "Evening, formal, wedding" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Swiss+Arabian+Shaghara",
  },
  {
    id: "nabeel-oudh-al-mukhallat",
    name: "Oudh Al Mukhallat Eau de Parfum",
    brand: "Nabeel",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm blend of oud, rose, and musk — a budget-friendly Arabian classic that's rich, sweet, and deeply woody.",
    colors: ["#1F1408", "#3D2614", "#6B5B3A"],
    texture: "Warm, woody, and musky — like oud-rose oil over warm sandalwood",
    accords: { woody: 82, sweet: 45, fresh: 12, floral: 48, spicy: 50, citrus: 8, smoky: 58 },
    timeline: {
      top: {
        notes: ["Oud", "Saffron", "Rose"],
        description:
          "A warm oud-saffron opening with rose — dark, floral, and traditionally Arabian from the first spray.",
      },
      heart: {
        notes: ["Rose", "Sandalwood", "Cinnamon"],
        description:
          "A creamy rose-sandalwood heart warmed by cinnamon — smooth, floral-woody, and comforting.",
      },
      base: {
        notes: ["Musk", "Amber", "Vetiver", "Cedar"],
        description:
          "A warm musk-amber dry-down over vetiver and cedar — woody, earthy, and long-lasting for the price.",
      },
    },
    wearability: { sweetness: 4, strength: 7, bestWeather: "Cool, temperate", occasion: "Everyday, evening, prayer" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Nabeel+Oudh+Al+Mukhallat",
  },

  // ===================== MORE MIDDLE EASTERN ATTARS =====================

  {
    id: "attar-mukhallat-al-oud-royal",
    name: "Mukhallat Al Oud Royal Attar",
    brand: "Al Haramain",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a royal blend of aged oud, Taif rose, and warm amber — a deep, luxurious mukhallat reserved for special evenings.",
    colors: ["#1A0F08", "#4A2C1A", "#8B6F47"],
    texture: "Dense, warm, and resinous — like aged oud oil in amber resin",
    accords: { woody: 88, sweet: 50, fresh: 10, floral: 55, spicy: 55, citrus: 8, smoky: 68 },
    timeline: {
      top: {
        notes: ["Aged Oud", "Saffron"],
        description:
          "A deep, aged-oud opening with saffron — dark, smoky, and intensely traditional, like entering an Arabian perfumer's shop.",
      },
      heart: {
        notes: ["Taif Rose", "Jasmine", "Cardamom"],
        description:
          "A velvety Taif rose-jasmine heart warmed by cardamom — floral, spicy, and deeply opulent.",
      },
      base: {
        notes: ["Amber", "Sandalwood", "Musk", "Vetiver"],
        description:
          "A warm amber-sandalwood dry-down with musk and vetiver — resinous, deep, and remarkably enduring.",
      },
    },
    wearability: { sweetness: 5, strength: 8, bestWeather: "Cool, cold", occasion: "Evening, formal, wedding" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://alharamainperfumes.com/product/mukhallat-al-oud-royal-attar/",
  },
  {
    id: "attar-oudh-al-shuyukh",
    name: "Oudh Al Shuyukh Attar",
    brand: "Al Haramain",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like the oud of the elders — smoky, leathery, and deep, with rose and amber rounding the edges into a warm, dignified trail.",
    colors: ["#0F0A05", "#2B1B0F", "#5C4A3A"],
    texture: "Dark, smoky, and leathery — like aged oud leather warmed by amber",
    accords: { woody: 90, sweet: 35, fresh: 8, floral: 38, spicy: 48, citrus: 5, smoky: 78 },
    timeline: {
      top: {
        notes: ["Agarwood", "Leather", "Smoke"],
        description:
          "A deep, smoky-leather oud opening — intensely traditional, animalic, and for the true oud connoisseur.",
      },
      heart: {
        notes: ["Rose", "Patchouli", "Saffron"],
        description:
          "A dark rose-patchouli heart with saffron — the smoky oud softens into a warm, floral-spicy depth.",
      },
      base: {
        notes: ["Amber", "Musk", "Sandalwood"],
        description:
          "A warm amber-musk dry-down over sandalwood — the oud persists, close to skin, deep and dignified.",
      },
    },
    wearability: { sweetness: 3, strength: 8, bestWeather: "Cool, cold", occasion: "Connoisseur, evening, prayer" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://alharamainperfumes.com/product/oudh-al-shuyukh-attar/",
  },
  {
    id: "attar-rose-oudh-special",
    name: "Rose Oudh Special Attar",
    brand: "Rasasi",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a perfectly balanced rose-oud oil — velvety damask rose and smoky oud in a warm, refined, and enduring blend.",
    colors: ["#2B0A0A", "#6B2238", "#5C4A3A"],
    texture: "Smooth, velvety, and warm — like rose-oud oil over soft sandalwood",
    accords: { woody: 75, sweet: 45, fresh: 15, floral: 85, spicy: 42, citrus: 10, smoky: 55 },
    timeline: {
      top: {
        notes: ["Oud", "Damask Rose"],
        description:
          "A balanced oud-rose opening — the smoky oud and velvety rose arrive together, perfectly married from the first touch.",
      },
      heart: {
        notes: ["Bulgarian Rose", "Saffron", "Jasmine"],
        description:
          "A deep Bulgarian rose heart with saffron and jasmine — floral, warm, and refined without ever turning animalic.",
      },
      base: {
        notes: ["Sandalwood", "Amber", "Musk"],
        description:
          "A creamy sandalwood-amber dry-down with musk — warm, smooth, and close to skin for many hours.",
      },
    },
    wearability: { sweetness: 5, strength: 7, bestWeather: "Cool, temperate", occasion: "Evening, formal, versatile" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Rasasi+Rose+Oudh+Special+Attar",
  },
  {
    id: "attar-majestic-oud",
    name: "Majestic Oud Attar",
    brand: "Abdul Samad Al Qurashi",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like pure royalty in a bottle — deep, aged oud over royal rose, amber, and musk, rich and profoundly long-lasting.",
    colors: ["#0F0A05", "#3D1A0F", "#8B6F47"],
    texture: "Dense, regal, and resinous — like aged oud oil in a golden amber base",
    accords: { woody: 92, sweet: 42, fresh: 8, floral: 58, spicy: 52, citrus: 5, smoky: 72 },
    timeline: {
      top: {
        notes: ["Aged Agarwood", "Saffron"],
        description:
          "A profound aged-oud opening with saffron — dark, deep, and intensely regal, like the finest oud oil.",
      },
      heart: {
        notes: ["Royal Rose", "Jasmine", "Cardamom"],
        description:
          "A velvety royal rose-jasmine heart with cardamom — floral, spicy, and deeply opulent.",
      },
      base: {
        notes: ["Amber", "Musk", "Sandalwood", "Vetiver"],
        description:
          "A warm, resinous amber-musk dry-down over sandalwood and vetiver — deep, dignified, and remarkably enduring.",
      },
    },
    wearability: { sweetness: 4, strength: 9, bestWeather: "Cool, cold", occasion: "Special occasion, evening, formal" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Abdul+Samad+Al+Qurashi+Majestic+Oud",
  },
  {
    id: "attar-shamama",
    name: "Shamama Attar",
    brand: "Kannauj Perfumers",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like an ancient Ayurvedic herbal-oud elixir — a complex, earthy-resinous blend of herbs, spices, oud, and sandalwood.",
    colors: ["#1F1A0E", "#3D2B0F", "#6B5B3A"],
    texture: "Earthy, resinous, and complex — like herbal-oud paste over sandalwood",
    accords: { woody: 85, sweet: 35, fresh: 20, floral: 25, spicy: 72, citrus: 12, smoky: 60 },
    timeline: {
      top: {
        notes: ["Herbs", "Saffron", "Spice Mix"],
        description:
          "A complex herbal-spice opening — saffron, earthy herbs, and a traditional spice blend, like an ancient apothecary.",
      },
      heart: {
        notes: ["Oud", "Sandalwood", "Rose", "Patchouli"],
        description:
          "A deep, resinous oud-sandalwood heart with rose and patchouli — earthy, woody, and profoundly complex.",
      },
      base: {
        notes: ["Amber", "Musk", "Vetiver", "Resin"],
        description:
          "A warm, earthy-amber dry-down with musk, vetiver, and resin — grounding, meditative, and very long-lasting.",
      },
    },
    wearability: { sweetness: 3, strength: 7, bestWeather: "Cool, cold", occasion: "Connoisseur, traditional, meditation" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Shamama+Attar+Kannauj",
  },
  {
    id: "attar-hina",
    name: "Hina Attar",
    brand: "Kannauj Perfumers",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a traditional Indian wedding — sweet, floral-herbal hina paste of saffron, rose, and sandalwood, warm and festive.",
    colors: ["#4A2C1A", "#8B6F47", "#C9A66B"],
    texture: "Sweet, warm, and herbal — like festive hina paste over sandalwood",
    accords: { woody: 65, sweet: 60, fresh: 25, floral: 55, spicy: 62, citrus: 15, smoky: 22 },
    timeline: {
      top: {
        notes: ["Saffron", "Herbs", "Citrus"],
        description:
          "A warm, herbal-saffron opening with a citrus spark — like freshly mixed hina paste, aromatic and traditional.",
      },
      heart: {
        notes: ["Rose", "Jasmine", "Sandalwood"],
        description:
          "A floral-sandalwood heart — rose and jasmine over creamy sandalwood, sweet and warmly festive.",
      },
      base: {
        notes: ["Amber", "Musk", "Vetiver"],
        description:
          "A warm amber-musk dry-down with vetiver — earthy-sweet, grounding, and traditionally enduring.",
      },
    },
    wearability: { sweetness: 6, strength: 6, bestWeather: "Temperate, cool", occasion: "Traditional, festive, everyday" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Hina+Attar+Kannauj",
  },
  {
    id: "attar-majmua",
    name: "Majmua Blend Attar",
    brand: "Various Indian Perfumers",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a meditative blend of four classical attars — kewra, rose, mamberi, and shamama fused into one warm, complex whole.",
    colors: ["#2B1B0F", "#5C4A2A", "#8B7355"],
    texture: "Complex, warm, and earthy — like four attars woven into one resinous oil",
    accords: { woody: 75, sweet: 45, fresh: 28, floral: 50, spicy: 60, citrus: 18, smoky: 45 },
    timeline: {
      top: {
        notes: ["Kewra", "Citrus", "Herbs"],
        description:
          "A complex, floral-herbal opening — kewra (screw pine) with citrus and herbs, uniquely Indian and aromatic.",
      },
      heart: {
        notes: ["Rose", "Oud", "Patchouli", "Spice"],
        description:
          "A deep rose-oud-patchouli heart with traditional spices — warm, complex, and meditative.",
      },
      base: {
        notes: ["Sandalwood", "Amber", "Musk", "Vetiver"],
        description:
          "A warm sandalwood-amber dry-down with musk and vetiver — grounding, earthy, and traditionally long-lasting.",
      },
    },
    wearability: { sweetness: 5, strength: 6, bestWeather: "Temperate, cool", occasion: "Meditation, traditional, everyday" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Majmua+Attar",
  },
  {
    id: "attar-amber-oudh",
    name: "Amber Oudh Attar",
    brand: "Al Haramain",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like warm liquid amber poured over smoky oud — a sweet, resinous, and deeply comforting blend for cool evenings.",
    colors: ["#4A2C1A", "#8B6F47", "#D4A843"],
    texture: "Warm, sweet, and resinous — like amber syrup over smoky oud wood",
    accords: { woody: 78, sweet: 68, fresh: 12, floral: 30, spicy: 42, citrus: 8, smoky: 55 },
    timeline: {
      top: {
        notes: ["Oud", "Amber", "Saffron"],
        description:
          "A warm oud-amber opening with saffron — sweet, smoky, and immediately enveloping in the Arabian style.",
      },
      heart: {
        notes: ["Rose", "Patchouli", "Cinnamon"],
        description:
          "A soft rose-patchouli heart warmed by cinnamon — floral, spicy, and deepening the amber warmth.",
      },
      base: {
        notes: ["Vanilla", "Musk", "Sandalwood", "Benzoin"],
        description:
          "A creamy vanilla-musk dry-down over sandalwood and benzoin — sweet, warm, and remarkably long-lasting.",
      },
    },
    wearability: { sweetness: 7, strength: 7, bestWeather: "Cool, cold", occasion: "Winter, evening, cozy" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://alharamainperfumes.com/product/amber-oudh-attar/",
  },
  {
    id: "attar-musk-al-ghalib",
    name: "Musk Al Ghalib Attar",
    brand: "Al Rehab",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a clean, warm musk with a soft oud-rose undertone — a budget-friendly, versatile attar that's both soft and enduring.",
    colors: ["#E8E4DA", "#D4C9B0", "#8B7355"],
    texture: "Soft, clean, and warm — like white musk over gentle oud-rose",
    accords: { woody: 55, sweet: 45, fresh: 35, floral: 48, spicy: 28, citrus: 18, smoky: 22 },
    timeline: {
      top: {
        notes: ["White Musk", "Bergamot", "Lavender"],
        description:
          "A clean, soft musk opening with bergamot and lavender — like fresh warm linen, gentle and approachable.",
      },
      heart: {
        notes: ["Rose", "Oud", "Jasmine"],
        description:
          "A soft rose-oud heart with jasmine — gentle floral-woody warmth, never heavy or animalic.",
      },
      base: {
        notes: ["Amber", "Sandalwood", "Vanilla", "Musk"],
        description:
          "A warm amber-sandalwood dry-down with vanilla and musk — soft, sweet, and skin-close for hours.",
      },
    },
    wearability: { sweetness: 5, strength: 5, bestWeather: "All seasons", occasion: "Everyday, office, layering" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Al+Rehab+Musk+Al+Ghalib+Attar",
  },

  // ===================== HIDDEN GEMS =====================

  {
    id: "armaf-od-two-on-white",
    name: "OD-2 On White Eau de Parfum",
    brand: "Armaf",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a crisp white shirt on a cool morning — fresh, clean iris-violet over powdery musk and soft cedar.",
    colors: ["#F5F0E6", "#D4C9B0", "#A89F8C"],
    texture: "Clean, powdery, and smooth — like fresh linen over soft iris-musk",
    accords: { woody: 42, sweet: 32, fresh: 58, floral: 62, spicy: 22, citrus: 42, smoky: 8 },
    timeline: {
      top: {
        notes: ["Bergamot", "Lemon", "Violet Leaf"],
        description:
          "A crisp, green-violet citrus opening — fresh, clean, and like a just-pressed white shirt on a spring morning.",
      },
      heart: {
        notes: ["Iris", "Violet", "Jasmine", "Pepper"],
        description:
          "A powdery iris-violet heart with jasmine and a pepper spark — smooth, refined, and quietly elegant.",
      },
      base: {
        notes: ["Cedar", "Musk", "Amber", "Vetiver"],
        description:
          "A soft cedar-musk dry-down with amber and vetiver — clean, powdery, and gently woody on skin.",
      },
    },
    wearability: { sweetness: 3, strength: 5, bestWeather: "Spring, temperate", occasion: "Office, daytime, versatile" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Armaf+OD-2+On+White",
  },
  {
    id: "lattafa-qedem-brkoot",
    name: "Qaa'ed Eau de Parfum",
    brand: "Lattafa",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm, smoky vanilla-oud with leather — a rich, sweet-woody hidden gem that punches far above its price.",
    colors: ["#1A1A1A", "#3D2B1F", "#8B6F47"],
    texture: "Warm, smooth, and leathery — like vanilla-oud over warm leather",
    accords: { woody: 68, sweet: 70, fresh: 15, floral: 30, spicy: 55, citrus: 12, smoky: 50 },
    timeline: {
      top: {
        notes: ["Saffron", "Bergamot", "Spice"],
        description:
          "A warm saffron-spice opening with bergamot — rich, spicy, and inviting from the first spray.",
      },
      heart: {
        notes: ["Oud", "Leather", "Rose"],
        description:
          "A smoky oud-leather heart with rose — dark, sweet-woody, and surprisingly refined for the price.",
      },
      base: {
        notes: ["Vanilla", "Amber", "Sandalwood", "Musk"],
        description:
          "A creamy vanilla-amber dry-down over sandalwood and musk — warm, sweet, and with impressive longevity.",
      },
    },
    wearability: { sweetness: 7, strength: 8, bestWeather: "Cool, cold", occasion: "Evening, winter, date night" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Lattafa+Qaaed+EDP",
  },
  {
    id: "rasasi-fakhar-black",
    name: "Fakhar Black Eau de Parfum",
    brand: "Rasasi",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a fresh, clean apple-woods scent with a warm amber-musk base — a versatile, budget-friendly hidden gem for daily wear.",
    colors: ["#1A2B1F", "#2E5C3E", "#6B7B5C"],
    texture: "Clean, fresh, and warm — like crisp apple over amber-wood",
    accords: { woody: 55, sweet: 40, fresh: 68, floral: 25, spicy: 35, citrus: 50, smoky: 18 },
    timeline: {
      top: {
        notes: ["Green Apple", "Bergamot", "Mint"],
        description:
          "A crisp green-apple opening with bergamot and mint — fresh, clean, and instantly likable.",
      },
      heart: {
        notes: ["Violet", "Patchouli", "Geranium"],
        description:
          "A soft violet-patchouli heart with geranium — fresh-floral, slightly earthy, and smoothly refined.",
      },
      base: {
        notes: ["Amber", "Musk", "Cedar", "Vanilla"],
        description:
          "A warm amber-musk dry-down with cedar and vanilla — clean, woody, and gently sweet, lasting well for the price.",
      },
    },
    wearability: { sweetness: 4, strength: 6, bestWeather: "All seasons", occasion: "Office, everyday, versatile" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Rasasi+Fakhar+Black",
  },
  {
    id: "armaf-hunter-intense",
    name: "Hunter Intense Eau de Parfum",
    brand: "Armaf",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a bold, spicy-woody adventure — black pepper, leather, and vetiver over a warm, sweet amber-vanilla base.",
    colors: ["#1A1A1A", "#3D2B1F", "#6B4226"],
    texture: "Bold, spicy, and warm — like peppered leather over amber-vanilla",
    accords: { woody: 65, sweet: 55, fresh: 25, floral: 22, spicy: 72, citrus: 32, smoky: 48 },
    timeline: {
      top: {
        notes: ["Black Pepper", "Grapefruit", "Bergamot"],
        description:
          "A bold, spicy pepper-citrus opening — sharp, confident, and immediately attention-grabbing.",
      },
      heart: {
        notes: ["Leather", "Vetiver", "Lavender"],
        description:
          "A smoky leather-vetiver heart with lavender — dark, earthy, and boldly masculine.",
      },
      base: {
        notes: ["Amber", "Vanilla", "Cedar", "Musk"],
        description:
          "A warm amber-vanilla dry-down over cedar and musk — sweet, woody, and with strong longevity.",
      },
    },
    wearability: { sweetness: 5, strength: 8, bestWeather: "Cool, cold", occasion: "Evening, night out, winter" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Armaf+Hunter+Intense",
  },
  {
    id: "armaf-niche-oakmoss",
    name: "Niche Oakmoss Eau de Parfum",
    brand: "Armaf",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a classic chypre revisited — bergamot, oakmoss, and patchouli over a warm, powdery-amber base. A hidden gem for chypre lovers.",
    colors: ["#1F2B1A", "#3D5C2E", "#6B5B3A"],
    texture: "Dry, earthy, and classic — like moss-covered bark over warm patchouli",
    accords: { woody: 72, sweet: 28, fresh: 45, floral: 32, spicy: 38, citrus: 50, smoky: 35 },
    timeline: {
      top: {
        notes: ["Bergamot", "Lemon", "Galbanum"],
        description:
          "A crisp, bitter bergamot-galbanum opening — green, citrusy, and classically chypre from the first spray.",
      },
      heart: {
        notes: ["Oakmoss", "Patchouli", "Rose", "Jasmine"],
        description:
          "A deep oakmoss-patchouli heart with rose and jasmine — earthy, green, and beautifully vintage in feel.",
      },
      base: {
        notes: ["Amber", "Musk", "Vetiver", "Labdanum"],
        description:
          "A warm, resinous amber-labdanum dry-down with vetiver and musk — earthy, woody, and enduring.",
      },
    },
    wearability: { sweetness: 3, strength: 6, bestWeather: "Spring, autumn", occasion: "Office, distinctive, daytime" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Armaf+Niche+Oakmoss",
  },
  {
    id: "asdaa-moj-amber-oud",
    name: "Amber Oud Gold Eau de Parfum",
    brand: "Ard Al Zaafaran",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like liquid gold warming on skin — sweet amber, vanilla, and soft oud over a creamy, musky-woody base. A beloved budget hidden gem.",
    colors: ["#4A2C1A", "#8B6914", "#D4A843"],
    texture: "Warm, sweet, and creamy — like amber-vanilla syrup over soft oud",
    accords: { woody: 62, sweet: 82, fresh: 14, floral: 30, spicy: 45, citrus: 10, smoky: 38 },
    timeline: {
      top: {
        notes: ["Amber", "Vanilla", "Saffron"],
        description:
          "A sweet, warm amber-vanilla opening with saffron — immediately cozy, sweet, and invitingly rich.",
      },
      heart: {
        notes: ["Oud", "Rose", "Patchouli"],
        description:
          "A soft oud-rose heart with patchouli — the sweetness deepens into a warm, floral-woody richness.",
      },
      base: {
        notes: ["Musk", "Sandalwood", "Benzoin", "Cedar"],
        description:
          "A creamy musk-sandalwood dry-down with benzoin — sweet, warm, and with outstanding longevity for the price.",
      },
    },
    wearability: { sweetness: 8, strength: 7, bestWeather: "Cool, cold", occasion: "Winter, evening, everyday" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Ard+Al+Zaafaran+Amber+Oud+Gold",
  },
  {
    id: "lattafa-maahir-black",
    name: "Maahir Black Eau de Parfum",
    brand: "Lattafa",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a dark, smoky-leather powerhouse — pepper, oud, and leather over a warm, sweet amber-vanilla base. A hidden gem for lovers of bold scents.",
    colors: ["#0F0A05", "#2B1B0F", "#5C4A3A"],
    texture: "Dark, smoky, and warm — like peppered leather over amber-oud",
    accords: { woody: 72, sweet: 58, fresh: 15, floral: 25, spicy: 75, citrus: 12, smoky: 65 },
    timeline: {
      top: {
        notes: ["Black Pepper", "Saffron", "Bergamot"],
        description:
          "A bold, smoky pepper-saffron opening with bergamot — dark, spicy, and unapologetically powerful.",
      },
      heart: {
        notes: ["Oud", "Leather", "Rose", "Patchouli"],
        description:
          "A dark oud-leather heart with rose and patchouli — smoky, floral, and deeply intense.",
      },
      base: {
        notes: ["Vanilla", "Amber", "Musk", "Cedar"],
        description:
          "A warm vanilla-amber dry-down over musk and cedar — sweet, smoky-woody, and with massive longevity.",
      },
    },
    wearability: { sweetness: 6, strength: 9, bestWeather: "Cold, cool", occasion: "Night out, winter, evening" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Lattafa+Maahir+Black",
  },
  {
    id: "attar-khus",
    name: "Khus (Vetiver) Attar",
    brand: "Kannauj Perfumers",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like cool vetiver roots steeped in sandalwood oil — earthy, green, and cooling, a traditional Indian summer attar and true hidden gem.",
    colors: ["#1F3B1F", "#3D5C2E", "#6B5B3A"],
    texture: "Cool, earthy, and green — like vetiver root oil over sandalwood",
    accords: { woody: 78, sweet: 20, fresh: 55, floral: 18, spicy: 25, citrus: 22, smoky: 30 },
    timeline: {
      top: {
        notes: ["Vetiver", "Green Notes", "Lemon"],
        description:
          "A cool, earthy vetiver opening with green notes and lemon — like freshly pulled roots in a green field, cooling and grounding.",
      },
      heart: {
        notes: ["Sandalwood", "Earth", "Herbs"],
        description:
          "A creamy sandalwood-earth heart with herbs — smooth, green-woody, and meditatively calm.",
      },
      base: {
        notes: ["Musk", "Amber", "Vetiver"],
        description:
          "A warm, earthy-amber dry-down with musk and lingering vetiver — grounding, cool, and enduring.",
      },
    },
    wearability: { sweetness: 2, strength: 5, bestWeather: "Hot, warm", occasion: "Summer, meditation, traditional" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Khus+Vetiver+Attar+Kannauj",
  },
  {
    id: "attar-mittal-oud",
    name: "Mittal Oud Attar",
    brand: "Mittal Trade",
    priceTier: "$",
    concentration: "Attar",
    productType: "attar",
    vibeSummary:
      "Like a pure, affordable oud-sandalwood oil — clean, smoky, and warm, a hidden gem for those seeking real oud character on a budget.",
    colors: ["#1F1408", "#3D2614", "#6B5B3A"],
    texture: "Warm, smoky, and smooth — like oud oil over creamy sandalwood",
    accords: { woody: 88, sweet: 30, fresh: 12, floral: 28, spicy: 40, citrus: 8, smoky: 65 },
    timeline: {
      top: {
        notes: ["Agarwood", "Smoke", "Saffron"],
        description:
          "A pure, smoky oud opening with saffron — clean, woody, and traditional, without harshness.",
      },
      heart: {
        notes: ["Sandalwood", "Rose", "Cardamom"],
        description:
          "A creamy sandalwood heart with soft rose and cardamom — smooth, warm, and gently floral-spicy.",
      },
      base: {
        notes: ["Musk", "Amber", "Vetiver"],
        description:
          "A warm musk-amber dry-down with vetiver — the oud persists, smooth and close to skin, for hours.",
      },
    },
    wearability: { sweetness: 3, strength: 7, bestWeather: "Cool, temperate", occasion: "Everyday, prayer, versatile" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Mittal+Oud+Attar",
  },
  {
    id: "rasasi-yuqrah",
    name: "Yuqrah Eau de Parfum",
    brand: "Rasasi",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm, spicy-woody Arabian evening — saffron, oud, and rose over a rich amber-musk base. A refined hidden gem from Rasasi.",
    colors: ["#2B0F0F", "#5C2A1A", "#8B6F47"],
    texture: "Warm, rich, and spicy — like saffron-oud over amber resin",
    accords: { woody: 72, sweet: 55, fresh: 15, floral: 52, spicy: 68, citrus: 12, smoky: 52 },
    timeline: {
      top: {
        notes: ["Saffron", "Bergamot", "Pink Pepper"],
        description:
          "A warm saffron-pink pepper opening with bergamot — spicy, aromatic, and richly Arabian.",
      },
      heart: {
        notes: ["Oud", "Rose", "Patchouli"],
        description:
          "A deep oud-rose heart with patchouli — velvety, floral-woody, and warmly opulent.",
      },
      base: {
        notes: ["Amber", "Musk", "Sandalwood", "Vanilla"],
        description:
          "A warm amber-musk dry-down over sandalwood and vanilla — sweet, woody, and long-lasting.",
      },
    },
    wearability: { sweetness: 6, strength: 8, bestWeather: "Cool, cold", occasion: "Evening, formal, winter" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Rasasi+Yuqrah",
  },
  {
    id: "lattafa-raghba",
    name: "Raghba Eau de Parfum",
    brand: "Lattafa",
    priceTier: "$",
    concentration: "EDP",
    productType: "bottle",
    vibeSummary:
      "Like a warm, sweet vanilla-wood and oud comfort blanket — a beloved budget hidden gem with surprising depth and longevity.",
    colors: ["#2B1B0F", "#5C4A2A", "#8B6F47"],
    texture: "Warm, sweet, and woody — like vanilla-cream over oud-sandalwood",
    accords: { woody: 65, sweet: 78, fresh: 15, floral: 30, spicy: 48, citrus: 10, smoky: 40 },
    timeline: {
      top: {
        notes: ["Vanilla", "Caramel", "Spice"],
        description:
          "A sweet, warm vanilla-caramel opening with spice — immediately cozy, gourmand, and inviting.",
      },
      heart: {
        notes: ["Oud", "Sandalwood", "Rose"],
        description:
          "A soft oud-sandalwood heart with rose — the sweetness deepens into a warm, woody-floral richness.",
      },
      base: {
        notes: ["Amber", "Musk", "Cedar", "Benzoin"],
        description:
          "A warm amber-musk dry-down with cedar and benzoin — sweet, woody, and with outstanding longevity for the price.",
      },
    },
    wearability: { sweetness: 8, strength: 7, bestWeather: "Cool, cold", occasion: "Winter, everyday, cozy" },
    source: "fallback",
    inferredFields: ["accords", "colors", "texture", "vibeSummary"],
    purchaseUrl: "https://www.amazon.com/s?k=Lattafa+Raghba",
  },
];

export const quickPicks: { label: string; keywords: string[]; emoji: string }[] = [
  { label: "Fresh & Aquatic", keywords: ["fresh", "sea", "citrus", "aquatic", "salt"], emoji: "Ocean" },
  { label: "Warm & Vanilla", keywords: ["vanilla", "sweet", "amber", "warm", "sugar"], emoji: "Flame" },
  { label: "Smoky & Woody", keywords: ["smoky", "wood", "oud", "incense", "tobacco"], emoji: "Tree" },
  { label: "Citrus & Bright", keywords: ["citrus", "bergamot", "neroli", "fresh", "bright"], emoji: "Sun" },
  { label: "Spicy & Sweet", keywords: ["spicy", "saffron", "pepper", "sweet", "amber"], emoji: "Sparkles" },
  { label: "Green & Floral", keywords: ["green", "floral", "herb", "rosemary", "tea"], emoji: "Leaf" },
  { label: "Leather & Dark", keywords: ["leather", "dark", "smoky", "oud", "patchouli"], emoji: "Moon" },
  { label: "Attar Oils", keywords: ["attar", "oud", "musk", "sandalwood", "rose"], emoji: "Droplet" },
  { label: "Middle Eastern", keywords: ["arabian", "saffron", "oud", "rose", "mukhallat", "rasasi", "lattafa", "armaf", "haramain"], emoji: "Gem" },
  { label: "Hidden Gems", keywords: ["hidden", "budget", "gem", "affordable", "underdog"], emoji: "Star" },
];
