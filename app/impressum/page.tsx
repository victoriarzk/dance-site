export default function Impressum() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="text-fuchsia-400 hover:text-fuchsia-300 text-sm mb-10 inline-block transition-colors">
          ← Zurück zur Startseite
        </a>

        <h1 className="font-display font-black text-4xl mb-10">Impressum</h1>

        <div className="space-y-8 text-white/70 text-sm leading-relaxed">

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Angaben gemäß § 5 TMG</h2>
            {/* ✏️ Füge hier deinen vollständigen Namen ein */}
            <p>Victoria Rozek</p>
            {/* ✏️ Füge hier deine vollständige Adresse ein */}
            <p>[Straße und Hausnummer]</p>
            <p>[PLZ] [Stadt]</p>
            <p>Deutschland</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Kontakt</h2>
            {/* ✏️ Füge hier deine Kontaktdaten ein */}
            <p>E-Mail: victoria.rzk@gmail.com</p>
            {/* <p>Telefon: +49 [Nummer]</p> */}
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Umsatzsteuer-ID</h2>
            <p>
              {/* ✏️ Falls du eine USt-ID hast, füge sie hier ein. Andernfalls diese Sektion entfernen. */}
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
              [USt-IdNr. eintragen oder Abschnitt entfernen]
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
            <p>Tanzlehrerin / Choreografin (freiberuflich)</p>
            <p>Tätig in: Deutschland</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fuchsia-400 hover:underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p className="mt-2">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Haftung für Inhalte</h2>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den
              allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
              verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
              forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Haftung für Links</h2>
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben.
              Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
              verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-2">Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen
              Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
              Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
