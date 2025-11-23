import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../services/projectService';
import { Project } from '../types';

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'All' | 'AI/ML' | 'Web Dev' | 'AI Automation' | 'Mobile'>('All');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories = ['All', 'AI Automation', 'AI/ML', 'Web Dev', 'Mobile'];

  return (
    <div className="min-h-screen bg-dark-bg pt-32 pb-20 selection:bg-primary-500/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 animate-slide-up">
          <div>
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Selected Works</h1>
            <p className="text-xl text-dark-muted font-light max-w-md leading-relaxed">
              A collection of projects where engineering meets creativity and business value.
            </p>
          </div>
          
          {/* Minimal Filter */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0 bg-white/5 p-1 rounded-lg border border-white/5 backdrop-blur-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-4 py-2 text-xs font-mono transition-all duration-300 rounded-md uppercase tracking-wider ${
                  filter === cat
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="h-px w-32 bg-dark-border overflow-hidden relative">
               <div className="absolute inset-0 bg-primary-500 animate-slide-up"></div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredProjects.map((project, idx) => (
              <Link 
                to={`/project/${project.id}`} 
                key={project.id} 
                className="group block animate-slide-up h-full"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="bg-dark-card/30 border border-white/5 rounded-xl overflow-hidden hover:border-primary-500/30 hover:bg-dark-card/50 transition-all duration-500 h-full flex flex-col shadow-lg hover:shadow-primary-900/10">
                  {/* Image Card */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-primary-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    {/* Floating Tag */}
                    <div className="absolute top-4 right-4 z-20">
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[10px] font-mono text-white border border-white/10 rounded-full uppercase tracking-wider">
                         {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-medium text-white group-hover:text-primary-400 transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-primary-400 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">→</span>
                    </div>
                    
                    <p className="text-dark-muted text-sm line-clamp-2 font-light leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                       {project.technologies.slice(0, 3).map((tech, tIdx) => (
                         <span key={tIdx} className="text-[10px] font-mono text-gray-400 bg-white/5 px-2 py-1 rounded border border-white/5 group-hover:border-white/10 transition-colors">
                            {tech}
                         </span>
                       ))}
                       {project.technologies.length > 3 && (
                          <span className="text-[10px] font-mono text-gray-500 px-1 py-1">+ {project.technologies.length - 3}</span>
                       )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;