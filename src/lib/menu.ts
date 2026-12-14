import { site, type MenuItemInput } from "@/data/site";

export type MenuItem = MenuItemInput & { category: string };

export const menu: MenuItem[] = site.menu.flatMap((category) =>
  category.items.map((item) => ({ ...item, category: category.name })),
);
export const categories = site.menu.map((category) => category.name);
export const featuredItems = menu.filter((item) => item.featured);

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
export const priceLabel = (item: MenuItem) =>
  item.price === null ? "Ask for price" : `${item.from ? "from " : ""}${money(item.price)}`;

export function filterMenu(query: string, hideSoldOut: boolean) {
  const term = query.trim().toLowerCase();
  return menu.filter(
    (item) =>
      (!hideSoldOut || item.inStock) &&
      `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(term),
  );
}

export function openStatus(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    hour: "numeric",
    hourCycle: "h23",
    weekday: "long",
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  return {
    open: hour >= site.openHour && hour < site.closeHour,
    day: parts.find((part) => part.type === "weekday")?.value ?? "",
  };
}

export type CartLine = { key: string; item: MenuItem; quantity: number };

export function addToCart(cart: CartLine[], item: MenuItem): CartLine[] {
  if (!item.inStock) return cart;
  return cart.some((line) => line.key === item.id)
    ? cart.map((line) => (line.key === item.id ? { ...line, quantity: line.quantity + 1 } : line))
    : [...cart, { key: item.id, item, quantity: 1 }];
}

export function changeQuantity(cart: CartLine[], key: string, delta: number) {
  return cart
    .map((line) => (line.key === key ? { ...line, quantity: line.quantity + delta } : line))
    .filter((line) => line.quantity > 0);
}

export const subtotal = (cart: CartLine[]) =>
  cart.reduce((total, line) => total + (line.item.price ?? 0) * line.quantity, 0);
