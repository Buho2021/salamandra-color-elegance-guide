import { test, expect } from 'bun:test';
import { membership, membershipCopy, pixelEventForHref, scrollRatio, shouldShowSlideIn, slideInAllowedOn } from '../src/lib/membership';

const origin = 'https://www.salamandra.ec';

test('every membership button uses the existing Hotmart checkout', () => {
  expect(membership.checkoutUrl).toBe('https://go.hotmart.com/Y107660224H');
});

test('membership price is $9.99 per month, cancel anytime', () => {
  expect(membership.price).toBe('$9.99');
  expect(membershipCopy.es.priceLine).toBe('desde $9.99/mes · cancela cuando quieras');
  expect(membershipCopy.es.announcement).toBe('Nuevo cada mes: tu guía de colores y outfits por $9.99');
});

test('checkout links fire InitiateCheckout', () => {
  expect(pixelEventForHref('https://go.hotmart.com/Y107660224H', origin)).toBe('InitiateCheckout');
});

test('quiz links fire Lead', () => {
  expect(pixelEventForHref('/quiz', origin)).toBe('Lead');
  expect(pixelEventForHref(`${origin}/quiz/`, origin)).toBe('Lead');
});

test('other links fire no Pixel event', () => {
  expect(pixelEventForHref('/colores-que-comunican', origin)).toBeNull();
  expect(pixelEventForHref('https://wa.me/593987970263', origin)).toBeNull();
  expect(pixelEventForHref('https://pay.hotmart.com/T104574792X?checkoutMode=10', origin)).toBeNull();
});

test('quiz slide-in is hidden on the membership landing and the quiz', () => {
  expect(slideInAllowedOn('/colores-que-comunican')).toBe(false);
  expect(slideInAllowedOn('/en/colores-que-comunican')).toBe(false);
  expect(slideInAllowedOn('/quiz')).toBe(false);
  expect(slideInAllowedOn('/')).toBe(true);
  expect(slideInAllowedOn('/nice')).toBe(true);
});

test('quiz slide-in appears from 60% of scroll', () => {
  expect(scrollRatio(590, 1000, 2000)).toBeLessThan(0.6);
  expect(shouldShowSlideIn({ path: '/', ratio: 0.59, alreadyShown: false })).toBe(false);
  expect(shouldShowSlideIn({ path: '/', ratio: 0.6, alreadyShown: false })).toBe(true);
});

test('quiz slide-in appears only once per session', () => {
  expect(shouldShowSlideIn({ path: '/', ratio: 0.9, alreadyShown: true })).toBe(false);
});
