---
title: Pocket Card
generated_date: {{generated_date}}
---

**Say this. Sign nothing.**

I am exercising my right to remain silent. I want to speak to a lawyer. I will not sign anything until I speak to a lawyer. I want to see an immigration judge.

**DO NOT SIGN** any paper that says "stipulation," "removal order," "voluntary departure," or "waiver" until a lawyer explains it. Signing can erase your right to see a judge and bar you from coming back. No one can force you to sign. If you want to leave, **ask for voluntary departure with a lawyer's help**. Do not sign a form an officer hands you. Never sign a paper that says you have no fear of returning.

<!-- pagebreak -->

**Who to call**

Lawyer: {{lawyer_name}} — {{lawyer_phone}}

Trusted person: {{trusted_person}} — {{trusted_person_phone}}

Backup: {{backup_name}} — {{backup_phone}}

{{has_authorization}} I have a signed authorization in my Red Binder.

{{lawyer_has_signed_g28}} A signed G-28 is on file with my lawyer.

<!-- pagebreak -->

**Di esto. No firmes nada.**

Ejerzo mi derecho a guardar silencio. Quiero hablar con un abogado. No voy a firmar nada hasta hablar con un abogado. Quiero ver a un juez de inmigración.

**NO FIRMES** ningún papel que diga "stipulation" (estipulación), "removal order" (orden de deportación), "voluntary departure" (salida voluntaria) o "waiver" (renuncia) hasta que un abogado te lo explique. Firmar puede quitarte el derecho a ver a un juez e impedirte regresar. Nadie puede obligarte a firmar. Si quieres irte, **pide la salida voluntaria con la ayuda de un abogado**. No firmes un formulario que te dé un oficial. Nunca firmes un papel que diga que no tienes miedo de regresar.

<!-- pagebreak -->

**A quién llamar**

Abogado: {{lawyer_name}} — {{lawyer_phone}}

Persona de confianza: {{trusted_person}} — {{trusted_person_phone}}

Otro contacto: {{backup_name}} — {{backup_phone}}

{{has_authorization}} Tengo una autorización firmada en mi Carpeta Roja.

{{lawyer_has_signed_g28}} Mi abogado tiene un G-28 firmado.

<!-- Internal — not principal-facing. -->

## VERIFIED — locked

**STATUS: REVISED December 2026 — signed off when Taylor merges the change.** The page after the English card is the same card in Spanish. The voluntary-departure sentence changed because officers can also grant it before a case starts, if the person asks (8 CFR 240.25); the advice not to sign an officer's form stays. Before that revision, the §4 rights script and the DO-NOT-SIGN / voluntary-departure language are signed off (bars / VD / expedited-removal accuracy verified). The card is entirely §4 content, so the "DRAFT — for attorney review" line has been removed from the rendered card.

**Carried-card floor (SPEC §1).** No sensitive findability data on this card — no name, DOB, A-number, immigration status, country of birth, fear-of-return, or photo. Only the rights script, the one DO-NOT-SIGN rule, and who-to-call. Enforced by `detention-floor.test`.

**Voluntary-departure reconciliation (Phase-5 §4).** This card says do not sign a "voluntary departure" paper an officer hands you; the binder page says ask the judge for voluntary departure. Both surfaces state the distinction the same way: VD is requested with counsel, usually from the judge — never signed from an officer's form.

**Tokens.** `{{lawyer_name}}` / `{{lawyer_phone}}` / `{{trusted_person}}` / `{{trusted_person_phone}}` from `schema/detention`; `{{backup_name}}` / `{{backup_phone}}` from core emergency_contacts[0] (sliced in the app). `{{has_authorization}}` and `{{lawyer_has_signed_g28}}` are checkbox booleans. Rendered through the engine's single-sided fold `wallet-card` format.

## Open questions for Taylor

1. **§4 rights script + immigration-limits wording** — ✓ signed off by Taylor (DO-NOT-SIGN rule and voluntary-departure line included).
2. ES card added December 2026; needs a fluent reader.
