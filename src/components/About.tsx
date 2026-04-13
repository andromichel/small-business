const highlights = [
  'Expert team with a proven track record',
  'Customized solutions for every client',
  'Commitment to excellence and innovation',
  'Transparent communication and reporting',
];

const stats = [
  { value: '500+', label: 'Projects Completed', color: '#a5b4fc' },
  { value: '12+', label: 'Years of Experience', color: '#c4b5fd' },
  { value: '50+', label: 'Team Members', color: '#67e8f9' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-36 px-4 overflow-hidden">
      {/* Gradient divider top */}
      <div className="gradient-divider mb-0" />

      {/* Bg accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, #050818 0%, #07091a 50%, #050818 100%)',
        }}
      />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>
            <div className="section-badge mb-6">About Us</div>

            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-6" style={{ color: '#f0f4ff' }}>
              Why leading businesses{' '}
              <span className="gradient-text">choose us</span>
            </h2>

            <p className="text-lg leading-relaxed mb-8" style={{ color: '#8b9dc8' }}>
              With over a decade of experience, we&apos;ve helped hundreds of businesses achieve their goals through innovative solutions and strategic thinking.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-center gap-3.5">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="#a5b4fc" viewBox="0 0 24 24" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span style={{ color: '#c9d5f0', fontSize: '0.9375rem', fontWeight: 500 }}>{item}</span>
                </li>
              ))}
            </ul>

            <button className="btn-primary text-sm">
              Learn More About Us
            </button>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-1 gap-5">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card flex items-center gap-5">
                <div
                  className="w-1 h-12 rounded-full flex-shrink-0"
                  style={{ background: stat.color }}
                />
                <div>
                  <div className="text-4xl font-extrabold leading-none mb-1" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <p className="text-sm" style={{ color: '#8b9dc8' }}>{stat.label}</p>
                </div>
              </div>
            ))}

            {/* Partner logos placeholder */}
            <div
              className="rounded-2xl p-6 mt-2"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#4a5a82' }}>
                Trusted By
              </p>
              <div className="flex items-center gap-6 flex-wrap">
                {['Acme Corp', 'TechStart', 'GlobalCo', 'InnovateLab'].map((name, i) => (
                  <span
                    key={i}
                    className="text-sm font-bold"
                    style={{ color: '#4a5a82', letterSpacing: '0.025em' }}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="gradient-divider mt-24" />
    </section>
  );
}
