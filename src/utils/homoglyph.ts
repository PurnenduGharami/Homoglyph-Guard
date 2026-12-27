export type ScriptFamily = 'Cyrillic' | 'Greek' | 'Other';

export interface HomoglyphEntry {
  char: string;
  latin: string;
  codePoint: string;
  script: ScriptFamily;
  name: string;
  exampleSpoof: string;
}

export const HOMOGLYPH_CATALOG: HomoglyphEntry[] = [
  // Cyrillic Lowercase (13)
  { char: '\u0430', latin: 'a', codePoint: 'U+0430', script: 'Cyrillic', name: 'Cyrillic Small Letter A', exampleSpoof: 'p\u0430ypal.com' },
  { char: '\u0435', latin: 'e', codePoint: 'U+0435', script: 'Cyrillic', name: 'Cyrillic Small Letter Ie', exampleSpoof: 's\u0435curity-alert.com' },
  { char: '\u043e', latin: 'o', codePoint: 'U+043E', script: 'Cyrillic', name: 'Cyrillic Small Letter O', exampleSpoof: 'micr\u043esoft.com' },
  { char: '\u0440', latin: 'p', codePoint: 'U+0440', script: 'Cyrillic', name: 'Cyrillic Small Letter Er', exampleSpoof: 'a\u0440ple-id.com' },
  { char: '\u0441', latin: 'c', codePoint: 'U+0441', script: 'Cyrillic', name: 'Cyrillic Small Letter Es', exampleSpoof: '\u0441hase-verify.com' },
  { char: '\u0443', latin: 'y', codePoint: 'U+0443', script: 'Cyrillic', name: 'Cyrillic Small Letter U', exampleSpoof: 'pa\u0443ment-portal.net' },
  { char: '\u0445', latin: 'x', codePoint: 'U+0445', script: 'Cyrillic', name: 'Cyrillic Small Letter Ha', exampleSpoof: 'dropbo\u0445-share.com' },
  { char: '\u0456', latin: 'i', codePoint: 'U+0456', script: 'Cyrillic', name: 'Cyrillic Small Letter Byelorussian-Ukrainian I', exampleSpoof: 'log\u0456n-account.org' },
  { char: '\u0458', latin: 'j', codePoint: 'U+0458', script: 'Cyrillic', name: 'Cyrillic Small Letter Je', exampleSpoof: '\u0458pmorgan-desk.com' },
  { char: '\u0455', latin: 's', codePoint: 'U+0455', script: 'Cyrillic', name: 'Cyrillic Small Letter Dze', exampleSpoof: '\u0455tripe-billing.com' },
  { char: '\u0501', latin: 'd', codePoint: 'U+0501', script: 'Cyrillic', name: 'Cyrillic Small Letter Komi De', exampleSpoof: 'clou\u0501flare-dns.net' },
  { char: '\u051d', latin: 'w', codePoint: 'U+051D', script: 'Cyrillic', name: 'Cyrillic Small Letter We', exampleSpoof: '\u051debflow-admin.com' },
  { char: '\u04cf', latin: 'l', codePoint: 'U+04CF', script: 'Cyrillic', name: 'Cyrillic Small Letter Palochka', exampleSpoof: 'paypa\u04cf-support.com' },

  // Cyrillic Uppercase (14)
  { char: '\u0410', latin: 'A', codePoint: 'U+0410', script: 'Cyrillic', name: 'Cyrillic Capital Letter A', exampleSpoof: '\u0410mazon-Billing' },
  { char: '\u0412', latin: 'B', codePoint: 'U+0412', script: 'Cyrillic', name: 'Cyrillic Capital Letter Ve', exampleSpoof: '\u0412ankOfAmerica' },
  { char: '\u0415', latin: 'E', codePoint: 'U+0415', script: 'Cyrillic', name: 'Cyrillic Capital Letter Ie', exampleSpoof: '\u0415xpressPay' },
  { char: '\u041a', latin: 'K', codePoint: 'U+041A', script: 'Cyrillic', name: 'Cyrillic Capital Letter Ka', exampleSpoof: '\u041araken-Auth' },
  { char: '\u041c', latin: 'M', codePoint: 'U+041C', script: 'Cyrillic', name: 'Cyrillic Capital Letter Em', exampleSpoof: '\u041cicrosoft365' },
  { char: '\u041d', latin: 'H', codePoint: 'U+041D', script: 'Cyrillic', name: 'Cyrillic Capital Letter En', exampleSpoof: '\u041dSBC-Alert' },
  { char: '\u041e', latin: 'O', codePoint: 'U+041E', script: 'Cyrillic', name: 'Cyrillic Capital Letter O', exampleSpoof: '\u041ekta-SSO' },
  { char: '\u0420', latin: 'P', codePoint: 'U+0420', script: 'Cyrillic', name: 'Cyrillic Capital Letter Er', exampleSpoof: '\u0420ayPal' },
  { char: '\u0421', latin: 'C', codePoint: 'U+0421', script: 'Cyrillic', name: 'Cyrillic Capital Letter Es', exampleSpoof: '\u0421oinbase' },
  { char: '\u0422', latin: 'T', codePoint: 'U+0422', script: 'Cyrillic', name: 'Cyrillic Capital Letter Te', exampleSpoof: '\u0422esla-Account' },
  { char: '\u0425', latin: 'X', codePoint: 'U+0425', script: 'Cyrillic', name: 'Cyrillic Capital Letter Ha', exampleSpoof: '\u0425ero-Invoice' },
  { char: '\u0406', latin: 'I', codePoint: 'U+0406', script: 'Cyrillic', name: 'Cyrillic Capital Letter Byelorussian-Ukrainian I', exampleSpoof: '\u0406ntuit-Tax' },
  { char: '\u0408', latin: 'J', codePoint: 'U+0408', script: 'Cyrillic', name: 'Cyrillic Capital Letter Je', exampleSpoof: '\u0408ira-Login' },
  { char: '\u0405', latin: 'S', codePoint: 'U+0405', script: 'Cyrillic', name: 'Cyrillic Capital Letter Dze', exampleSpoof: '\u0405lack-Invite' },

  // Greek Lowercase (10)
  { char: '\u03b1', latin: 'a', codePoint: 'U+03B1', script: 'Greek', name: 'Greek Small Letter Alpha', exampleSpoof: 'g\u03b1me-store.com' },
  { char: '\u03b5', latin: 'e', codePoint: 'U+03B5', script: 'Greek', name: 'Greek Small Letter Epsilon', exampleSpoof: 'n\u03b5tflix-renew.com' },
  { char: '\u03b9', latin: 'i', codePoint: 'U+03B9', script: 'Greek', name: 'Greek Small Letter Iota', exampleSpoof: 'gma\u03b9l-verify.com' },
  { char: '\u03ba', latin: 'k', codePoint: 'U+03BA', script: 'Greek', name: 'Greek Small Letter Kappa', exampleSpoof: 'ban\u03ba-secure.net' },
  { char: '\u03bd', latin: 'v', codePoint: 'U+03BD', script: 'Greek', name: 'Greek Small Letter Nu', exampleSpoof: '\u03bderify-card.com' },
  { char: '\u03bf', latin: 'o', codePoint: 'U+03BF', script: 'Greek', name: 'Greek Small Letter Omicron', exampleSpoof: 'g\u03bfogle-docs.com' },
  { char: '\u03c1', latin: 'p', codePoint: 'U+03C1', script: 'Greek', name: 'Greek Small Letter Rho', exampleSpoof: 'su\u03c1port-desk.io' },
  { char: '\u03c4', latin: 't', codePoint: 'U+03C4', script: 'Greek', name: 'Greek Small Letter Tau', exampleSpoof: 's\u03c4ripe-payout.com' },
  { char: '\u03c5', latin: 'u', codePoint: 'U+03C5', script: 'Greek', name: 'Greek Small Letter Upsilon', exampleSpoof: 'sec\u03c5re-vault.com' },
  { char: '\u03c7', latin: 'x', codePoint: 'U+03C7', script: 'Greek', name: 'Greek Small Letter Chi', exampleSpoof: 'ame\u03c7-rewards.com' },

  // Greek Uppercase (14)
  { char: '\u0391', latin: 'A', codePoint: 'U+0391', script: 'Greek', name: 'Greek Capital Letter Alpha', exampleSpoof: '\u0391dobe-Sign' },
  { char: '\u0392', latin: 'B', codePoint: 'U+0392', script: 'Greek', name: 'Greek Capital Letter Beta', exampleSpoof: '\u0392inance-Auth' },
  { char: '\u0395', latin: 'E', codePoint: 'U+0395', script: 'Greek', name: 'Greek Capital Letter Epsilon', exampleSpoof: '\u0395Bay-Dispute' },
  { char: '\u0396', latin: 'Z', codePoint: 'U+0396', script: 'Greek', name: 'Greek Capital Letter Zeta', exampleSpoof: '\u0396oom-Meeting' },
  { char: '\u0397', latin: 'H', codePoint: 'U+0397', script: 'Greek', name: 'Greek Capital Letter Eta', exampleSpoof: '\u0397elpDesk' },
  { char: '\u0399', latin: 'I', codePoint: 'U+0399', script: 'Greek', name: 'Greek Capital Letter Iota', exampleSpoof: '\u0399Cloud-Lock' },
  { char: '\u039a', latin: 'K', codePoint: 'U+039A', script: 'Greek', name: 'Greek Capital Letter Kappa', exampleSpoof: '\u039alarna-Pay' },
  { char: '\u039c', latin: 'M', codePoint: 'U+039C', script: 'Greek', name: 'Greek Capital Letter Mu', exampleSpoof: '\u039ceta-Security' },
  { char: '\u039d', latin: 'N', codePoint: 'U+039D', script: 'Greek', name: 'Greek Capital Letter Nu', exampleSpoof: '\u039dotion-Share' },
  { char: '\u039f', latin: 'O', codePoint: 'U+039F', script: 'Greek', name: 'Greek Capital Letter Omicron', exampleSpoof: '\u039fnedrive-Sync' },
  { char: '\u03a1', latin: 'P', codePoint: 'U+03A1', script: 'Greek', name: 'Greek Capital Letter Rho', exampleSpoof: '\u03a1roton-Mail' },
  { char: '\u03a4', latin: 'T', codePoint: 'U+03A4', script: 'Greek', name: 'Greek Capital Letter Tau', exampleSpoof: '\u03a4rello-Board' },
  { char: '\u03a5', latin: 'Y', codePoint: 'U+03A5', script: 'Greek', name: 'Greek Capital Letter Upsilon', exampleSpoof: '\u03a5ahoo-Alert' },
  { char: '\u03a7', latin: 'X', codePoint: 'U+03A7', script: 'Greek', name: 'Greek Capital Letter Chi', exampleSpoof: '\u03a7box-Billing' },

  // Latin Extended & Letterlike Symbols (3)
  { char: '\u0131', latin: 'i', codePoint: 'U+0131', script: 'Other', name: 'Latin Small Letter Dotless I', exampleSpoof: 'l\u0131nkedin-mail.com' },
  { char: '\u0261', latin: 'g', codePoint: 'U+0261', script: 'Other', name: 'Latin Small Letter Script G', exampleSpoof: '\u0261ithub-token.com' },
  { char: '\u2113', latin: 'l', codePoint: 'U+2113', script: 'Other', name: 'Script Small L', exampleSpoof: 'app\u2113e-verify.com' },
];

