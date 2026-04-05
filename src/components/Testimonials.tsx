interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechStart',
    content: 'They transformed our business completely. The team was professional, responsive, and delivered beyond expectations. Highly recommended!',
    avatar: '👩‍💼',
  },
  {
    name: 'Michael Chen',
    role: 'Founder at Innovation Labs',
    content: 'Outstanding service from start to finish. Their strategic approach helped us scale our operations efficiently and effectively.',
    avatar: '👨‍💼',
  },
  {
    name: 'Emma Rodriguez',
    role: 'Director at Global Solutions',
    content: 'The expertise and dedication of the team made all the difference. We saw significant improvements in our metrics within months.',
    avatar: '👩‍🔬',
  },
  {
    name: 'David Kim',
    role: 'Owner at Creative Studio',
    content: 'Exceptional attention to detail and customer service. They understood our vision and executed it flawlessly.',
    avatar: '👨‍🎨',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-6">
            <span className="text-sm font-semibold text-blue-700">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Loved by Clients Worldwide
          </h2>
          <p className="text-lg text-gray-600">
            Don&apos;t just take our word for it - hear what our satisfied clients have to say about their experience with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg text-gray-700 mb-6 leading-relaxed italic">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
