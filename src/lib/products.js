// tttamoom catalog — every product is a framed minifig scene.
// No real photography available, so each frame is rendered as an
// SVG composition: theme-colored collage tiles around a parametric minifig.

export const CATEGORIES = [
  { slug: "f1", label: "F1", fa: "فرمول یک" },
  { slug: "starwars", label: "Star Wars", fa: "جنگ ستارگان" },
  { slug: "marvel", label: "Marvel", fa: "مارول" },
  { slug: "dc", label: "DC", fa: "دی‌سی" },
  { slug: "harry-potter", label: "Harry Potter", fa: "هری پاتر" },
  { slug: "movies-series", label: "Movies & Series", fa: "فیلم و سریال" },
  { slug: "anime", label: "Anime", fa: "انیمه" },
  { slug: "animation", label: "Animation", fa: "انیمیشن" },
  { slug: "sports", label: "Sports", fa: "ورزشی" },
  { slug: "artists", label: "Artists", fa: "هنرمندان" },
  { slug: "custom", label: "Customized", fa: "سفارشی" },
];

// Minifig recipe: head is always lego-yellow unless masked.
// torso/legs/accent drive the SVG. tiles = 8 collage cells around the fig.
export const PRODUCTS = [
  {
    slug: "scarlet-circuit",
    name: "Scarlet Circuit",
    category: "f1",
    blurb: "Race-day red. A podium moment, sealed behind glass.",
    price: 2450,
    fig: { torso: "#D6001C", legs: "#1A1A1A", hat: "cap", accent: "#FFFFFF" },
    tiles: ["#D6001C", "#1A1A1A", "#F4F1E8", "#D6001C", "#FFCD00", "#1A1A1A", "#D6001C", "#F4F1E8"],
    rotation: -2,
  },
  {
    slug: "silver-arrow",
    name: "Silver Arrow",
    category: "f1",
    blurb: "Cold metal, warm victory. For the strategist of the family.",
    price: 2450,
    fig: { torso: "#00A19B", legs: "#2E2E2E", hat: "cap", accent: "#C6C6C6" },
    tiles: ["#00A19B", "#C6C6C6", "#2E2E2E", "#00A19B", "#F4F1E8", "#2E2E2E", "#C6C6C6", "#00A19B"],
    rotation: 1.5,
  },
  {
    slug: "the-chosen-one",
    name: "The Chosen One",
    category: "harry-potter",
    blurb: "Glasses, scar, and a wand. The boy who got framed.",
    price: 2650,
    fig: { torso: "#5A2B2B", legs: "#3B3B3B", hat: "hair", accent: "#C8A23C", glasses: true },
    tiles: ["#5A2B2B", "#C8A23C", "#2F4034", "#702F2F", "#3B3B3B", "#C8A23C", "#2F4034", "#5A2B2B"],
    rotation: 2,
  },
  {
    slug: "the-trio",
    name: "The Trio",
    category: "harry-potter",
    blurb: "Three friends, one frame. Mischief permanently managed.",
    price: 3850,
    fig: { torso: "#702F2F", legs: "#3B3B3B", hat: "hair", accent: "#C8A23C" },
    figCount: 3,
    tiles: ["#2F4034", "#C8A23C", "#702F2F", "#3B3B3B", "#C8A23C", "#5A2B2B", "#2F4034", "#702F2F"],
    rotation: -1,
  },
  {
    slug: "web-head",
    name: "Web-Head",
    category: "marvel",
    blurb: "Your friendly neighborhood wall-hanger.",
    price: 2550,
    fig: { torso: "#D6001C", legs: "#1F4E9C", hat: "mask", accent: "#1F4E9C", maskColor: "#D6001C" },
    tiles: ["#D6001C", "#1F4E9C", "#0F0F14", "#D6001C", "#F4F1E8", "#1F4E9C", "#D6001C", "#0F0F14"],
    rotation: 1,
  },
  {
    slug: "dark-knight",
    name: "Dark Knight",
    category: "dc",
    blurb: "Broods beautifully above any desk. Justice included.",
    price: 2550,
    fig: { torso: "#23232B", legs: "#23232B", hat: "cowl", accent: "#FFCD00", maskColor: "#23232B" },
    tiles: ["#23232B", "#FFCD00", "#3A3A46", "#23232B", "#FFCD00", "#15151B", "#3A3A46", "#23232B"],
    rotation: -1.5,
  },
  {
    slug: "green-lightsaber",
    name: "Master of the Order",
    category: "starwars",
    blurb: "Small in size. Strong with the Force.",
    price: 2650,
    fig: { torso: "#8A6D3B", legs: "#5C4A2A", hat: "hood", accent: "#4CAF50" },
    tiles: ["#2B2B2B", "#4CAF50", "#8A6D3B", "#1A1A1A", "#4CAF50", "#5C4A2A", "#2B2B2B", "#8A6D3B"],
    rotation: 2.5,
  },
  {
    slug: "dark-side",
    name: "The Dark Side",
    category: "starwars",
    blurb: "Heavy breathing, light hanging. Comes in matte black.",
    price: 2650,
    fig: { torso: "#15151B", legs: "#15151B", hat: "helmet", accent: "#D6001C", maskColor: "#15151B" },
    tiles: ["#15151B", "#D6001C", "#2B2B33", "#15151B", "#D6001C", "#0B0B0F", "#2B2B33", "#15151B"],
    rotation: -2,
  },
  {
    slug: "starry-night",
    name: "Starry Night",
    category: "artists",
    blurb: "Vincent with one ear and eight swirling tiles.",
    price: 2750,
    fig: { torso: "#2E4A7A", legs: "#4A3826", hat: "hair", accent: "#E8B33C" },
    tiles: ["#2E4A7A", "#E8B33C", "#5B79B0", "#1E3358", "#E8B33C", "#2E4A7A", "#5B79B0", "#1E3358"],
    rotation: 1.5,
  },
  {
    slug: "pop-icon",
    name: "Pop Icon",
    category: "artists",
    blurb: "For the friend whose playlist runs your road trips.",
    price: 2750,
    fig: { torso: "#E55CA0", legs: "#23232B", hat: "hair", accent: "#FFCD00" },
    tiles: ["#E55CA0", "#FFCD00", "#23232B", "#E55CA0", "#F4F1E8", "#23232B", "#FFCD00", "#E55CA0"],
    rotation: -1,
  },
  {
    slug: "grand-line",
    name: "Grand Line Captain",
    category: "anime",
    blurb: "Straw hat optional. Adventure mandatory.",
    price: 2550,
    fig: { torso: "#D6001C", legs: "#1F4E9C", hat: "straw", accent: "#FFCD00" },
    tiles: ["#D6001C", "#FFCD00", "#1F4E9C", "#F4F1E8", "#D6001C", "#1F4E9C", "#FFCD00", "#D6001C"],
    rotation: 2,
  },
  {
    slug: "spirited",
    name: "Spirited Away",
    category: "anime",
    blurb: "A bathhouse of memories in nine little windows.",
    price: 2650,
    fig: { torso: "#C75B5B", legs: "#3B6E5C", hat: "hair", accent: "#F4F1E8" },
    tiles: ["#C75B5B", "#3B6E5C", "#F4F1E8", "#C75B5B", "#86B3A2", "#3B6E5C", "#C75B5B", "#F4F1E8"],
    rotation: -2.5,
  },
  {
    slug: "toy-cowboy",
    name: "There's a Snake in My Frame",
    category: "animation",
    blurb: "A toy, framed by toys, about toys. We went deep.",
    price: 2550,
    fig: { torso: "#E8D44D", legs: "#1F4E9C", hat: "cowboy", accent: "#8A4B2B" },
    tiles: ["#E8D44D", "#1F4E9C", "#8A4B2B", "#D6001C", "#E8D44D", "#1F4E9C", "#8A4B2B", "#E8D44D"],
    rotation: 1,
  },
  {
    slug: "block-of-fame",
    name: "Block of Fame",
    category: "sports",
    blurb: "The goal, the trophy, the chant — minus the stadium queue.",
    price: 2550,
    fig: { torso: "#1B6E3C", legs: "#F4F1E8", hat: "hair", accent: "#FFCD00" },
    tiles: ["#1B6E3C", "#F4F1E8", "#FFCD00", "#1B6E3C", "#23232B", "#F4F1E8", "#1B6E3C", "#FFCD00"],
    rotation: -1.5,
  },
  {
    slug: "union-eleven",
    name: "Union Eleven",
    category: "sports",
    blurb: "The whole squad, shoulder to plastic shoulder.",
    price: 3850,
    fig: { torso: "#E8762C", legs: "#23232B", hat: "hair", accent: "#F4F1E8" },
    figCount: 3,
    tiles: ["#E8762C", "#23232B", "#F4F1E8", "#E8762C", "#FFCD00", "#23232B", "#E8762C", "#F4F1E8"],
    rotation: 2,
  },
  {
    slug: "cinema-noir",
    name: "Cinema Noir",
    category: "movies-series",
    blurb: "An offer your wall can't refuse.",
    price: 2650,
    fig: { torso: "#23232B", legs: "#23232B", hat: "fedora", accent: "#D6001C" },
    tiles: ["#23232B", "#D6001C", "#3A3A46", "#15151B", "#D6001C", "#23232B", "#3A3A46", "#15151B"],
    rotation: -1,
  },
  {
    slug: "heisenberg",
    name: "The One Who Knocks",
    category: "movies-series",
    blurb: "99.1% pure nostalgia. Handle with gloves.",
    price: 2650,
    fig: { torso: "#E8D44D", legs: "#2E5E2E", hat: "hat", accent: "#2E5E2E", glasses: true },
    tiles: ["#E8D44D", "#2E5E2E", "#23232B", "#E8D44D", "#86B3A2", "#2E5E2E", "#E8D44D", "#23232B"],
    rotation: 1.5,
  },
  {
    slug: "your-story",
    name: "Your Story Here",
    category: "custom",
    blurb: "Send us a person, a band, a memory. We build the rest.",
    price: 2950,
    fig: { torso: "#D6001C", legs: "#FFCD00", hat: "hair", accent: "#F4F1E8" },
    tiles: ["#D6001C", "#FFCD00", "#1F4E9C", "#4CAF50", "#E55CA0", "#FFCD00", "#D6001C", "#1F4E9C"],
    rotation: -2,
    custom: true,
  },
];

export const SIZES = [
  { id: "s", label: "20 × 20", note: "single minifig" },
  { id: "m", label: "25 × 25", note: "single + deep mat" },
  { id: "l", label: "30 × 30", note: "up to three minifigs" },
];

export function formatPrice(p) {
  return p.toLocaleString("en-US") + ",000 T";
}

export function getProduct(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const LINKS = {
  telegram: "https://t.me/tttamoom",
  x: "https://x.com/tttamoom",
  instagram: "https://www.instagram.com/tttamoom/",
  site: "https://tttamoom.com",
};