export const HOMOGLYPH_MAP: Record<string, string> = Object.fromEntries(
  HOMOGLYPH_CATALOG.map((entry) => [entry.char, entry.latin])
);

export const HOMOGLYPH_BY_CHAR: Record<string, HomoglyphEntry> = Object.fromEntries(
  HOMOGLYPH_CATALOG.map((entry) => [entry.char, entry])
);

const FAKE_RE = new RegExp('[' + Object.keys(HOMOGLYPH_MAP).join('') + ']');
const LATIN_RE = /[A-Za-z]/;

export function decodeWord(word: string): string {
  return [...word].map((c) => HOMOGLYPH_MAP[c] || c).join('');
}

export function isSuspiciousToken(token: string): boolean {
  return FAKE_RE.test(token) && LATIN_RE.test(token);
}

export interface SuspiciousCharDetail {
  index: number;
  char: string;
  latin: string;
  codePoint: string;
  script: ScriptFamily;
  name: string;
}

export function extractSuspiciousChars(token: string): SuspiciousCharDetail[] {
  const details: SuspiciousCharDetail[] = [];
  const chars = [...token];
  chars.forEach((ch, index) => {
    const entry = HOMOGLYPH_BY_CHAR[ch];
    if (entry) {
      details.push({
        index,
        char: ch,
        latin: entry.latin,
        codePoint: entry.codePoint,
        script: entry.script,
        name: entry.name,
      });
    }
  });
  return details;
}

