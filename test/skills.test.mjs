// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skills = readdirSync(join(root, 'skills'));
const read = (...p) => readFileSync(join(root, ...p), 'utf8').replace(/\r\n/g, '\n');
const safety = (s) => s.match(/## Safety rules\n\n(1\.[\s\S]*?\n6\. .*)/)?.[1];

// WP-CLI and SQL that change a site. A search-replace is allowed only with --dry-run.
const WRITES = [
  /wp (option|transient|post|user|plugin|theme|core|config|rewrite|cache|media) (update|delete|add|set|create|install|activate|deactivate|flush|patch)/,
  /wp cron event (run|delete|schedule)/,
  /wp db (optimize|repair|import|reset|drop|clean)/,
  /wp search-replace(?!.*--dry-run)/,
  /\b(UPDATE|DELETE FROM|INSERT INTO|DROP|TRUNCATE|ALTER)\b/,
];

for (const name of skills) {
  const md = read('skills', name, 'SKILL.md');
  const refs = readdirSync(join(root, 'skills', name, 'references'));

  test(`${name}: frontmatter`, () => {
    const fm = md.match(/^---\nname: (.+)\ndescription: (.+)\n---\n/);
    assert.ok(fm, 'needs name and description, one line each');
    assert.equal(fm[1], name);
    assert.ok(fm[2].length <= 1024, 'description is too long');
    assert.match(fm[2], /Use when/);
    assert.doesNotMatch(fm[2], /: /, 'an unquoted ": " breaks the YAML');
  });

  test(`${name}: same safety rules as every other skill`, () => {
    assert.ok(safety(md), 'safety rules missing');
    assert.equal(safety(md), safety(read('skills', skills[0], 'SKILL.md')));
  });

  test(`${name}: reference files exist and are used`, () => {
    for (const [, f] of md.matchAll(/`references\/([\w-]+\.md)`/g)) {
      assert.ok(existsSync(join(root, 'skills', name, 'references', f)), f);
    }
    for (const f of refs) assert.ok(md.includes(`references/${f}`), `${f} is never mentioned`);
  });

  test(`${name}: command blocks only read`, () => {
    const all = [md, ...refs.map((f) => read('skills', name, 'references', f))].join('\n');
    for (const [, block] of all.matchAll(/```bash\n([\s\S]*?)```/g)) {
      for (const line of block.split('\n')) {
        for (const w of WRITES) assert.doesNotMatch(line, w);
      }
    }
  });
}

test('README lists every skill', () => {
  const readme = read('README.md');
  for (const name of skills) assert.ok(readme.includes(name), name);
});
