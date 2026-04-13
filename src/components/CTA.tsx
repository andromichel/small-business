export default function CTA() {
  return (
    <section className="relative py-24 sm:py-36 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.12) 50%, rgba(6,182,212,0.1) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            borderTop: '1px solid rgba(99,102,241,0.15)',
            borderBottom: '1px solid rgba(99,102,241,0.15)',
          }}
        />
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.08) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Center glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(99,102,241,0.2) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="section-badge mb-8 inline-flex">Ready to Start?</div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6" style={{ color: '#f0f4ff' }}>
          Ready to transform your{' '}
          <span className="gradient-text">business?</span>
        </h2>

        <p className="text-lg sm:text-xl leading-relaxed mb-12 max-w-xl mx-auto" style={{ color: '#8b9dc8' }}>
          Join thousands of successful businesses that have partnered with us to achieve their goals and exceed expectations.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary text-base">
            Get Started Now
          </button>
          <button className="btn-outline text-base">
            Schedule a Call
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-14 flex flex-wrap justify-center items-center gap-8">
          {[
            { icon: '🔒', text: 'No long-term contracts' },
            { icon: '⚡', text: 'Fast onboarding' },
            { icon: '💬', text: '24/7 support included' },
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2 text-sm" style={{ color: '#4a5a82' }}>
              <span>{badge.icon}</span>
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