export interface TextSegment {
  id: string;
  text: string;
  suspicious: boolean;
  decoded?: string;
  findingId?: string;
}

export interface SandboxLinkInput {
  id: string;
  label: string;
  href: string;
}

export interface AnalyzedLink extends SandboxLinkInput {
  isPunycode: boolean;
  hostname: string | null;
  findingId?: string;
  labelSegments: TextSegment[];
}

export interface Finding {
  id: string;
  kind: 'homoglyph' | 'punycode';
  raw: string;
  decoded: string;
  source: 'body' | 'link' | 'dynamic';
  hostname?: string;
  chars: SuspiciousCharDetail[];
  tooltip: string;
}

export interface ScanResult {
  bodySegments: TextSegment[];
  links: AnalyzedLink[];
  dynamicMessages: Array<{
    id: string;
    sender: string;
    timestamp: string;
    segments: TextSegment[];
  }>;
  findings: Finding[];
  totalCount: number;
}

export interface DynamicMessageInput {
  id: string;
  sender: string;
  timestamp: string;
  text: string;
}

export function scanTextSegments(
  text: string,
  source: 'body' | 'link' | 'dynamic',
  idPrefix: string,
  findings: Finding[]
): TextSegment[] {
  if (!text) return [];
  const parts = text.split(/(\s+)/);
  return parts.map((part, idx) => {
    if (isSuspiciousToken(part)) {
      const decoded = decodeWord(part);
      const findingId = `${idPrefix}-f-${findings.length + 1}`;
      findings.push({
        id: findingId,
        kind: 'homoglyph',
        raw: part,
        decoded,
        source,
        chars: extractSuspiciousChars(part),
        tooltip: `Suspicious lookalike chars! Looks like: "${decoded}"`,
      });
      return {
        id: `${idPrefix}-seg-${idx}`,
        text: part,
        suspicious: true,
        decoded,
        findingId,
      };
    }
    return {
      id: `${idPrefix}-seg-${idx}`,
      text: part,
      suspicious: false,
    };
  });
}

