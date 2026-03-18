'use client'

import { useEffect } from 'react'
import Script from 'next/script'

// ─────────────────────────────────────────────────
// REPLACE THIS with your real Cal.com username/slug
// e.g. "yourname/dance-lesson-60min"
// ─────────────────────────────────────────────────
const CAL_LINK = 'your-username/dance-lesson'

export default function BookingSection() {
  useEffect(() => {
    // Cal.com inline embed initialisation
    // Runs after the embed script has loaded (see Script onLoad below),
    // but we also re-run here in case the component mounts after load.
    if (typeof window !== 'undefined' && (window as any).Cal) {
      ;(window as any).Cal('inline', {
        elementOrSelector: '#cal-inline',
        calLink: CAL_LINK,
        layout: 'month_view',
      })
      ;(window as any).Cal('ui', {
        theme: 'dark',
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    }
  }, [])

  const handleCalLoad = () => {
    ;(window as any).Cal('init', { origin: 'https://cal.com' })
    ;(window as any).Cal('inline', {
      elementOrSelector: '#cal-inline',
      calLink: CAL_LINK,
      layout: 'month_view',
    })
    ;(window as any).Cal('ui', {
      theme: 'dark',
      hideEventTypeDetails: false,
      layout: 'month_view',
    })
  }

  return (
    <section id="book" className="py-28 px-6 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-fuchsia-700/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="text-fuchsia-400 font-medium text-sm uppercase tracking-widest mb-3">
            Reserve your spot
          </p>
          <h2 className="font-display font-black text-5xl md:text-6xl text-white leading-none mb-4">
            Book &{' '}
            <span className="gradient-text">pay online.</span>
          </h2>
          <p className="text-white/50 text-base max-w-md mx-auto">
            Pick a time that works for you. Secure payment via Stripe — your slot is confirmed instantly.
          </p>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { icon: '🔒', text: 'Secured by Stripe' },
            { icon: '📅', text: 'Instant confirmation' },
            { icon: '🔄', text: 'Easy rescheduling' },
            { icon: '💬', text: 'Zoom link included' },
          ].map(({ icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-white/70"
            >
              <span>{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>

        {/* Cal.com embed container */}
        <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl shadow-black/50">
          {/* Replace the placeholder below once you add your Cal.com username */}
          <div
            id="cal-inline"
            className="w-full min-h-[600px]"
            style={{ minHeight: 600 }}
          />

          {/* Placeholder shown while Cal.com isn't configured */}
          <noscript>
            <div className="w-full min-h-[400px] flex flex-col items-center justify-center gap-4 p-12 text-center">
              <span className="text-5xl">📅</span>
              <p className="text-white/60 text-lg">
                Please enable JavaScript to view the booking calendar.
              </p>
            </div>
          </noscript>
        </div>

        {/* Dev note */}
        <p className="text-center text-white/25 text-xs mt-6">
          To activate: replace <code className="text-fuchsia-400">your-username/dance-lesson</code> in{' '}
          <code className="text-fuchsia-400">components/BookingSection.tsx</code> with your Cal.com event link.
        </p>
      </div>

      {/* Cal.com embed script */}
      <Script
        src="https://app.cal.com/embed/embed.js"
        strategy="afterInteractive"
        onLoad={handleCalLoad}
      />
    </section>
  )
}
