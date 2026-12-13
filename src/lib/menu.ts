export type MenuItem = { id: string; category: string; name: string; price: number | null; description: string; inStock: boolean; from?: boolean; image?: string };
// Edit all menu prices (in cents), descriptions, and availability here.
// TODO: Confirm The Bird's Nest price with Toast; null means unpriced, never free.
export const menu: MenuItem[] = [
  {
    "id": "classic-cheese-burger",
    "category": "Burgers",
    "name": "Classic Cheese Burger",
    "price": 899,
    "description": "Pickles, fresh onions, American cheese, Crave sauce on a brioche bun.",
    "inStock": true
  },
  {
    "id": "spicy-smash-burger",
    "category": "Burgers",
    "name": "Spicy Smash Burger",
    "price": 899,
    "description": "American cheese, grilled onions, grilled jalapeños on a brioche bun.",
    "inStock": true,
    "image": "/photos/spicy-smash.jpg"
  },
  {
    "id": "bacon-cheese-burger",
    "category": "Burgers",
    "name": "Bacon Cheese Burger",
    "price": 999,
    "description": "Lettuce, tomato, pickles, halal bacon, Crave sauce on a brioche bun.",
    "inStock": true
  },
  {
    "id": "bbq-bacon-burger",
    "category": "Burgers",
    "name": "BBQ Bacon Burger",
    "price": 949,
    "description": "Halal beef bacon, crispy frizzled onions, BBQ sauce, sharp cheddar cheese on a brioche bun.",
    "inStock": true
  },
  {
    "id": "mushroom-swiss-burger",
    "category": "Burgers",
    "name": "Mushroom Swiss Burger",
    "price": 899,
    "description": "Lettuce, tomato, grilled onions, grilled mushrooms, Swiss cheese, ketchup, mayo on a brioche bun.",
    "inStock": true,
    "image": "/photos/mushroom-swiss.jpg"
  },
  {
    "id": "breakfast-burger",
    "category": "Burgers",
    "name": "Breakfast Burger",
    "price": 1149,
    "description": "Halal beef, bacon, hash brown, egg, grilled onions, tomato, American cheese, Crave sauce on a brioche bun.",
    "inStock": true
  },
  {
    "id": "grilled-cheese-patty-melt",
    "category": "Burgers",
    "name": "Grilled Cheese Patty Melt",
    "price": 999,
    "description": "Beef patty, American cheese, grilled onions, Crave sauce on Texas toast bread.",
    "inStock": true
  },
  {
    "id": "the-onion-burger",
    "category": "Burgers",
    "name": "The Onion Burger",
    "price": 1199,
    "description": "Lettuce, tomatoes, crispy frizzled onions, grilled onions, grilled jalapeños, halal beef bacon, onion rings, 3 cheese, BBQ sauce on a brioche bun.",
    "inStock": true,
    "image": "/photos/onion-burger.jpg"
  },
  {
    "id": "double-trouble",
    "category": "Burgers",
    "name": "Double Trouble",
    "price": 1399,
    "description": "Lettuce, tomatoes, pickles, grilled onions, American cheese, Crave sauce on a brioche bun.",
    "inStock": true
  },
  {
    "id": "oklahoma-smash",
    "category": "Burgers",
    "name": "Oklahoma Smash",
    "price": 1399,
    "description": "Thinly sliced onions seared with beef patties, American cheese, pickles, Crave sauce on a brioche bun.",
    "inStock": true
  },
  {
    "id": "balsamic-bacon-onion-jam",
    "category": "Burgers",
    "name": "Balsamic Bacon Onion Jam",
    "price": 1399,
    "description": "10oz Chuck/Eye beef patty, American cheese, bacon onion jam, crispy fried onions, spicy mayo on a brioche bun.",
    "inStock": true
  },
  {
    "id": "byo-burger",
    "category": "Burgers",
    "name": "BYO Burger",
    "price": 999,
    "description": "Build it your way.",
    "inStock": true
  },
  {
    "id": "crazy-crave-fries",
    "category": "Loaded Fries",
    "name": "Crazy Crave Fries",
    "price": 699,
    "description": "Nacho cheese, grilled onions, topped with crispy smashed beef patty and Crave sauce.",
    "inStock": true,
    "from": true,
    "image": "/photos/crazy-crave-fries.jpg"
  },
  {
    "id": "turkey-bacon-cheese-fries",
    "category": "Loaded Fries",
    "name": "Turkey Bacon Cheese Fries",
    "price": 699,
    "description": "Halal turkey bacon, nacho cheese, topped with Crave sauce.",
    "inStock": false
  },
  {
    "id": "steak-melt-fries",
    "category": "Loaded Fries",
    "name": "Steak Melt Fries",
    "price": 1099,
    "description": "",
    "inStock": false
  },
  {
    "id": "coleslaw-fries",
    "category": "Loaded Fries",
    "name": "Coleslaw Fries",
    "price": 799,
    "description": "Bed of hand-cut fries topped with house slaw and a drizzle of BBQ sauce.",
    "inStock": false
  },
  {
    "id": "the-bird-s-nest",
    "category": "Loaded Fries",
    "name": "The Bird's Nest",
    "price": null,
    "description": "Fresh battered chicken, bed of hand-cut fries, house slaw, pickles and Crave's spicy mayo.",
    "inStock": true
  },
  {
    "id": "salt-pepper-fries",
    "category": "Fries",
    "name": "Salt & Pepper Fries",
    "price": 399,
    "description": "",
    "inStock": true
  },
  {
    "id": "caj-n-fries",
    "category": "Fries",
    "name": "Cajón Fries",
    "price": 399,
    "description": "",
    "inStock": true
  },
  {
    "id": "plain-fries",
    "category": "Fries",
    "name": "Plain Fries",
    "price": 399,
    "description": "",
    "inStock": true
  },
  {
    "id": "lemon-pepper-fries",
    "category": "Fries",
    "name": "Lemon Pepper Fries",
    "price": 399,
    "description": "",
    "inStock": false
  },
  {
    "id": "ranch-fries",
    "category": "Fries",
    "name": "Ranch Fries",
    "price": 399,
    "description": "",
    "inStock": false
  },
  {
    "id": "curly-fries",
    "category": "Fries",
    "name": "Curly Fries",
    "price": 399,
    "description": "",
    "inStock": false
  },
  {
    "id": "onion-rings",
    "category": "Sides",
    "name": "Onion Rings",
    "price": 699,
    "description": "",
    "inStock": true
  },
  {
    "id": "mozzarella-sticks-6pc",
    "category": "Sides",
    "name": "Mozzarella Sticks (6pc)",
    "price": 599,
    "description": "",
    "inStock": true
  },
  {
    "id": "jalape-o-poppers-6pc",
    "category": "Sides",
    "name": "Jalapeño Poppers (6pc)",
    "price": 699,
    "description": "",
    "inStock": true
  },
  {
    "id": "beef-hot-dogs",
    "category": "Sides",
    "name": "Beef Hot Dogs",
    "price": 399,
    "description": "Ketchup, mustard, relish.",
    "inStock": true
  },
  {
    "id": "knockwurst-hot-dog",
    "category": "Sides",
    "name": "Knockwurst Hot Dog",
    "price": 549,
    "description": "Cheese, grilled onions, spicy mayo.",
    "inStock": true,
    "image": "/photos/knockwurst.jpg"
  },
  {
    "id": "wings-8pc",
    "category": "Sides",
    "name": "Wings (8pc)",
    "price": 1199,
    "description": "Choose your sauce: BBQ, Blazing BBQ, Buffalo, or Plain.",
    "inStock": true
  },
  {
    "id": "sauces",
    "category": "Sides",
    "name": "Sauces",
    "price": 50,
    "description": "",
    "inStock": true
  },
  {
    "id": "crispy-chicken-deluxe",
    "category": "Sandwiches",
    "name": "Crispy Chicken Deluxe",
    "price": 999,
    "description": "Lettuce, tomatoes, pickles, American cheese, spicy mayo on a brioche bun.",
    "inStock": true
  },
  {
    "id": "grilled-chicken-sandwich",
    "category": "Sandwiches",
    "name": "Grilled Chicken Sandwich",
    "price": 999,
    "description": "Lettuce, tomatoes, pickles, American cheese, spicy mayo on a brioche bun.",
    "inStock": true
  },
  {
    "id": "the-firebird-nashville-hot",
    "category": "Sandwiches",
    "name": "The Firebird (Nashville Hot)",
    "price": 1049,
    "description": "Nashville hot chicken with a serious kick.",
    "inStock": true
  },
  {
    "id": "steak-sub-12",
    "category": "Subs",
    "name": "Steak Sub 12\"",
    "price": 1699,
    "description": "Juicy grilled steak layered with caramelized onions, savory mushrooms, melted Swiss cheese, and mayo on a toasted 12\" Italian seeded roll.",
    "inStock": true
  },
  {
    "id": "chicken-shawarma-sub",
    "category": "Subs",
    "name": "Chicken Shawarma Sub",
    "price": 1399,
    "description": "Juicy marinated chicken shawarma served on a warm 12\" Italian sesame roll, topped with crisp lettuce, fresh tomatoes and creamy mayo.",
    "inStock": true
  },
  {
    "id": "chicken-over-rice-bowl",
    "category": "Rice Bowls",
    "name": "Chicken Over Rice Bowl",
    "price": 1499,
    "description": "Fresh grilled chicken served over fluffy basmati rice with crispy lettuce, tomatoes, jalapeños, house-made creamy white sauce, and spicy mayo.",
    "inStock": false
  },
  {
    "id": "steak-rice-bowl",
    "category": "Rice Bowls",
    "name": "Steak Rice Bowl",
    "price": 1799,
    "description": "Fresh grilled steak served over fluffy basmati rice with crispy lettuce, tomatoes, jalapeños, grilled mushrooms, house-made creamy white sauce, and spicy mayo.",
    "inStock": false
  },
  {
    "id": "crave-s-sliders-combo",
    "category": "Crave's Sliders",
    "name": "Crave's Sliders Combo",
    "price": 1399,
    "description": "2 sliders, hand-cut fries, Crave's sauces.",
    "inStock": true
  },
  {
    "id": "the-crave-box",
    "category": "The Crave Box",
    "name": "The Crave Box",
    "price": 1099,
    "description": "A classic OG smashed burger, 2pc chicken tenders and a side of fries.",
    "inStock": true
  },
  {
    "id": "grilled-cheese",
    "category": "Kids Menu",
    "name": "Grilled Cheese",
    "price": 299,
    "description": "",
    "inStock": true
  },
  {
    "id": "chicken-tenders-2-pieces",
    "category": "Kids Menu",
    "name": "Chicken Tenders (2 pieces)",
    "price": 499,
    "description": "",
    "inStock": true
  },
  {
    "id": "soft-drinks-cans",
    "category": "Drinks",
    "name": "Soft Drinks (cans)",
    "price": 150,
    "description": "",
    "inStock": true
  },
  {
    "id": "water",
    "category": "Drinks",
    "name": "Water",
    "price": 100,
    "description": "",
    "inStock": true
  },
  {
    "id": "jarritos",
    "category": "Drinks",
    "name": "Jarritos",
    "price": 399,
    "description": "",
    "inStock": true
  },
  {
    "id": "gatorade",
    "category": "Drinks",
    "name": "Gatorade",
    "price": 199,
    "description": "",
    "inStock": true
  },
  {
    "id": "orange-juice",
    "category": "Drinks",
    "name": "Orange Juice",
    "price": 199,
    "description": "",
    "inStock": false
  }
];
export const categories = [...new Set(menu.map(item => item.category))];
export const featuredIds = ["spicy-smash-burger", "the-onion-burger", "mushroom-swiss-burger"];
// TODO: Replace with the restaurant's real Toast ordering URL.
export const TOAST_URL = "https://order.toasttab.com/";
export const feeNotice = "If you use a credit card, this establishment will charge an additional 3.00% to help offset processing costs. This amount is not more than what this establishment pays in fees.";
export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
export const priceLabel = (item: MenuItem) => item.price === null ? "See Toast for price" : `${item.from ? "from " : ""}${money(item.price)}`;
export function filterMenu(query: string, hideSoldOut: boolean) {
 const term = query.trim().toLowerCase();
 return menu.filter(item => (!hideSoldOut || item.inStock) && `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(term));
}
export function easternStatus(date: Date) {
 const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", hour: "numeric", hourCycle: "h23", weekday: "long" }).formatToParts(date);
 const hour = Number(parts.find(part => part.type === "hour")?.value ?? 0);
 return { open: hour >= 15 && hour < 23, day: parts.find(part => part.type === "weekday")?.value ?? "" };
}
export type CartLine = { key: string; item: MenuItem; quantity: number; sauce: string };
export function addToCart(cart: CartLine[], item: MenuItem, sauce = ""): CartLine[] {
 if (!item.inStock) return cart;
 if (item.id === "wings-8pc" && !["BBQ", "Blazing BBQ", "Buffalo", "Plain"].includes(sauce)) return cart;
 const key = `${item.id}:${sauce}`;
 return cart.some(line => line.key === key) ? cart.map(line => line.key === key ? { ...line, quantity: line.quantity + 1 } : line) : [...cart, { key, item, quantity: 1, sauce }];
}
export function changeQuantity(cart: CartLine[], key: string, delta: number) {
 return cart.map(line => line.key === key ? { ...line, quantity: line.quantity + delta } : line).filter(line => line.quantity > 0);
}
export const subtotal = (cart: CartLine[]) => cart.reduce((total, line) => total + (line.item.price ?? 0) * line.quantity, 0);
