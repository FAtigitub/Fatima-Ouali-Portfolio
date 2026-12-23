import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon, BoltIcon, CpuIcon, CodeIcon } from './Icons';
import { INITIAL_PROJECTS, FEATURED_PROJECT_IDS, CONTACT_INFO } from '../constants';

const Hero: React.FC = () => {
  const featuredProjects = INITIAL_PROJECTS.filter(p => FEATURED_PROJECT_IDS.includes(p.id));

  const focusAreas = [
    {
      icon: <BoltIcon className="h-5 w-5" />,
      title: 'Workflow Automation',
      text: 'Building n8n workflows with self-hosted Ollama models, webhook checks, retries, and archiving.',
    },
    {
      icon: <CpuIcon className="h-5 w-5" />,
      title: 'OCR, RAG & Analytics',
      text: 'Extracting data from invoices and fuel tickets, building RAG assistants, and conversational reporting.',
    },
    {
      icon: <CodeIcon className="h-5 w-5" />,
      title: 'Web & Backend',
      text: 'Developing APIs and web applications with FastAPI, Django, Node.js, React, PostgreSQL, MySQL, and MongoDB.',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-bg relative overflow-hidden">
      {/* Subtle Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      ></div>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_.82fr] gap-12 lg:gap-16 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-primary-400/25 bg-primary-500/[0.07] px-3.5 py-1.5 mb-7 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400"></span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-300">
                Open to new roles
              </span>
            </div>

            <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-dark-muted">
              {CONTACT_INFO.location}
            </p>
            <h1 className="text-[clamp(2.65rem,5.6vw,4.9rem)] font-serif leading-[1.05] tracking-[-0.025em] text-white">
              Fatima Ouali
              <span className="block mt-1.5 italic text-primary-400">Software &amp; AI</span>
              <span className="block">Engineer.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-dark-muted font-light">
              Computer engineer passionate about artificial intelligence, automation, and software development. I build practical applications and workflows that solve real problems.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/portfolio"
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white px-7 text-sm font-semibold text-black transition-all duration-200 hover:bg-primary-400"
              >
                <span>View Projects</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] px-6 text-sm font-medium text-white transition-all duration-200 hover:border-white/35 hover:bg-white/[0.06]"
              >
                About Me
              </Link>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-white/10 px-5 text-sm font-medium text-gray-300 transition-all duration-200 hover:border-primary-400/40 hover:text-primary-300"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Portrait Card */}
          <div className="relative mx-auto w-full max-w-[390px] animate-slide-up" style={{ animationDelay: '0.12s' }}>
            <div className="absolute -inset-2.5 rounded-[2rem] border border-white/[0.06] pointer-events-none"></div>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-dark-card shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
              <img
                src="/fatima.png"
                alt="Fatima Ouali"
                className="aspect-[4/5] w-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://ui-avatars.com/api/?name=Fatima+Ouali&background=134e4a&color=fff&size=500';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090b] via-[#07090b]/25 to-transparent"></div>
              <div className="absolute bottom-0 inset-x-0 p-6">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-px w-5 bg-primary-400"></span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary-300">
                    Latest Role · Full-Time
                  </span>
                </div>
                <p className="font-serif text-xl sm:text-2xl text-white">AI Automation Engineer</p>
                <p className="mt-1 text-xs sm:text-sm text-gray-300">Qualiso · April 2026 – December 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOCUS AREAS */}
      <section className="relative z-10 border-t border-white/[0.06] bg-dark-surface/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {focusAreas.map((item, idx) => (
              <div key={idx} className="app-card app-card-hover rounded-2xl p-6 sm:p-7">
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300">
                  {item.icon}
                </div>
                <h3 className="font-sans text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-dark-muted font-light leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK PREVIEW */}
      <section className="relative z-10 bg-dark-bg py-20 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-400 mb-2.5">
                Qualiso · Full-Time Role
              </p>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-2.5">Featured Projects</h2>
              <p className="text-dark-muted font-light text-sm md:text-base max-w-lg">
                Three main pipelines I built at Qualiso covering conversational analytics, OCR, and recruitment automation.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 text-primary-400 hover:text-white text-xs font-mono uppercase tracking-[0.16em] transition-colors self-start md:self-auto"
            >
              <span>See All Projects</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link to={`/project/${project.id}`} key={project.id} className="group block h-full">
                <article className="app-card app-card-hover h-full flex flex-col rounded-2xl overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden bg-dark-card">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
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
                    <h3 className="font-sans text-base font-semibold text-white group-hover:text-primary-300 transition-colors mb-2 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-dark-muted text-sm line-clamp-3 font-light leading-relaxed mb-5 flex-grow">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pb-4 border-b border-white/[0.06]">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded-md text-gray-300"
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
        </div>
      </section>

      {/* BOTTOM CTA STRIP */}
      <section className="relative z-10 border-t border-white/[0.06] bg-dark-surface/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-16">
          <div className="app-card rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif text-white mb-2">Want to know more?</h2>
              <p className="text-sm sm:text-base text-dark-muted font-light max-w-lg">
                Browse my experience, technical skills, or reach out directly via email or LinkedIn.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/skills"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-medium text-white hover:border-white/35 hover:bg-white/[0.05] transition-colors"
              >
                Explore Skills
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black hover:bg-primary-400 transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
