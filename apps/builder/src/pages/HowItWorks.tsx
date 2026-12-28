import type { Locale } from '../i18n/strings';
import { Link } from '../lib/router';

/**
 * Explainer — /how-it-works. Copy is verbatim from the hand-off (§3).
 */
export function HowItWorks({ locale }: { locale: Locale }) {
  return locale === 'es' ? <HowItWorksEs /> : <HowItWorksEn />;
}

function HowItWorksEn() {
  return (
    <article className="rb-prose">
      <h1>How it works</h1>

      <h2>What this is</h2>
      <p className="lead">
        The Red Binder Project is a free set of tools for immigrant and mixed-status families. You
        fill out a short form once, and it makes documents you can print, sign, and keep — a plan
        for the day someone doesn't come home.
      </p>
      <p>
        It won't stop what's happening. It can help a family be a little less lost on the worst day
        of their lives.
      </p>
      <p>We don't fix the system. We help you be ready for it.</p>

      <h2>How it works</h2>
      <p>
        Pick what you need. Enter your information once. Print the documents. Everything happens on
        your own device — there's no account, no database, and nothing you type is sent anywhere or
        saved. The code is open, so anyone can check that's true, and anyone can use it to do the
        same in their own town.
      </p>
      <p>Free. Bilingual. Nothing kept.</p>

      <h2>The documents</h2>
      <p>
        <strong>Power of attorney — who handles money and home.</strong> If you're detained or can't
        be there, someone you trust needs to be able to act: pay the rent, get into the bank, get
        the van out of impound, deal with the school and the doctor, keep the household going. A
        power of attorney names that person and gives them that authority. It must be signed in
        front of a notary, under your state's rules, to work — printing it is the first step, not
        the last. We make it for most states, not all. Only the Mississippi and Tennessee forms were
        checked against their own state's law, so elsewhere, show it to a lawyer there if you can.
      </p>
      <p>
        <strong>Red Binder Plan — the map for the people you trust.</strong> When the head of a
        household vanishes, the questions come fast. Who gets the kids. Where are the papers, the
        passwords, the names. Who to call first. The Red Binder Plan writes it all down in one
        place, so a trusted person can step in without guessing. Bright, on the shelf, easy to grab
        in the dark.
      </p>
      <p>
        <strong>Pocket Plan — the card you carry, and the plan that finds you.</strong> The one
        below. Read it slowly.
      </p>
      <p>
        <strong>G-28 — a head start for your lawyer.</strong> The government form a lawyer uses to
        speak for you, filled in with your information. The lawyer's part stays blank for them to
        complete and sign. Do not file it yourself.
      </p>

      <PocketPlanEn />

      <h2>What this can't do</h2>
      <p>
        It does not stop a tow truck. It does not answer the emails no one returns. It does not
        bring anyone back. We're not going to tell you it fixes anything. It's a way to be a little
        less lost — and a thing you can hand to a neighbor so they can do the same.
      </p>

      <h2>For organizers and neighbors</h2>
      <p>It's free and open. Use it in your own town, for your own people.</p>
      <p>
        <Link to="/start-one" className="rb-cta">
          Start one in your town
        </Link>
      </p>

      <hr className="rb-rule" />
      <p className="rb-fineprint">
        Not legal advice. Using this tool does not create an attorney-client relationship, and it
        does not make us your lawyers. A power of attorney must be signed and notarized to be
        effective. For advice about your situation, talk to a licensed attorney. A TCB Law
        initiative — built by Taylor C. Berger, attorney (MS/TN).
      </p>
    </article>
  );
}

