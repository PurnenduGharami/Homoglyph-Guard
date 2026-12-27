import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  HOMOGLYPH_CATALOG,
  HOMOGLYPH_MAP,
  decodeWord,
  isSuspiciousToken,
  parsePunycodeHost,
  scanDocument,
  extractSuspiciousChars,
} from './homoglyph';
import {
  CONTENT_JS,
  EXTENSION_FILES,
  MANIFEST_JSON,
  TOTAL_EXTENSION_BYTES,
  TOTAL_EXTENSION_FILE_COUNT,
} from './extensionSource';
import { EXTENSION_ICONS } from './extensionIcons';

test('catalog contains all 54 unique lookalike characters matching content.js MAP verbatim', () => {
  const match = CONTENT_JS.match(/const MAP = (\{[\s\S]*?\});/);
  assert.ok(match, 'MAP block should exist in CONTENT_JS');
  const parsedMap = JSON.parse(match[1]) as Record<string, string>;
  assert.equal(Object.keys(parsedMap).length, 54);
  assert.equal(HOMOGLYPH_CATALOG.length, 54);
  assert.deepEqual(HOMOGLYPH_MAP, parsedMap);
});

test('decodeWord resolves Cyrillic and Greek homoglyphs to Latin targets', () => {
  assert.equal(decodeWord('p\u0430ypal.com'), 'paypal.com');
  assert.equal(decodeWord('g\u03bfogle-docs.com'), 'google-docs.com');
  assert.equal(decodeWord('app\u2113e.com'), 'apple.com');
});

test('isSuspiciousToken flags mixed-script words and ignores pure Cyrillic/Greek/ASCII', () => {
  assert.equal(isSuspiciousToken('p\u0430ypal.com'), true);
  assert.equal(isSuspiciousToken('\u0410mazon'), true);
  assert.equal(isSuspiciousToken('paypal.com'), false);
  // Pure Cyrillic should NOT be flagged (no Latin letters)
  assert.equal(isSuspiciousToken('\u041f\u0440\u0438\u0432\u0435\u0442'), false);
  // Pure Greek should NOT be flagged
  assert.equal(isSuspiciousToken('\u03b1\u03b5\u03bf'), false);
});

test('extractSuspiciousChars reports accurate index, codepoint, and script', () => {
  const details = extractSuspiciousChars('p\u0430ypal.com');
  assert.equal(details.length, 1);
  assert.equal(details[0].index, 1);
  assert.equal(details[0].codePoint, 'U+0430');
  assert.equal(details[0].latin, 'a');
  assert.equal(details[0].script, 'Cyrillic');
});

test('parsePunycodeHost detects xn-- label boundaries safely without throwing on malformed input', () => {
  const flagged = parsePunycodeHost('https://xn--80ak6aa92e.com/login');
  assert.equal(flagged.isPunycode, true);
  assert.equal(flagged.hostname, 'xn--80ak6aa92e.com');

  const subdomain = parsePunycodeHost('https://sub.xn--pypal-4ve.com');
  assert.equal(subdomain.isPunycode, true);
  assert.equal(subdomain.hostname, 'sub.xn--pypal-4ve.com');

  const midLabel = parsePunycodeHost('https://myxn--demo.com');
  assert.equal(midLabel.isPunycode, false);
  assert.equal(midLabel.hostname, 'myxn--demo.com');

  const safe = parsePunycodeHost('https://www.paypal.com/signin');
  assert.equal(safe.isPunycode, false);
  assert.equal(safe.hostname, 'www.paypal.com');

  const invalid = parsePunycodeHost('http://[::1');
  assert.equal(invalid.isPunycode, false);
  assert.equal(invalid.hostname, null);
});

test('scanDocument aggregates text, link Punycode, and dynamic message threats', () => {
  const result = scanDocument(
    'Verify p\u0430ypal.com immediately.',
    [
      { id: '1', label: 'Sign in', href: 'https://xn--80ak6aa92e.com' },
      { id: '2', label: 'Help', href: 'https://example.com' },
    ],
    [{ id: 'd1', sender: 'Support', timestamp: 'Just now', text: 'Open g\u03bfogle.com' }]
  );

  assert.equal(result.totalCount, 3);
  assert.equal(result.findings[0].kind, 'homoglyph');
  assert.equal(result.findings[0].decoded, 'paypal.com');
  assert.equal(result.findings[1].kind, 'punycode');
  assert.equal(result.findings[1].hostname, 'xn--80ak6aa92e.com');
  assert.equal(result.findings[2].source, 'dynamic');
  assert.equal(result.findings[2].decoded, 'google.com');
});

test('manifest.json defines valid MV3 metadata, icons, and all_frames content script', () => {
  const manifest = JSON.parse(MANIFEST_JSON) as {
    manifest_version: number;
    version: string;
    icons: Record<string, string>;
    content_scripts: Array<{ matches: string[]; js: string[]; all_frames?: boolean }>;
  };
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.version, '1.0.0');
  assert.equal(manifest.icons['16'], 'icons/icon16.png');
  assert.equal(manifest.icons['48'], 'icons/icon48.png');
  assert.equal(manifest.icons['128'], 'icons/icon128.png');
  assert.equal(manifest.content_scripts[0].all_frames, true);
  assert.deepEqual(manifest.content_scripts[0].js, ['content.js']);
});

test('unpacked extension/ directory on disk matches extensionSource and extensionIcons byte-for-byte', () => {
  const extDir = path.resolve(process.cwd(), 'extension');
  const diskManifest = fs.readFileSync(path.join(extDir, 'manifest.json'), 'utf8');
  const diskContent = fs.readFileSync(path.join(extDir, 'content.js'), 'utf8');

  assert.equal(diskManifest, MANIFEST_JSON);
  assert.equal(diskContent, CONTENT_JS);

  const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (const icon of EXTENSION_ICONS) {
    const diskBytes = new Uint8Array(fs.readFileSync(path.join(extDir, icon.path)));
    assert.deepEqual(diskBytes, icon.bytes);
    assert.deepEqual(Array.from(diskBytes.subarray(0, 8)), PNG_MAGIC);
  }
});

test('extension bundle files match lightweight MV3 specification', () => {
  assert.equal(EXTENSION_FILES.length, 2);
  assert.equal(EXTENSION_ICONS.length, 3);
  assert.equal(TOTAL_EXTENSION_FILE_COUNT, 5);
  assert.ok(TOTAL_EXTENSION_BYTES > 3000 && TOTAL_EXTENSION_BYTES < 25000);
});
