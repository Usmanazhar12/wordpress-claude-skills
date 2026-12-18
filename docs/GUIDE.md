# Step-by-step guide

From nothing installed to your first WordPress audit.

## Step 1: Install Claude Code

Follow the [official setup page](https://code.claude.com/docs/en/setup). You need a Claude account that includes Claude Code.

## Step 2: Install the skills

**Option A: as a plugin (recommended).** In Claude Code, run these one after the other:

```
/plugin marketplace add Usmanazhar12/wordpress-claude-skills
```

```
/plugin install wordpress-audit-skills@usmanazhar-wordpress
```

Start a new session if the skills don't show up right away.

**Option B: copy the folders.** Good if you want only one skill, or want to edit them.

```bash
git clone https://github.com/Usmanazhar12/wordpress-claude-skills.git
mkdir -p ~/.claude/skills
cp -r wordpress-claude-skills/skills/wp-speed-audit ~/.claude/skills/
```

`~/.claude/skills/` makes a skill available in every project. To share it with a team, put it in the project's `.claude/skills/` folder instead.

Use one option, not both, or you'll have every skill twice.

## Step 3: Run your first audit

Start with a public site. No login is needed:

> Run a launch check on https://example.com. It's live already, and it isn't a shop.

Claude asks for permission before it runs a command. Read the command, then allow it.

More examples:

> Why is https://example.com slow on mobile? I only have public access.

> Our WooCommerce Orders list takes 8 seconds. WP-CLI works in this folder, and this is staging.

> Elementor hangs on the grey loading screen on every page since yesterday's update.

The more you say up front (live or staging, what changed, what access you have), the fewer questions you get.

## Step 4: Give Claude more access, safely

| Access | What it adds | How |
|---|---|---|
| Public URL | Speed, headers, launch checks | Nothing to do |
| Your eyes | Console errors, screen timings, settings | Paste what Claude asks for, without private data |
| Staging with WP-CLI | Database sizes, scheduled actions, plugin versions | Open Claude Code in the staging site's WordPress folder |
| Live site with WP-CLI | Real numbers | Only if staging can't show the problem. Read every command |

Don't paste passwords, API keys or customer details into the chat.

## Step 5: Read the report

- **Cause:** one sentence. Look for the number or error that proves it.
- **Fixes:** in order. Do the first one, measure, then decide on the next.
- **Not checked:** what Claude couldn't see. Don't treat it as fine.

If the cause is marked "likely" or "a guess to test", do the test before you buy a plugin or a bigger hosting plan.

## Step 6: Let Claude fix something

1. Take a backup and work on staging.
2. Ask for one fix: "Do the first fix on staging, then measure again."
3. Check the menu, forms, add to cart and checkout.
4. Repeat the change on the live site at a quiet time.

## Step 7: Update or remove

```
/plugin marketplace update usmanazhar-wordpress
```

```
/plugin uninstall wordpress-audit-skills@usmanazhar-wordpress
```

If you copied folders, delete them from `~/.claude/skills/`. Nothing is left on your website, because nothing was installed there.

## Problems

| Problem | Try |
|---|---|
| Claude doesn't use the skill | Name it: "Use the wp-speed-audit skill on…" |
| PageSpeed returns a quota error | Run the page at [pagespeed.web.dev](https://pagespeed.web.dev/) and paste the numbers |
| `wp: command not found` | WP-CLI isn't installed there. Use the public and on-screen checks |
| `npx` fails in the launch check | Install Node.js 18 or newer, or let Claude use the manual commands |
