import { EXTENSION_ICONS, TOTAL_ICON_BYTES } from './extensionIcons';

export const EXTENSION_FOLDER_NAME = 'homoglyph-guard';

export const MANIFEST_JSON = `{
  "manifest_version": 3,
  "name": "Homoglyph Guard",
  "version": "1.0.0",
  "description": "Highlights sneaky lookalike characters and Punycode domains.",
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"],
      "run_at": "document_idle",
      "all_frames": true
    }
  ]
}
`;

export const CONTENT_JS = `(() => {
  if (!document.body) return;

  const MAP = {
    "\\u0430": "a", "\\u0435": "e", "\\u043e": "o", "\\u0440": "p", "\\u0441": "c",
    "\\u0443": "y", "\\u0445": "x", "\\u0456": "i", "\\u0458": "j", "\\u0455": "s",
    "\\u0501": "d", "\\u051d": "w", "\\u04cf": "l",
    "\\u0410": "A", "\\u0412": "B", "\\u0415": "E", "\\u041a": "K", "\\u041c": "M",
    "\\u041d": "H", "\\u041e": "O", "\\u0420": "P", "\\u0421": "C", "\\u0422": "T",
    "\\u0425": "X", "\\u0406": "I", "\\u0408": "J", "\\u0405": "S",
    "\\u03b1": "a", "\\u03b5": "e", "\\u03b9": "i", "\\u03ba": "k", "\\u03bd": "v",
    "\\u03bf": "o", "\\u03c1": "p", "\\u03c4": "t", "\\u03c5": "u", "\\u03c7": "x",
    "\\u0391": "A", "\\u0392": "B", "\\u0395": "E", "\\u0396": "Z", "\\u0397": "H",
    "\\u0399": "I", "\\u039a": "K", "\\u039c": "M", "\\u039d": "N", "\\u039f": "O",
    "\\u03a1": "P", "\\u03a4": "T", "\\u03a5": "Y", "\\u03a7": "X",
    "\\u0131": "i", "\\u0261": "g", "\\u2113": "l"
  };

  const FAKE_RE = new RegExp("[" + Object.keys(MAP).join("") + "]");
  const LATIN_RE = /[A-Za-z]/;
  const PUNY_RE = /(^|\\.)xn--/i;
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SELECT", "OPTION", "SVG", "TITLE"]);
  let count = 0;
  let pageIsPunycode = false;

  function showBanner() {
    let el = document.getElementById("hg-alert-banner");
    if (!el) {
      el = document.createElement("button");
      el.type = "button";
      el.id = "hg-alert-banner";
      el.setAttribute("role", "alert");
      el.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:2147483647;background:#d32f2f;color:#fff;padding:10px 14px;border-radius:8px;font:600 13px/1.4 system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.3);cursor:pointer;border:0;margin:0;box-sizing:border-box;";
      el.title = "Click to dismiss";
      el.onclick = () => el.remove();
      document.documentElement.appendChild(el);
    }
    el.textContent = pageIsPunycode
      ? \`Warning: Punycode domain (\${location.hostname}) · \${count} suspicious item(s) found\`
      : \`Warning: \${count} suspicious lookalike item(s) found\`;
  }

  function decode(word) {
    return [...word].map(c => MAP[c] || c).join("");
  }

  function scanText(node) {
    const p = node.parentElement;
    if (!p || SKIP.has(p.tagName.toUpperCase()) || p.isContentEditable || p.closest("[data-hg-mark], #hg-alert-banner, svg, select, textarea, script, style, noscript")) return;

    const text = node.nodeValue;
    if (!text || !FAKE_RE.test(text) || !LATIN_RE.test(text)) return;

    const parts = text.split(/(\\s+)/);
    let changed = false;
    const frag = document.createDocumentFragment();

    for (const part of parts) {
      if (FAKE_RE.test(part) && LATIN_RE.test(part)) {
        const mark = document.createElement("mark");
        mark.dataset.hgMark = "1";
        mark.style.cssText = "background:#ffebee;color:#b71c1c;border-bottom:2px dashed #d32f2f;padding:0 2px;border-radius:2px;";
        mark.title = \`Suspicious lookalike chars! Looks like: "\${decode(part)}"\`;
        mark.textContent = part;
        frag.appendChild(mark);
        changed = true;
        count++;
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    }

    if (changed) {
      node.replaceWith(frag);
      showBanner();
    }
  }

  function scanLink(a) {
    try {
      const host = new URL(a.href).hostname;
      if (!PUNY_RE.test(host) || a.dataset.hgLink === host) return;
      const wasFlagged = Boolean(a.dataset.hgLink);
      a.dataset.hgLink = host;
      a.style.outline = "2px dashed #d32f2f";
      a.style.backgroundColor = "#ffebee";
      a.style.color = "#b71c1c";
      a.title = \`Warning: Punycode lookalike domain (\${host})\`;
      if (!wasFlagged) count++;
      showBanner();
    } catch {}
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) return scanText(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const tag = root.tagName.toUpperCase();
    if (SKIP.has(tag) || root.isContentEditable || root.id === "hg-alert-banner" || root.dataset?.hgMark) return;

    if (tag === "A") scanLink(root);
    root.querySelectorAll("a[href]").forEach(scanLink);

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(scanText);
  }

  if (PUNY_RE.test(location.hostname)) {
    pageIsPunycode = true;
    count++;
    showBanner();
  }

  scan(document.body);

  new MutationObserver(mutations => {
    for (const m of mutations) {
      if (m.type === "attributes" && m.target instanceof HTMLAnchorElement) {
        scanLink(m.target);
        continue;
      }
      for (const node of m.addedNodes) scan(node);
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
})();
`;

export interface ExtensionFileSpec {
  id: 'manifest' | 'content';
  filename: string;
  language: 'json' | 'javascript';
  purpose: string;
  content: string;
  byteSize: number;
}

export function getUtf8ByteSize(text: string): number {
  return new TextEncoder().encode(text).length;
}

export const EXTENSION_FILES: ExtensionFileSpec[] = [
  {
    id: 'manifest',
    filename: 'manifest.json',
    language: 'json',
    purpose: 'Manifest V3 definition registering the icons and content script across all URLs and frames with zero extra permissions.',
    content: MANIFEST_JSON,
    byteSize: getUtf8ByteSize(MANIFEST_JSON),
  },
  {
    id: 'content',
    filename: 'content.js',
    language: 'javascript',
    purpose: 'DOM TreeWalker, 54-character confusable map, label-boundary Punycode detector for links and current host, accessible alert button, and MutationObserver.',
    content: CONTENT_JS,
    byteSize: getUtf8ByteSize(CONTENT_JS),
  },
];

export const TOTAL_SOURCE_BYTES = EXTENSION_FILES.reduce((sum, f) => sum + f.byteSize, 0);
export const TOTAL_EXTENSION_BYTES = TOTAL_SOURCE_BYTES + TOTAL_ICON_BYTES;
export const TOTAL_EXTENSION_FILE_COUNT = EXTENSION_FILES.length + EXTENSION_ICONS.length;
