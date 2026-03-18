function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#070707] border-t border-white/10 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="font-display font-bold text-2xl text-white">
              <span className="gradient-text">Victoria</span>
              <span className="text-white/50">.</span>
            </a>
            <p className="text-white/40 text-sm mt-4 max-w-xs leading-relaxed">
              Online Hip-Hop & Choreography lessons. Book your session, pay securely, and dance — anywhere, anytime.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/victoriarzk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-all hover:bg-white/10"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-white/80 font-semibold text-sm mb-5">Navigation</p>
            <ul className="space-y-3">
              {[
                { label: 'Classes', href: '#classes' },
                { label: 'About', href: '#coaches' },
                { label: 'Book a class', href: '#book' },
                { label: 'Instagram', href: '#instagram' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/40 hover:text-white text-sm transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Styles */}
          <div>
            <p className="text-white/80 font-semibold text-sm mb-5">Styles</p>
            <ul className="space-y-3">
              {['Hip-Hop', 'Choreography', 'Breaking', 'Popping & Locking', 'Krump', 'Waacking'].map((style) => (
                <li key={style}>
                  <a
                    href="#classes"
                    className="text-white/40 hover:text-white text-sm transition-colors"
                  >
                    {style}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA banner */}
        <div className="rounded-3xl bg-gradient-to-r from-fuchsia-600/20 via-pink-600/20 to-orange-600/20 border border-white/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
          <div>
            <p className="text-white font-display font-bold text-2xl">
              Ready to start moving?
            </p>
            <p className="text-white/50 text-sm mt-1">
              First lesson is risk-free. If you don&apos;t love it, we&apos;ll refund you — no questions asked.
            </p>
          </div>
          <a
            href="#book"
            className="flex-shrink-0 bg-gradient-to-r from-fuchsia-500 to-orange-400 text-white font-bold px-7 py-3.5 rounded-full hover:opacity-90 hover:scale-105 transition-all shadow-lg shadow-fuchsia-500/30"
          >
            Book your first class →
          </a>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-white/25 text-sm">
            © {new Date().getFullYear()} Victoria. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="text-white/25 hover:text-white/60 text-sm transition-colors">
              Datenschutz
            </a>
            <a href="/tos" className="text-white/25 hover:text-white/60 text-sm transition-colors">
              AGB
            </a>
            <a href="/impressum" className="text-white/25 hover:text-white/60 text-sm transition-colors">
              Impressum
            </a>
            <div className="flex items-center gap-2 text-white/25 text-sm">
              <span>Powered by</span>
              <span className="text-white/40 font-semibold">Cal.com</span>
              <span>+</span>
              <span className="text-white/40 font-semibold">Stripe</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
