import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('README contains the first lead-test line', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');

  assert.ok(readme.split(/\r?\n/).includes('Lead test line one (INI-117 AIP-1).'));
});
