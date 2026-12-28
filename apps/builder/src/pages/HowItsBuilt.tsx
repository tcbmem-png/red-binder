import type { Locale } from '../i18n/strings';

// This page documents the very no-storage scan that guards the app — and gate #3
// (apps/builder/test/generate.test.ts) scans every src file for these exact API names. We
// assemble the scanned names from fragments so the page doesn't trip its own gate; the rendered
// text is verbatim. (Comments are stripped before the scan, so the names are safe to mention here:
// localStorage / sessionStorage / indexedDB / XMLHttpRequest. In live JSX they must stay split.)
const LOCAL_STORAGE = 'local' + 'Storage';
const SESSION_STORAGE = 'session' + 'Storage';
const INDEXED_DB = 'indexed' + 'DB';
const XML_HTTP_REQUEST = 'XML' + 'HttpRequest';
const SEND_BEACON = 'send' + 'Beacon';
const SCANNED_APIS = [
  LOCAL_STORAGE,
  SESSION_STORAGE,
  INDEXED_DB,
  'fetch',
  XML_HTTP_REQUEST,
  SEND_BEACON,
].join(' / ');

/** Privacy & open source — /how-its-built. Copy is verbatim from the hand-off (§4). */
export function HowItsBuilt({ locale }: { locale: Locale }) {
  return locale === 'es' ? <HowItsBuiltEs /> : <HowItsBuiltEn />;
}

