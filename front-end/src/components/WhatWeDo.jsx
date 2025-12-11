const WhatWeDo = () => {
  const services = [
    {
      title: 'Enterprise Software Development',
      subtitle: 'Custom solutions for complex business challenges',
      color: 'text-blue-400',
    },
    {
      title: 'Digital Transformation Consulting',
      subtitle: 'Strategic guidance for technology adoption',
      color: 'text-blue-400',
    },
    {
      title: 'Cloud & Infrastructure Solutions',
      subtitle: 'Scalable, secure, and reliable platforms',
      color: 'text-emerald-400',
    },
    {
      title: 'AI & Machine Learning Integration',
      subtitle: 'Intelligent automation and data insights',
      color: 'text-emerald-400',
    },
  ];

  const stats = [
    { number: '250+', label: 'Projects Delivered', color: 'text-blue-400', bg: 'bg-blue-900/20' },
    { number: '98%', label: 'Client Satisfaction', color: 'text-pink-400', bg: 'bg-pink-900/20' },
    { number: '15+', label: 'Years Experience', color: 'text-gray-400', bg: 'bg-gray-800' },
    { number: '100+', label: 'Happy Clients', color: 'text-orange-400', bg: 'bg-orange-900/20' },
  ];

  return (
    <section id="what-we-do" className="py-20 px-4 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-700">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">What We Do</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Services List */}
            <div className="space-y-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <span className={`text-lg mt-0.5 flex-shrink-0 ${service.color}`}>✓</span>
                  <div>
                    <h3 className={`text-white font-semibold text-lg md:text-xl mb-1 ${service.color}`}>
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base italic">
                      {service.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`rounded-xl p-4 md:p-6 text-center border border-gray-700 ${stat.bg} hover:bg-opacity-30 transition-colors`}
                >
                  <div className={`text-2xl md:text-3xl font-bold mb-2 ${stat.color}`}>
                    {stat.number}
                  </div>
                  <p className="text-gray-300 text-sm md:text-base">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;