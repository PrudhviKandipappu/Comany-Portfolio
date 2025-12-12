import { useState, useEffect } from 'react';
import NavBar from './NavBar';
import WhoWeAre from './WhoWeAre';
import WhatWeDo from './WhatWeDo';
import Portfolio from './Portfolio';
import CompanyFeatures from './CompanyFeatures';
import ContactSection from './ContactSection';
import Footer from './Footer';

const HomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100); // Threshold: 100px; adjust if needed
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <NavBar isScrolled={isScrolled} />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-500 via-blue-500 to-blue-600 pt-16 md:pt-20">
        {/* Wavy Background Shapes (matches screenshot) */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute -top-40 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
            <div className="absolute top-40 left-3/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-40 left-1/2 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1/2">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
              <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="fill-white"></path>
              <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s66.68-14,105.37-14.53c58.56-.14,114.68-28.7,172.86-42.73,59.47-14.07,125.15-20.34,185.09-14.93,55.47,4.91,106.73,25.22,150.09,44.92,43.83,20.17,84.16,48.65,122.9,51.92,40.73,3.51,80.11-11.88,112.57-31.04,32.46-19.15,60.94-45.82,85.23-63.23V0Z" opacity=".5" className="fill-white"></path>
              <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-35.46,59-20.62,112.48-30.82,172.86-22.55,40.78,4.74,81.3,16.87,120.55,28.34C832.45,61.94,883,72.15,937.83,70.34,1009,68.86,1084.97,60.13,1140.14,51.15c45.63-7.77,83.95-19.31,125.83-27.9C1300,20.66,1373,7.5,1409.82,7.33,1445.64,7.16,1482,8.39,1519,12.19V0Z" opacity=".25" className="fill-white"></path>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Building Tomorrow's
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">Digital Solutions</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
            We transform innovative ideas into powerful digital experiences that
            <br />
            drive business growth and create lasting impact in the modern marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#portfolio"
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-colors inline-flex items-center space-x-2 shadow-lg"
            >
              Explore Services
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors inline-flex items-center space-x-2 backdrop-blur-sm"
            >
              Contact Us
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <WhoWeAre />

      <WhatWeDo />

      <Portfolio />

      <CompanyFeatures />

      <ContactSection />

      <Footer />
    </div>
  );
};

export default HomePage;