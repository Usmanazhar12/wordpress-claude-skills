# Manual launch checks

## Commands when the tool can't run

```bash
# Redirects: each version should end at one https address, with 301s
curl -sIL http://example.com/ | grep -iE "^(HTTP|location)"
curl -sIL https://www.example.com/ | grep -iE "^(HTTP|location)"

# Noindex in a header or in the page
curl -sI https://example.com/ | grep -i x-robots-tag
curl -s https://example.com/ | grep -ioE '<meta[^>]+robots[^>]*>'

# Canonical and title
curl -s https://example.com/ | grep -ioE '<link[^>]+canonical[^>]*>|<title>[^<]*</title>'

# robots.txt and sitemap (one working sitemap address is enough)
curl -s https://example.com/robots.txt
curl -sIL https://example.com/sitemap_index.xml | grep -i "^HTTP"
curl -sIL https://example.com/wp-sitemap.xml | grep -i "^HTTP"

# Leftover staging addresses: use the real staging domain
curl -s https://example.com/ | grep -oF 'old-staging.example.net' | wc -l

# Files loaded over http://
curl -s https://example.com/ | grep -oE 'src="http://[^"]+"' | sort -u

# A missing page must return 404, not 200
curl -s -o /dev/null -w "%{http_code}\n" https://example.com/this-page-does-not-exist-123
```

## Fixes

| Problem | Where |
|---|---|
| noindex | Settings → Reading → untick "Discourage search engines". If it stays, check the SEO plugin and the `X-Robots-Tag` header |
| `Disallow: /` | The SEO plugin's robots.txt editor, or delete the copied `robots.txt` file |
| Staging addresses | See below |
| 302 instead of 301 | Host panel, Cloudflare rules or `.htaccess` |
| PHP warnings on the page | Set `WP_DEBUG_DISPLAY` to false, then fix the cause from the log |
| Soft 404 | Remove "redirect all 404s to home" plugins or settings |

**Staging addresses:** take a backup, then count the matches without changing anything:

```bash
wp search-replace 'https://old-staging.example.net' 'https://example.com' --all-tables --dry-run
```

Show the result and ask before running it without `--dry-run`. For Elementor, also use Elementor → Tools → Replace URL.

## Checks a person must do

- [ ] Submit every form on the live domain. The email arrives, and not in spam.
- [ ] SMTP points to the real mailbox, not a test one.
- [ ] The staging copy no longer sends emails or runs scheduled jobs.
- [ ] Backups run on the **new** server, and someone knows how to restore one.
- [ ] Licences for paid plugins are active on the new domain.
- [ ] Menu, search and main pages work on a real phone.
- [ ] Analytics records a visit. The cookie banner works, if the site needs one.
- [ ] Old URLs redirect to the new ones, if the structure changed.
- [ ] Staging is deleted or behind a password.

**WooCommerce, additionally:**

- [ ] Payment gateways are in live mode with live keys, and webhooks point to the live domain.
- [ ] One real order placed, paid, emailed and refunded.
- [ ] Shipping and tax are right for the main countries.
- [ ] Orders placed during the migration were not lost.
- [ ] Cart, checkout and My Account are excluded from page caching.

## Background reading

https://usmanazhar.dev/insights/wordpress-staging-to-live/
