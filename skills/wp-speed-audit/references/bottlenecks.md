# Bottlenecks: how to confirm, how to fix

## Thresholds

| Metric | Good | Poor |
|---|---|---|
| LCP | 2.5 s or less | over 4 s |
| INP | 200 ms or less | over 500 ms |
| CLS | 0.1 or less | over 0.25 |
| TTFB (a guide, not a Core Web Vital) | 0.8 s or less | over 1.8 s |

Source: web.dev. Field values are judged at the 75th percentile of visits.

## Slow server response

**Confirm:** compare three requests with and without a random query string (`?nocache=123`). If both are slow, page caching is off or bypassed. Look in the headers for `x-cache`, `cf-cache-status`, `x-litespeed-cache` and `age`. A `set-cookie` or `cache-control: no-store` on a normal public page often explains the bypass.

**Fix, in order:**

1. Turn on one page cache: host or plugin, not both.
2. Move to a supported PHP version.
3. Add a persistent object cache for WooCommerce, membership and other uncached pages.
4. Find the slow plugin with Query Monitor on staging.
5. Only then look at a bigger hosting plan.

A request from another continent adds network time. Say so if you know where the test ran.

## Slow LCP with a good TTFB

**Confirm:** find the LCP element in the Lighthouse result. Is it an image? How large is the file? Does it have `loading="lazy"`? Is it a CSS background, which the browser finds late?

**Fix:** never lazy-load the LCP image; give it `fetchpriority="high"`; serve the right size in WebP or AVIF; use a real `<img>` instead of a background or slider; remove unused render-blocking CSS and JS; host fonts locally with `font-display: swap`.

WordPress core already adds lazy loading and `fetchpriority` in many cases. Look at the page source before adding them again.

## Slow INP

**Confirm:** field INP, plus long tasks and third-party scripts in the lab run. Total Blocking Time is a lab stand-in, not the same thing.

**Fix:** remove scripts nobody uses (chat, extra analytics, sliders, popups); load plugin scripts only where they are needed; defer what is left. Test menus, forms and the cart after any defer or delay setting.

## High CLS

**Confirm:** the layout shift elements in Lighthouse.

**Fix:** width and height on images and embeds; reserved space for banners, ads and cookie bars; preload the main font or use a fallback with similar metrics.

## Slow cart or checkout

These pages must not be page-cached. One shopper could see another shopper's data.

**Confirm:** in DevTools → Network, filter `wc-ajax`, change the postcode and time `update_order_review`. Query Monitor on staging shows which plugin or outside call takes the time.

**Fix:** persistent object cache; caching inside the shipping and tax plugins; fewer checkout add-ons; gateway scripts only on cart and checkout.

More detail: https://usmanazhar.dev/insights/woocommerce-checkout-slow/

## Page builder weight (Elementor and others)

**Confirm:** DOM size in Lighthouse, number of CSS and JS files, add-on packs loading on every page.

**Fix:** fewer nested containers, no unused add-on packs, unused widgets switched off in the add-on's settings, no sliders or entrance animations above the fold.

## Advice to avoid

- Chasing a score of 100 when field data already passes.
- Installing a second cache or image plugin next to an existing one.
- Pasting long lists of snippets into `functions.php`.
- Combining all CSS and JS without measuring.
- Deleting plugins or tables because they look unused.
