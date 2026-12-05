/**
 * Runs in <head> before the page is painted (see app/layout.tsx).
 *
 * 1. Adds a `js` class to <html>. The scroll-reveal styles in globals.css only
 *    hide elements under `.js`, so if JavaScript is unavailable all content
 *    is still visible.
 * 2. Makes every fresh load start at the top of the page: turns off the
 *    browser's scroll restoration and removes a leftover `#section` from the
 *    address (added when a visitor taps a menu link), so reopening the site
 *    on a phone never jumps straight to a section. Menu links still scroll
 *    to their sections as usual once the page has loaded.
 */
export const headScript = `(function(){document.documentElement.classList.add("js");try{history.scrollRestoration="manual";if(location.hash){history.replaceState(null,"",location.pathname+location.search)}window.scrollTo(0,0)}catch(e){}})()`;
