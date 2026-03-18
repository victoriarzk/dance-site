const classes = [
  {
    name: 'Hip-Hop Fundamentals',
    emoji: '🕺',
    level: 'Beginner',
    duration: '60 min',
    price: '€35',
    description:
      'Grooves, rhythm, and foundational movement. Learn the culture, attitude, and footwork that started it all.',
    gradient: 'from-fuchsia-600 to-purple-700',
    accent: 'text-fuchsia-400',
    border: 'border-fuchsia-500/30',
    glow: 'shadow-fuchsia-500/20',
    tag: 'Most popular',
  },
  {
    name: 'Choreography',
    emoji: '🎬',
    level: 'All levels',
    duration: '75 min',
    price: '€40',
    description:
      'Learn full routines from start to finish. Build musicality, spacing, and performance presence.',
    gradient: 'from-zinc-700 to-fuchsia-700',
    accent: 'text-purple-400',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
    tag: 'Fan favourite',
  },
  {
    name: 'Breaking',
    emoji: '💥',
    level: 'Beginner–Intermediate',
    duration: '60 min',
    price: '€35',
    description:
      'Toprock, footwork, freezes, and power moves. Dive into the original b-boy/b-girl culture.',
    gradient: 'from-orange-500 to-red-600',
    accent: 'text-orange-400',
    border: 'border-orange-500/30',
    glow: 'shadow-orange-500/20',
    tag: null,
  },
  {
    name: 'Popping & Locking',
    emoji: '🤖',
    level: 'All levels',
    duration: '60 min',
    price: '€35',
    description:
      'Master isolations, hits, and the funky flow of West Coast street styles.',
    gradient: 'from-cyan-500 to-blue-600',
    accent: 'text-cyan-400',
    border: 'border-cyan-500/30',
    glow: 'shadow-cyan-500/20',
    tag: 'New',
  },
  {
    name: 'Krump',
    emoji: '🔥',
    level: 'Intermediate',
    duration: '60 min',
    price: '€35',
    description:
      'Raw, expressive, explosive. Krump is movement as pure emotion — stomp, chest pop, and release.',
    gradient: 'from-red-600 to-orange-600',
    accent: 'text-red-400',
    border: 'border-red-500/30',
    glow: 'shadow-red-500/20',
    tag: null,
  },
  {
    name: 'Waacking',
    emoji: '💫',
    level: 'All levels',
    duration: '60 min',
    price: '€35',
    description:
      'Born in the underground clubs of the 70s. Fierce arm lines, dramatic poses, and pure attitude.',
    gradient: 'from-pink-500 to-rose-600',
    accent: 'text-pink-400',
    border: 'border-pink-500/30',
    glow: 'shadow-pink-500/20',
    tag: 'Trending',
  },
]

export default function Classes() {
  return (
    <section id="classes" className="py-28 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-fuchsia-400 font-medium text-sm uppercase tracking-widest mb-3">
              What we teach
            </p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-white leading-none">
              Pick your
              <br />
              <span className="gradient-text">style.</span>
            </h2>
          </div>
          <p className="text-white/50 text-base max-w-sm md:text-right">
            All classes are live, one-on-one or small group, with payment handled through Cal.com + Stripe before your session.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {classes.map((cls) => (
            <div
              key={cls.name}
              className={`relative group rounded-2xl border ${cls.border} bg-white/[0.03] hover:bg-white/[0.06] p-7 flex flex-col gap-4 transition-all duration-300 hover:shadow-2xl ${cls.glow} cursor-pointer overflow-hidden`}
            >
              {/* Tag */}
              {cls.tag && (
                <span
                  className={`absolute top-5 right-5 text-xs font-bold ${cls.accent} bg-white/10 px-2.5 py-1 rounded-full`}
                >
                  {cls.tag}
                </span>
              )}

              {/* Emoji + gradient glow on hover */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cls.gradient} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {cls.emoji}
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl text-white mb-1">
                  {cls.name}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {cls.description}
                </p>
              </div>

              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/10">
                <span className="text-white/40 text-xs">{cls.level}</span>
                <span className="text-white/40 text-xs">•</span>
                <span className="text-white/40 text-xs">{cls.duration}</span>
                <span className={`ml-auto font-display font-bold text-xl ${cls.accent}`}>
                  {cls.price}
                </span>
              </div>

              <a
                href="#book"
                className={`w-full text-center text-sm font-semibold text-white bg-gradient-to-r ${cls.gradient} rounded-xl py-3 hover:opacity-90 transition-opacity`}
              >
                Book this class
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
