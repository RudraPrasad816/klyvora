export const Testimonials = () => {
  const testimonials = [
    {
      quote: "ProjectFlow transformed how our team collaborates. We delivered 40% more projects on time in just 3 months!",
      author: "Sarah Chen",
      role: "Engineering Manager",
      company: "TechCorp",
      avatar: "👩‍💻"
    },
    {
      quote: "The best project management tool we've used. Intuitive, powerful, and the integrations are seamless.",
      author: "Michael Rodriguez",
      role: "Product Owner",
      company: "InnovateLab",
      avatar: "👨‍💼"
    },
    {
      quote: "We reduced meeting time by 60% because everyone can see project status in real-time. Game changer!",
      author: "Emily Watson",
      role: "Scrum Master",
      company: "AgileWorks",
      avatar: "👩‍🔬"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Loved by <span className="text-cyan-600 dark:text-cyan-400">Teams Worldwide</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            See what our customers have to say about transforming their workflow
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 relative"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 left-8">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-white text-2xl font-serif">
                  "
                </div>
              </div>

              <div className="mt-4">
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">10,000+</div>
              <div className="text-gray-600 dark:text-gray-400">Active Teams</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">50,000+</div>
              <div className="text-gray-600 dark:text-gray-400">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">99.9%</div>
              <div className="text-gray-600 dark:text-gray-400">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">4.9/5</div>
              <div className="text-gray-600 dark:text-gray-400">Customer Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
