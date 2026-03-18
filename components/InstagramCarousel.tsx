'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, MessageCircle, Bookmark, Share2, Play } from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO SWAP IN REAL CONTENT:
//
// Instagram post/reel:
//   Set platform: 'instagram', embedUrl: 'https://www.instagram.com/p/SHORTCODE/embed/'
//
// TikTok video:
//   Set platform: 'tiktok', embedUrl: 'https://www.tiktok.com/embed/v2/VIDEO_ID'
//
// Photo (local or external):
//   Keep platform: 'photo', set photoUrl to your image URL.
//
// The placeholder stock photos below are from Unsplash (free to use).
// ─────────────────────────────────────────────────────────────────────────────
// ✏️ HOW TO ADD YOUR OWN INSTAGRAM PHOTOS:
//
// Option A — Embed a real Instagram post/reel:
//   1. Go to your post on Instagram
//   2. Click ··· → Embed → copy the URL inside src="..."
//   3. Paste it into embedUrl below (leave photoUrl as is for the fallback)
//
// Option B — Use a direct photo URL:
//   Set photoUrl to any image URL (e.g. from your website or a CDN)
//   Leave embedUrl as ''
//
// ✏️ Update "coach", "handle", and "caption" with your own content.
// ✏️ Update the Instagram link in the header below to your real profile.

const posts = [
  {
    id: 1,
    coach: 'Victoria',
    handle: '@victoriarzk', // ✏️ Update with your real handle
    platform: 'instagram' as const,
    type: 'reel',
    caption: '🔥 Hip-Hop session — feel the beat, own the floor. New slots open this week!',
    likes: '—',
    comments: '—',
    emoji: '🕺',
    accentColor: 'text-fuchsia-400',
    avatarGradient: 'from-fuchsia-600 to-violet-700',
    photoUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=700&fit=crop&auto=format',
    embedUrl: '', // ✏️ Paste your Instagram embed URL here to show the real post
  },
  {
    id: 2,
    coach: 'Victoria',
    handle: '@victoriarzk',
    platform: 'instagram' as const,
    type: 'reel',
    caption: 'Choreography breakdown 🎬 Every count matters. Book your class and learn this routine!',
    likes: '—',
    comments: '—',
    emoji: '🎬',
    accentColor: 'text-purple-400',
    avatarGradient: 'from-zinc-700 to-fuchsia-700',
    photoUrl: 'https://images.unsplash.com/photo-1535525153412-5a042b9d8f27?w=600&h=700&fit=crop&auto=format',
    embedUrl: '',
  },
  {
    id: 3,
    coach: 'Victoria',
    handle: '@victoriarzk',
    platform: 'instagram' as const,
    type: 'post',
    caption: 'Breaking fundamentals 💥 Toprock, footwork, freeze. This is where it starts.',
    likes: '—',
    comments: '—',
    emoji: '💥',
    accentColor: 'text-orange-400',
    avatarGradient: 'from-orange-500 to-red-600',
    photoUrl: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&h=700&fit=crop&auto=format',
    embedUrl: '',
  },
  {
    id: 4,
    coach: 'Victoria',
    handle: '@victoriarzk',
    platform: 'instagram' as const,
    type: 'reel',
    caption: 'Popping & Locking vibes 🤖 Hit, wave, freeze. Pure groove, pure control.',
    likes: '—',
    comments: '—',
    emoji: '🤖',
    accentColor: 'text-cyan-400',
    avatarGradient: 'from-cyan-500 to-blue-600',
    photoUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=700&fit=crop&auto=format',
    embedUrl: '',
  },
  {
    id: 5,
    coach: 'Victoria',
    handle: '@victoriarzk',
    platform: 'instagram' as const,
    type: 'reel',
    caption: 'Waacking session recap 💫 Fierce lines, big energy. Beginners welcome — always.',
    likes: '—',
    comments: '—',
    emoji: '💫',
    accentColor: 'text-pink-400',
    avatarGradient: 'from-pink-500 to-rose-600',
    photoUrl: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=600&h=700&fit=crop&auto=format',
    embedUrl: '',
  },
  {
    id: 6,
    coach: 'Victoria',
    handle: '@victoriarzk',
    platform: 'instagram' as const,
    type: 'post',
    caption: 'Krump is emotion 🔥 Raw, powerful, and deeply expressive. Ready to feel it?',
    likes: '—',
    comments: '—',
    emoji: '🔥',
    accentColor: 'text-red-400',
    avatarGradient: 'from-red-600 to-orange-600',
    photoUrl: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&h=700&fit=crop&auto=format',
    embedUrl: '',
  },
]

type Post = typeof posts[number]

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.31 6.31 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

function MediaBadge({ platform, type }: { platform: Post['platform']; type: string }) {
  if (platform === 'tiktok') {
    return (
      <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1 text-white text-xs font-semibold">
        <TikTokIcon className="w-3 h-3" />
        TikTok
      </div>
    )
  }
  if (type === 'reel') {
    return (
      <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1 text-white text-xs font-semibold">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
        Reel
      </div>
    )
  }
  return null
}

