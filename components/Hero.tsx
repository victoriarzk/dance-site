'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Subtle parallax on mouse move
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX / innerWidth - 0.5) * 20
      const y = (clientY / innerHeight - 0.5) * 20
      const blobs = container.querySelectorAll<HTMLElement>('.parallax-blob')
      blobs.forEach((blob, i) => {
        const factor = (i + 1) * 0.4
        blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Animated blobs */}
      <div className="parallax-blob absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-fuchsia-600/30 blur-[120px] transition-transform duration-300 ease-out" />
      <div className="parallax-blob absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-orange-500/25 blur-[140px] transition-transform duration-300 ease-out" />
      <div className="parallax-blob absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-pink-500/20 blur-[100px] transition-transform duration-300 ease-out" />

      {/* Floating badge */}
      <div className="relative z-10 mb-8 inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm font-medium text-white/80 animate-[fade-up_0.6s_ease_forwards]">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        Booking open — spots available this week
      </div>

      {/* Main headline */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h1 className="font-display font-black text-[clamp(3rem,10vw,8rem)] leading-[0.95] tracking-tight mb-6 animate-[fade-up_0.7s_0.1s_ease_forwards] opacity-0">
          <span className="block text-white">HIT.</span>
          <span className="block gradient-text">FEEL.</span>
          <span className="block text-white">FLOW.</span>
        </h1>

        <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed animate-[fade-up_0.7s_0.25s_ease_forwards] opacity-0">
          Online Hip-Hop & Choreography lessons with Victoria. Book a session, pay securely, and dance — anywhere, anytime.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-[fade-up_0.7s_0.35s_ease_forwards] opacity-0">
          <a
            href="#book"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-400 text-white font-bold text-base px-8 py-4 rounded-full shadow-xl shadow-fuchsia-500/30 hover:opacity-90 hover:scale-105 transition-all duration-200"
          >
            Book a Class
            <span className="text-xl">→</span>
          </a>
          <a
            href="#classes"
            className="inline-flex items-center justify-center gap-2 glass text-white font-semibold text-base px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-200"
          >
            Explore styles
          </a>
        </div>
      </div>

      {/* Floating emoji decorations */}
      <div className="absolute top-[20%] left-[8%] text-4xl animate-[float_7s_ease-in-out_infinite] opacity-60 hidden md:block select-none">
        🕺
      </div>
      <div className="absolute top-[30%] right-[10%] text-3xl animate-[float_9s_ease-in-out_infinite_1s] opacity-60 hidden md:block select-none">
        💃
      </div>
      <div className="absolute bottom-[25%] left-[15%] text-2xl animate-[float_8s_ease-in-out_infinite_0.5s] opacity-40 hidden md:block select-none">
        🎵
      </div>
      <div className="absolute bottom-[20%] right-[14%] text-2xl animate-[float_6s_ease-in-out_infinite_2s] opacity-40 hidden md:block select-none">
        ✨
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 text-xs">
        <span>scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
