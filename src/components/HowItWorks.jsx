import { useEffect, useRef, useState } from 'react';

export const HowItWorks = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const steps = [
    {
      number: '01',
      title: 'Create Your Project',
      description: 'Set up your project in minutes. Choose from templates or start from scratch. Define your workflow, add team members, and customize settings to match your needs.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      color: 'cyan'
    },
    {
      number: '02',
      title: 'Organize & Assign Tasks',
      description: 'Break down your project into tasks, set priorities, and assign them to team members. Use boards, lists, or timelines—whatever works best for your team.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      color: 'blue'
    },
    {
      number: '03',
      title: 'Track & Deliver',
      description: 'Monitor progress in real-time with dashboards and reports. Identify bottlenecks, celebrate milestones, and deliver projects on time, every time.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'green'
    }
  ];

  const colorClasses = {
    cyan: 'from-cyan-500 to-cyan-600 shadow-cyan-500/50',
    blue: 'from-blue-500 to-blue-600 shadow-blue-500/50',
    green: 'from-green-500 to-green-600 shadow-green-500/50'
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            How <span className="text-cyan-600 dark:text-cyan-400">ProjectFlow</span> Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Get started in 3 simple steps and transform how your team manages projects
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line (desktop only) */}
          <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-green-500"></div>
          
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className={`relative transform transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                transitionDelay: isVisible ? `${idx * 200}ms` : '0ms',
                transitionProperty: 'opacity, transform'
              }}
            >
              <div className={`bg-gradient-to-br ${colorClasses[step.color]} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg text-white relative z-10`}>
                {step.icon}
              </div>
              <div className="text-center">
                <div className="text-sm font-bold text-gray-400 dark:text-gray-600 mb-2">
                  STEP {step.number}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div 
          className={`text-center mt-16 transform transition-all duration-700 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-10'
          }`}
          style={{ 
            transitionDelay: isVisible ? '600ms' : '0ms',
            transitionProperty: 'opacity, transform'
          }}
        >
          <button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl">
            Get Started Free →
          </button>
        </div>
      </div>
    </section>
  );
};
