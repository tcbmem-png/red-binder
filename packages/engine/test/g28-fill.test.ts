import { PDFCheckBox, PDFDocument, PDFDropdown, type PDFField, PDFTextField } from 'pdf-lib';
import { describe, expect, it } from 'vitest';
import { fillG28, getBlankG28 } from '../src/g28';

// G-28 FILL FLOOR. The G-28 we generate pre-fills the CLIENT (Part 4) only; the attorney section
// (Part 1), eligibility (Part 2), and EVERY signature line must render BLANK — it is a starting
// point "for your attorney to complete and sign," never something the client files. These tests
// fill a sample and read the values back out of the produced PDF (no render, so no false-pass).

const SAMPLE = {
  familyName: 'García López',
  givenName: 'María Fernanda',
  aNumber: '123456789', // 9 digits, no "A"
  daytimePhone: '6625550142', // 10 digits
  email: 'mfg@example.com',
  mailingStreet: '123 Calle Secreta',
  mailingCity: 'Oxford',
  mailingState: 'MS',
  mailingZip: '38655',
};

// A wrong field name throws here on purpose: a typo must never read back as "blank".
async function reader(bytes: Uint8Array) {
  const form = (await PDFDocument.load(bytes)).getForm();
  const text = (n: string): string => form.getTextField(`form1[0].${n}`).getText() ?? '';
  const dropdown = (n: string): string =>
    (form.getDropdown(`form1[0].${n}`).getSelected() ?? []).join('').trim();
  return { form, text, dropdown };
}

describe('G-28 fill — client (Part 4) filled', () => {
  it('writes every client field we map', async () => {
    const { bytes, filename } = await fillG28(SAMPLE);
    expect(filename.endsWith('.pdf')).toBe(true);
    expect(bytes[0]).toBe(0x25); // %PDF
    const { text, dropdown } = await reader(bytes);
    expect(text('#subform[1].Pt4Line1_FamilyName[0]')).toBe('García López');
    expect(text('#subform[1].Pt4Line1_GivenName[0]')).toBe('María Fernanda');
    expect(text('#subform[1].#area[2].Pt4Line5_ANumber[0]')).toBe('123456789');
    expect(text('#subform[2].Pt4Line6_DaytimeTelephoneNumber[0]')).toBe('6625550142');
    expect(text('#subform[2].Pt4Line8_EMail[0]')).toBe('mfg@example.com');
    expect(text('#subform[2].Pt4Line9b_StreetNumberName[0]')).toBe('123 Calle Secreta');
    expect(text('#subform[2].Pt4Line9_CityOrTown[0]')).toBe('Oxford');
    expect(text('#subform[2].Pt4Line9_ZipCode[0]')).toBe('38655');
    expect(dropdown('#subform[2].Pt4Line9_State[0]')).toBe('MS');
  });
});

describe('G-28 fill — answers that do not fit the box', () => {
  it('keeps a long email and street whole', async () => {
    const email = 'maria.fernanda.garcia.lopez.de.los.santos@example.com';
    const mailingStreet = '12345 North Martin Luther King Junior Boulevard, Apt 210';
    const { text } = await reader((await fillG28({ ...SAMPLE, email, mailingStreet })).bytes);
    expect(text('#subform[2].Pt4Line8_EMail[0]')).toBe(email);
    expect(text('#subform[2].Pt4Line9b_StreetNumberName[0]')).toBe(mailingStreet);
  });
});

describe('G-28 fill floor — everything outside Part 4 BLANK', () => {
  it('writes only the client fields: no attorney, consent box, signature or date', async () => {
    const blank = (await reader(getBlankG28().bytes)).form;
    const filled = (await reader((await fillG28(SAMPLE)).bytes)).form;
    const value = (f: PDFField): string => {
      if (f instanceof PDFTextField) {
        if (f.isRichFormatted()) f.disableRichFormatting(); // pdf-lib can't read rich text
        return f.getText() ?? '';
      }
      if (f instanceof PDFDropdown) return f.getSelected().join('');
      if (f instanceof PDFCheckBox) return String(f.isChecked());
      return '';
    };
    const changed = filled
      .getFields()
      .filter((f) => value(f) !== value(blank.getField(f.getName())))
      .map((f) => f.getName().split('.').pop());
    expect(changed.sort()).toEqual(
      [
        'Pt4Line1_FamilyName[0]',
        'Pt4Line1_GivenName[0]',
        'Pt4Line5_ANumber[0]',
        'Pt4Line6_DaytimeTelephoneNumber[0]',
        'Pt4Line8_EMail[0]',
        'Pt4Line9_CityOrTown[0]',
        'Pt4Line9_State[0]',
        'Pt4Line9_ZipCode[0]',
        'Pt4Line9b_StreetNumberName[0]',
      ].sort(),
    );
    // And the blank itself starts with no signature, date or ticked box.
    for (const f of blank.getFields()) {
      if (f instanceof PDFCheckBox) expect(f.isChecked(), f.getName()).toBe(false);
      if (/Signature/.test(f.getName())) expect(value(f), f.getName()).toBe('');
    }
  });
});

describe('G-28 blank — the untouched form for the detention binder opt-in', () => {
  it('returns its own g-28-blank.pdf download with every client field empty', async () => {
    const { bytes, filename } = getBlankG28();
    expect(filename).toBe('g-28-blank.pdf');
    expect(bytes[0]).toBe(0x25); // %PDF
    const { text, dropdown } = await reader(bytes);
    // It carries NO client data — a clean starting point for the attorney who takes the case.
    expect(text('#subform[1].Pt4Line1_FamilyName[0]')).toBe('');
    expect(text('#subform[1].#area[2].Pt4Line5_ANumber[0]')).toBe('');
    expect(text('#subform[2].Pt4Line8_EMail[0]')).toBe('');
    expect(text('#subform[2].Pt4Line9b_StreetNumberName[0]')).toBe('');
    expect(dropdown('#subform[2].Pt4Line9_State[0]')).toBe('');
  });
});