/** Legal wording. Do not edit either language without counsel's approval. */
function PocketPlanEn() {
  return (
    <section>
      <h2>The Pocket Plan — and the one decision that can't be undone</h2>
      <p>
        If ICE detains you, officers will push you to sign papers. They may tell you signing gets
        you out faster, or that if you don't sign you'll sit in detention for months. What they
        usually put in front of you is a <strong>stipulated order of removal</strong> — an agreement
        to be deported without ever seeing a judge.
      </p>
      <p>
        Here is what most people don't know: signing that paper leaves a{' '}
        <strong>removal order</strong> on your record. That order can bar you from coming back for
        5, 10, or 20 years — sometimes for the rest of your life — and it can turn a future return
        into a crime. It deports you about as fast as the lawful alternative. The lasting damage is
        far worse.
      </p>
      <p>
        And this is the part to sit with:{' '}
        <strong>even if you have decided you want to leave</strong> — even if you're done fighting
        and you just want to go home — what you sign still matters enormously. There is a lawful way
        to leave that does <strong>not</strong> leave a removal order on your record:{' '}
        <strong>voluntary departure.</strong> You ask for it with a lawyer's help, usually from a
        judge. Do not sign a form an officer hands you. Same exit — a very different future.
      </p>
      <p>
        So the rule on the card is simple:{' '}
        <strong>do not sign anything an officer hands you until you talk to a lawyer</strong> —
        especially a paper that says "stipulation," "removal order," "voluntary departure," or
        "waiver." If you're afraid to return to your country, never sign a paper saying you have no
        fear. No one can force you to sign.
      </p>
      <p>
        The Pocket Plan is two pieces. A <strong>card you carry</strong> — what to say, the one
        rule, and nothing on it that could identify you if it's taken. And a{' '}
        <strong>binder page</strong>, kept at home and with someone you trust, holding what a lawyer
        needs to find you and act for you fast: your full legal name and every spelling of it, your
        date of birth, your country of birth, an A-number if you have one, and the people to call.
      </p>
      <p>
        Honest limit: this card can't stop a deportation, and it isn't a lawyer. What it does is
        help you avoid one mistake — signing away your right to see a judge — and help your people
        reach a lawyer fast.
      </p>
    </section>
  );
}

function HowItWorksEs() {
  return (
    <article className="rb-prose">
      <h1>Cómo funciona</h1>

      <h2>Qué es esto</h2>
      <p className="lead">
        El Proyecto La Carpeta Roja es un conjunto de herramientas gratuitas para familias
        inmigrantes y de estatus mixto. Llenas un formulario corto una sola vez y crea documentos
        que puedes imprimir, firmar y guardar: un plan para el día en que alguien no vuelva a casa.
      </p>
      <p>
        No va a detener lo que está pasando. Puede ayudar a una familia a estar un poco menos
        perdida en el peor día de su vida.
      </p>
      <p>No arreglamos el sistema. Te ayudamos a estar listo.</p>

      <h2>Cómo funciona</h2>
      <p>
        Elige lo que necesitas. Escribe tu información una sola vez. Imprime los documentos. Todo
        pasa en tu propio dispositivo: no hay cuenta, no hay base de datos, y nada de lo que
        escribes se envía ni se guarda. El código es abierto, así que cualquiera puede comprobarlo,
        y cualquiera puede usarlo para hacer lo mismo en su propia ciudad.
      </p>
      <p>Gratis. Bilingüe. No guardamos nada.</p>

      <h2>Los documentos</h2>
      <p>
        <strong>Poder legal: quién maneja el dinero y la casa.</strong> Si te detienen o no puedes
        estar, alguien de tu confianza necesita poder actuar: pagar la renta, entrar al banco, sacar
        la camioneta del corralón, tratar con la escuela y el doctor, mantener el hogar en marcha.
        Un poder legal nombra a esa persona y le da esa autoridad. Para que funcione, debe firmarse
        ante un notario, según las reglas de tu estado. Imprimirlo es el primer paso, no el último.
        Lo hacemos para la mayoría de los estados, no para todos. Solo los formularios de
        Mississippi y Tennessee se revisaron conforme a la ley de su estado, así que en otros
        estados muéstraselo a un abogado de allí si puedes.
      </p>
      <p>
        <strong>Plan de la Carpeta Roja: el mapa para la gente en quien confías.</strong> Cuando
        falta quien sostiene el hogar, las preguntas llegan rápido. Quién se queda con los niños.
        Dónde están los papeles, las contraseñas, los nombres. A quién llamar primero. El Plan de la
        Carpeta Roja lo anota todo en un solo lugar, para que una persona de confianza pueda ayudar
        sin adivinar. De color vivo, en el estante, fácil de encontrar en la oscuridad.
      </p>
      <p>
        <strong>Plan de Bolsillo: la tarjeta que llevas y el plan que te encuentra.</strong> Es el
        que sigue abajo. Léelo despacio.
      </p>
      <p>
        <strong>G-28: un adelanto para tu abogado.</strong> El formulario del gobierno que un
        abogado usa para hablar por ti, con tu información ya puesta. La parte del abogado queda en
        blanco para que la complete y la firme. No lo presentes tú.
      </p>

      <PocketPlanEs />

      <h2>Lo que esto no puede hacer</h2>
      <p>
        No detiene una grúa. No contesta los correos que nadie responde. No trae a nadie de vuelta.
        No te vamos a decir que arregla algo. Es una manera de estar un poco menos perdido, y algo
        que puedes darle a un vecino para que haga lo mismo.
      </p>

      <h2>Para organizadores y vecinos</h2>
      <p>Es gratis y abierto. Úsalo en tu ciudad, para tu gente.</p>
      <p>
        <Link to="/start-one" className="rb-cta">
          Empieza uno en tu ciudad
        </Link>
      </p>

      <hr className="rb-rule" />
      <p className="rb-fineprint">
        No es asesoría legal. Usar esta herramienta no crea una relación de abogado y cliente, y no
        nos convierte en tus abogados. Un poder legal debe firmarse y notarizarse para tener efecto.
        Para consejo sobre tu situación, habla con un abogado con licencia. Una iniciativa de TCB
        Law. Creado por Taylor C. Berger, abogado (MS/TN).
      </p>
    </article>
  );
}

