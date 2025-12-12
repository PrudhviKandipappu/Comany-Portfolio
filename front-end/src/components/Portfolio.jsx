import { useState, useEffect } from 'react';
import { projectService } from '../services/api';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal states
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
  };

  const filters = ['All', 'Web Application', 'Web System', 'AI/ML'];

  const computeType = (techStack) => {
    const tech = techStack.join(' ').toLowerCase();
    if (tech.includes('react') || tech.includes('spring')) return 'Web Application';
    if (tech.includes('html') || tech.includes('php')) return 'Web System';
    if (tech.includes('ml') || tech.includes('distilbert')) return 'AI/ML';
    return 'Web System';
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await projectService.getAll();

        const mappedProjects = data.map((p) => ({
          ...p,
          tech: p.techStack || [],
          image: p.imageUrl || 'https://via.placeholder.com/400x250?text=No+Image',
          type: p.type || computeType(p.techStack || []),
        }));

        setProjects(mappedProjects);
      } catch (err) {
        setError('Failed to load projects. Please check the backend connection.');
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  if (loading) {
    return (
      <section id="portfolio" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading projects...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12 items-start">
          <div className="flex-1">
            <h3 className="text-teal-600 font-semibold mb-4">Our Services</h3>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Project Portfolio
              <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-600 to-blue-600">
                & Solutions
              </span>
            </h2>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center space-x-1 min-w-fit ${
                activeFilter === filter
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-teal-600 border border-teal-200 hover:bg-teal-50'
              }`}
            >
              {activeFilter === filter && (
                <span className="w-1.5 h-1.5 bg-white rounded-full" />
              )}
              <span>{filter}</span>
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-center">
            <p className="text-red-700 text-sm">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-teal-600 hover:underline text-sm"
            >
              Retry
            </button>
          </div>
        )}

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              {activeFilter === 'All'
                ? 'No projects available.'
                : `No ${activeFilter.toLowerCase()} projects found.`}
            </div>
          ) : (
            filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden border">

                {/* Image */}
                <div className="relative h-48 bg-gray-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />

                  <span className="absolute top-3 left-3 bg-teal-600 text-white px-2 py-1 rounded-md text-xs font-medium">
                    {project.type}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{project.description}</p>

                  <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <span className="text-teal-600 text-xs italic">{project.category}</span>

                    <button
                      onClick={() => openModal(project)}
                      className="text-teal-600 hover:text-teal-700 text-sm font-medium flex items-center space-x-1"
                    >
                      <span>Learn More</span>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl p-6 relative">

            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-4">
              {selectedProject.title}
            </h2>

            <img
              src={selectedProject.image}
              className="w-full h-56 object-cover rounded-lg mb-4"
            />

            <p className="text-gray-700 mb-3">{selectedProject.description}</p>

            <h3 className="font-semibold mb-1">Tech Stack:</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedProject.tech.map((t, idx) => (
                <span key={idx} className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-md">
                  {t}
                </span>
              ))}
            </div>

            <h3 className="font-semibold mb-1">Features:</h3>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              {selectedProject.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
              <p><strong>Category:</strong> {selectedProject.category}</p>
              <p><strong>Type:</strong> {selectedProject.type}</p>
              {selectedProject.status && (
                <p><strong>Status:</strong> {selectedProject.status}</p>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default Portfolio;
