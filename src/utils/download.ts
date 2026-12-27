import { EXTENSION_ICONS } from './extensionIcons';
import { CONTENT_JS, EXTENSION_FOLDER_NAME, MANIFEST_JSON } from './extensionSource';
import { createZipArchive } from './zip';

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadExtensionZip(): void {
  const bytes = createZipArchive([
    { path: `${EXTENSION_FOLDER_NAME}/manifest.json`, content: MANIFEST_JSON },
    { path: `${EXTENSION_FOLDER_NAME}/content.js`, content: CONTENT_JS },
    ...EXTENSION_ICONS.map((icon) => ({
      path: `${EXTENSION_FOLDER_NAME}/${icon.path}`,
      content: icon.bytes,
    })),
  ]);
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: 'application/zip' });
  triggerBlobDownload(blob, `${EXTENSION_FOLDER_NAME}.zip`);
}

export function downloadSingleFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  triggerBlobDownload(blob, filename);
}