function CardMedia({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false)

  // If a real embed URL is provided, show the iframe
  if (post.embedUrl) {
    return (
      <div className="relative h-80 overflow-hidden bg-black">
        <iframe
          src={post.embedUrl}
          className="w-full h-full border-0"
          scrolling="no"
          allowTransparency
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
        />
      </div>
    )
  }

  // Otherwise show the placeholder photo
  return (
    <div className="relative h-80 overflow-hidden bg-[#111] group/media">
      {/* Photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={post.photoUrl}
        alt={`${post.coach} — ${post.caption.slice(0, 40)}`}
        className="w-full h-full object-cover transition-transform duration-700 group-hover/media:scale-105"
        loading="lazy"
      />

      {/* Dark gradient overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

      {/* Platform badge */}
      <MediaBadge platform={post.platform} type={post.type} />

      {/* Platform icon top-left */}
      <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm rounded-full p-1.5">
        {post.platform === 'tiktok' ? (
          <TikTokIcon className="w-4 h-4 text-white" />
        ) : (
          <InstagramIcon className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Play button for reels/tiktok */}
      {(post.type === 'reel' || post.platform === 'tiktok') && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/media:opacity-100 transition-opacity duration-200">
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
            <Play size={20} className="text-white ml-1" fill="white" />
          </div>
        </div>
      )}

      {/* Quick-like on the right side (Instagram style) */}
      <div className="absolute right-3 bottom-4 flex flex-col items-center gap-3">
        <button
          onClick={() => setLiked(!liked)}
          className="flex flex-col items-center gap-0.5"
          aria-label="Like"
        >
          <Heart
            size={22}
            className={`transition-all duration-200 drop-shadow ${liked ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white'}`}
          />
          <span className="text-white text-[10px] font-semibold drop-shadow">
            {post.likes}
          </span>
        </button>
        <button className="flex flex-col items-center gap-0.5" aria-label="Comment">
          <MessageCircle size={20} className="text-white drop-shadow" />
          <span className="text-white text-[10px] font-semibold drop-shadow">
            {post.comments}
          </span>
        </button>
        <button aria-label="Bookmark">
          <Bookmark size={20} className="text-white drop-shadow" />
        </button>
        <button aria-label="Share">
          <Share2 size={18} className="text-white drop-shadow" />
        </button>
      </div>

      {/* Caption preview over photo */}
      <div className="absolute bottom-4 left-4 right-12 pr-1">
        <p className="text-white text-[11px] leading-relaxed line-clamp-2 drop-shadow font-medium">
          {post.caption}
        </p>
      </div>
    </div>
  )
}

export default function InstagramCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const amount = 310
    scrollRef.current.scrollBy({
      left: direction === 'right' ? amount : -amount,
      behavior: 'smooth',
    })
  }

  return (
    <section id="instagram" className="py-28 bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="text-pink-400 font-medium text-sm uppercase tracking-widest mb-3">
              Follow along
            </p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-white leading-none">
              See me{' '}
              <span className="gradient-text">in action.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Scroll buttons */}
            <button
              onClick={() => scroll('left')}
              className="w-11 h-11 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-11 h-11 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>

            {/* Social links */}
            <a
              href="https://instagram.com/victoriarzk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-fuchsia-500 to-orange-400 text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
              <InstagramIcon className="w-4 h-4" />
              @victoriarzk {/* ✏️ Update with your real handle */}
            </a>
          </div>
        </div>
      </div>

      {/* Scrollable cards — full bleed */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-6 md:px-[calc((100vw-80rem)/2+1.5rem)] pb-4"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex-shrink-0 w-[280px] rounded-3xl overflow-hidden border border-white/10 bg-[#161616] hover:border-white/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            style={{ scrollSnapAlign: 'start' }}
          >
            {/* Photo / Video / Embed */}
            <CardMedia post={post} />

            {/* Card footer — coach info */}
            <div className="px-4 py-3 flex items-center gap-3 border-t border-white/10">
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${post.avatarGradient} flex items-center justify-center text-base flex-shrink-0`}
              >
                {post.emoji}
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-semibold truncate">{post.coach}</p>
                <p className={`text-xs ${post.accentColor} truncate`}>{post.handle}</p>
              </div>
              <a
                href="#book"
                className="ml-auto flex-shrink-0 text-[11px] font-bold text-white bg-white/10 hover:bg-white/20 rounded-full px-3 py-1.5 transition-colors"
              >
                Book
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Swap-in tip */}
      <div className="max-w-7xl mx-auto px-6 mt-8">
        <div className="glass rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-3 text-sm">
          <span className="text-2xl flex-shrink-0">📸</span>
          <p className="text-white/50">
            <strong className="text-white/80">To show your real Instagram photos:</strong>{' '}
            Open <code className="text-fuchsia-400">components/InstagramCarousel.tsx</code>, find any post,
            and set <code className="text-fuchsia-400">embedUrl</code> to your Instagram embed URL.
            On Instagram: go to your post → click ··· → <em>Embed</em> → copy the URL inside <code className="text-fuchsia-400">src="..."</code>.
            Or set <code className="text-fuchsia-400">photoUrl</code> to any direct image link.
          </p>
        </div>
      </div>
    </section>
  )
}
