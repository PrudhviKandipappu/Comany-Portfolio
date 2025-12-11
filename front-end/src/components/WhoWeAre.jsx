import { TargetIcon, EyeIcon, CheckIcon } from './Icons'; // Assuming Icons.jsx from before; if not, inline SVGs below

const WhoWeAre = () => {
  return (
    <section id="who-we-are" className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        {/* Subheader */}
        <p className="text-blue-600 font-medium uppercase tracking-wide mb-4">Who We Are</p>

        {/* Main Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Building Tomorrow's
          <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Solutions Today
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-16 leading-relaxed">
          We are a forward-thinking technology company dedicated to creating innovative
          <br className="hidden md:block" />
          <span className="hidden sm:inline"> </span>
          digital solutions that empower businesses to thrive in the digital age.
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Mission Card */}
          <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 shadow-sm">
            <div className="flex flex-col items-center mb-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-500 rounded-full flex items-center justify-center mb-3">
                <TargetIcon className="w-5 h-5 md:w-6 md:h-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Our Mission</h3>
            </div>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed text-left">
              To empower businesses with cutting-edge
              <br />
              technology solutions that drive innovation,
              <br />
              efficiency, and sustainable growth in an ever-
              <br />
              evolving digital landscape.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 shadow-sm">
            <div className="flex flex-col items-center mb-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-500 rounded-full flex items-center justify-center mb-3">
                <EyeIcon className="w-5 h-5 md:w-6 md:h-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Our Vision</h3>
            </div>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed text-left">
              To be the leading catalyst for digital
              <br />
              transformation, creating a future where
              <br />
              technology seamlessly enhances human
              <br />
              potential and business success.
            </p>
          </div>

          {/* Values Card */}
          <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 shadow-sm">
            <div className="flex flex-col items-center mb-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-500 rounded-full flex items-center justify-center mb-3">
                <CheckIcon className="w-5 h-5 md:w-6 md:h-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Our Values</h3>
            </div>
            <ul className="space-y-2 text-left text-gray-600 text-sm md:text-base leading-relaxed">
              <li className="flex items-start">
                <span className="text-emerald-500 mr-2 mt-0.5 flex-shrink-0">✓</span>
                Innovation & Excellence
              </li>
              <li className="flex items-start">
                <span className="text-emerald-500 mr-2 mt-0.5 flex-shrink-0">✓</span>
                Client-First Approach
              </li>
              <li className="flex items-start">
                <span className="text-emerald-500 mr-2 mt-0.5 flex-shrink-0">✓</span>
                Integrity & Transparency
              </li>
              <li className="flex items-start">
                <span className="text-emerald-500 mr-2 mt-0.5 flex-shrink-0">✓</span>
                Continuous Learning
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;