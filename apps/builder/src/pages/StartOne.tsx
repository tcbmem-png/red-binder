import type { Locale } from '../i18n/strings';
/**
 * Stub — /start-one. Linked from the explainer's "For organizers and neighbors". Minimal by
 * design (hand-off §1): a short paragraph, a contact, and a quiet link to the repo. Expandable
 * later.
 */
export function StartOne({ locale }: { locale: Locale }) {
  return locale === 'es' ? <StartOneEs /> : <StartOneEn />;
}

function StartOneEn() {
  return (
    <article className="rb-prose">
      <h1>Start one in your town</h1>
      <p className="lead">
        Red Binder is free and open, and it's built to be copied. If you're an organizer, a
        legal-aid group, or a neighbor who wants to stand this up for your own community, get in
        touch — we're glad to help you start.
      </p>
      <p>
        <a href="mailto:taylor@tcblaw.org" className="rb-cta">
          taylor@tcblaw.org
        </a>
      </p>
      <p className="rb-fineprint">
        Prefer the technical path? The code and templates are public at{' '}
        <a href="https://github.com/tcbmem-png/red-binder" target="_blank" rel="noreferrer">
          github.com/tcbmem-png/red-binder
        </a>
        .
      </p>
    </article>
  );
}

function StartOneEs() {
  return (
    <article className="rb-prose">
      <h1>Empieza uno en tu ciudad</h1>
      <p className="lead">
        La Carpeta Roja es gratis y abierta, y está hecha para copiarse. Si organizas en tu
        comunidad, trabajas en un grupo de ayuda legal o eres un vecino que quiere ofrecer esto a su
        gente, escríbenos. Con gusto te ayudamos a empezar.
      </p>
      <p>
        <a href="mailto:taylor@tcblaw.org" className="rb-cta">
          taylor@tcblaw.org
        </a>
      </p>
      <p className="rb-fineprint">
        ¿Prefieres el camino técnico? El código y las plantillas son públicos en{' '}
        <a href="https://github.com/tcbmem-png/red-binder" target="_blank" rel="noreferrer">
          github.com/tcbmem-png/red-binder
        </a>
        .
      </p>
    </article>
  );
}
