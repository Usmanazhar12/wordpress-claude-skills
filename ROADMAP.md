# Roadmap

## Done: v1.0.0

- Four skills: speed audit, WooCommerce admin audit, Elementor editor debug, launch check.
- Install as a Claude Code plugin, or copy single folders.
- Tests for frontmatter, safety rules and read-only command blocks.

## Next: v1.1.0

- [ ] `woo-email-debug`: order emails that don't arrive (settings, SMTP, SPF/DKIM/DMARC, scheduled actions).
- [ ] `wp-update-recovery`: a site that broke after a plugin update.
- [ ] Example reports in `examples/`, from a test site.

## Later

- [ ] `wp-technical-seo`: indexing, canonicals, sitemaps, redirects.
- [ ] Notes per host: which cache headers they send and where the settings are.

## Rules for every skill

1. **Read first.** No command block that changes a site. The tests check this.
2. **Same safety rules** in every skill, so each folder is safe to copy on its own.
3. **Evidence before advice.** Every fix names the measurement or error behind it.
4. **Says what it can't see.**
5. **No pre-approved commands.** The user's permission prompts stay on.
6. **Explained in [docs/SKILLS.md](docs/SKILLS.md).**
