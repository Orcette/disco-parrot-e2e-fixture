import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('README ends with the production agents line', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  assert.equal(
    readme.replace(/\r?\n$/, '').split(/\r?\n/).at(-1),
    'Agents run in production (INI-117 AIP-1 live test).',
  );
});
