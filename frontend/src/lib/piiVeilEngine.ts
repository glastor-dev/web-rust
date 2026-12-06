export interface RedactionEntry {
  token: string;
  category: string;
  original: string;
}

const RULES: Array<{ category: string; regex: RegExp }> = [
  {
    category: 'API_KEY',
    regex:
      /\b(?:sk[-_](?:live|test|demo|proj)[-_][A-Za-z0-9_-]{10,}|glst_(?:live|test)_[A-Za-z0-9]{12,})\b/g,
  },
  {
    category: 'IBAN',
    regex: /\b[A-Z]{2}\d{2}(?:[\s-]?\d{4}){4,5}\b/g,
  },
  {
    category: 'CARD',
    regex: /\b(?:\d{4}[\s-]){3}\d{4}\b/g,
  },
  {
    category: 'EMAIL',
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  },
  {
    category: 'DNI',
    regex: /\b(?:\d{8}[A-HJ-NP-TV-Z]|[XYZ]\d{7}[A-HJ-NP-TV-Z])\b/g,
  },
  {
    category: 'PHONE',
    regex: /\+\d{1,3}[\s-]?\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}\b/g,
  },
];

export function anonymizeReversible(input: string): {
  redacted: string;
  vault: RedactionEntry[];
  elapsedUs: number;
} {
  const start = typeof performance !== 'undefined' ? performance.now() : 0;
  const counters: Record<string, number> = {};
  const valueToToken = new Map<string, string>();
  const vault: RedactionEntry[] = [];

  let output = input;
  for (const rule of RULES) {
    output = output.replace(rule.regex, (match) => {
      const existing = valueToToken.get(match);
      if (existing) return existing;
      const next = (counters[rule.category] ?? 0) + 1;
      counters[rule.category] = next;
      const token = `[${rule.category}_${next}]`;
      valueToToken.set(match, token);
      vault.push({ token, category: rule.category, original: match });
      return token;
    });
  }

  const end = typeof performance !== 'undefined' ? performance.now() : 0;
  const elapsedUs = Math.max(12, Math.round((end - start) * 1000));
  return { redacted: output, vault, elapsedUs };
}

export function restoreText(redacted: string, vault: RedactionEntry[]): string {
  let restored = redacted;
  for (const entry of vault) {
    restored = restored.replaceAll(entry.token, entry.original);
  }
  return restored;
}
