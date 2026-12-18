# WooCommerce admin checks

All commands only read. They return counts, names and sizes, never customer data.

## Versions

```bash
wp core version
wp plugin list --status=active --fields=name,version,update
```

## Order storage (HPOS)

```bash
wp option get woocommerce_custom_orders_table_enabled
wp option get woocommerce_custom_orders_table_data_sync_enabled
```

First value `yes` means orders use the dedicated tables. If the second is also `yes`, orders are kept in both places (compatibility mode), which adds work.

- **Helps:** stores with many orders where the Orders list is slow because of queries.
- **Doesn't help:** a slow shipping, tracking or accounting API call.
- **Before switching:** check every extension that reads or writes orders, take a backup, let the sync finish on staging, then test creating, editing and refunding orders, exports and subscriptions.

Docs: https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/

## Scheduled actions

```bash
wp db query "SELECT status, COUNT(*) AS total FROM $(wp db prefix)actionscheduler_actions GROUP BY status;"
wp db query "SELECT hook, COUNT(*) AS overdue, MIN(scheduled_date_gmt) AS oldest FROM $(wp db prefix)actionscheduler_actions WHERE status='pending' AND scheduled_date_gmt < UTC_TIMESTAMP() GROUP BY hook ORDER BY overdue DESC LIMIT 15;"
wp db query "SELECT hook, COUNT(*) AS failed FROM $(wp db prefix)actionscheduler_actions WHERE status='failed' GROUP BY hook ORDER BY failed DESC LIMIT 15;"
```

- A few actions that are a minute or two overdue are normal.
- **One hook failing again and again:** that extension has a problem. Read its error in WooCommerce → Status → Scheduled Actions.
- **Many different hooks overdue, and growing:** WP-Cron isn't running, or the server can't keep up.

```bash
wp config get DISABLE_WP_CRON
wp cron event list --fields=hook,next_run_relative,recurrence
```

`DISABLE_WP_CRON` set to true is fine only if the host runs a real cron job. An error saying the constant isn't defined means the default: WP-Cron is on.

## Autoloaded options

```bash
wp db query "SELECT ROUND(SUM(LENGTH(option_value))/1024) AS autoload_kb FROM $(wp db prefix)options WHERE autoload IN ('yes','on','auto','auto-on');"
wp db query "SELECT option_name, ROUND(LENGTH(option_value)/1024) AS kb FROM $(wp db prefix)options WHERE autoload IN ('yes','on','auto','auto-on') ORDER BY LENGTH(option_value) DESC LIMIT 20;"
```

These load on every request, admin included. Site Health warns at about 800 KB. Trace each large option to its plugin before suggesting a change. Don't print the values: they can hold API keys.

## Sessions and table sizes

```bash
wp db query "SELECT COUNT(*) AS sessions, SUM(session_expiry < UNIX_TIMESTAMP()) AS expired FROM $(wp db prefix)woocommerce_sessions;"
wp db size --tables --human-readable
```

Many expired sessions usually means the daily cleanup job isn't running, so check cron first.

## Object cache

```bash
wp plugin list --status=dropin --fields=name,title
```

No `object-cache.php` means no persistent object cache. It can help the admin, but measure before and after.

## Heartbeat

In DevTools → Network, filter `admin-ajax.php` and leave the tab open for two minutes. Note how often `heartbeat` runs and how long it takes. Several open order tabs multiply it. Slowing Heartbeat down also slows autosave and the warning that another person is editing the same post.

## Background reading

https://usmanazhar.dev/insights/why-is-woocommerce-admin-slow-a-diagnostic-checklist/
