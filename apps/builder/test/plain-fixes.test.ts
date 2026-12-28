import { JURISDICTIONS } from '@red-binder/poa-data';
import { composeCoreSchema, CORE_ERROR_KEYS } from '@red-binder/schema';
import { describe, expect, it } from 'vitest';
import { STRINGS } from '../src/i18n/strings';
import { buildRenderInputs } from '../src/lib/generate';

describe("maintainers' state notes never reach a document", () => {
  for (const j of JURISDICTIONS.filter((x) => x.notes !== '')) {
    it(j.code, () => {
      const inputs = buildRenderInputs({
        selected: ['poa', 'rbp'],
        payload: { jurisdiction: j.code },
        generatedDate: '2026-12-28',
      });
      expect(JSON.stringify(inputs)).not.toContain(JSON.stringify(j.notes).slice(1, -1));
    });
  }
});

describe('form errors have a sentence in each language', () => {
  it('every way the core form can fail gives a known key', () => {
    const blankAgent = { first_name: '', last_name: '', relationship: '' };
    const result = composeCoreSchema(['poa', 'rbp', 'detention']).safeParse({
      given_names: '',
      apellido_paterno: '',
      dob: '',
      address: '',
      county: '',
      phone: '',
      email: 'not an email',
      primary_agent: blankAgent,
      emergency_contacts: [{ name: '', relationship: '', phone: '' }],
    });
    const keys = result.error?.issues.map((i) => i.message) ?? [];
    expect([...new Set(keys)].sort()).toEqual([...CORE_ERROR_KEYS].sort());
  });

  it('Spanish never falls back to the English sentence', () => {
    for (const key of CORE_ERROR_KEYS) {
      expect(STRINGS.es.intake.errors[key]).not.toBe(STRINGS.en.intake.errors[key]);
    }
  });
});
