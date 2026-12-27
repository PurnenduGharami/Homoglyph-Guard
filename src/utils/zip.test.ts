import test from 'node:test';
import assert from 'node:assert/strict';
import { crc32, createZipArchive } from './zip';
import { EXTENSION_FOLDER_NAME, MANIFEST_JSON, CONTENT_JS } from './extensionSource';
import { EXTENSION_ICONS } from './extensionIcons';

test('crc32 matches standard IEEE 802.3 test vector "123456789"', () => {
  const bytes = new TextEncoder().encode('123456789');
  assert.equal(crc32(bytes), 0xcbf43926);
});

test('createZipArchive creates valid PKZIP signatures and embeds extension source files and PNG icons', () => {
  const archive = createZipArchive([
    { path: `${EXTENSION_FOLDER_NAME}/manifest.json`, content: MANIFEST_JSON },
    { path: `${EXTENSION_FOLDER_NAME}/content.js`, content: CONTENT_JS },
    ...EXTENSION_ICONS.map((icon) => ({
      path: `${EXTENSION_FOLDER_NAME}/${icon.path}`,
      content: icon.bytes,
    })),
  ]);

  const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength);
  // Starts with Local File Header signature PK\x03\x04
  assert.equal(view.getUint32(0, true), 0x04034b50);
  // Ends with End of Central Directory signature PK\x05\x06 at length - 22
  assert.equal(view.getUint32(archive.length - 22, true), 0x06054b50);
  // Entry count in EOCD = 5 (manifest.json, content.js, 3 PNG icons)
  assert.equal(view.getUint16(archive.length - 12, true), 5);

  // Contains all 5 file paths
  const rawText = new TextDecoder('latin1').decode(archive);
  assert.ok(rawText.includes('homoglyph-guard/manifest.json'));
  assert.ok(rawText.includes('homoglyph-guard/content.js'));
  assert.ok(rawText.includes('homoglyph-guard/icons/icon16.png'));
  assert.ok(rawText.includes('homoglyph-guard/icons/icon48.png'));
  assert.ok(rawText.includes('homoglyph-guard/icons/icon128.png'));
  assert.ok(rawText.includes('"manifest_version": 3'));
});
