# How each skill works

A skill is a folder with a `SKILL.md`. Claude always sees the short description at the top. It opens the full file when your question matches, and the `references/` files only when it needs the details.

Without a skill, an assistant asked about a slow site tends to list twenty general tips. These skills force an order: measure, name the cause, then fix.

## wp-speed-audit

**Checks:** server response time, page cache headers, Core Web Vitals, and (with WP-CLI) plugins, autoloaded options, table sizes and object cache.

**Why this order:** a slow server delays everything after it. Compressing images doesn't help a page that takes three seconds to start. Field data from real visitors comes before lab scores, because that is what Google's Core Web Vitals assessment uses.

**Can't see:** your server's load, logged-in pages, or INP for sites with too few visitors.

**Files:** [SKILL.md](../skills/wp-speed-audit/SKILL.md), [bottlenecks](../skills/wp-speed-audit/references/bottlenecks.md), [WP-CLI commands](../skills/wp-speed-audit/references/wp-cli-read-only.md)

## woo-admin-audit

**Checks:** which admin screen is slow, order storage (HPOS), scheduled actions, WP-Cron, autoloaded options, sessions, object cache, Heartbeat.

**Why this order:** the pattern tells you where to look. If Orders is slow and Products is fast, hosting is unlikely to be the cause.

**Can't see:** query times without Query Monitor. It will ask you to open it on staging.

**Never does:** run, retry or delete scheduled actions. Payments and subscriptions go through them.

**Files:** [SKILL.md](../skills/woo-admin-audit/SKILL.md), [checks](../skills/woo-admin-audit/references/checks.md)

## elementor-editor-debug

**Checks:** browser, Safe Mode, the first console error, blocked requests, memory, caching, versions, site addresses.

**Why this order:** Safe Mode splits the problem in half in two minutes, and changes nothing for visitors. The console usually names the cause.

**Can't see:** your editor. You paste the error, Claude reads it.

**Files:** [SKILL.md](../skills/elementor-editor-debug/SKILL.md), [causes and fixes](../skills/elementor-editor-debug/references/causes.md)

## wp-launch-check

**Checks:** everything the [wp-launch-check](https://github.com/Usmanazhar12/wp-launch-check) tool covers (noindex, robots.txt, sitemap, SSL, redirects, mixed content, broken links, staging leftovers), then a list for a person: forms, emails, payments, backups.

**Why both:** a public check can't tell whether the contact form email arrives. The skill won't say "ready" while those are open.

**Can't see:** anything behind a login, or pages the home page doesn't link to.

**Files:** [SKILL.md](../skills/wp-launch-check/SKILL.md), [manual checks](../skills/wp-launch-check/references/manual-checks.md)

## Change a skill

The files are plain text. You could add your host's cache header, your agency's report format or the plugins you always use. Keep the safety rules, then run `node --test`.
