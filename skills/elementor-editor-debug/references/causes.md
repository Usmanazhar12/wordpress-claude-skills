# Causes and fixes

## Read-only commands

```bash
wp plugin list --fields=name,status,version,update
wp theme list --status=active --fields=name,version
wp option get home
wp option get siteurl
wp eval 'echo "WP: " . WP_MEMORY_LIMIT . " / admin: " . WP_MAX_MEMORY_LIMIT . " / PHP: " . PHP_VERSION;'
wp config get WP_DEBUG_LOG
```

The command line can use a different PHP version and memory limit from the website. Elementor → System Info shows the values that count.

If a debug log exists, read only the last lines, around the time of the failure:

```bash
tail -n 100 wp-content/debug.log
```

Logs can contain customer data. Quote the error line, not the whole log.

## Conflicts

Safe Mode works, normal mode doesn't. Find the plugin or theme on staging (Step 4 of the skill). Then update it, replace it, or report the console error to its author.

## Caching

- **Cloudflare Rocket Loader:** a known cause of the grey loading screen. Turn it off, or exclude Elementor's scripts.
- **Delay, defer or combine JavaScript** (LiteSpeed Cache, WP Rocket, Autoptimize, Perfmatters and others): turn it off as a test. If that fixes the editor, exclude URLs containing `elementor-preview` and logged-in users, then turn it back on for visitors.
- Purge the cache after each test, or you may be testing an old version.

## Blocked requests

Elementor uses `admin-ajax.php` and the REST API. A 403 means something refused the request: a security plugin, the host's firewall (ModSecurity) or Cloudflare.

- Security plugin: check its log for the blocked request and allow that one request.
- Host firewall: send the host the time, the URL and your IP address, and ask which rule fired.
- Don't leave the firewall off.

## Server errors

- Elementor's requirements page (checked 24 Dec 2026) lists 256 MB for Elementor and Elementor Pro alone, and recommends 512 MB, for example alongside WooCommerce.
- The setting goes in `wp-config.php`, above "That's all, stop editing": `define( 'WP_MEMORY_LIMIT', '512M' );`
- The host may cap it lower. Check System Info again afterwards.
- For a 500 error, the PHP error log names the file. Fix that rather than raising memory blindly.

## Versions

Elementor and Elementor Pro need compatible versions. It often breaks when the free plugin updates by itself and Pro can't, for example because the licence has expired. Update the one that is behind, after a backup.

## Addresses

`home` and `siteurl` should both use https and the same www or non-www form. After a migration, old addresses can also sit in Elementor's data: Elementor → Tools → Replace URL. That writes to the database, so take a backup and ask first.

## Loader method

Elementor → Settings → Advanced → **Switch Editor Loader Method** (some newer versions: Elementor → Editor → Settings → Advanced). It helps on some servers. If it makes no difference, set it back, so it doesn't hide another problem later. The setting can move or disappear between Elementor versions.

## One page only

- Restore the last working revision.
- Look for a widget from a deactivated add-on, or custom code in an HTML widget.
- Very large pages: test a copy with half the sections removed.
- Turn off recently enabled experiments under Elementor → Settings → Features.

## Background reading

https://usmanazhar.dev/insights/elementor-editor-not-loading/
