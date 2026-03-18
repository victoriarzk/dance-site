'use client'

import { useRef } from 'react'
import { Play } from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Replace photoUrl with your own images, or set embedUrl to activate a real
// Instagram/TikTok embed (same pattern as InstagramCarousel).
// ─────────────────────────────────────────────────────────────────────────────
const styles = [
  {
    name: 'Old School',
    emoji: '🎤',
    type: 'reel',
    platform: 'instagram',
    tag: 'Classic vibes',
    photoUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=560&fit=crop&auto=format',
    gradient: 'from-yellow-500 to-orange-500',
    accent: '#fbbf24',
  },
  {
    name: 'Breaking',
    emoji: '💥',
    type: 'reel',
    platform: 'tiktok',
    tag: 'Power moves',
    photoUrl: 'https://images.unsplash.com/photo-1535525153412-5a042b9d8f27?w=400&h=560&fit=crop&auto=format',
    gradient: 'from-fuchsia-600 to-purple-700',
    accent: '#e879f9',
  },
  {
    name: 'Popping',
    emoji: '🤖',
    type: 'reel',
    platform: 'instagram',
    tag: 'Isolation & groove',
    photoUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=560&fit=crop&auto=format',
    gradient: 'from-cyan-500 to-blue-600',
    accent: '#22d3ee',
  },
  {
    name: 'Locking',
    emoji: '🔒',
    type: 'post',
    platform: 'instagram',
    tag: 'Funk style',
    photoUrl: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=400&h=560&fit=crop&auto=format',
    gradient: 'from-amber-500 to-yellow-400',
    accent: '#f59e0b',
  },
  {
    name: 'Krump',
    emoji: '🔥',
    type: 'reel',
    platform: 'tiktok',
    tag: 'Raw energy',
    photoUrl: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=400&h=560&fit=crop&auto=format',
    gradient: 'from-red-600 to-orange-600',
    accent: '#ef4444',
  },
  {
    name: 'House',
    emoji: '🏠',
    type: 'reel',
    platform: 'tiktok',
    tag: 'Underground roots',
    photoUrl: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&h=560&fit=crop&auto=format',
    gradient: 'from-teal-500 to-green-600',
    accent: '#14b8a6',
  },
  {
    name: 'Waacking',
    emoji: '💫',
    type: 'reel',
    platform: 'instagram',
    tag: 'Fierce & fabulous',
    photoUrl: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=400&h=560&fit=crop&auto=format&q=80&sat=-20',
    gradient: 'from-pink-500 to-rose-600',
    accent: '#ec4899',
  },
  {
    name: 'Choreo',
    emoji: '🎬',
    type: 'reel',
    platform: 'instagram',
    tag: 'Sequence & flow',
    photoUrl: 'https://images.unsplash.com/photo-1535525153412-5a042b9d8f27?w=400&h=560&fit=crop&auto=format&q=80&sat=30',
    gradient: 'from-zinc-700 to-fuchsia-700',
    accent: '#c084fc',
  },
]

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.31 6.31 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

export default function StyleCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <section className="py-16 bg-[#0a0a0a] overflow-hidden">
      {/* Auto-scrolling strip — two copies for seamless loop */}
      <div className="relative">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#0a0a0a] to-transparent" />

        <div
          ref={scrollRef}
          className="flex gap-4 w-max"
          style={{ animation: 'marquee 40s linear infinite' }}
        >
          {/* Render twice for seamless loop */}
          {[...styles, ...styles].map((style, i) => (
            <div
              key={i}
              className="group relative flex-shrink-0 w-[200px] h-[280px] rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:z-10"
            >
              {/* Photo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={style.photoUrl}
                alt={style.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Platform badge */}
              <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-sm rounded-full p-1.5">
                {style.platform === 'tiktok' ? (
                  <TikTokIcon className="w-3.5 h-3.5 text-white" />
                ) : (
                  <InstagramIcon className="w-3.5 h-3.5 text-white" />
                )}
              </div>

              {/* Play button on hover */}
              {style.type === 'reel' && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                    <Play size={16} className="text-white ml-0.5" fill="white" />
                  </div>
                </div>
              )}

              {/* Bottom text */}
              <div className="absolute bottom-0 left-0 right-0 p-3.5">
                {/* Tag chip */}
                <div
                  className="inline-flex items-center text-[10px] font-bold rounded-full px-2 py-0.5 mb-2"
                  style={{ background: style.accent + '33', color: style.accent }}
                >
                  {style.tag}
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white font-display font-black text-xl leading-none">
                      {style.name}
                    </p>
                    <p className="text-white/50 text-xs mt-0.5">{style.emoji}</p>
                  </div>
                  <a
                    href="#book"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[11px] font-bold text-white rounded-full px-3 py-1.5 transition-all"
                    style={{ background: style.accent }}
                  >
                    Book
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
