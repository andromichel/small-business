interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  initials: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStart',
    content: 'They transformed our business completely. The team was professional, responsive, and delivered beyond expectations. Highly recommended!',
    initials: 'SJ',
    color: '#6366f1',
  },
  {
    name: 'Michael Chen',
    role: 'Founder',
    company: 'Innovation Labs',
    content: 'Outstanding service from start to finish. Their strategic approach helped us scale our operations efficiently and effectively.',
    initials: 'MC',
    color: '#8b5cf6',
  },
  {
    name: 'Emma Rodriguez',
    role: 'Director',
    company: 'Global Solutions',
    content: 'The expertise and dedication of the team made all the difference. We saw significant improvements in our metrics within months.',
    initials: 'ER',
    color: '#06b6d4',
  },
  {
    name: 'David Kim',
    role: 'Owner',
    company: 'Creative Studio',
    content: 'Exceptional attention to detail and customer service. They understood our vision and executed it flawlessly. Outstanding work.',
    initials: 'DK',
    color: '#a78bfa',
  },
];

const StarRating = () => (
  <div className="flex gap-1 mb-5">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4" fill="#fbbf24" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-36 px-4 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <div className="section-badge mb-6 mx-auto inline-flex">Testimonials</div>
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-5" style={{ color: '#f0f4ff' }}>
            Loved by clients{' '}
            <span className="gradient-text">worldwide</span>
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#8b9dc8' }}>
            Don&apos;t just take our word for it — hear what our satisfied clients have to say about their experience with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <div key={index} className="testimonial-card group">
              {/* Quote icon */}
              <div className="mb-4 opacity-30">
                <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
                  <path d="M0 24V14.4C0 6.4 4.26667 1.6 12.8 0L14.4 2.8C10.2667 3.6 8.26667 6.13333 8 10.4H14.4V24H0ZM17.6 24V14.4C17.6 6.4 21.8667 1.6 30.4 0L32 2.8C27.8667 3.6 25.8667 6.13333 25.6 10.4H32V24H17.6Z" fill="#a5b4fc"/>
                </svg>
              </div>

              <StarRating />

              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: '#c9d5f0', fontStyle: 'italic', fontSize: '0.9375rem' }}
              >
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#f0f4ff' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: '#4a5a82' }}>
                    {t.role} at {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
