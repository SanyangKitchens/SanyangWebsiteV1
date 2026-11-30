// Livingstone Baths: freestanding baths and basins made in Cape Town, South Africa. Sanyang is the authorised
// distributor (UK: Sanyang Cabinetry Ltd; UAE and the Gulf: Sanyang Cabinetry LLC, Dubai).
// Ranges and sizes are from Livingstone's "Our Collection" booklet; finishes from livingstonebaths.com/finishes/.
// Photos: images-src/photos/liv-*.jpg. Basin cut-outs: images-src/tiles/liv/*.png.

export const LIV_SITE = "https://livingstonebaths.com";
export const LIV_LINKS = {
  home: `${LIV_SITE}/`,
  baths: `${LIV_SITE}/bath-range/`,
  basins: `${LIV_SITE}/basin-range/`,
  finishes: `${LIV_SITE}/finishes/`,
  about: `${LIV_SITE}/about/`,
  gallery: `${LIV_SITE}/gallery-insta-feed/`,
};

// [name, dimensions, photo, object-position]
export const BATHS = {
  silver: [
    ["Alexa", "L1550 × W640 × H540", "liv-alexa", "center 70%"],
    ["Amelia", "L1490 × W755 × H510", "liv-amelia", "center 70%"],
    ["Adele", "D1300 × H550", "liv-adele", "center 60%"],
    ["Chloe", "L1590 × W735 × H510", "liv-chloe", "center 75%"],
    ["Frances", "L1490 × W520 × H750", "liv-frances", "center 70%"],
    ["Monica", "L1300 × W750 × H510", "liv-monica", "center 70%"],
    ["Monroe", "L1725 × W765 × H520", "liv-monroe", "center 60%"],
    ["Sienna", "L1600 × W800 × H600", "liv-sienna", "center 65%"],
    ["Taylor", "L1625 × W780 × H525", "liv-taylor", "center 65%"],
    ["Zara", "L1665 × W840 × H525", "liv-zara", "center 70%"],
    ["Dakota", "L1790 × W810 × H610", "liv-dakota", "center 65%"],
  ],
  gold: [
    ["Isola", "L1760 × W990 × H560", "liv-isola", "center 78%"],
    ["Lusso", "L1855 × W1080 × H560", "liv-lusso", "center 65%"],
    ["Aryna", "L1875 × W910 × H530", "liv-aryna", "center 65%"],
    ["Fluted Aryna", "L1875 × W910 × H530", "liv-aryna-fluted", "center 70%"],
    ["Lily", "L1810 × W830 × H685", "liv-lily", "center 65%"],
  ],
};

// [name, dimensions, tile]
export const BASINS = {
  silver: [
    ["Acuto Basin", "L510 × W370 × H135", "a/liv/acuto-basin.png"],
    ["Amber Basin", "L370 × W370 × H110", "a/liv/amber-basin.png"],
    ["Butler Basin", "L600 × W395 × H210", "a/liv/butler-basin.png"],
    ["Gemelli Basin", "L550 × W335 × H155", "a/liv/gemelli-basin.png"],
    ["Hailey Underslung", "L510 × W370 × H150", "a/liv/hailey-underslung.png"],
    ["Maya Basin", "L490 × W220 × H110", "a/liv/maya-basin.png"],
    ["Mila Basin", "L540 × W345 × H120", "a/liv/mila-basin.png"],
    ["Nuova Basin", "L660 × W415 × H115", "a/liv/nuova-basin.png"],
    ["Ophelia Basin", "L545 × W360 × H145", "a/liv/ophelia-basin.png"],
    ["Risata Basin", "L550 × W350 × H150", "a/liv/risata-basin.png"],
    ["Sophia Basin", "L550 × W355 × H145", "a/liv/sophia-basin.png"],
    ["Stella Basin", "D350 × H110", "a/liv/stella-basin.png"],
    ["Zoe Underslung", "L495 × W375 × H150", "a/liv/zoe-underslung.png"],
  ],
  gold: [
    ["Butler Fluted", "L630 × W530 × H240", "a/liv/butler-fluted.png"],
    ["Double Butler Fluted", "L830 × W530 × H240", "a/liv/double-butler-fluted.png"],
    ["Brodee Basin", "L500 × W320 × H145", "a/liv/brodee-basin.png"],
    ["Brodee Fluted", "L500 × W320 × H145", "a/liv/brodee-fluted.png"],
    ["Ovale Large", "L560 × W475 × H140", "a/liv/ovale-large.png"],
    ["Coco Basin", "L566 × W374 × H100", "a/liv/coco-basin.png"],
    ["Ariana Pillar Basin", "D350 × H870", "a/liv/ariana-pillar-basin.png"],
    ["Margot Pillar Basin", "D350 × H870", "a/liv/margot-pillar-basin.png"],
    ["Rose Basin", "L510 × W410 × H150", "a/liv/rose-basin.png"],
  ],
};

// Swatches drawn in CSS (colours are a guide only).
export const FINISHES = {
  stone: [["White", "#F7F6F2"], ["Light Grey", "#C9C8C3"], ["Midnight Grey", "#5C6064"], ["Black", "#1E1E1F"]],
  metallic: [
    ["Copper", "linear-gradient(135deg,#7A3F22,#C9835A 45%,#8A4A2A)"],
    ["Aluminium", "linear-gradient(135deg,#8E9296,#E3E5E7 45%,#A2A6AA)"],
    ["Brass", "linear-gradient(135deg,#8A6A26,#E0C46E 45%,#9C7A30)"],
    ["Bronze", "linear-gradient(135deg,#4E3720,#9C7448 45%,#5C4127)"],
  ],
};

export const FEATURES = [
  ["Composite stone", "Every piece is cast from Livingstone's own blend of resin and natural stone, developed in-house. Livingstone makes every bath and basin itself, in its own factory in Cape Town."],
  ["Finished by hand", "Each bath and basin is hand-polished to a smooth, seamless surface with no visible joins."],
  ["Holds its heat", "The stone material naturally retains heat, so bathwater stays warmer for longer."],
  ["Colour that lasts", "Any of the 213 colours in the RAL Classic chart, in matt or gloss. The colour is chemically bonded to the piece during manufacture, not painted on afterwards."],
  ["Made to order", "Bespoke sizes, details and colours for hotel and development projects, such as the 120 custom baths with brass handles made for Jumeirah Marsa Al Arab in Dubai."],
  ["ISO 9001:2015", "Livingstone runs a certified quality management system across its manufacturing."],
];

export const MARSA = {
  facts: [["Location", "Dubai, United Arab Emirates"], ["Sector", "Luxury hospitality"], ["Product", "Custom freestanding bath with full brass handle"], ["Quantity", "120 baths"], ["Completed", "March 2025"]],
  highlights: ["120 custom bathtubs", "Handcrafted in South Africa", "Premium brass detailing", "Superior heat retention", "Engineered stone composite", "Durable composite material"],
};
