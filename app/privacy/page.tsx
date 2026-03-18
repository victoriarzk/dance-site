export default function Privacy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="text-fuchsia-400 hover:text-fuchsia-300 text-sm mb-10 inline-block transition-colors">
          ← Zurück zur Startseite
        </a>

        <h1 className="font-display font-black text-4xl mb-2">Datenschutzerklärung</h1>
        <p className="text-white/40 text-sm mb-10">Stand: März 2026</p>

        <div className="space-y-8 text-white/70 text-sm leading-relaxed">

          <section>
            <h2 className="text-white font-semibold text-base mb-2">1. Verantwortliche Stelle</h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p className="mt-2">
              Victoria Rozek<br />
              {/* ✏️ Füge hier deine Adresse ein */}
              [Adresse]<br />
              E-Mail: victoria.rzk@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">2. Erhobene Daten</h2>
            <p>
              Wenn du auf dieser Website eine Buchung vornimmst, werden folgende personenbezogene Daten erhoben:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Name</li>
              <li>E-Mail-Adresse</li>
              <li>Zahlungsdaten (verarbeitet durch Stripe — wir speichern keine Kartendaten)</li>
              <li>Gebuchte Leistung und Datum</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">3. Zweck der Datenverarbeitung</h2>
            <p>
              Die erhobenen Daten werden ausschließlich zur Abwicklung der Buchung, zur Kommunikation bezüglich deines
              Termins sowie zur Zahlungsabwicklung verwendet. Eine Weitergabe an Dritte erfolgt nicht, außer an
              notwendige Dienstleister (Cal.com, Stripe, Zoom) zur Durchführung der Buchung.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">4. Rechtsgrundlage</h2>
            <p>
              Die Verarbeitung deiner Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO
              (Vertragserfüllung) sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigte Interessen).
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">5. Drittanbieter</h2>
            <p className="mb-2">Diese Website nutzt folgende externe Dienste:</p>
            <ul className="space-y-3">
              <li>
                <strong className="text-white">Cal.com</strong> — Buchungssystem. Datenschutzerklärung:{' '}
                <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">
                  cal.com/privacy
                </a>
              </li>
              <li>
                <strong className="text-white">Stripe</strong> — Zahlungsabwicklung. Datenschutzerklärung:{' '}
                <a href="https://stripe.com/de/privacy" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">
                  stripe.com/de/privacy
                </a>
              </li>
              <li>
                <strong className="text-white">Vercel</strong> — Hosting. Datenschutzerklärung:{' '}
                <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">
                  vercel.com/legal/privacy-policy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">6. Cookies</h2>
            <p>
              Diese Website setzt technisch notwendige Cookies ein, die für den Betrieb der Website erforderlich sind.
              Wir verwenden keine Tracking- oder Werbe-Cookies.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">7. Speicherdauer</h2>
            <p>
              Deine Daten werden nur so lange gespeichert, wie es für die Vertragsabwicklung notwendig ist oder
              gesetzliche Aufbewahrungsfristen dies vorschreiben.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">8. Deine Rechte</h2>
            <p>Du hast jederzeit das Recht auf:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
              <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
              <li>Löschung deiner Daten (Art. 17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
            </ul>
            <p className="mt-3">
              Zur Ausübung deiner Rechte wende dich bitte an: victoria.rzk@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">9. Beschwerderecht</h2>
            <p>
              Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung deiner
              personenbezogenen Daten zu beschweren.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
