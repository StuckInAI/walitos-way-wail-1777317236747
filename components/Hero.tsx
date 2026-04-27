'use client';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(200,169,110,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #c8a96e 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-3 mb-8">
          <div className="w-8 h-px bg-brand-accent" />
          <span className="text-brand-accent text-xs font-semibold uppercase tracking-[0.3em]">
            The Official List
          </span>
          <div className="w-8 h-px bg-brand-accent" />
        </div>

        {/* Title */}
        <h1
          className="text-7xl md:text-9xl font-black text-brand-white leading-none mb-6 tracking-tighter"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Walito&apos;s
          <br />
          <span
            className="text-transparent"
            style={{
              WebkitTextStroke: '1px #c8a96e',
            }}
          >
            Way
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-brand-muted text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-12">
          People keep asking, so here it is — everything I actually rate.
          Tech, fashion, art, and the places you need to visit.
        </p>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 md:gap-16">
          {[
            { num: '40+', label: 'Picks' },
            { num: '4', label: 'Categories' },
            { num: '0', label: 'Ads' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl md:text-4xl font-black text-brand-accent"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {stat.num}
              </div>
              <div className="text-brand-muted text-xs uppercase tracking-widest mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="mt-16 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-brand-muted text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-brand-accent opacity-60" />
        </div>
      </div>
    </section>
  );
}
