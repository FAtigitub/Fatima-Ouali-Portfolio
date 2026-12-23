import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjects } from '../services/projectService';
import { Project } from '../types';
import Layout from './Layout';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, CodeIcon, ExternalLinkIcon } from './Icons';

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const data = await getProjects();
        setAllProjects(data);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id]);

  const currentIndex = allProjects.findIndex((p) => p.id === id);
  const project = currentIndex >= 0 ? allProjects[currentIndex] : null;
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-dark-bg pt-32 pb-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-10 animate-pulse space-y-6">
            <div className="h-4 w-32 rounded bg-white/[0.06]"></div>
            <div className="h-12 w-3/4 rounded bg-white/[0.08]"></div>
            <div className="aspect-[16/9] w-full rounded-2xl bg-white/[0.05]"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout>
        <div className="min-h-screen bg-dark-bg flex items-center justify-center px-6 pt-24">
          <div className="app-card rounded-3xl p-10 max-w-md w-full text-center">
            <h1 className="text-3xl font-serif text-white mb-3">Project not found</h1>
            <p className="text-sm text-dark-muted mb-7">
              This project link may be outdated or removed.
            </p>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-primary-400 transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span>Back to Projects</span>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const hasPublicLinks =
    (project.liveDemoUrl && project.liveDemoUrl !== '#') ||
    (project.sourceCodeUrl && project.sourceCodeUrl !== '#');

  return (
    <Layout>
      <div className="bg-dark-bg min-h-screen pt-28 sm:pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-8 animate-slide-up">
            <Link to="/portfolio" className="text-primary-400 hover:text-white transition-colors inline-flex items-center gap-1.5">
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Projects</span>
            </Link>
            <span>/</span>
            <span className="text-gray-300 truncate">{project.title}</span>
          </nav>

          {/* Header */}
          <div className="mb-10 animate-slide-up">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-3 py-1 bg-primary-500/10 border border-primary-400/30 rounded-full text-[10px] font-mono text-primary-300 uppercase tracking-wider">
                {project.category}
              </span>
              {project.role && (
                <span className="px-3 py-1 bg-white/[0.04] border border-white/10 rounded-full text-[10px] font-mono text-gray-300 uppercase tracking-wider">
                  {project.role}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white leading-tight mb-4">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-dark-muted font-light leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>

          {/* Hero Image */}
          <div
            className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl bg-dark-card overflow-hidden mb-12 border border-white/10 shadow-2xl animate-slide-up"
            style={{ animationDelay: '0.06s' }}
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover opacity-95"
            />
          </div>

          {/* Content Grid */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start animate-slide-up"
            style={{ animationDelay: '0.12s' }}
          >
            <div className="lg:col-span-8 space-y-8">
              {/* Overview */}
              <section className="app-card rounded-2xl p-7 sm:p-8">
                <h2 className="text-2xl font-serif text-white mb-4">Overview</h2>
                <div className="space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed font-light">
                  {project.detailedOverview && project.detailedOverview.length > 0 ? (
                    project.detailedOverview.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))
                  ) : (
                    <p>{project.description}</p>
                  )}
                </div>
              </section>

              {/* Architecture / Workflow Steps */}
              {project.architectureSteps && project.architectureSteps.length > 0 && (
                <section className="app-card rounded-2xl p-7 sm:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-400 mb-2">
                    Architecture
                  </p>
                  <h2 className="text-2xl font-serif text-white mb-6">How It Works</h2>
                  <ol className="space-y-4">
                    {project.architectureSteps.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                      >
                        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary-500/10 border border-primary-400/25 font-mono text-xs text-primary-300 mt-0.5">
                          {idx + 1}
                        </span>
                        <div>
                          <h3 className="font-sans text-sm sm:text-base font-semibold text-white mb-1">
                            {step.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-dark-muted font-light leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* Key Features */}
              {project.features && project.features.length > 0 && (
                <section className="app-card rounded-2xl p-7 sm:p-8">
                  <h2 className="text-2xl font-serif text-white mb-5">Key Features</h2>
                  <ul className="space-y-3">
                    {project.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-gray-300 font-light leading-relaxed"
                      >
                        <span className="mt-1 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-primary-500/15 text-primary-300">
                          <CheckIcon className="h-2.5 w-2.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Reliability & Security */}
              {project.reliability && project.reliability.length > 0 && (
                <section className="rounded-2xl p-7 sm:p-8 border border-primary-400/25 bg-gradient-to-b from-primary-950/30 to-dark-card/80">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-300 mb-2">
                    Safeguards
                  </p>
                  <h2 className="text-2xl font-serif text-white mb-5">Security &amp; Reliability</h2>
                  <ul className="space-y-3">
                    {project.reliability.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-gray-200 font-light leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-400"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Technologies */}
              <section className="app-card rounded-2xl p-7 sm:p-8">
                <h2 className="text-2xl font-serif text-white mb-5">Technologies</h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.035] border border-white/[0.09] text-sm font-mono text-gray-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-400"></span>
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="app-card rounded-2xl p-6 sm:p-7">
                <h3 className="font-mono text-[10px] text-primary-400 uppercase tracking-[0.2em] mb-6">
                  Details
                </h3>

                <dl className="space-y-5 text-sm">
                  <div>
                    <dt className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">
                      Context / Role
                    </dt>
                    <dd className="text-white">{project.role || 'Engineering Project'}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">
                      Focus
                    </dt>
                    <dd className="text-white">{project.focus || project.category}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">
                      Category
                    </dt>
                    <dd className="text-white">{project.category}</dd>
                  </div>
                </dl>

                <div className="h-px w-full bg-white/[0.08] my-6"></div>

                {hasPublicLinks ? (
                  <div className="flex flex-col gap-3">
                    {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-white text-black hover:bg-primary-400 transition-colors text-sm font-semibold"
                      >
                        <ExternalLinkIcon className="h-4 w-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.sourceCodeUrl && project.sourceCodeUrl !== '#' && (
                      <a
                        href={project.sourceCodeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-white/15 text-gray-200 hover:text-white hover:border-white/35 transition-colors text-sm font-medium"
                      >
                        <CodeIcon className="h-4 w-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3 text-xs text-center text-dark-muted leading-relaxed">
                    Private repository or internal system. Details available upon request.
                  </p>
                )}
              </div>
            </aside>
          </div>

          {/* Prev / Next Navigation */}
          {(prevProject || nextProject) && (
            <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevProject ? (
                <Link
                  to={`/project/${prevProject.id}`}
                  className="app-card app-card-hover rounded-2xl p-5 flex items-center gap-4 group"
                >
                  <ArrowLeftIcon className="h-4 w-4 text-gray-500 group-hover:text-primary-300 transition-colors flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-0.5">
                      Previous
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-primary-300 transition-colors truncate">
                      {prevProject.title}
                    </p>
                  </div>
                </Link>
              ) : (
                <div></div>
              )}

              {nextProject && (
                <Link
                  to={`/project/${nextProject.id}`}
                  className="app-card app-card-hover rounded-2xl p-5 flex items-center justify-end gap-4 text-right group"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-0.5">
                      Next
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-primary-300 transition-colors truncate">
                      {nextProject.title}
                    </p>
                  </div>
                  <ArrowRightIcon className="h-4 w-4 text-gray-500 group-hover:text-primary-300 transition-colors flex-shrink-0" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ProjectDetails;
