# Read-only WP-CLI commands

Run from the WordPress folder. Every command here only reads. `wp` still loads the site's plugins, so use staging when there is one.

```bash
wp core version
wp eval 'echo PHP_VERSION;'
wp plugin list --status=active --fields=name,version,update
wp theme list --status=active --fields=name,version
wp plugin list --status=dropin --fields=name,title
wp cron event list --fields=hook,next_run_relative,recurrence
```

`object-cache.php` in the drop-in list means a persistent object cache is installed. `advanced-cache.php` means a page cache plugin is installed. The PHP version on the command line can differ from the one that serves the website.

**Autoloaded options**, total size:

```bash
wp db query "SELECT ROUND(SUM(LENGTH(option_value))/1024) AS autoload_kb, COUNT(*) AS options_count FROM $(wp db prefix)options WHERE autoload IN ('yes','on','auto','auto-on');"
```

The twenty largest (names and sizes only, never values):

```bash
wp db query "SELECT option_name, ROUND(LENGTH(option_value)/1024) AS kb FROM $(wp db prefix)options WHERE autoload IN ('yes','on','auto','auto-on') ORDER BY LENGTH(option_value) DESC LIMIT 20;"
```

Site Health warns at about 800 KB. Never switch off autoload for an option until you know which plugin owns it.

**Table sizes:**

```bash
wp db size --tables --human-readable
```

## Never part of the audit

These change the site: `wp search-replace`, `wp option update`, `wp transient delete`, `wp cache flush`, `wp plugin update`, `wp plugin deactivate`, `wp db optimize`, `wp cron event run`.
