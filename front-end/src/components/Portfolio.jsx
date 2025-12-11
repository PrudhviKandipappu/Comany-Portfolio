import { useState } from 'react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Web Application', 'Web System', 'AI/ML'];

  const projects = [
    {
      id: 1,
      title: 'Online Food Delivery Application',
      description: 'Full-stack food delivery platform with real-time order tracking, payment integration, and restaurant management system.',
      features: ['Real-time Order Tracking', 'Payment Gateway Integration', 'Restaurant Dashboard'],
      tech: ['ReactJS', 'Spring Boot', 'MySQL'],
      category: 'Food & Beverage',
      image: 'https://via.placeholder.com/400x250/10B981/FFFFFF?text=Food+Delivery+App', // Your mockup URL
      type: 'Web Application',
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      description: 'Scalable e-commerce solution built with microservices architecture for high performance and reliability.',
      features: ['Microservices Architecture', 'Product Catalog Management', 'Order Processing System'],
      tech: ['ReactJS', 'Spring Boot', 'MongoDB +1'],
      category: 'Retail & Commerce',
      image: 'https://via.placeholder.com/400x250/EC4899/FFFFFF?text=E-Commerce+Platform', // Your mockup URL
      type: 'Web Application',
    },
    {
      id: 3,
      title: 'Learning Management System',
      description: 'Comprehensive educational platform for course management, student tracking, and interactive learning experiences.',
      features: ['Course Management', 'Student Progress Tracking', 'Interactive Assessments'],
      tech: ['ReactJS', 'Spring Boot', 'MySQL'],
      category: 'Education',
      image: 'https://via.placeholder.com/400x250/3B82F6/FFFFFF?text=Learning+Management+System', // Your mockup URL
      type: 'Web Application',
    },
    // Hidden in "All" view; shown on filter
    {
      id: 4,
      title: 'Library Management System',
      description: 'Traditional web-based library management system for book cataloging, member management, and circulation tracking.',
      features: ['Book Catalog Management', 'Member Registration', 'Circulation Tracking'],
      tech: ['HTML/CSS', 'PHP', 'MySQL'],
      category: 'Education',
      image: 'https://via.placeholder.com/400x250/06B6D4/FFFFFF?text=Library+System',
      type: 'Web System',
    },
    {
      id: 5,
      title: 'Skin Disease Diagnosis Telegram Bot',
      description: 'AI-powered Telegram bot for skin disease diagnosis using machine learning and advanced image recognition models.',
      features: ['Image Recognition', 'ML-based Diagnosis', 'Telegram Integration'],
      tech: ['ML', 'DistilBERT', 'Image Model'],
      category: 'Healthcare',
      status: 'In Progress',
      image: 'https://via.placeholder.com/400x250/F59E0B/FFFFFF?text=Skin+Disease+Bot',
      type: 'AI/ML',
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects.slice(0, 5) // Exact 5 for "All" match
    : projects.filter(p => p.type === activeFilter);

  return (
    <section id="portfolio" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header: Sidebar Left, Title Right */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12 items-start">
          <div className="flex-1">
            <h3 className="text-teal-600 font-semibold mb-4">Our Services</h3>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Project Portfolio
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
                & Solutions
              </span>
            </h2>
          </div>
        </div>

        {/* Filters: Active with Small White Dot Left */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-12">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center space-x-1 min-w-fit ${
                activeFilter === filter
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-white text-teal-600 border border-teal-200 hover:bg-teal-50'
              }`}
              aria-pressed={activeFilter === filter}
            >
              {activeFilter === filter && <span className="w-1.5 h-1.5 bg-white rounded-full" aria-hidden="true" />}
              <span>{filter}</span>
            </button>
          ))}
        </div>

        {/* Grid: 3-Col MD+, Flat Cards, Tight Gap */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-white rounded-xl overflow-hidden border border-gray-100">
              {/* Image: h-48, Badges Top, Tech Bottom-Center Inline */}
              <div className="relative h-48 bg-gray-100 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} mockup`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-teal-600 text-white px-2 py-1 rounded-md text-xs font-medium">
                  {project.type}
                </span>
                {project.status && (
                  <span className="absolute top-3 right-3 bg-orange-500 text-white px-2 py-1 rounded-md text-xs font-medium">
                    {project.status}
                  </span>
                )}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1 bg-white/90 px-2 py-1 rounded">
                  {project.tech.map((tag, idx) => (
                    <span key={idx} className="text-xs font-medium text-gray-700 whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content: Flush Left, Tight Leading */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{project.title}</h3>
                <p className="text-gray-600 mb-3 text-sm leading-tight">{project.description}</p>
                
                {/* Features: space-y-1 (4px), No Wrap */}
                <ul className="space-y-1 mb-4">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600 leading-tight">
                      <span className="text-teal-600 mr-2 mt-0.5 flex-shrink-0">✓</span>
                      <span className="flex-1 min-w-0">{feature}</span> {/* min-w-0 prevents overflow */}
                    </li>
                  ))}
                </ul>

                {/* Bottom: Border-T, Category Italic Left, Learn More Right w/ Arrow */}
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <span className="text-teal-600 text-xs italic">{project.category}</span>
                  <a
                    href="#learn-more"
                    className="text-teal-600 hover:text-teal-700 text-sm font-medium flex items-center space-x-1 group"
                  >
                    <span>Learn More</span>
                    <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;