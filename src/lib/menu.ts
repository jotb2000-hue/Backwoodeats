/**
 * Menu data — single source of truth for the Menu page, Featured Favorites,
 * and the Gallery. Prices are intentionally placeholders ("MP" / ranges)
 * because Backwoodeats quotes current pricing through Instagram.
 *
 * `tone` drives the warm gradient placeholder imagery (FoodImage component).
 * Drop a real photo path into `image` to replace the placeholder.
 */

export type FoodTone =
  | "ember"
  | "gold"
  | "smoke"
  | "char"
  | "cream"
  | "rust";

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  tone: FoodTone;
  popular?: boolean;
  signature?: boolean;
  image?: string;
}

export interface MenuCategory {
  slug: string;
  name: string;
  blurb: string;
  tone: FoodTone;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    slug: "burgers",
    name: "Burgers",
    blurb: "Premium handcrafted burgers, smashed and seared with fresh toppings.",
    tone: "ember",
    items: [
      {
        name: "The Backwood Classic",
        description:
          "Juicy smashed patty, melted American, crisp lettuce, vine tomato, pickles, and our house sauce on a toasted brioche bun.",
        price: "$",
        tone: "ember",
        popular: true,
        signature: true,
      },
      {
        name: "Double Smoke Stack",
        description:
          "Two seared patties, double cheese, caramelized onions, and smoky aioli for serious late-night hunger.",
        price: "$$",
        tone: "char",
        popular: true,
      },
      {
        name: "Backwoods BBQ Burger",
        description:
          "Smashed patty glazed in sweet-heat BBQ, crispy onion straws, cheddar, and pickles.",
        price: "$$",
        tone: "rust",
      },
      {
        name: "Spicy Heat Burger",
        description:
          "Pepper jack, jalapeños, fire sauce, and crisp lettuce for those who like it loud.",
        price: "$",
        tone: "ember",
      },
    ],
  },
  {
    slug: "wings",
    name: "Wings",
    blurb: "Crispy, never soggy — tossed fresh to order in your flavor.",
    tone: "gold",
    items: [
      {
        name: "Classic Buffalo Wings",
        description:
          "Crispy bone-in wings tossed in tangy buffalo and served with ranch.",
        price: "$$",
        tone: "ember",
        popular: true,
      },
      {
        name: "Honey Gold Wings",
        description:
          "Sticky honey-gold glaze with a hint of heat — a Backwoodeats favorite.",
        price: "$$",
        tone: "gold",
        signature: true,
      },
      {
        name: "Lemon Pepper Wings",
        description:
          "Hand-seasoned crispy wings with zesty lemon pepper and a buttery finish.",
        price: "$$",
        tone: "cream",
        popular: true,
      },
      {
        name: "Smoked BBQ Wings",
        description:
          "Sweet, smoky BBQ glaze on extra-crispy wings.",
        price: "$$",
        tone: "rust",
      },
    ],
  },
  {
    slug: "loaded-fries",
    name: "Loaded Fries",
    blurb:
      "Our signature loaded fries — built on real, fresh-cut potatoes and piled high.",
    tone: "gold",
    items: [
      {
        name: "Signature Loaded Fries",
        description:
          "Fresh-cut fries smothered in melted cheese, savory seasoned meat, drizzle, and green onion.",
        price: "$$",
        tone: "gold",
        popular: true,
        signature: true,
      },
      {
        name: "Buffalo Chicken Fries",
        description:
          "Crispy fries topped with buffalo chicken, cheese, and cool ranch drizzle.",
        price: "$$",
        tone: "ember",
        popular: true,
      },
      {
        name: "Backwoods Bacon Cheese Fries",
        description:
          "Loaded with cheddar, crispy bacon, and house sauce on real potato fries.",
        price: "$$",
        tone: "rust",
      },
    ],
  },
  {
    slug: "chicken-alfredo",
    name: "Chicken Alfredo",
    blurb: "Creamy chicken alfredo, cooked fresh and served hot.",
    tone: "cream",
    items: [
      {
        name: "Classic Chicken Alfredo",
        description:
          "Tender grilled chicken over fettuccine in a rich, creamy parmesan alfredo — made fresh to order.",
        price: "$$",
        tone: "cream",
        popular: true,
        signature: true,
      },
      {
        name: "Cajun Chicken Alfredo",
        description:
          "Our creamy alfredo with a bold Cajun kick and blackened chicken.",
        price: "$$",
        tone: "rust",
      },
    ],
  },
  {
    slug: "quesadillas",
    name: "Chicken Quesadillas",
    blurb: "Loaded chicken quesadillas with melted cheese and fresh ingredients.",
    tone: "smoke",
    items: [
      {
        name: "Loaded Chicken Quesadilla",
        description:
          "Grilled tortilla packed with seasoned chicken, a three-cheese blend, and fresh ingredients. Served with house dip.",
        price: "$$",
        tone: "gold",
        popular: true,
        signature: true,
      },
      {
        name: "Spicy Buffalo Quesadilla",
        description:
          "Buffalo chicken, melted cheese, and a creamy cool drizzle folded crisp.",
        price: "$$",
        tone: "ember",
      },
    ],
  },
  {
    slug: "sides",
    name: "Sides & Fresh-Cut Fries",
    blurb:
      "Real potatoes, cut and prepared fresh in-house — never frozen, never from a bag.",
    tone: "gold",
    items: [
      {
        name: "Fresh-Cut Fries",
        description:
          "Real potatoes, hand-cut and fried golden. The crispy foundation of everything we do.",
        price: "$",
        tone: "gold",
        signature: true,
        popular: true,
      },
      {
        name: "Cajun Fresh-Cut Fries",
        description:
          "Our hand-cut fries dusted in bold Cajun seasoning.",
        price: "$",
        tone: "rust",
      },
      {
        name: "Extra House Sauce",
        description: "A side of the sauce people keep coming back for.",
        price: "$",
        tone: "cream",
      },
    ],
  },
];

/** Five headline categories used by the homepage Featured Favorites grid. */
export const featured = [
  {
    name: "Burgers",
    slug: "burgers",
    description: "Premium handcrafted burgers with fresh toppings.",
    tone: "ember" as FoodTone,
    badge: "Fan Favorite",
  },
  {
    name: "Wings",
    slug: "wings",
    description: "Crispy wings in multiple bold flavors.",
    tone: "gold" as FoodTone,
    badge: "Crispy",
  },
  {
    name: "Loaded Fries",
    slug: "loaded-fries",
    description: "Real potato fries piled high with premium toppings.",
    tone: "rust" as FoodTone,
    badge: "Signature",
  },
  {
    name: "Chicken Alfredo",
    slug: "chicken-alfredo",
    description: "Creamy chicken alfredo, cooked fresh and served hot.",
    tone: "cream" as FoodTone,
    badge: "Made Fresh",
  },
  {
    name: "Chicken Quesadillas",
    slug: "quesadillas",
    description: "Loaded with melted cheese and fresh ingredients.",
    tone: "smoke" as FoodTone,
    badge: "Loaded",
  },
];

/** Flat list used by the Gallery page (image grid + lightbox). */
export const galleryItems = menu.flatMap((c) =>
  c.items.map((item) => ({
    name: item.name,
    category: c.name,
    categorySlug: c.slug,
    tone: item.tone,
  })),
);
