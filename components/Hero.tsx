import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';
import { INITIAL_PROJECTS, FEATURED_PROJECT_IDS } from '../constants';

const Hero: React.FC = () => {
  const featuredProjects = INITIAL_PROJECTS.filter(p => FEATURED_PROJECT_IDS.includes(p.id));

  return (
    <div className="bg-dark-bg min-h-screen relative overflow-x-hidden selection:bg-primary-500/30">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-900/20 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] opacity-30"></div>
      </div>

      {/* --- HEADER SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 lg:pt-40 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex items-center space-x-3 mb-8 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="font-mono text-primary-300 text-xs tracking-wider uppercase">Available for new projects</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white leading-[1.1] mb-8 tracking-tight">
              Designing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-400 italic">Intelligence</span> <br />
              For Business
            </h1>
            
            <p className="text-lg md:text-xl text-dark-muted max-w-xl leading-relaxed mb-10 font-light border-l-2 border-primary-500/30 pl-6">
              I am <span className="text-white font-medium">Fatima Ouali</span>. 
              I engineer automated workflows, build intelligent agents, and develop full-stack solutions 
              that solve real-world complexity.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link
                to="/portfolio"
                className="w-full sm:w-auto group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all duration-300 shadow-lg shadow-primary-900/20"
              >
                <span className="relative flex items-center gap-3">
                  View All Projects
                  <ArrowRightIcon />
                </span>
              </Link>
              <Link 
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-medium text-dark-muted hover:text-white transition-colors border-b border-transparent hover:border-white/20"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-5 relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
             <div className="relative w-full max-w-md mx-auto">
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-full blur-2xl"></div>
                
                {/* Main Image Container */}
                <div className="relative rounded-2xl overflow-hidden bg-dark-card border border-white/10 shadow-2xl shadow-black/50 group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                  
                  {/* Image */}
                  <img 
                    src="/fatima.png" 
                    alt="Fatima Ouali" 
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
                    onError={(e) => {
                      // Fallback if image not found
                      (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Fatima+Ouali&background=0D8ABC&color=fff&size=500";
                    }}
                  />
                  
                  {/* Floating Card Info */}
                  <div className="absolute bottom-6 left-6 right-6 z-20">
                    <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] text-primary-300 uppercase tracking-widest bg-primary-900/50 px-2 py-1 rounded">Latest Role</span>
                        <div className="flex gap-1">
                          <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                          <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                          <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                        </div>
                      </div>
                      <div className="text-white font-serif text-lg leading-tight">Ark-x Talent Solutions</div>
                      <div className="text-gray-300 text-xs mt-1">AI Automation Intern</div>
                    </div>
                  </div>
                </div>

                {/* Background Offset Border */}
                <div className="absolute inset-0 border-2 border-primary-500/20 rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
             </div>
          </div>
        </div>
      </div>

      {/* --- FEATURED WORK PREVIEW --- */}
      <div className="bg-dark-surface py-24 border-t border-white/5 relative">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-primary-900/5 blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
           <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
             <div>
                <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">Selected Works</h2>
                <p className="text-dark-muted font-light text-base max-w-md">A curated selection of projects demonstrating AI integration and automation capabilities.</p>
             </div>
             <Link to="/portfolio" className="group flex items-center gap-2 text-primary-400 hover:text-white text-xs font-mono uppercase tracking-widest mt-6 md:mt-0 transition-colors">
               View Full Portfolio 
               <span className="transform group-hover:translate-x-1 transition-transform">→</span>
             </Link>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <Link to={`/project/${project.id}`} key={project.id} className="group block h-full">
                   <div className="relative aspect-[4/3] bg-dark-card overflow-hidden rounded-lg mb-5 border border-white/5 group-hover:border-primary-500/30 transition-colors shadow-lg group-hover:shadow-primary-900/10">
                      <div className="absolute inset-0 bg-primary-900/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay"></div>
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                      />
                   </div>
                   <div className="space-y-2">
                     <div className="flex justify-between items-start">
                        <h3 className="text-xl font-medium text-white group-hover:text-primary-400 transition-colors">{project.title}</h3>
                        <ArrowRightIcon className="w-5 h-5 text-dark-muted group-hover:text-primary-400 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                     </div>
                     <p className="text-dark-muted text-sm line-clamp-2 font-light leading-relaxed">{project.description}</p>
                     <div className="flex flex-wrap gap-2 pt-2">
                        {project.technologies.slice(0, 3).map((tech, idx) => (
                           <span key={idx} className="text-[10px] font-mono bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-300 group-hover:border-primary-500/30 transition-colors">{tech}</span>
                        ))}
                     </div>
                   </div>
                </Link>
              ))}
           </div>
        </div>
      </div>

    </div>
  );
};

export default Hero;