import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../services/projectService';
import { Project } from '../types';
import { ArrowRightIcon, SearchIcon, XIcon } from './Icons';

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'All' | 'AI/ML' | 'Web Dev' | 'AI Automation' | 'Mobile'>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error('Failed to fetch projects', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categories: Array<'All' | 'AI Automation' | 'AI/ML' | 'Web Dev' | 'Mobile'> = [
    'All',
    'AI Automation',
    'AI/ML',
    'Web Dev',
    'Mobile',
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const q = query.trim().toLowerCase();
    if (!q) return matchesCategory;
    return (
      matchesCategory &&
      (p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        (p.role || '').toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-dark-bg pt-28 sm:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 animate-slide-up max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary-400 mb-2.5">
            Portfolio
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Projects &amp; Achievements
          </h1>
          <p className="text-base text-dark-muted font-light leading-relaxed">
            Work built during my role at Qualiso, internships, and personal projects across AI automation, machine learning, web, and mobile development.
          </p>
        </div>

        {/* Toolbar: Filter Tabs + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 animate-slide-up" style={{ animationDelay: '0.06s' }}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-1.5"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-[11px] font-mono rounded-lg uppercase tracking-wider transition-all duration-200 ${
                  filter === cat
                    ? 'bg-primary-500 text-black font-medium shadow-sm'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <SearchIcon className="h-4 w-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or tech..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.025] pl-10 pr-9 py-2.5 text-sm text-white placeholder-gray-500 focus:border-primary-400/50 outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white p-1"
              >
                <XIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="app-card rounded-2xl overflow-hidden animate-pulse">
                <div className="aspect-[16/10] bg-white/[0.04]"></div>
                <div className="p-6 space-y-3">
                  <div className="h-3 w-28 rounded bg-white/[0.06]"></div>
                  <div className="h-5 w-3/4 rounded bg-white/[0.08]"></div>
                  <div className="h-3 w-full rounded bg-white/[0.04]"></div>
                  <div className="h-3 w-5/6 rounded bg-white/[0.04]"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="app-card rounded-2xl p-12 text-center">
            <p className="font-serif text-2xl text-white mb-2">No matching projects</p>
            <p className="text-sm text-dark-muted mb-6">
              Try a different keyword or switch back to another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setQuery('');
              }}
              className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-primary-400 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <Link
                to={`/project/${project.id}`}
                key={project.id}
                className="group block h-full animate-slide-up"
                style={{ animationDelay: `${Math.min(idx * 0.04, 0.28)}s` }}
              >
                <article className="app-card app-card-hover rounded-2xl overflow-hidden h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-dark-card">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-dark-bg/80 backdrop-blur-md text-[10px] font-mono text-primary-300 border border-white/10 rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    {project.role && (
                      <p className="font-mono text-[10px] uppercase tracking-wider text-primary-400/90 mb-2 line-clamp-1">
                        {project.role}
                      </p>
                    )}

                    <h2 className="font-sans text-base font-semibold text-white group-hover:text-primary-300 transition-colors mb-2 leading-snug">
                      {project.title}
                    </h2>

                    <p className="text-dark-muted text-sm line-clamp-3 font-light leading-relaxed mb-5 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pb-4 border-b border-white/[0.06]">
                      {project.technologies.slice(0, 3).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono text-gray-300 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-[10px] font-mono text-gray-500 px-1 py-0.5">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="pt-3.5 flex items-center justify-between text-xs font-medium text-gray-400 group-hover:text-primary-300 transition-colors">
                      <span>View details</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
