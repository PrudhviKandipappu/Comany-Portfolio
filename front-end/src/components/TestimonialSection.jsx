import React from 'react';

const TestimonialSection = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Testimonial Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 max-w-4xl mx-auto relative">
          {/* Quote Mark */}
          <div className="absolute top-4 left-4 text-4xl text-gray-300">“</div>
          
          {/* Quote Text */}
          <div className="ml-12">
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              “Working with this team has been transformational for our business. Their expertise in digital solutions helped us increase efficiency by 60% and significantly improve our customer experience.”
            </p>
            
            {/* Stars */}
            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
          </div>
          
          {/* Author Section */}
          <div className="flex items-center ml-12">
            {/* Profile Image */}
            <div className="flex-shrink-0 mr-6">
              <img
                className="w-16 h-16 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80"
                alt="Sarah Johnson"
              />
            </div>
            
            {/* Author Info */}
            <div className="flex-1">
              <h4 className="text-gray-900 font-semibold text-lg">Sarah Johnson</h4>
              <p className="text-gray-500 text-sm">CEO at TechCorp Solutions</p>
            </div>
          </div>
          
          {/* Pagination Dots */}
          <div className="flex absolute bottom-4 right-4 space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold text-gray-600 uppercase tracking-wide mb-8">
            TRUSTED BY INDUSTRY LEADERS
          </h3>
          
          <div className="flex justify-center items-center space-x-8">
            {/* Left Chevron - Decorative */}
            <div className="text-gray-400 text-2xl">‹</div>
          </div>
          
          <div className="grid grid-cols-4 gap-8 max-w-4xl mx-auto mt-8">
            {/* Logo Placeholders */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                <span className="text-gray-500 text-xs font-medium">Fin</span>
              </div>
              <span className="text-gray-500 text-sm">Financial</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                <span className="text-gray-500 text-xs font-medium">Health</span>
              </div>
              <span className="text-gray-500 text-sm">Health</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                <span className="text-gray-500 text-xs font-medium">E-com</span>
              </div>
              <span className="text-gray-500 text-sm">E-commerce</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                <span className="text-gray-500 text-xs font-medium">Manuf</span>
              </div>
              <span className="text-gray-500 text-sm">Manufacturing</span>
            </div>
          </div>
          
          {/* Note: Edtech seems cut off in the image, so I included 4 as visible; adjust if needed */}
          
          <div className="flex justify-center items-center space-x-8 mt-8">
            {/* Right Chevron - Decorative */}
            <div className="text-gray-400 text-2xl">›</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;