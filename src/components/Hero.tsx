export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-4 overflow-hidden grid-pattern">
      {/* Ambient orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #050818)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full py-24 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>
            <div className="section-badge mb-8">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block pulse-dot"
                style={{ background: '#a5b4fc', color: '#a5b4fc' }}
              />
              Trusted by 1,000+ Businesses Worldwide
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6"
              style={{ color: '#f0f4ff' }}
            >
              Elevate Your{' '}
              <span className="gradient-text block sm:inline">
                Business
              </span>{' '}
              Today
            </h1>

            <p className="text-lg sm:text-xl leading-relaxed mb-10 max-w-xl" style={{ color: '#8b9dc8' }}>
              We provide innovative solutions that transform your business. With cutting-edge technology and an expert team, we deliver exceptional results that drive growth and success.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary text-base">
                Get Started
                <svg className="inline ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn-outline text-base">
                See Our Work
              </button>
            </div>

            {/* Stats row */}
            <div className="mt-14 flex items-center gap-8 sm:gap-12 flex-wrap">
              {[
                { value: '1,000+', label: 'Happy Clients' },
                { value: '99%', label: 'Satisfaction Rate' },
                { value: '24/7', label: 'Support' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span
                    className="text-3xl sm:text-4xl font-extrabold gradient-text leading-none"
                  >
                    {stat.value}
                  </span>
                  <span className="text-sm mt-1" style={{ color: '#4a5a82' }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md float-animate">
              {/* Main card */}
              <div
                className="glass-card rounded-2xl p-6 shadow-2xl"
                style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.1)' }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: '#4a5a82' }}>Revenue Growth</p>
                    <p className="text-sm font-bold" style={{ color: '#f0f4ff' }}>↑ 127% this quarter</p>
                  </div>
                </div>

                {/* Chart bars */}
                <div className="flex items-end gap-2 h-28 mb-4">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 100, 75, 85].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm transition-all duration-500"
                      style={{
                        height: `${h}%`,
                        background: i >= 9
                          ? 'linear-gradient(to top, #6366f1, #8b5cf6)'
                          : 'rgba(99,102,241,0.2)',
                      }}
                    />
                  ))}
                </div>

                <div className="flex justify-between text-xs" style={{ color: '#4a5a82' }}>
                  <span>Jan</span>
                  <span>Apr</span>
                  <span>Jul</span>
                  <span>Oct</span>
                  <span>Dec</span>
                </div>
              </div>

              {/* Floating mini cards */}
              <div
                className="absolute -top-6 -right-6 glass-card rounded-xl p-4 shadow-xl float-animate"
                style={{ animationDelay: '1s', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
              >
                <p className="text-xs font-medium mb-1" style={{ color: '#4a5a82' }}>New Clients</p>
                <p className="text-2xl font-extrabold" style={{ color: '#a5b4fc' }}>+48</p>
              </div>

              <div
                className="absolute -bottom-6 -left-6 glass-card rounded-xl p-4 shadow-xl float-animate"
                style={{ animationDelay: '2s', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <p className="text-xs font-semibold" style={{ color: '#f0f4ff' }}>All Systems Operational</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
