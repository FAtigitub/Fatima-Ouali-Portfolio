import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectById } from '../services/projectService';
import { Project } from '../types';
import Layout from './Layout';
import { ExternalLinkIcon, CodeIcon } from './Icons';

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      if (id) {
        const data = await getProjectById(id);
        setProject(data || null);
        setLoading(false);
      }
    };
    fetchProject();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading || !project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-dark-bg">
          <div className="h-px w-24 bg-dark-border overflow-hidden relative">
               <div className="absolute inset-0 bg-primary-500 animate-slide-up"></div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-dark-bg min-h-screen pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          
          {/* Header */}
          <div className="mb-12 animate-slide-up">
            <Link to="/portfolio" className="inline-block mb-8 text-primary-400 hover:text-white text-sm font-mono tracking-wider transition-colors">
              ← BACK TO WORKS
            </Link>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-tight">
              {project.title}
            </h1>
            
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="px-3 py-1 bg-primary-900/20 border border-primary-500/30 rounded text-xs font-mono text-primary-300 uppercase tracking-wider">
                {project.category}
              </span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="w-full aspect-[21/9] bg-dark-card overflow-hidden mb-16 border border-dark-border animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover opacity-90"
            />
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            
            {/* Main Text */}
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-serif text-white mb-6">Project Overview</h2>
              <div className="text-lg text-dark-muted leading-relaxed font-light mb-10 border-l border-dark-border pl-6">
                {project.description}
              </div>
              
              <h2 className="text-2xl font-serif text-white mb-6">Key Technologies & Implementation</h2>
              <p className="text-dark-muted font-light mb-6">
                This project leverages a robust stack to solve specific business challenges. 
                The core implementation focuses on:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {project.technologies.map((tech, i) => (
                   <div key={i} className="flex items-center p-4 bg-dark-card/50 border border-dark-border">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      <span className="text-gray-300">{tech}</span>
                   </div>
                 ))}
              </div>
            </div>

            {/* Sidebar Info */}
            <div className="lg:col-span-4 space-y-8">
              <div className="p-8 border border-dark-border bg-dark-surface">
                <h3 className="font-mono text-xs text-primary-400 uppercase tracking-widest mb-6">Project Details</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="text-xs text-dark-muted uppercase mb-1">Role</div>
                    <div className="text-white">{project.role || 'Lead Developer / Engineer'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-dark-muted uppercase mb-1">Focus</div>
                    <div className="text-white">{project.focus || project.category}</div>
                  </div>
                </div>

                <div className="h-px w-full bg-dark-border my-8"></div>

                <div className="flex flex-col space-y-4">
                  {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                    <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-3 border border-white/20 text-white hover:bg-white hover:text-black transition-all text-sm font-medium">
                      <ExternalLinkIcon />
                      <span className="ml-2">Launch Live Demo</span>
                    </a>
                  )}
                  {project.sourceCodeUrl && project.sourceCodeUrl !== '#' && (
                    <a href={project.sourceCodeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-3 border border-dark-border text-dark-muted hover:text-white hover:border-white transition-all text-sm font-medium">
                      <CodeIcon />
                      <span className="ml-2">View Source Code</span>
                    </a>
                  )}
                  {(!project.liveDemoUrl || project.liveDemoUrl === '#') && (!project.sourceCodeUrl || project.sourceCodeUrl === '#') && (
                     <div className="text-xs text-center text-dark-muted italic">
                        Private Internal Project
                     </div>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </Layout>
  );
};

export default ProjectDetails;