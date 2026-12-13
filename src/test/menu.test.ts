import { describe, expect, it } from 'vitest';
import { menu, filterMenu, easternStatus, addToCart, changeQuantity, subtotal } from '@/lib/menu';
const classic = menu.find(item => item.id === 'classic-cheese-burger')!;
const wings = menu.find(item => item.id === 'wings-8pc')!;
describe('Crave menu and order rules', () => {
  it('keeps sold-out items visible by default', () => { expect(filterMenu('', false).find(item => item.name === 'Turkey Bacon Cheese Fries')?.inStock).toBe(false); });
  it('hides unavailable items when requested', () => { expect(filterMenu('', true).some(item => !item.inStock)).toBe(false); });
  it('filters names and descriptions case insensitively', () => { expect(filterMenu('JALAPEÑOS', false).map(item => item.name)).toContain('Spicy Smash Burger'); });
  it('does not add sold-out items', () => { const item = menu.find(item => item.name === 'Turkey Bacon Cheese Fries')!; expect(addToCart([], item)).toEqual([]); });
  it('adds repeated items and computes the exact subtotal', () => { const cart = addToCart(addToCart([], classic), classic); expect(cart[0]?.quantity).toBe(2); expect(subtotal(cart)).toBe(1798); });
  it('removes an item at zero quantity', () => { const cart = addToCart([], classic); expect(changeQuantity(cart, cart[0]!.key, -1)).toEqual([]); });
  it('requires a valid sauce for wings', () => { expect(addToCart([], wings)).toEqual([]); expect(addToCart([], wings, 'Buffalo')[0]?.sauce).toBe('Buffalo'); });
  it('keeps different wing sauces separate', () => { expect(addToCart(addToCart([], wings, 'BBQ'), wings, 'Plain')).toHaveLength(2); });
  it('does not invent a price for the Bird’s Nest', () => { const bird = menu.find(item => item.name === "The Bird's Nest")!; const cart = addToCart([], bird); expect(cart[0]?.item.price).toBeNull(); expect(subtotal(cart)).toBe(0); });
  it('opens at 3PM Eastern and closes at 11PM', () => { expect(easternStatus(new Date('2026-12-13T19:59:00Z')).open).toBe(false); expect(easternStatus(new Date('2026-12-13T20:00:00Z')).open).toBe(true); expect(easternStatus(new Date('2026-12-14T03:59:00Z')).open).toBe(true); expect(easternStatus(new Date('2026-12-14T04:00:00Z')).open).toBe(false); });
  it('uses Eastern daylight saving time in summer', () => { expect(easternStatus(new Date('2026-07-13T19:00:00Z')).open).toBe(true); expect(easternStatus(new Date('2026-07-14T03:00:00Z')).open).toBe(false); });
});
