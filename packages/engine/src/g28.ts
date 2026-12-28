// G-28 form-fill (Notice of Entry of Appearance as Attorney or Accredited Representative).
//
// Fills ONLY the Part 4 client fields of the blank USCIS G-28 (edition 09/14/26). Part 1 (attorney),
// Part 2 (eligibility), Part 3 (appearance), Part 5 (consent), and EVERY signature/date line are left BLANK —
// the form is a starting point "for your attorney to complete and sign," never filed by the client.
//
// Client-side only: the blank form is base64-embedded (./assets/g28.generated.ts), so there is no
// fetch/network — pdf-lib fills the AcroForm in the browser, same privacy floor as every other
// document. pdf-lib drops the form's dynamic XFA layer; the static AcroForm (what prints and is
// reviewed/signed) is what we fill. This module is lazy-imported so the ~490 KB asset never lands
// in the main bundle.
import { PDFDocument, PDFTextField } from 'pdf-lib';
import { g28Base64 } from './assets/g28.generated';
import type { RenderResult } from './types';

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/**
 * Client (the noncitizen) values for Part 4. Pre-normalized by the caller: `aNumber` is digits only
 * (no "A", ≤ 9), `daytimePhone` is digits only (≤ 10), `mailingState` is a 2-letter USPS code. Any
 * field left undefined is simply not written (stays blank for the attorney/client to complete).
 */
export interface G28Values {
  familyName: string;
  givenName: string;
  middleName?: string;
  aNumber?: string;
  daytimePhone?: string;
  email?: string;
  mailingStreet?: string;
  mailingCity?: string;
  mailingState?: string;
  mailingZip?: string;
}

// Part 4 — "Information About Client" (the only part we touch). It runs across pages 2 and 3.
const NAME_PAGE = 'form1[0].#subform[1]';
const CONTACT_PAGE = 'form1[0].#subform[2]';

/** Fill the G-28 client section and return the PDF bytes as a RenderResult (its own download). */
export async function fillG28(values: G28Values): Promise<RenderResult> {
  const pdf = await PDFDocument.load(base64ToBytes(g28Base64));
  const form = pdf.getForm();

  // The 09/14/26 edition marks Part 7's "additional information" boxes as rich text, which pdf-lib
  // refuses to save. As plain text boxes they still take whatever the attorney types.
  for (const field of form.getFields()) {
    if (field instanceof PDFTextField && field.isRichFormatted()) field.disableRichFormatting();
  }

  // A missing field name throws. That can only mean the embedded form changed edition without this
  // map, and handing someone a form with their answers silently left off is worse than an error.
  const text = (name: string, value?: string) => {
    const v = value?.trim();
    if (!v) return;
    const field = form.getTextField(name);
    const max = field.getMaxLength();
    if (max !== undefined && v.length > max) {
      // Longer than the box allows: keep all of it, in smaller type, rather than drop or cut it.
      field.removeMaxLength();
      field.setFontSize(0);
    }
    field.setText(v);
  };

  text(`${NAME_PAGE}.Pt4Line1_FamilyName[0]`, values.familyName);
  text(`${NAME_PAGE}.Pt4Line1_GivenName[0]`, values.givenName);
  text(`${NAME_PAGE}.Pt4Line1_MiddleName[0]`, values.middleName);
  text(`${NAME_PAGE}.#area[2].Pt4Line5_ANumber[0]`, values.aNumber);
  text(`${CONTACT_PAGE}.Pt4Line6_DaytimeTelephoneNumber[0]`, values.daytimePhone);
  text(`${CONTACT_PAGE}.Pt4Line8_EMail[0]`, values.email);
  text(`${CONTACT_PAGE}.Pt4Line9b_StreetNumberName[0]`, values.mailingStreet);
  text(`${CONTACT_PAGE}.Pt4Line9_CityOrTown[0]`, values.mailingCity);
  text(`${CONTACT_PAGE}.Pt4Line9_ZipCode[0]`, values.mailingZip);

  const state = values.mailingState?.trim();
  if (state) {
    const box = form.getDropdown(`${CONTACT_PAGE}.Pt4Line9_State[0]`);
    // Not one of the form's 2-letter options: leave the state box unset.
    if (box.getOptions().includes(state)) box.select(state);
  }

  const bytes = await pdf.save();
  return { filename: 'g-28-notice-of-appearance.pdf', bytes };
}

/**
 * The BLANK fillable G-28 — the untouched USCIS form with no data — delivered as its own download
 * for the detention binder's "include a fillable blank G-28" option. We hand back the embedded form
 * bytes as-is (no pdf-lib re-save), so it stays fully interactive for the attorney who takes the
 * case to fill. Same no-fetch embedded asset, so the privacy floor is unchanged.
 */
export function getBlankG28(): RenderResult {
  return { filename: 'g-28-blank.pdf', bytes: base64ToBytes(g28Base64) };
}
