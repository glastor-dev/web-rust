import { describe, expect, it } from 'vitest';
import { anonymizeReversible, restoreText } from './piiVeilEngine';

describe('piiVeilEngine', () => {
  it('redacts emails, IBANs, DNIs, phones, cards, and synthetic API keys', () => {
    const sample =
      'Cliente elena.ruiz@fintech-es.com (DNI 48291034K, +34 612 884 910) IBAN ES91 2100 0418 4502 0005 1332 tarjeta 4532-8910-4412-9081 clave sk_demo_98a7bc65de43fg21';

    const { redacted, vault, elapsedUs } = anonymizeReversible(sample);

    expect(redacted).toContain('[EMAIL_1]');
    expect(redacted).toContain('[DNI_1]');
    expect(redacted).toContain('[PHONE_1]');
    expect(redacted).toContain('[IBAN_1]');
    expect(redacted).toContain('[CARD_1]');
    expect(redacted).toContain('[API_KEY_1]');
    expect(redacted).not.toContain('elena.ruiz@fintech-es.com');
    expect(redacted).not.toContain('sk_demo_98a7bc65de43fg21');
    expect(vault).toHaveLength(6);
    expect(elapsedUs).toBeGreaterThanOrEqual(12);
  });

  it('reuses identical tokens for repeated sensitive values', () => {
    const sample = 'Enviar a ops@glastor.es y copiar a ops@glastor.es';
    const { redacted, vault } = anonymizeReversible(sample);

    expect(redacted).toBe('Enviar a [EMAIL_1] y copiar a [EMAIL_1]');
    expect(vault).toHaveLength(1);
  });

  it('restores redacted payloads back to the exact original string', () => {
    const original =
      'Wire €14,500 to elena.ruiz@fintech-eu.com at IBAN ES91 2100 0418 4502 0005 1332 with key glst_live_9xK2mP7qR4sT8vW1.';
    const { redacted, vault } = anonymizeReversible(original);

    expect(redacted).not.toBe(original);
    expect(restoreText(redacted, vault)).toBe(original);
  });

  it('returns empty vault when no PII is present', () => {
    const clean = 'Rust backend with Tokio and Axum running at 0.42 ms p99.';
    const { redacted, vault } = anonymizeReversible(clean);

    expect(redacted).toBe(clean);
    expect(vault).toHaveLength(0);
  });
});