function PocketPlanEs() {
  return (
    <section>
      <h2>El Plan de Bolsillo y la única decisión que no se puede deshacer</h2>
      <p>
        Si ICE te detiene, los oficiales te van a presionar para que firmes papeles. Pueden decirte
        que firmar te saca más rápido, o que si no firmas vas a pasar meses detenido. Lo que
        normalmente te ponen enfrente es una <strong>orden de deportación estipulada</strong>{' '}
        (stipulated order of removal): un acuerdo para ser deportado sin ver nunca a un juez.
      </p>
      <p>
        Esto es lo que casi nadie sabe: firmar ese papel deja una{' '}
        <strong>orden de deportación</strong> en tu historial. Esa orden puede impedirte regresar
        por 5, 10 o 20 años, a veces por el resto de tu vida, y puede convertir un regreso futuro en
        un delito. Te deporta más o menos igual de rápido que la alternativa legal. El daño que
        queda es mucho peor.
      </p>
      <p>
        Y esta es la parte para pensar con calma:{' '}
        <strong>aunque hayas decidido que quieres irte</strong>, aunque ya no quieras pelear y solo
        quieras volver a casa, lo que firmas importa muchísimo. Hay una forma legal de irte que{' '}
        <strong>no</strong> deja una orden de deportación en tu historial: la{' '}
        <strong>salida voluntaria</strong> (voluntary departure). La pides con la ayuda de un
        abogado, normalmente a un juez. No firmes un formulario que te dé un oficial. La misma
        salida, un futuro muy distinto.
      </p>
      <p>
        Por eso la regla de la tarjeta es sencilla:{' '}
        <strong>no firmes nada que te dé un oficial hasta hablar con un abogado</strong>, sobre todo
        un papel que diga "stipulation" (estipulación), "removal order" (orden de deportación),
        "voluntary departure" (salida voluntaria) o "waiver" (renuncia). Si tienes miedo de regresar
        a tu país, nunca firmes un papel que diga que no tienes miedo. Nadie puede obligarte a
        firmar.
      </p>
      <p>
        El Plan de Bolsillo tiene dos partes. Una <strong>tarjeta que llevas contigo</strong>: qué
        decir, la única regla, y nada que pueda identificarte si te la quitan. Y una{' '}
        <strong>página de la carpeta</strong>, guardada en casa y con alguien de confianza, con lo
        que un abogado necesita para encontrarte y actuar rápido: tu nombre legal completo y todas
        las formas de escribirlo, tu fecha de nacimiento, tu país de nacimiento, un número A si
        tienes uno, y a quién llamar.
      </p>
      <p>
        El límite honesto: esta tarjeta no puede detener una deportación y no es un abogado. Lo que
        hace es ayudarte a evitar un error, firmar y perder tu derecho a ver a un juez, y ayudar a
        tu gente a llegar rápido a un abogado.
      </p>
    </section>
  );
}
