import { createFileRoute, useHydrated } from '@tanstack/react-router';
import { useEffect, useId, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, ArrowUpRight, Check, Clock3, Instagram, MapPin, Menu, Minus, Phone, Plus, Search, ShoppingBag, X, Flame, Utensils, CreditCard } from 'lucide-react';
import { z } from 'zod';
import { menu, categories, featuredIds, TOAST_URL, feeNotice, money, priceLabel, filterMenu, easternStatus, addToCart, changeQuantity, subtotal, type MenuItem, type CartLine } from '@/lib/menu';

export const Route = createFileRoute('/')({
  validateSearch: z.object({ q: z.string().optional(), hideSoldOut: z.boolean().optional() }),
  head: () => ({
    meta: [
      { title: 'Crave Burgers | Fresh Smash Burgers in Dearborn, MI' },
      { name: 'description', content: 'Smashed fresh. Stacked high. Explore Crave Burgers, hand-cut fries, and more. Open daily 3PM–11PM at 13337 Michigan Ave, Dearborn.' },
      { property: 'og:title', content: 'Crave Burgers — Burgers You’ll Actually Crave.' },
      { property: 'og:description', content: 'Your next craving is right here in Dearborn. Explore the menu and order online with Toast.' },
      { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Restaurant', name: 'Crave Burgers', servesCuisine: 'Burgers', telephone: '+1-313-406-6222', address: { '@type': 'PostalAddress', streetAddress: '13337 Michigan Ave', addressLocality: 'Dearborn', addressRegion: 'MI', postalCode: '48126', addressCountry: 'US' }, openingHours: 'Mo-Su 15:00-23:00', menu: '/#menu', priceRange: '$' }) }],
  }),
  component: Index,
});

const INSTAGRAM_URL = 'https://www.instagram.com/craveburgers1/?hl=en';
const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const shopPhotos: { src: string; alt: string; caption?: string }[] = [
  { src: '/photos/spread-table.jpg', alt: 'A table of smash burgers, fries, onion rings, and mozzarella sticks' },
  { src: '/photos/onion-ring-burger.jpg', alt: 'Smash burger topped with onion rings and jalapeños' },
  { src: '/photos/crazy-crave-fries.jpg', alt: 'Crazy Crave Fries with cheese, grilled onions, and smashed beef' },
  { src: '/photos/knockwurst.jpg', alt: 'Knockwurst hot dog with Swiss cheese, grilled onions, and spicy mayo' },
  { src: '/photos/menu-board.jpg', alt: 'Printed menu board at the counter', caption: 'In-store board' },
  { src: '/photos/spread-booth.jpg', alt: 'Burgers, onion rings, and mozzarella sticks in a booth' },
  { src: '/photos/menu-graphic.jpg', alt: 'Illustrated in-store menu board', caption: 'In-store board' },
];

function Logo() {
  const clipId = `bun-${useId().replace(/:/g, '')}`;
  return <span className="logo">
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <defs><clipPath id={clipId}><circle cx="32" cy="32" r="32" /></clipPath></defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill="#F6B31A" />
        <rect y="40" width="64" height="24" fill="#F08C16" />
        <rect y="27" width="64" height="14" fill="#E2231A" />
      </g>
      <text x="32" y="24" textAnchor="middle" fill="#fff" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="15.5" letterSpacing="0.2">CRAVE</text>
    </svg>
    <span className="logo-words"><span>CRAVE</span><span>BURGERS</span></span>
  </span>;
}
function Index() {
  const hydrated = useHydrated();
  const { q = '', hideSoldOut = false } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [wingItem, setWingItem] = useState<MenuItem | null>(null);
  const [sauce, setSauce] = useState('BBQ');
  const [active, setActive] = useState(categories[0] ?? 'Burgers');
  const [status, setStatus] = useState<{ open: boolean; day: string } | null>(null);
  const tabRefs = useRef(new Map<string, HTMLAnchorElement>());
  const filtered = filterMenu(q, hideSoldOut);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  useEffect(() => {
    const update = () => setStatus(easternStatus(new Date()));
    update(); const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.getAttribute('data-category') ?? 'Burgers');
    }, { rootMargin: '-190px 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('[data-category]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [q, hideSoldOut]);
  useEffect(() => {
    const tab = tabRefs.current.get(active);
    if (tab && tab.parentElement) {
      const parent = tab.parentElement;
      parent.scrollTo({ left: tab.offsetLeft - parent.offsetLeft - parent.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' });
    }
  }, [active]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("scroll-arrived"); observer.unobserve(entry.target); }
    }, { threshold: 0.12 });
    document.querySelectorAll(".featured-card, .how-to, .visit, .last-call").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  function add(item: MenuItem) {
    if (item.id === 'wings-8pc') { setWingItem(item); setSauce('BBQ'); return; }
    setCart(prev => addToCart(prev, item)); setCartOpen(true);
  }
  function jump(id: string) { setMobileNav(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }
  const onlineButton = <a className="button primary" href={TOAST_URL} target="_blank" rel="noopener noreferrer">Order Online <ArrowUpRight size={17} /></a>;
  return <>
    <a className="skip-link" href="#menu">Skip to menu</a>
    <header className="site-header"><div className="container header-inner">
      <a href="#" aria-label="Crave Burgers home"><img className="header-logo" src="/logo.png" alt="" /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{['Menu', 'Hours', 'Location', 'Contact'].map(label => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}</nav>
      <div className="header-actions"><a className="icon-button header-instagram" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram"><Instagram size={21} /></a>{hydrated && <button className="icon-button header-cart" aria-label={`Open cart, ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={21} />{count > 0 && <span className="count-badge">{count}</span>}</button>}{onlineButton}<button className="icon-button nav-toggle" aria-label={mobileNav ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileNav} onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X /> : <Menu />}</button></div>
    </div>{mobileNav && <nav className="mobile-nav" aria-label="Mobile navigation">{['Menu', 'Hours', 'Location', 'Contact'].map(label => <button key={label} onClick={() => jump(label.toLowerCase())}>{label}<ArrowRight size={18} /></button>)}</nav>}</header>
    <main>
      <section className="hero container">
        <div className="hero-copy"><div className="eyebrow"><span /> DEARBORN’S NEXT GREAT CRAVING</div>
          <h1>Burgers You’ll<br />Actually <em>Crave.</em></h1>
          <p className="hero-subline">Smashed fresh. Stacked high.<br />Dearborn’s go-to burger spot.</p>
          <div className="hero-buttons">{onlineButton}<a className="button secondary" href="#menu">View Menu <ArrowRight size={18} /></a></div>
          <div className={`status-pill ${status?.open ? 'is-open' : ''}`}><span />{status ? status.open ? 'Open now · here until 11PM' : 'Closed – opens at 3:00 PM' : 'Open daily · 3PM–11PM'}</div>
          <div className="hero-facts"><Clock3 size={15} /> Open daily 3PM–11PM <span className="fact-divider">·</span><MapPin size={15} /><span>13337 Michigan Ave, Dearborn</span></div>
        </div>
        <div className="hero-visual"><img src="/photos/hero-smash-fries.jpg" alt="Smash burger with jalapeños and hand-cut fries" /><div className="fresh-stamp">SMASHED<br /><span>FRESH</span><br />EVERY DAY</div></div>
      </section>
      <div className="promise-strip"><div className="container"><span><Flame size={17} /> Smashed to order</span><span><Check size={18} /> Big flavor. No shortcuts.</span><span><Utensils size={17} /> Hand-cut fries</span><span><MapPin size={17} /> Made for Dearborn</span></div></div>
      <section className="featured container" id="featured"><div className="section-heading"><div><div className="eyebrow">THE REGULARS HAVE THEIR REASONS</div><h2>Meet your next favorite.</h2></div><a className="text-link" href="#menu">Explore the full menu <ArrowRight size={17} /></a></div>
        <div className="featured-grid">{featuredIds.map((id, index) => { const item = menu.find(item => item.id === id); if (!item) return null; return <article className="featured-card" key={id}><div className={`featured-art art-${index}`}>{item.image && <img src={item.image} alt="" />}<span className="item-badge">{['FAN FAVORITE', 'THE STACK', 'GRILLED'][index]}</span></div><div className="featured-body"><div className="featured-title"><h3>{item.name}</h3><span>{priceLabel(item)}</span></div><p>{item.description}</p><button className="featured-order" onClick={() => add(item)}>Order this burger <Plus size={18} /></button></div></article>; })}</div>
      </section>
      <section className="shop container" aria-label="Photos from the shop"><div className="section-heading"><div><div className="eyebrow">STRAIGHT FROM THE SHOP</div><h2>The real thing.</h2></div></div><div className="shop-grid">{shopPhotos.map(photo => <figure key={photo.src}><img src={photo.src} alt={photo.alt} />{photo.caption && <figcaption>{photo.caption}</figcaption>}</figure>)}</div></section>
      <section className="menu-section" id="menu"><div className="container"><div className="section-heading menu-heading"><div><div className="eyebrow">FOLLOW YOUR CRAVING</div><h2>Good food. Great choices.</h2><p>Find your favorite. Make it a meal.</p></div><div className="menu-controls"><label className="search-box"><Search size={18} /><input aria-label="Search the menu" placeholder="Search the menu…" value={q} onChange={e => navigate({ search: prev => ({ ...prev, q: e.target.value || undefined }), replace: true, resetScroll: false })} />{q && <button aria-label="Clear menu search" onClick={() => navigate({ search: prev => ({ ...prev, q: undefined }), replace: true, resetScroll: false })}><X size={16} /></button>}</label><label className="stock-toggle"><input type="checkbox" checked={hideSoldOut} onChange={e => navigate({ search: prev => ({ ...prev, hideSoldOut: e.target.checked || undefined }), replace: true, resetScroll: false })} />Hide sold-out items</label></div></div></div>
        <div className="category-bar"><nav className="category-tabs container" aria-label="Menu categories">{categories.map(category => <a key={category} ref={el => { if (el) tabRefs.current.set(category, el); else tabRefs.current.delete(category); }} href={`#category-${slug(category)}`} className={active === category ? 'active' : ''} aria-current={active === category ? 'location' : undefined} onClick={() => setActive(category)}>{category}</a>)}</nav></div>
        <div className="container menu-content">{filtered.length === 0 && <div className="empty-search"><Search size={30} /><h3>No cravings found.</h3><p>Try another search or show sold-out items.</p></div>}{categories.map(category => { const items = filtered.filter(item => item.category === category); if (!items.length) return null; return <section className="menu-category" data-category={category} id={`category-${slug(category)}`} key={category}><div className="category-heading"><h3>{category}</h3><span>{category === 'Fries' ? 'Always hand-cut.' : `${items.length} good reasons`}</span></div><div className="menu-grid">{items.map(item => <article className={`menu-item ${!item.inStock ? 'sold-out' : ''}`} key={item.id}>{item.image && <img className="menu-thumb" src={item.image} alt="" />}<div className="menu-item-copy"><h4>{item.name}{!item.inStock && <span className="sold-badge">Sold out</span>}</h4>{item.description && <p>{item.description}</p>}<span className="menu-price">{priceLabel(item)}</span></div><button className="add-button" aria-label={`Add ${item.name}`} disabled={!item.inStock} onClick={() => add(item)}><Plus size={19} /></button></article>)}</div></section>; })}</div>
      </section>
      <section className="how-to"><div className="container"><div><div className="eyebrow">LESS WAITING. MORE EATING.</div><h2>Your craving, handled.</h2><p>Online ordering, powered by Toast.</p></div><div className="order-steps">{[{ title: 'Browse', detail: 'Find the one that hits the spot.', icon: <Utensils /> }, { title: 'Add to cart', detail: 'A burger. Fries. Maybe a little more.', icon: <ShoppingBag /> }, { title: 'Pay & pick up', detail: 'Finish on Toast. We’ll fire up the grill.', icon: <CreditCard /> }].map((step, index) => <div className="order-step" key={step.title}><span className="step-number">0{index + 1}</span>{step.icon}<h3>{step.title}</h3><p>{step.detail}</p></div>)}</div></div></section>
      <section className="visit container" id="location"><div className="visit-info"><div className="eyebrow">YOUR NEIGHBORHOOD BURGER SPOT</div><h2>Come hungry.<br />Leave happy.</h2><div className="address-line"><MapPin size={21} /><p>13337 Michigan Ave<br />Dearborn, MI 48126</p></div><a className="phone-link" href="tel:+13134066222"><Phone size={18} />(313) 406-6222</a><a className="button primary directions" href="https://www.google.com/maps/dir/?api=1&destination=13337+Michigan+Ave+Dearborn+MI+48126" target="_blank" rel="noopener noreferrer">Get Directions <ArrowUpRight size={17} /></a><div className="hours-block" id="hours"><h3><Clock3 size={19} /> Always a good time for Crave.</h3><table><caption className="sr-only">Weekly opening hours in Eastern time</caption><tbody>{days.map(day => <tr className={status?.day === day ? 'today' : ''} key={day}><th scope="row">{day}{status?.day === day && <span>TODAY</span>}</th><td>3:00 PM – 11:00 PM</td></tr>)}</tbody></table></div></div><div className="visit-side"><div className="visit-photos"><img src="/photos/storefront.jpg" alt="Crave Burgers storefront on Michigan Avenue in Dearborn" /><img src="/photos/interior.jpg" alt="Dining room with red booths and the astronaut mural" /></div><div className="map-wrap"><iframe title="Crave Burgers location in Dearborn" src="https://maps.google.com/maps?q=13337%20Michigan%20Ave%2C%20Dearborn%2C%20MI%2048126&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-card"><MapPin /><div><strong>We’re right here.</strong><span>Michigan Ave · Dearborn</span></div><ArrowUpRight size={20} /></div></div></div></section>
      <section className="last-call container"><div><span className="eyebrow">DON’T OVERTHINK DINNER.</span><h2>Give in to the craving.</h2></div>{onlineButton}</section>
    </main>
    <footer id="contact"><div className="container"><div className="footer-top"><a href="#" aria-label="Crave Burgers home"><Logo /></a><p>Fresh smash burgers.<br />Good company. Dearborn, always.</p><div><strong>Stop by. Say hey.</strong><span>13337 Michigan Ave, Dearborn, MI 48126</span><a href="tel:+13134066222">(313) 406-6222</a><span>Open daily · 3:00 PM – 11:00 PM</span></div><div><strong>Let’s get you fed.</strong><a href={TOAST_URL} target="_blank" rel="noopener noreferrer">Online ordering powered by Toast <ArrowUpRight size={14} /></a></div></div><p className="footer-fee">{feeNotice}</p><a className="instagram-follow" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Instagram size={20} aria-hidden="true" />Follow us</a><div className="footer-bottom"><span>© {new Date().getUTCFullYear()} Crave Burgers.</span><span>Made for hungry people. <span className="demo-credit">Demo website</span></span></div></div></footer>
    {hydrated && <button className="floating-cart" aria-label={`View cart, ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={20} /><span>View cart</span><span className="floating-count">{count}</span>{count > 0 && <strong>{money(subtotal(cart))}{cart.some(line => line.item.price === null) ? ' + TBD' : ''}</strong>}</button>}
    <Dialog.Root open={cartOpen} onOpenChange={setCartOpen}><Dialog.Portal><Dialog.Overlay className="dialog-overlay" /><Dialog.Content className="cart-drawer"><div className="drawer-heading"><div><span className="eyebrow">GOOD CHOICES.</span><Dialog.Title>Your craving bag <span>({count})</span></Dialog.Title></div><Dialog.Close className="icon-button" aria-label="Close cart"><X /></Dialog.Close></div><Dialog.Description className="drawer-description">Your demo order. Finish ordering directly on Toast.</Dialog.Description><div className="cart-lines">{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={45} /><h3>A little empty. A lot of potential.</h3><p>Your next favorite is on the menu.</p><Dialog.Close className="button primary">Explore the menu <ArrowRight size={18} /></Dialog.Close></div> : cart.map(line => <article className="cart-line" key={line.key}><div><h3>{line.item.name}</h3>{line.sauce && <p>Sauce: {line.sauce}</p>}<span>{priceLabel(line.item)}</span></div><div className="quantity"><button aria-label={`Decrease ${line.item.name}${line.sauce ? ` ${line.sauce}` : ''}`} onClick={() => setCart(prev => changeQuantity(prev, line.key, -1))}><Minus size={15} /></button><span>{line.quantity}</span><button aria-label={`Increase ${line.item.name}${line.sauce ? ` ${line.sauce}` : ''}`} onClick={() => setCart(prev => changeQuantity(prev, line.key, 1))}><Plus size={15} /></button></div></article>)}</div>{cart.length > 0 && <div className="cart-summary"><div><strong>Subtotal{cart.some(line => line.item.price === null) ? ' (priced items)' : ''}</strong><strong>{money(subtotal(cart))}</strong></div>{cart.some(line => line.item.price === null) && <p>The Bird’s Nest price will be confirmed on Toast. It is not included in this subtotal.</p>}<p className="fee-notice">{feeNotice}</p><a className="button primary checkout" href={TOAST_URL} target="_blank" rel="noopener noreferrer">Checkout on Toast <ArrowUpRight size={18} /></a><p className="demo-note">Demo cart only. Items won’t transfer to Toast; select them again there. Final prices and availability are confirmed on Toast.</p></div>}</Dialog.Content></Dialog.Portal></Dialog.Root>
    <Dialog.Root open={wingItem !== null} onOpenChange={open => { if (!open) setWingItem(null); }}><Dialog.Portal><Dialog.Overlay className="dialog-overlay" /><Dialog.Content className="sauce-dialog"><Dialog.Close className="icon-button sauce-close" aria-label="Close sauce selector"><X /></Dialog.Close><span className="eyebrow">MAKE IT YOURS</span><Dialog.Title>Wings (8pc)</Dialog.Title><Dialog.Description>Pick your sauce. We’ll take care of the rest.</Dialog.Description><fieldset><legend>Choose a sauce</legend>{['BBQ', 'Blazing BBQ', 'Buffalo', 'Plain'].map(option => <label key={option}><input type="radio" name="sauce" value={option} checked={sauce === option} onChange={() => setSauce(option)} />{option}</label>)}</fieldset><button className="button primary checkout" onClick={() => { if (wingItem) setCart(prev => addToCart(prev, wingItem, sauce)); setWingItem(null); setCartOpen(true); }}>Add to cart · $11.99 <Plus size={17} /></button></Dialog.Content></Dialog.Portal></Dialog.Root>
  </>;
}