export function parsePunycodeHost(href: string): { isPunycode: boolean; hostname: string | null } {
  const trimmed = href.trim();
  if (!trimmed) return { isPunycode: false, hostname: null };
  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const host = new URL(normalized).hostname;
    return {
      isPunycode: /(^|\.)xn--/i.test(host),
      hostname: host,
    };
  } catch {
    return { isPunycode: false, hostname: null };
  }
}

export function scanDocument(
  bodyText: string,
  links: SandboxLinkInput[],
  dynamicMessages: DynamicMessageInput[] = []
): ScanResult {
  const findings: Finding[] = [];
  const bodySegments = scanTextSegments(bodyText, 'body', 'body', findings);

  const analyzedLinks: AnalyzedLink[] = links.map((link, idx) => {
    const { isPunycode, hostname } = parsePunycodeHost(link.href);
    let findingId: string | undefined;
    if (isPunycode && hostname) {
      findingId = `link-puny-${findings.length + 1}`;
      findings.push({
        id: findingId,
        kind: 'punycode',
        raw: link.href,
        decoded: hostname,
        source: 'link',
        hostname,
        chars: [],
        tooltip: `Warning: Punycode lookalike domain (${hostname})`,
      });
    }
    const labelSegments = scanTextSegments(link.label, 'link', `link-${idx}`, findings);
    return {
      ...link,
      isPunycode,
      hostname,
      findingId,
      labelSegments,
    };
  });

  const scannedDynamic = dynamicMessages.map((msg, idx) => ({
    id: msg.id,
    sender: msg.sender,
    timestamp: msg.timestamp,
    segments: scanTextSegments(msg.text, 'dynamic', `dyn-${idx}`, findings),
  }));

  return {
    bodySegments,
    links: analyzedLinks,
    dynamicMessages: scannedDynamic,
    findings,
    totalCount: findings.length,
  };
}

