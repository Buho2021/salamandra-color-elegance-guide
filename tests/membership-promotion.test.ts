import { test, expect } from 'bun:test';
import { claimQuizCompletion, googleAds, googleAdsConversionForHref, membership, membershipCopy, parseQuizMessage, pixelEventForHref, quizCompletionEvents, scrollRatio, shouldShowSlideIn, slideInAllowedOn } from '../src/lib/membership';
import { redirectKeepingQuery } from '../src/lib/seo';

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

test('links to the quiz no longer fire Lead; Lead fires when the quiz result is shown', () => {
  expect(pixelEventForHref('/quiz', origin)).toBeNull();
  expect(pixelEventForHref(`${origin}/quiz/`, origin)).toBeNull();
  expect(quizCompletionEvents).toEqual({ pixel: 'Lead', googleAds: 'quizCompleted' });
});

test('Google Ads tag uses AW-667097083', () => {
  expect(googleAds.trackingId).toBe('AW-667097083');
});

test('"Quiz completado" conversion: label MTScCMGSrrodEPuvjL4C, 1.0 USD', () => {
  expect(googleAds.conversions.quizCompleted).toEqual({ send_to: 'AW-667097083/MTScCMGSrrodEPuvjL4C', value: 1.0, currency: 'USD' });
});

test('"Clic membresía" conversion: label USlGCMSSrrodEPuvjL4C, 9.99 USD', () => {
  expect(googleAds.conversions.membershipClick).toEqual({ send_to: 'AW-667097083/USlGCMSSrrodEPuvjL4C', value: 9.99, currency: 'USD' });
});

test('only membership checkout links report "Clic membresía"', () => {
  expect(googleAdsConversionForHref('https://go.hotmart.com/Y107660224H', origin)).toBe('membershipClick');
  expect(googleAdsConversionForHref('/quiz', origin)).toBeNull();
  expect(googleAdsConversionForHref('https://pay.hotmart.com/T104574792X?checkoutMode=10', origin)).toBeNull();
  expect(googleAdsConversionForHref('https://wa.me/593987970263', origin)).toBeNull();
});

test('"Quiz completado" counts only once per finished quiz', () => {
  const reported = new Set<string>();
  expect(claimQuizCompletion('quiz-a', reported)).toBe(true);
  expect(claimQuizCompletion('quiz-a', reported)).toBe(false);
  expect(claimQuizCompletion('quiz-b', reported)).toBe(true);
});

test('only well-formed quiz messages are accepted', () => {
  expect(parseQuizMessage({ source: 'salamandra-quiz', type: 'quiz-completed', id: 'x1' })).toEqual({ type: 'quiz-completed', id: 'x1' });
  expect(parseQuizMessage({ source: 'salamandra-quiz', type: 'membership-checkout' })).toEqual({ type: 'membership-checkout' });
  expect(parseQuizMessage({ source: 'other', type: 'quiz-completed', id: 'x1' })).toBeNull();
  expect(parseQuizMessage({ source: 'salamandra-quiz', type: 'quiz-completed' })).toBeNull();
});

test('redirects keep the gclid in the URL', () => {
  expect(redirectKeepingQuery('/en/colores-que-comunican', '?gclid=abc123', '')).toBe('/en/colores-que-comunican?gclid=abc123');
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
