export default function ToS() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="text-fuchsia-400 hover:text-fuchsia-300 text-sm mb-10 inline-block transition-colors">
          ← Zurück zur Startseite
        </a>

        <h1 className="font-display font-black text-4xl mb-2">Allgemeine Geschäftsbedingungen (AGB)</h1>
        <p className="text-white/40 text-sm mb-10">Stand: März 2026</p>

        <div className="space-y-8 text-white/70 text-sm leading-relaxed">

          <section>
            <h2 className="text-white font-semibold text-base mb-2">1. Anbieter</h2>
            <p>
              Diese AGB gelten für alle Buchungen und Leistungen von:
            </p>
            <p className="mt-2">
              Victoria Rozek<br />
              {/* ✏️ Füge hier deine Adresse ein */}
              [Adresse]<br />
              E-Mail: victoria.rzk@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">2. Leistungsangebot</h2>
            <p>
              Angeboten werden Online-Tanzstunden und Choreografie-Unterricht via Videokonferenz (z.B. Zoom).
              Die buchbaren Stunden umfassen Hip-Hop-Stile wie Old School, Breaking, Popping & Locking, Krump,
              Waacking sowie Choreografie. Die genauen Inhalte werden im Buchungssystem angegeben.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">3. Buchung und Vertragsschluss</h2>
            <p>
              Eine Buchung erfolgt über das Cal.com-Buchungssystem. Mit dem Abschluss der Buchung und der Zahlung
              kommt ein verbindlicher Vertrag zwischen dem Kunden und der Anbieterin zustande. Eine
              Buchungsbestätigung wird per E-Mail versandt.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">4. Preise und Zahlung</h2>
            <p>
              Die jeweils gültigen Preise sind im Buchungssystem angegeben. Die Zahlung erfolgt sicher über Stripe
              vor der Stunde. Alle Preise sind Endpreise. Als Kleinunternehmer im Sinne von § 19 UStG wird keine
              Umsatzsteuer ausgewiesen.
              {/* ✏️ Falls du umsatzsteuerpflichtig bist, passe diesen Satz entsprechend an */}
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">5. Stornierung und Rückerstattung</h2>
            <p>
              Stornierungen sind bis zu <strong className="text-white">24 Stunden vor dem gebuchten Termin</strong> kostenlos möglich.
              Bei Stornierungen innerhalb von 24 Stunden vor Beginn der Stunde wird der volle Betrag berechnet,
              es sei denn, es liegt ein außergewöhnlicher Umstand vor.
            </p>
            <p className="mt-2">
              Wenn du mit deiner ersten Stunde nicht zufrieden bist, erstattet die Anbieterin den Betrag ohne
              Angabe von Gründen zurück.
            </p>
            <p className="mt-2">
              Für Rückerstattungsanfragen wende dich bitte an: victoria.rzk@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">6. Technische Voraussetzungen</h2>
            <p>
              Für die Teilnahme an Online-Stunden ist eine stabile Internetverbindung sowie eine Kamera und ein
              Mikrofon erforderlich. Die Anbieterin übernimmt keine Haftung für technische Probleme auf Seite des
              Kunden.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">7. Urheberrecht</h2>
            <p>
              Alle im Unterricht vermittelten Choreografien und Materialien sind urheberrechtlich geschützt und
              dürfen ohne ausdrückliche Genehmigung nicht kommerziell genutzt, aufgezeichnet oder verbreitet werden.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">8. Haftungsausschluss</h2>
            <p>
              Die Teilnahme am Tanzunterricht erfolgt auf eigenes Risiko. Die Anbieterin haftet nicht für
              Verletzungen oder Schäden, die durch unsachgemäße Ausführung von Übungen entstehen. Es wird
              empfohlen, vor Aufnahme intensiver körperlicher Aktivität einen Arzt zu konsultieren.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">9. Datenschutz</h2>
            <p>
              Informationen zum Datenschutz findest du in unserer{' '}
              <a href="/privacy" className="text-fuchsia-400 hover:underline">Datenschutzerklärung</a>.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">10. Anwendbares Recht und Gerichtsstand</h2>
            <p>
              Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist, soweit gesetzlich zulässig,
              der Sitz der Anbieterin.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">11. Schlussbestimmungen</h2>
            <p>
              Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt die Wirksamkeit der übrigen
              Bestimmungen davon unberührt.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