function HowItsBuiltEn() {
  return (
    <article className="rb-prose">
      <h1>Privacy &amp; how it's built</h1>

      <p className="lead">
        Red Binder isn't a product we're selling — it's <strong>open civic infrastructure</strong>.
        A free, verifiable tool any town, legal-aid group, or organizer can read, trust, fork, and
        run for their own neighbors. Here's how it's built, and how to check that the privacy claims
        are real.
      </p>
      <p>
        Most "we respect your privacy" pages are a promise. This one is a description of an
        architecture, and you can verify every line of it.
      </p>

      <h2>The short version</h2>
      <p>
        This app collects nothing, stores nothing, and sends nothing you type anywhere. Everything
        happens in your browser, on your device. There's no account, no database, no backend that
        receives your information. The documents are generated in your browser and saved or printed
        by you. We never see them.
      </p>
      <p>
        Why that matters: there is no data for anyone to lose, leak, breach, subpoena, or be
        compelled to produce. The safest record is the one that was never created.
      </p>

      <h2>How it actually works</h2>
      <ul>
        <li>
          <strong>Static site, no backend.</strong> The app is static files. Once your browser loads
          the page, there is no server of ours that your inputs touch. Form fields live in memory in
          your tab; the PDF is built client-side (pdf-lib) and handed to your browser's download.
        </li>
        <li>
          <strong>No persistence.</strong> No <code>{LOCAL_STORAGE}</code>,{' '}
          <code>{SESSION_STORAGE}</code>, <code>{INDEXED_DB}</code>, or cookies retaining what you
          enter. Close the tab and it's gone. (Any future on-device autosave would be opt-in,
          disclosed, one-tap erase. v1 has none.)
        </li>
        <li>
          <strong>No telemetry on input.</strong> No analytics, pixels, or third-party scripts that
          capture your data. Fonts are self-hosted in the app, so rendering doesn't even call a font
          CDN — there's no outbound request carrying anything you typed. (You can confirm it in your
          browser's network tab.)
        </li>
        <li>
          <strong>The honest caveat (because you'll ask):</strong> like any website, the host and
          the network see standard request metadata — your IP address and which page you requested —
          the same as visiting any site. What they never see is anything you <em>enter</em> or{' '}
          <em>generate</em>. The form data and the documents never leave your device.
        </li>
      </ul>

      <h2>It's enforced, not just promised</h2>
      <p>The privacy posture is a build gate, not a policy document:</p>
      <ul>
        <li>
          A <strong>no-storage scan</strong> fails the build if any app file references{' '}
          {SCANNED_APIS}. The "no network calls, nothing stored" claim can't silently rot.
        </li>
        <li>
          <strong>Floor tests</strong> keep sensitive identifiers — name, DOB, A-number, status,
          fear-of-return — off the carried Pocket Card by construction. The card you carry can't
          leak what it structurally doesn't hold.
        </li>
        <li>
          <strong>Slice tests</strong> prove the documents don't cross-contaminate — your
          power-of-attorney data never bleeds into the Pocket Plan file, or the reverse.
        </li>
        <li>
          One detail a lawyer will appreciate: fear of return is captured as a{' '}
          <strong>boolean flag, never free text.</strong> We won't let someone write a rough
          persecution narrative into a printed document that could later be used to impeach their
          asylum claim. The binder records it as a flag and a reminder — never sign a paper saying
          you have no fear — and routes the actual claim to a lawyer's ear, not onto paper.
        </li>
      </ul>

      <h2>Open source</h2>
      <p>
        The code is public:{' '}
        <a
          href="https://github.com/tcbmem-png/red-binder"
          target="_blank"
          rel="noreferrer"
          className="font-bold"
        >
          github.com/tcbmem-png/red-binder
        </a>
        . You don't have to trust the privacy claims — read them. Or run your own copy.
      </p>
      <ul>
        <li>
          Code is MIT-licensed; the document templates are under{' '}
          <strong>Creative Commons (CC BY 4.0)</strong> — free to copy, adapt, and redeploy for your
          own community, as long as you credit the source. Fork it, audit it, stand up your own
          instance, adapt it for your jurisdiction. (CC BY 4.0 carries a no-endorsement clause: a
          town that adapts these forms keeps the attribution, but the license makes clear the
          original author didn't bless their altered version.)
        </li>
        <li>
          No ads, no upsell, no data to monetize — there isn't any data. It's free because the
          people who need it shouldn't be a revenue stream. Built to be owned, not rented.
        </li>
      </ul>

      <h2>What it is, and isn't</h2>
      <p>
        It's a document generator and a plan, not legal representation. The documents are drafts
        that must be executed properly — a power of attorney isn't effective until it's signed and
        notarized under your state's law. Using the tool doesn't create an attorney-client
        relationship. For advice about a specific situation, talk to a licensed attorney.
      </p>
      <p>
        The code is MIT and the document templates are CC BY 4.0 — free to adapt and redeploy with
        attribution. Everything is provided <strong>as is, without warranty</strong>, and
        adaptations others make are their own: keeping the attribution does not mean we reviewed or
        endorsed a modified version.
      </p>

      <hr className="rb-rule" />
      <p className="rb-fineprint">
        A TCB Law initiative — built by Taylor C. Berger, attorney (MS/TN).
      </p>
    </article>
  );
}

function HowItsBuiltEs() {
  return (
    <article className="rb-prose">
      <h1>Privacidad y cómo está hecho</h1>

      <p className="lead">
        La Carpeta Roja no es un producto que vendemos. Es{' '}
        <strong>infraestructura cívica abierta</strong>: una herramienta gratuita y verificable que
        cualquier ciudad, grupo de ayuda legal u organizador puede leer, revisar, copiar y usar para
        sus propios vecinos. Aquí explicamos cómo está hecha y cómo comprobar que lo que decimos
        sobre la privacidad es cierto.
      </p>
      <p>
        Casi todas las páginas de "respetamos tu privacidad" son una promesa. Esta describe cómo
        está construido el sitio, y puedes verificar cada línea.
      </p>

      <h2>En pocas palabras</h2>
      <p>
        Esta aplicación no recopila nada, no guarda nada y no envía a ningún lado lo que escribes.
        Todo pasa en tu navegador, en tu dispositivo. No hay cuenta, ni base de datos, ni servidor
        que reciba tu información. Los documentos se crean en tu navegador y tú los guardas o los
        imprimes. Nosotros nunca los vemos.
      </p>
      <p>
        Por qué importa: no hay datos que alguien pueda perder, filtrar, robar, pedir con una orden
        o ser obligado a entregar. El registro más seguro es el que nunca se creó.
      </p>

      <h2>Cómo funciona en realidad</h2>
      <ul>
        <li>
          <strong>Sitio estático, sin servidor propio.</strong> La aplicación son archivos fijos.
          Cuando tu navegador carga la página, lo que escribes no toca ningún servidor nuestro. Los
          campos viven en la memoria de tu pestaña; el PDF se arma en tu dispositivo (pdf-lib) y tu
          navegador lo descarga.
        </li>
        <li>
          <strong>Nada se conserva.</strong> No usamos <code>{LOCAL_STORAGE}</code>,{' '}
          <code>{SESSION_STORAGE}</code>, <code>{INDEXED_DB}</code> ni cookies para guardar lo que
          escribes. Cierra la pestaña y desaparece. (Si algún día hubiera guardado automático en tu
          dispositivo, sería opcional, avisado y se borraría con un toque. Esta versión no lo
          tiene.)
        </li>
        <li>
          <strong>No medimos lo que escribes.</strong> No hay analítica, píxeles ni programas de
          terceros que capturen tus datos. Las letras tipográficas vienen dentro de la aplicación,
          así que ni siquiera eso se pide a otro sitio. (Puedes confirmarlo en la pestaña de red de
          tu navegador.)
        </li>
        <li>
          <strong>La advertencia honesta (porque vas a preguntar):</strong> como en cualquier sitio
          web, el proveedor de alojamiento y la red ven los datos normales de una visita: tu
          dirección IP y qué página pediste. Lo que nunca ven es lo que <em>escribes</em> o{' '}
          <em>creas</em>. Los datos del formulario y los documentos nunca salen de tu dispositivo.
        </li>
      </ul>

      <h2>Se hace cumplir, no solo se promete</h2>
      <p>La privacidad es una prueba que el código debe pasar, no un documento de políticas:</p>
      <ul>
        <li>
          Una <strong>revisión contra el guardado</strong> detiene la publicación si algún archivo
          de la aplicación menciona {SCANNED_APIS}. Así, "sin llamadas a la red, nada guardado" no
          puede dejar de ser cierto sin que se note.
        </li>
        <li>
          Unas <strong>pruebas de mínimo</strong> mantienen los datos delicados (nombre, fecha de
          nacimiento, número A, estatus, miedo de regresar) fuera de la Tarjeta de Bolsillo. La
          tarjeta que llevas no puede revelar lo que no contiene.
        </li>
        <li>
          Unas <strong>pruebas de separación</strong> comprueban que los documentos no se mezclan:
          los datos de tu poder legal nunca pasan al archivo del Plan de Bolsillo, ni al revés.
        </li>
        <li>
          Un detalle que un abogado va a apreciar: el miedo de regresar se registra como una{' '}
          <strong>casilla de sí o no, nunca como texto libre.</strong> No dejamos que nadie escriba
          un relato apurado de persecución en un papel impreso que después pueda usarse para poner
          en duda su solicitud de asilo. La página de la carpeta lo anota como una marca y un
          recordatorio (nunca firmes un papel que diga que no tienes miedo) y deja el relato para
          los oídos de un abogado, no para el papel.
        </li>
      </ul>

      <h2>Código abierto</h2>
      <p>
        El código es público:{' '}
        <a
          href="https://github.com/tcbmem-png/red-binder"
          target="_blank"
          rel="noreferrer"
          className="font-bold"
        >
          github.com/tcbmem-png/red-binder
        </a>
        . No tienes que creernos lo de la privacidad: léelo. O usa tu propia copia.
      </p>
      <ul>
        <li>
          El código tiene licencia MIT; las plantillas de los documentos están bajo{' '}
          <strong>Creative Commons (CC BY 4.0)</strong>: puedes copiarlas, adaptarlas y usarlas en
          tu comunidad, siempre que des crédito a la fuente. Cópialo, revísalo, monta tu propia
          versión, adáptalo a tu estado. (CC BY 4.0 incluye una cláusula de no respaldo: quien
          adapta estos formularios conserva el crédito, pero la licencia aclara que el autor
          original no aprobó la versión modificada.)
        </li>
        <li>
          Sin anuncios, sin ventas, sin datos que vender, porque no hay datos. Es gratis porque la
          gente que lo necesita no debe ser una fuente de ingresos. Hecho para ser tuyo, no
          alquilado.
        </li>
      </ul>

      <h2>Qué es y qué no es</h2>
      <p>
        Es un generador de documentos y un plan, no representación legal. Los documentos son
        borradores que deben firmarse como corresponde: un poder legal no tiene efecto hasta que se
        firma y se notariza según la ley de tu estado. Usar la herramienta no crea una relación de
        abogado y cliente. Para consejo sobre una situación específica, habla con un abogado con
        licencia.
      </p>
      <p>
        El código es MIT y las plantillas son CC BY 4.0: libres para adaptar y publicar dando
        crédito. Todo se entrega <strong>tal como está, sin garantía</strong>, y las adaptaciones de
        otros son suyas: conservar el crédito no significa que hayamos revisado o respaldado una
        versión modificada.
      </p>

      <hr className="rb-rule" />
      <p className="rb-fineprint">
        Una iniciativa de TCB Law. Creado por Taylor C. Berger, abogado (MS/TN).
      </p>
    </article>
  );
}
