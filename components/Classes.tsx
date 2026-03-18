const classes = [
  {
    name: 'Salsa',
    emoji: '💃',
    level: 'All levels',
    duration: '60 min',
    price: '$35',
    description:
      'Fire up your footwork with Latin rhythm. Perfect for beginners and seasoned dancers alike.',
    gradient: 'from-orange-500 to-red-600',
    accent: 'text-orange-400',
    border: 'border-orange-500/30',
    glow: 'shadow-orange-500/20',
    tag: 'Most popular',
  },
  {
    name: 'Hip-Hop',
    emoji: '🕺',
    level: 'Beginner–Intermediate',
    duration: '60 min',
    price: '$35',
    description:
      'Grooves, isolations, and freestyle flow. Drop into the culture that moved the world.',
    gradient: 'from-fuchsia-600 to-purple-700',
    accent: 'text-fuchsia-400',
    border: 'border-fuchsia-500/30',
    glow: 'shadow-fuchsia-500/20',
    tag: 'Fan favourite',
  },
  {
    name: 'Contemporary',
    emoji: '🌀',
    level: 'Intermediate–Advanced',
    duration: '75 min',
    price: '$40',
    description:
      'Expressive movement, fluid technique, emotional storytelling through your body.',
    gradient: 'from-teal-500 to-cyan-600',
    accent: 'text-teal-400',
    border: 'border-teal-500/30',
    glow: 'shadow-teal-500/20',
    tag: null,
  },
  {
    name: 'Bachata',
    emoji: '🔥',
    level: 'All levels',
    duration: '60 min',
    price: '$35',
    description:
      'Sensual partner work with Dominican roots. Connection, rhythm, and a whole lot of feeling.',
    gradient: 'from-rose-500 to-pink-600',
    accent: 'text-rose-400',
    border: 'border-rose-500/30',
    glow: 'shadow-rose-500/20',
    tag: 'New',
  },
  {
    name: 'Ballet Basics',
    emoji: '🩰',
    level: 'Beginner',
    duration: '60 min',
    price: '$38',
    description:
      'Build the foundation. Posture, poise, and precise technique for any dance style.',
    gradient: 'from-violet-500 to-indigo-600',
    accent: 'text-violet-400',
    border: 'border-violet-500/30',
    glow: 'shadow-violet-500/20',
    tag: null,
  },
  {
    name: 'Afrobeats',
    emoji: '🌟',
    level: 'All levels',
    duration: '60 min',
    price: '$35',
    description:
      'High-energy, rhythmic, joyful. Connect with West African movement tradition in a modern setting.',
    gradient: 'from-yellow-500 to-orange-500',
    accent: 'text-yellow-400',
    border: 'border-yellow-500/30',
    glow: 'shadow-yellow-500/20',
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
