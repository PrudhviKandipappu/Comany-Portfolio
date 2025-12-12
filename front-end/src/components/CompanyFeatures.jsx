import React from 'react';

const CompanyFeatures = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Why Leading Companies Choose Us</h2>
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 bg-clip-text text-transparent text-xl font-semibold mb-4">
            COMPETITIVE EDGE
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We combine technical excellence with strategic thinking to deliver solutions that drive real business results.
          </p>
        </div>

      {/* Top Section: Feature Cards */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* 24/7 Support Card */}
          <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                <p className="text-sm opacity-90 mb-4">
                  Round-the-clock support ensures your systems run smoothly and any issues are resolved quickly and efficiently.
                </p>
                <div className="text-purple-100 font-medium">24/7 Available Support</div>
              </div>
            </div>
          </div>

          {/* Security First Card */}
          <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Security First</h3>
                <p className="text-sm opacity-90 mb-4">
                  We implement industry-leading security practices to protect your data and ensure compliance with regulations.
                </p>
                <div className="text-purple-100 font-medium">100% Secure Solutions</div>
              </div>
            </div>
          </div>

          {/* Agile Delivery Card */}
          <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Agile Delivery</h3>
                <p className="text-sm opacity-90 mb-4">
                  Our agile methodology ensures faster time-to-market while maintaining high quality and flexibility for changes.
                </p>
                <div className="text-purple-100 font-medium">40% Faster Delivery</div>
              </div>
            </div>
          </div>

          {/* Innovation-Driven Approach Card */}
        <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Innovation-Driven Approach</h3>
              <p className="text-sm opacity-90 mb-4">
                We leverage cutting-edge technologies and methodologies to deliver solutions that give you a competitive edge in the market.
              </p>
              <div className="text-purple-100 font-medium">95% Innovation Rate</div>
            </div>
          </div>
        </div>

        {/* Proven Track Record Card */}
        <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Proven Track Record</h3>
              <p className="text-sm opacity-90 mb-4">
                With over 15 years of experience and 250+ successful projects, we have the expertise to handle complex challenges.
              </p>
              <div className="text-purple-100 font-medium">250+ Projects Delivered</div>
            </div>
          </div>
        </div>

        {/* Expert Team Card */}
        <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-sm opacity-90 mb-4">
                Our certified professionals bring deep industry knowledge and technical expertise to every project we undertake.
              </p>
              <div className="text-purple-100 font-medium">50+ Experts</div>
            </div>
          </div>
        </div>
        </div>

        
        {/* Stats Bar */}
        <div className="bg-gray-900 text-white rounded-xl p-6 flex justify-around items-center mb-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400">5+</div>
            <div className="text-sm opacity-75">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400">99.9%</div>
            <div className="text-sm opacity-75">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400">7+</div>
            <div className="text-sm opacity-75">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400">100+</div>
            <div className="text-sm opacity-75">Happy Clients</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyFeatures;