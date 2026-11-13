import { test, expect } from 'bun:test';
import { brandNavigation, brandNavigationEn, membershipNav } from '../src/lib/salamandra';

test('membership bar keeps the original Spanish header destinations', () => {
  expect(membershipNav.es.home).toBe('/colores-que-comunican');
  expect(membershipNav.es.quiz).toEqual({ label: 'Quiz gratis', path: '/quiz' });
  expect(membershipNav.es.checkout.label).toBe('Quiero mi membresía');
  expect(membershipNav.es.checkout.url).toBe('https://go.hotmart.com/Y107660224H');
  expect(membershipNav.es.back).toBe('Volver a Colores que Comunican');
});

test('English membership bar keeps the original English checkout and returns to the English landing', () => {
  expect(membershipNav.en.checkout.url).toBe('https://pay.hotmart.com/T104574792X?checkoutMode=10');
  expect(membershipNav.en.home).toBe('/en/colores-que-comunican');
});

test('English menu translates labels but keeps the same destinations', () => {
  expect(brandNavigationEn.map(i => i.label)).toEqual(['Conscious fashion', 'Color consulting', 'Events', 'NiCe', 'Journal', 'Contact']);
  expect(brandNavigationEn.map(i => i.path)).toEqual(brandNavigation.map(i => i.path));
});
