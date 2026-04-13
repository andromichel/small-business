import { ReactNode } from 'react';

interface ServiceCard {
  icon: ReactNode;
  title: string;
  description: string;
  tag: string;
}

const services: ServiceCard[] = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Business Strategy',
    description: 'Comprehensive strategy planning to align your goals with market opportunities and drive sustainable, long-term growth.',
    tag: 'Strategy',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Creative Design',
    description: 'Beautiful, user-centric designs that capture your brand essence and engage your target audience effectively.',
    tag: 'Design',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4m0 0l-4 4m4-4H3" />
      </svg>
    ),
    title: 'Web Development',
    description: 'Cutting-edge web solutions built with the latest technologies for optimal performance and infinite scalability.',
    tag: 'Development',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.172l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: '24/7 Support',
    description: 'Dedicated support team available round-the-clock to ensure your business always runs at peak performance.',
    tag: 'Support',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-36 px-4 overflow-hidden">
      {/* Subtle bg accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-20">
          <div className="section-badge mb-6">Our Services</div>
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-5" style={{ color: '#f0f4ff' }}>
            Everything you need to{' '}
            <span className="gradient-text">scale faster</span>
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#8b9dc8' }}>
            We provide comprehensive solutions tailored to transform your business and consistently exceed your expectations.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div key={index} className="service-card group">
              <div className="relative z-10">
                {/* Tag */}
                <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#4a5a82' }}>
                  {service.tag}
                </div>

                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div className="icon-box text-white" style={{ color: 'white' }}>
                    {service.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#f0f4ff' }}>
                      {service.title}
                    </h3>
                    <p className="leading-relaxed" style={{ color: '#8b9dc8', fontSize: '0.9375rem' }}>
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Learn more link */}
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all duration-300" style={{ color: '#a5b4fc' }}>
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
