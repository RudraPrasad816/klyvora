import { useState, useEffect, useRef } from 'react';

export const AboutUs = () => {
  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const containerHeight = container.offsetHeight;
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress (0 to 1)
      const scrolled = -rect.top;
      const totalScroll = containerHeight - viewportHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));
      
      // Determine active section (0-6)
      const sectionIndex = Math.min(6, Math.floor(progress * 7));
      setActiveSection(sectionIndex);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    {
      title: 'About ProjectFlow',
      subtitle: 'Empowering teams to deliver excellence through intelligent project management',
      type: 'hero'
    },
    {
      title: 'Our Story',
      type: 'story'
    },
    {
      title: 'Mission & Vision',
      type: 'mission'
    },
    {
      title: 'Our Core Values',
      type: 'values'
    },
    {
      title: 'By the Numbers',
      type: 'stats'
    },
    {
      title: 'Why Choose ProjectFlow?',
      type: 'why'
    },
    {
      title: 'Ready to Transform Your Workflow?',
      type: 'cta'
    }
  ];

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-white dark:bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 w-full">
          
          {/* Section 0: Hero Title - Static (no animation) */}
          <div className="transition-all duration-700 ease-out opacity-100 translate-y-0">
            <div className="text-center py-20">
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="text-gray-900 dark:text-white">About </span>
                <span className="text-cyan-600 dark:text-cyan-400">ProjectFlow</span>
              </h1>
              <p className="text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                {sections[0].subtitle}
              </p>
            </div>
          </div>

          {/* Section 1: Our Story */}
          <div className={`transition-all duration-700 ease-out ${
            activeSection === 1 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20 pointer-events-none absolute inset-0'
          }`}>
            <div className="py-20">
              <h2 className="text-5xl font-bold text-cyan-600 dark:text-cyan-400 text-center mb-12">Our Story</h2>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-6">
                  <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                    Founded in 2024, ProjectFlow was born from a simple observation: <span className="font-semibold text-cyan-600">teams spend more time managing work than actually doing it.</span>
                  </p>
                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    Our founders, with over 15 years of experience in software development, realized that existing project management tools were either too complex or too limited.
                  </p>
                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    They set out to build a solution that combines <span className="font-semibold text-cyan-600">powerful features with intuitive design.</span>
                  </p>
                </div>
                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900 p-10 rounded-3xl border-2 border-cyan-200 dark:border-cyan-800 shadow-xl">
                  <div className="text-center">
                    <div className="text-7xl font-bold text-cyan-600 dark:text-cyan-400 mb-4">10,000+</div>
                    <div className="h-1 w-20 bg-cyan-600 mx-auto mb-4 rounded-full"></div>
                    <p className="text-xl text-gray-700 dark:text-gray-300 font-medium">
                      Teams worldwide trust ProjectFlow to deliver their most important projects
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Mission & Vision */}
          <div className={`transition-all duration-700 ease-out ${
            activeSection === 2 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20 pointer-events-none absolute inset-0'
          }`}>
            <div className="py-20">
              <h2 className="text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Mission & <span className="text-cyan-600 dark:text-cyan-400">Vision</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gray-50 dark:bg-gray-900 p-10 rounded-3xl shadow-xl border-l-8 border-cyan-600">
                  <div className="w-20 h-20 bg-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
                  <div className="h-1 w-16 bg-cyan-600 mb-6 rounded-full"></div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    To empower teams with intelligent project management tools that enhance productivity, foster collaboration, and drive success.
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 p-10 rounded-3xl shadow-xl border-l-8 border-amber-500">
                  <div className="w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
                  <div className="h-1 w-16 bg-amber-500 mb-6 rounded-full"></div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    A world where every team can achieve their goals efficiently, without the chaos of traditional project management.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Core Values */}
          <div className={`transition-all duration-700 ease-out ${
            activeSection === 3 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20 pointer-events-none absolute inset-0'
          }`}>
            <div className="py-20">
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Our Core <span className="text-cyan-600 dark:text-cyan-400">Values</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: '💡', title: 'Innovation', desc: 'We constantly evolve to meet your needs' },
                  { icon: '✨', title: 'Simplicity', desc: 'Powerful features, intuitive design' },
                  { icon: '🛡️', title: 'Reliability', desc: '99.9% uptime you can count on' },
                  { icon: '❤️', title: 'Customer First', desc: 'Your success is our success' },
                  { icon: '🤝', title: 'Transparency', desc: 'Open communication, always' },
                  { icon: '🚀', title: 'Excellence', desc: 'Committed to the highest quality' },
                ].map((value, idx) => (
                  <div 
                    key={idx}
                    className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-cyan-100 dark:border-cyan-900 hover:shadow-xl transition-shadow"
                  >
                    <div className="text-4xl mb-3">{value.icon}</div>
                    <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">{value.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 4: Stats */}
          <div className={`transition-all duration-700 ease-out ${
            activeSection === 4 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20 pointer-events-none absolute inset-0'
          }`}>
            <div className="py-20">
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                By the <span className="text-cyan-600 dark:text-cyan-400">Numbers</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {[
                  { number: '10,000+', label: 'Active Teams' },
                  { number: '50,000+', label: 'Projects Completed' },
                  { number: '100+', label: 'Countries Served' },
                  { number: '99.9%', label: 'Uptime Guarantee' },
                  { number: '4.9/5', label: 'Customer Rating' },
                  { number: '24/7', label: 'Support Available' },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-5xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">{stat.number}</div>
                    <div className="text-lg text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 5: Why Choose Us */}
          <div className={`transition-all duration-700 ease-out ${
            activeSection === 5 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20 pointer-events-none absolute inset-0'
          }`}>
            <div className="py-20">
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                Why Choose <span className="text-cyan-600 dark:text-cyan-400">ProjectFlow?</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  'Modern, intuitive interface designed for today\'s teams',
                  'Powerful automation that saves you hours every week',
                  'Flexible workflows that adapt to your methodology',
                  'Enterprise-grade security with SOC 2 compliance',
                  'Integrations with 100+ tools you already use',
                  'Dedicated customer success team',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 bg-gray-50 dark:bg-gray-900 p-6 rounded-xl">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <p className="text-lg text-gray-700 dark:text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 6: CTA */}
          <div className={`transition-all duration-700 ease-out ${
            activeSection === 6 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20 pointer-events-none absolute inset-0'
          }`}>
            <div className="py-20">
              <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 rounded-2xl p-12 text-center shadow-2xl">
                <h2 className="text-4xl font-bold text-white mb-6">
                  {sections[6].title}
                </h2>
                <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
                  Join thousands of teams already using ProjectFlow to deliver success.
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-xl">
                    Start Free Trial
                  </button>
                  <button className="bg-white/10 hover:bg-white/20 text-white border-2 border-white px-8 py-4 rounded-xl font-bold text-lg transition-colors backdrop-blur-sm">
                    Contact Sales
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
