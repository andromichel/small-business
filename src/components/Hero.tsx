export default function Hero() {
  return (
    <section className="relative px-4 py-20 sm:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-sky-50 pointer-events-none" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100 to-transparent rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-gradient-to-tr from-purple-100 to-transparent rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-8">
            <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-blue-700">Welcome to Excellence</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Elevate Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Business</span> Today
          </h1>

          {/* Subheading */}
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
            We provide innovative solutions that transform your business. With cutting-edge technology and expert team, we deliver exceptional results that drive growth and success.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Get Started
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 sm:gap-12 max-w-2xl">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gray-900">1000+</p>
              <p className="text-sm sm:text-base text-gray-600 mt-2">Happy Clients</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gray-900">99%</p>
              <p className="text-sm sm:text-base text-gray-600 mt-2">Satisfaction Rate</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gray-900">24/7</p>
              <p className="text-sm sm:text-base text-gray-600 mt-2">Support Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
