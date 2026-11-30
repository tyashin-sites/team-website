import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Statements the records do not support (tyashin-platform#116). They must not come back
// until the record changes: CERT-In acknowledgement, a signed intra-group agreement,
// a DMCA agent filing, a Content Authenticity Initiative application.
const UNSUPPORTED = [
  'registered with CERT-In',
  'under a written intra-group agreement',
  'are covered by standard contractual clauses',
  'Content Authenticity Initiative',
  'is under way',
  'designated agent registration',
  'now runs as its own product',
  'taught by the people',
];

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

test('site source carries none of the unsupported statements', () => {
  for (const file of files('src')) {
    const text = readFileSync(file, 'utf8').toLowerCase();
    for (const phrase of UNSUPPORTED) {
      assert.ok(!text.includes(phrase.toLowerCase()), `${file} contains "${phrase}"`);
    }
  }
});
