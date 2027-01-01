import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const beacon = fs.readFileSync(path.join(root, 'public/obf-err-beacon.min.js'), 'utf8');

test('obf beacon is the zero-dependency production asset', () => {
  assert.equal(Buffer.byteLength(beacon), 1528);
  assert.match(beacon, /__obfErrBeaconLoaded/);
  assert.doesNotMatch(beacon, /sites\.wuxiaoyu\.net/i);
  assert.doesNotMatch(beacon, /(?:secret|api[_-]?key|ingest[_-]?key|Bearer)\s*[:=]/i);
});

test('global layout wires beacon to the public monitor endpoint', () => {
  const layout = fs.readFileSync(path.join(root, 'src/components/LocaleRootLayout.tsx'), 'utf8');
  assert.match(layout, /src="\/obf-err-beacon\.min\.js"/);
  assert.match(layout, /data-site="creatorfeecalc"/);
  assert.match(layout, /https:\/\/obf-matrix-error-monitor\.2971661388\.workers\.dev\/v1\/error/);
  assert.doesNotMatch(layout, /sites\.wuxiaoyu\.net/i);
});
