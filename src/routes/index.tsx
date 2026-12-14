import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  CreditCard,
  Flame,
  Instagram,
  MapPin,
  Menu,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Utensils,
  X,
} from "lucide-react";
import { z } from "zod";
import { site } from "@/data/site";
import {
  addToCart,
  categories,
  changeQuantity,
  featuredItems,
  filterMenu,
  money,
  openStatus,
  priceLabel,
  subtotal,
  type CartLine,
  type MenuItem,
} from "@/lib/menu";

const description = `${site.tagline} ${site.address} ${site.phone} ${site.hours}`;
const mapsQuery = encodeURIComponent(site.address);
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
const mapEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&z=15&ie=UTF8&output=embed`;

export const Route = createFileRoute("/")({
  validateSearch: z.object({ q: z.string().optional(), hideSoldOut: z.boolean().optional() }),
  head: () => ({
    meta: [
      { title: site.name },
      { name: "description", content: description },
      { property: "og:title", content: site.name },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "website" },
      { property: "og:image", content: site.hero.image },
      { property: "og:image:alt", content: site.hero.imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: site.name },
      { name: "twitter:description", content: site.tagline },
      { name: "twitter:image", content: site.hero.image },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: site.name,
          description: site.tagline,
          servesCuisine: site.cuisine,
          telephone: site.phone,
          address: site.address,
          openingHours: site.hours,
          menu: "/#menu",
          priceRange: site.priceRange,
          sameAs: [site.instagram],
        }),
      },
    ],
  }),
  component: Index,
});

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const promiseIcons = [
  <Flame key="made" size={17} />,
  <Check key="fresh" size={18} />,
  <Utensils key="dine" size={17} />,
  <MapPin key="address" size={17} />,
];
const orderSteps = [
  { title: "Browse", detail: "Look through the menu.", icon: <Utensils /> },
  { title: "Add to cart", detail: "Choose what you want.", icon: <ShoppingBag /> },
  { title: "Pay and pick up", detail: `Finish at ${site.orderLink}.`, icon: <CreditCard /> },
];

function OrderButton() {
  return (
    <a className="button primary" href={site.orderLink} target="_blank" rel="noopener noreferrer">
      Order online <ArrowUpRight size={17} />
    </a>
  );
}

function Index() {
  const hydrated = useHydrated();
  const { q = "", hideSoldOut = false } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState(categories[0] ?? "");
  const [status, setStatus] = useState<{ open: boolean; day: string } | null>(null);
  const tabRefs = useRef(new Map<string, HTMLAnchorElement>());
  const filtered = filterMenu(q, hideSoldOut);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const unpriced = cart.some((line) => line.item.price === null);
  const hoursLabel = status ? `${status.open ? "Open now" : "Closed"} · ${site.hours}` : site.hours;

  useEffect(() => {
    const update = () => setStatus(openStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.getAttribute("data-category") ?? categories[0] ?? "");
        }
      },
      { rootMargin: "-190px 0px -65% 0px", threshold: 0 },
    );
    document.querySelectorAll("[data-category]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [q, hideSoldOut]);

  useEffect(() => {
    const tab = tabRefs.current.get(active);
    if (tab && tab.parentElement) {
      const parent = tab.parentElement;
      parent.scrollTo({
        left: tab.offsetLeft - parent.offsetLeft - parent.clientWidth / 2 + tab.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-arrived");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".featured-card, .how-to, .visit, .last-call").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function add(item: MenuItem) {
    setCart((prev) => addToCart(prev, item));
    setCartOpen(true);
  }

  function jump(id: string) {
    setMobileNav(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const promises = [...site.promises, site.address];

  return (
    <>
      <a className="skip-link" href="#menu">
        Skip to menu
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" aria-label={`${site.name} home`}>
            <img className="brand-logo" src={site.logo} alt="" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {["Menu", "Hours", "Location", "Contact"].map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="icon-button header-instagram"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
            >
              <Instagram size={21} />
            </a>
            {hydrated && (
              <button className="icon-button header-cart" aria-label={`Open cart, ${count} items`} onClick={() => setCartOpen(true)}>
                <ShoppingBag size={21} />
                {count > 0 && <span className="count-badge">{count}</span>}
              </button>
            )}
            <OrderButton />
            <button
              className="icon-button nav-toggle"
              aria-label={mobileNav ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileNav}
              onClick={() => setMobileNav(!mobileNav)}
            >
              {mobileNav ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileNav && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {["Menu", "Hours", "Location", "Contact"].map((label) => (
              <button key={label} onClick={() => jump(label.toLowerCase())}>
                {label}
                <ArrowRight size={18} />
              </button>
            ))}
          </nav>
        )}
      </header>
      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> {site.hero.eyebrow}
            </div>
            <h1>
              {site.hero.lead}
              <br />
              <em>{site.name}</em>
            </h1>
            <p className="hero-subline multiline">{site.tagline}</p>
            <div className="hero-buttons">
              <OrderButton />
              <a className="button secondary" href="#menu">
                View menu <ArrowRight size={18} />
              </a>
            </div>
            <div className={`status-pill ${status?.open ? "is-open" : ""}`}>
              <span />
              {hoursLabel}
            </div>
            <div className="hero-facts">
              <Clock3 size={15} /> <span className="multiline">{site.hours}</span>
              <span className="fact-divider">·</span>
              <MapPin size={15} />
              <span className="multiline">{site.address}</span>
            </div>
          </div>
          <div className="hero-visual">
            <img src={site.hero.image} alt={site.hero.imageAlt} />
            <div className="fresh-stamp">
              {site.hero.stamp[0]}
              <br />
              <span>{site.hero.stamp[1]}</span>
              <br />
              {site.hero.stamp[2]}
            </div>
          </div>
        </section>
        <div className="promise-strip">
          <div className="container">
            {promises.map((label, index) => (
              <span key={label}>
                {promiseIcons[index]} {label}
              </span>
            ))}
          </div>
        </div>
        <section className="featured container" id="featured">
          <div className="section-heading">
            <div>
              <div className="eyebrow">SAMPLE MENU</div>
              <h2>Placeholder favorites.</h2>
            </div>
            <a className="text-link" href="#menu">
              View the full menu <ArrowRight size={17} />
            </a>
          </div>
          <div className="featured-grid">
            {featuredItems.map((item, index) => (
              <article className="featured-card" key={item.id}>
                <div className={`featured-art art-${index}`}>
                  <img src={item.image} alt="" />
                  {item.badge && <span className="item-badge">{item.badge}</span>}
                </div>
                <div className="featured-body">
                  <div className="featured-title">
                    <h3>{item.name}</h3>
                    <span>{priceLabel(item)}</span>
                  </div>
                  <p>{item.description}</p>
                  <button className="featured-order" onClick={() => add(item)}>
                    Add to order <Plus size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="shop container" aria-label="Restaurant photos">
          <div className="section-heading">
            <div>
              <div className="eyebrow">PHOTOS</div>
              <h2>Placeholder photos.</h2>
            </div>
          </div>
          <div className="shop-grid">
            {site.gallery.map((photo) => (
              <figure key={photo.src}>
                <img src={photo.src} alt={photo.alt} />
              </figure>
            ))}
          </div>
        </section>
        <section className="menu-section" id="menu">
          <div className="container">
            <div className="section-heading menu-heading">
              <div>
                <div className="eyebrow">MENU</div>
                <h2>Sample menu.</h2>
                <p>Replace these items with the restaurant menu.</p>
              </div>
              <div className="menu-controls">
                <label className="search-box">
                  <Search size={18} />
                  <input
                    aria-label="Search the menu"
                    placeholder="Search the menu…"
                    value={q}
                    onChange={(e) =>
                      navigate({
                        search: (prev) => ({ ...prev, q: e.target.value || undefined }),
                        replace: true,
                        resetScroll: false,
                      })
                    }
                  />
                  {q && (
                    <button
                      aria-label="Clear menu search"
                      onClick={() =>
                        navigate({
                          search: (prev) => ({ ...prev, q: undefined }),
                          replace: true,
                          resetScroll: false,
                        })
                      }
                    >
                      <X size={16} />
                    </button>
                  )}
                </label>
                <label className="stock-toggle">
                  <input
                    type="checkbox"
                    checked={hideSoldOut}
                    onChange={(e) =>
                      navigate({
                        search: (prev) => ({ ...prev, hideSoldOut: e.target.checked || undefined }),
                        replace: true,
                        resetScroll: false,
                      })
                    }
                  />
                  Hide sold-out items
                </label>
              </div>
            </div>
          </div>
          <div className="category-bar">
            <nav className="category-tabs container" aria-label="Menu categories">
              {categories.map((category) => (
                <a
                  key={category}
                  ref={(el) => {
                    if (el) tabRefs.current.set(category, el);
                    else tabRefs.current.delete(category);
                  }}
                  href={`#category-${slug(category)}`}
                  className={active === category ? "active" : ""}
                  aria-current={active === category ? "location" : undefined}
                  onClick={() => setActive(category)}
                >
                  {category}
                </a>
              ))}
            </nav>
          </div>
          <div className="container menu-content">
            {filtered.length === 0 && (
              <div className="empty-search">
                <Search size={30} />
                <h3>No matches.</h3>
                <p>Try another search, or show sold-out items.</p>
              </div>
            )}
            {categories.map((category) => {
              const items = filtered.filter((item) => item.category === category);
              if (!items.length) return null;
              return (
                <section className="menu-category" data-category={category} id={`category-${slug(category)}`} key={category}>
                  <div className="category-heading">
                    <h3>{category}</h3>
                    <span>{items.length} items</span>
                  </div>
                  <div className="menu-grid">
                    {items.map((item) => (
                      <article className={`menu-item ${!item.inStock ? "sold-out" : ""}`} key={item.id}>
                        {item.image && <img className="menu-thumb" src={item.image} alt="" />}
                        <div className="menu-item-copy">
                          <h4>
                            {item.name}
                            {!item.inStock && <span className="sold-badge">Sold out</span>}
                          </h4>
                          {item.description && <p>{item.description}</p>}
                          <span className="menu-price">{priceLabel(item)}</span>
                        </div>
                        <button className="add-button" aria-label={`Add ${item.name}`} disabled={!item.inStock} onClick={() => add(item)}>
                          <Plus size={19} />
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>
        <section className="how-to">
          <div className="container">
            <div>
              <div className="eyebrow">ORDERING</div>
              <h2>Order ahead.</h2>
              <p>Orders are placed at {site.orderLink}.</p>
            </div>
            <div className="order-steps">
              {orderSteps.map((step, index) => (
                <div className="order-step" key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  {step.icon}
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="visit container" id="location">
          <div className="visit-info">
            <div className="eyebrow">VISIT</div>
            <h2>Find us.</h2>
            <div className="address-line">
              <MapPin size={21} />
              <p className="multiline">{site.address}</p>
            </div>
            <a className="phone-link" href={`tel:${site.phone}`}>
              <Phone size={18} />
              {site.phone}
            </a>
            <a className="button primary directions" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              Get directions <ArrowUpRight size={17} />
            </a>
            <div className="hours-block" id="hours">
              <h3>
                <Clock3 size={19} /> Hours
              </h3>
              <table>
                <caption className="sr-only">Weekly hours</caption>
                <tbody>
                  {site.days.map((day) => (
                    <tr className={status?.day === day ? "today" : ""} key={day}>
                      <th scope="row">
                        {day}
                        {status?.day === day && <span>TODAY</span>}
                      </th>
                      <td>{site.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="visit-side">
            <div className="visit-photos">
              <img src={site.visitPhotos.storefront.src} alt={site.visitPhotos.storefront.alt} />
              <img src={site.visitPhotos.interior.src} alt={site.visitPhotos.interior.alt} />
            </div>
            <div className="map-wrap">
              <iframe title={`${site.name} map`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="map-card">
                <MapPin />
                <div>
                  <strong>{site.name}</strong>
                  <span className="multiline">{site.address}</span>
                </div>
                <ArrowUpRight size={20} />
              </div>
            </div>
          </div>
        </section>
        <section className="last-call container">
          <div>
            <span className="eyebrow">SEE YOU SOON</span>
            <h2>{site.tagline}</h2>
          </div>
          <OrderButton />
        </section>
      </main>
      <footer id="contact">
        <div className="container">
          <div className="footer-top">
            <a href="#" aria-label={`${site.name} home`}>
              <img className="brand-logo" src={site.logo} alt="" />
            </a>
            <p className="multiline">{site.tagline}</p>
            <div>
              <strong>Visit</strong>
              <span className="multiline">{site.address}</span>
              <a href={`tel:${site.phone}`}>{site.phone}</a>
              <span className="multiline">{site.hours}</span>
            </div>
            <div>
              <strong>Order</strong>
              <a href={site.orderLink} target="_blank" rel="noopener noreferrer">
                {site.orderLink} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <p className="footer-fee">{site.feeNotice}</p>
          <a className="instagram-follow" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <Instagram size={20} aria-hidden="true" />
            Follow us
          </a>
          <div className="footer-bottom">
            <span>
              © {new Date().getUTCFullYear()} {site.name}.
            </span>
            <span>Restaurant website template</span>
          </div>
        </div>
      </footer>
      {hydrated && (
        <button className="floating-cart" aria-label={`View cart, ${count} items`} onClick={() => setCartOpen(true)}>
          <ShoppingBag size={20} />
          <span>View cart</span>
          <span className="floating-count">{count}</span>
          {count > 0 && (
            <strong>
              {money(subtotal(cart))}
              {unpriced ? " + unpriced" : ""}
            </strong>
          )}
        </button>
      )}
      <Dialog.Root open={cartOpen} onOpenChange={setCartOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="cart-drawer">
            <div className="drawer-heading">
              <div>
                <span className="eyebrow">YOUR ORDER</span>
                <Dialog.Title>
                  Your order <span>({count})</span>
                </Dialog.Title>
              </div>
              <Dialog.Close className="icon-button" aria-label="Close cart">
                <X />
              </Dialog.Close>
            </div>
            <Dialog.Description className="drawer-description">
              Preview cart. Checkout continues at {site.orderLink}.
            </Dialog.Description>
            <div className="cart-lines">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingBag size={45} />
                  <h3>Your cart is empty.</h3>
                  <p>Add something from the menu.</p>
                  <Dialog.Close className="button primary">
                    Explore the menu <ArrowRight size={18} />
                  </Dialog.Close>
                </div>
              ) : (
                cart.map((line) => (
                  <article className="cart-line" key={line.key}>
                    <div>
                      <h3>{line.item.name}</h3>
                      <span>{priceLabel(line.item)}</span>
                    </div>
                    <div className="quantity">
                      <button aria-label={`Decrease ${line.item.name}`} onClick={() => setCart((prev) => changeQuantity(prev, line.key, -1))}>
                        <Minus size={15} />
                      </button>
                      <span>{line.quantity}</span>
                      <button aria-label={`Increase ${line.item.name}`} onClick={() => setCart((prev) => changeQuantity(prev, line.key, 1))}>
                        <Plus size={15} />
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-summary">
                <div>
                  <strong>Subtotal{unpriced ? " (priced items)" : ""}</strong>
                  <strong>{money(subtotal(cart))}</strong>
                </div>
                {unpriced && <p>Unpriced items are not included in this subtotal.</p>}
                <p className="fee-notice">{site.feeNotice}</p>
                <a className="button primary checkout" href={site.orderLink} target="_blank" rel="noopener noreferrer">
                  {site.orderLink} <ArrowUpRight size={18} />
                </a>
                <p className="demo-note">{site.cartNote}</p>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
