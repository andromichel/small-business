export default function CTA() {
  return (
    <section className="relative py-20 sm:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-pattern pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl text-blue-100 mb-10 leading-relaxed">
          Join thousands of successful businesses that have partnered with us to achieve their goals and exceed expectations.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 hover:scale-105 transition-all shadow-lg">
            Get Started Now
          </button>
          <button className="px-10 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all">
            Schedule a Call
          </button>
        </div>
      </div>
    </section>
  );
}