export interface ScanPreset {
  id: string;
  label: string;
  summary: string;
  bodyText: string;
  links: SandboxLinkInput[];
}

export const SCAN_PRESETS: ScanPreset[] = [
  {
    id: 'paypal-phish',
    label: 'Account Phishing',
    summary: 'Mixed Cyrillic spoof (p\u0430ypal.com) + Punycode apple.com link',
    bodyText:
      'Urgent notice from Billing Security: Your p\u0430ypal.com payout method requires verification within 24 hours. Please confirm your \u0410mazon-Billing profile and sign in to micr\u043esoft.com to prevent interruption.',
    links: [
      {
        id: 'l-1',
        label: 'Verify Apple ID Account',
        href: 'https://xn--80ak6aa92e.com/signin',
      },
      {
        id: 'l-2',
        label: 'Open Official Help Center',
        href: 'https://www.paypal.com/help',
      },
    ],
  },
  {
    id: 'greek-invoice',
    label: 'Greek Spoof Invoice',
    summary: 'Greek omicron, alpha, and tau mixed inside vendor domains',
    bodyText:
      'Invoice #4819 is ready for approval. Review the shared document on g\u03bfogle-docs.com or release funds via s\u03c4ripe-payout.com before Friday 17:00 UTC.',
    links: [
      {
        id: 'l-3',
        label: 'Download Invoice PDF',
        href: 'https://xn--pypal-4ve.com/invoice/4819',
      },
    ],
  },
  {
    id: 'pure-cyrillic',
    label: 'Pure Cyrillic (Safe)',
    summary: 'Legitimate non-Latin text is never falsely flagged without mixed Latin letters',
    bodyText:
      'Legitimate multilingual messages like "\u041f\u0440\u0438\u0432\u0435\u0442, \u043a\u0430\u043a \u0434\u0435\u043b\u0430?" or "\u039a\u03b1\u03bb\u03b7\u03bc\u03ad\u03c1\u03b1" contain zero mixed Latin characters, so Homoglyph Guard leaves them completely untouched.',
    links: [
      {
        id: 'l-4',
        label: 'Visit Unicode Technical Report #39',
        href: 'https://unicode.org/reports/tr39/',
      },
    ],
  },
  {
    id: 'clean-email',
    label: 'Clean Message',
    summary: 'Standard ASCII email and normal HTTPS links with zero alerts',
    bodyText:
      'Hi team, our Q4 security audit is complete. All production domains including paypal.com, microsoft.com, and github.com passed DNS and certificate verification.',
    links: [
      {
        id: 'l-5',
        label: 'View Audit Summary',
        href: 'https://github.com/security',
      },
    ],
  },
];

export const DYNAMIC_INJECTION_SAMPLES: Array<{ sender: string; text: string }> = [
  {
    sender: 'IT Support (Chat)',
    text: 'Hey, please reset your SSO token right now at \u041ekta-SSO or log\u0456n-account.org before your session expires.',
  },
  {
    sender: 'Vendor Desk (Gmail)',
    text: 'Updated wire transfer details uploaded to dropbo\u0445-share.com and g\u03bfogle-docs.com.',
  },
  {
    sender: 'Payroll Bot (Slack)',
    text: 'Direct deposit confirmation failed on \u0455tripe-billing.com. Confirm your card at \u03bderify-card.com.',
  },
];
