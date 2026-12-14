/**
 * All business-specific content for this template.
 * Replace the placeholder values when copying the site for a new restaurant.
 * Colors and fonts are the Theme block at the top of src/styles.css.
 */

export type MenuItemInput = {
  id: string;
  name: string;
  description: string;
  /** Price in cents. null means the price is not listed. */
  price: number | null;
  inStock: boolean;
  image: string;
  featured?: boolean;
  badge?: string;
  /** When true, the price is shown as "from $X". */
  from?: boolean;
};

export type MenuCategory = {
  name: string;
  items: MenuItemInput[];
};

export type Photo = {
  src: string;
  alt: string;
};

export const site = {
  name: "BUSINESS NAME",
  tagline: "TAGLINE",
  cuisine: "CUISINE",
  priceRange: "PRICE RANGE",
  logo: "/logo.svg",
  favicon: "/favicon.svg",
  address: "ADDRESS",
  phone: "PHONE",
  /** Text shown for the schedule. The open/closed dot uses timezone, openHour, and closeHour. */
  hours: "HOURS",
  timezone: "America/New_York",
  /** 24-hour local time. The indicator is open from openHour until closeHour. */
  openHour: 11,
  closeHour: 21,
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  orderLink: "ORDER LINK",
  instagram: "INSTAGRAM LINK",
  feeNotice: "FEE NOTICE",
  cartNote:
    "Preview cart only. Items are not sent to the order link. Choose them again there. Final prices and availability are confirmed at checkout.",
  hero: {
    eyebrow: "WELCOME",
    lead: "Welcome to",
    image: "/photos/hero.svg",
    imageAlt: "Restaurant photo placeholder",
    stamp: ["SERVED", "FRESH", "DAILY"],
  },
  promises: ["Made to order", "Fresh ingredients", "Dine in or to go"],
  gallery: [
    { src: "/photos/gallery-1.svg", alt: "Restaurant photo placeholder 1" },
    { src: "/photos/gallery-2.svg", alt: "Restaurant photo placeholder 2" },
    { src: "/photos/gallery-3.svg", alt: "Restaurant photo placeholder 3" },
    { src: "/photos/gallery-4.svg", alt: "Restaurant photo placeholder 4" },
    { src: "/photos/gallery-5.svg", alt: "Restaurant photo placeholder 5" },
    { src: "/photos/gallery-6.svg", alt: "Restaurant photo placeholder 6" },
    { src: "/photos/gallery-7.svg", alt: "Restaurant photo placeholder 7" },
  ] satisfies Photo[],
  visitPhotos: {
    storefront: { src: "/photos/storefront.svg", alt: "Storefront photo placeholder" },
    interior: { src: "/photos/interior.svg", alt: "Interior photo placeholder" },
  },
  menu: [
    {
      name: "Category One",
      items: [
        {
          id: "sample-item-one",
          name: "Sample Item One",
          description: "Placeholder description.",
          price: 1000,
          inStock: true,
          image: "/photos/item-1.svg",
          featured: true,
          badge: "POPULAR",
        },
        {
          id: "sample-item-two",
          name: "Sample Item Two",
          description: "Placeholder description.",
          price: 1200,
          inStock: true,
          image: "/photos/item-2.svg",
          featured: true,
          badge: "HOUSE",
        },
        {
          id: "sample-item-three",
          name: "Sample Item Three",
          description: "Placeholder description.",
          price: 1400,
          inStock: true,
          image: "/photos/item-3.svg",
        },
      ],
    },
    {
      name: "Category Two",
      items: [
        {
          id: "sample-item-four",
          name: "Sample Item Four",
          description: "Placeholder description.",
          price: 800,
          inStock: true,
          image: "/photos/item-4.svg",
          featured: true,
          badge: "SEASONAL",
        },
        {
          id: "sample-item-five",
          name: "Sample Item Five",
          description: "Placeholder description.",
          price: 900,
          inStock: true,
          image: "/photos/item-5.svg",
        },
        {
          id: "sample-item-six",
          name: "Sample Item Six",
          description: "Placeholder description. Currently sold out.",
          price: 600,
          inStock: false,
          image: "/photos/item-6.svg",
        },
      ],
    },
  ] satisfies MenuCategory[],
};
