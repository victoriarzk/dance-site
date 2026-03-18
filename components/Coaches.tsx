const coaches = [
  {
    name: 'Sofia Reyes',
    specialty: 'Salsa & Bachata',
    bio: '10+ years of performance and teaching across Latin America and Europe. Former principal dancer at Festival Cali.',
    instagram: '@sofia.moves',
    instagramUrl: 'https://instagram.com',
    emoji: '💃',
    gradient: 'from-orange-500 to-pink-600',
    color: 'text-orange-400',
    lessons: '420+ lessons taught',
    rating: '4.98',
    availability: 'Mon, Wed, Fri',
  },
  {
    name: 'Marcus Cole',
    specialty: 'Hip-Hop & Afrobeats',
    bio: 'Choreographer and educator who has trained with world-renowned artists. Known for high-energy and culture-driven classes.',
    instagram: '@marcusondabeat',
    instagramUrl: 'https://instagram.com',
    emoji: '🕺',
    gradient: 'from-fuchsia-600 to-violet-700',
    color: 'text-fuchsia-400',
    lessons: '380+ lessons taught',
    rating: '4.97',
    availability: 'Tue, Thu, Sat',
  },
  {
    name: 'Lena Novak',
    specialty: 'Contemporary & Ballet',
    bio: 'Trained at the Royal Academy of Dance. Her contemporary fusion classes blend classical technique with expressive freedom.',
    instagram: '@lena.studio',
    instagramUrl: 'https://instagram.com',
    emoji: '🩰',
    gradient: 'from-teal-500 to-indigo-600',
    color: 'text-teal-400',
    lessons: '290+ lessons taught',
    rating: '5.00',
    availability: 'Mon–Sat',
  },
]

function StarIcon() {
  return (
    <svg
      className="w-4 h-4 fill-yellow-400 text-yellow-400"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

export default function Coaches() {
  return (
    <section id="coaches" className="py-28 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="text-pink-400 font-medium text-sm uppercase tracking-widest mb-3">
            Your coaches
          </p>
          <h2 className="font-display font-black text-5xl md:text-6xl text-white leading-none">
            Meet the{' '}
            <span className="gradient-text">crew.</span>
          </h2>
          <p className="text-white/40 text-base mt-4 max-w-md mx-auto">
            World-class teachers who bring passion, technique, and real energy to every session.
          </p>
        </div>

        {/* Coach cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coaches.map((coach) => (
            <div
              key={coach.name}
              className="group relative rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Header gradient block */}
              <div
                className={`h-36 bg-gradient-to-br ${coach.gradient} flex items-center justify-center text-7xl relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/10" />
                <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {coach.emoji}
                </span>
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col gap-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-white">
                    {coach.name}
                  </h3>
                  <p className={`text-sm font-semibold ${coach.color} mt-0.5`}>
                    {coach.specialty}
                  </p>
                </div>

                <p className="text-white/50 text-sm leading-relaxed">
                  {coach.bio}
                </p>

                {/* Stats */}
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5">
                    <StarIcon />
                    <span className="text-white font-semibold text-sm">
                      {coach.rating}
                    </span>
                  </div>
                  <span className="text-white/30 text-sm">{coach.lessons}</span>
                </div>

                {/* Availability */}
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                  Available: {coach.availability}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-1">
                  <a
                    href={coach.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    {coach.instagram}
                  </a>
                </div>

                <a
                  href="#book"
                  className={`mt-2 w-full text-center text-sm font-semibold text-white bg-gradient-to-r ${coach.gradient} rounded-xl py-3 hover:opacity-90 transition-opacity`}
                >
                  Book with {coach.name.split(' ')[0]}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
