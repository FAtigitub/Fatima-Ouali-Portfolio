import React, { useEffect, useState } from 'react';
import { EDUCATION, CERTIFICATIONS, PROFILE_BIO, INTERESTS, CONTACT_INFO } from '../constants';
import { getExperience } from '../services/projectService';
import { Experience } from '../types';
import { AwardIcon, BriefcaseIcon, GlobeIcon, GraduationCapIcon, MapPinIcon } from './Icons';

const About: React.FC = () => {
  const [experience, setExperience] = useState<Experience[]>([]);

  useEffect(() => {
    const fetchExperience = async () => {
      const data = await getExperience();
      setExperience(data);
    };
    fetchExperience();
  }, []);

  const fullTimeExperience = experience.filter(job => job.employmentType === 'Full-Time');
  const internshipExperience = experience.filter(job => job.employmentType !== 'Full-Time');

  const renderExperienceList = (jobs: Experience[], isFullTime: boolean) => (
    <div className="space-y-6">
      {jobs.map((job, idx) => (
        <article
          key={`${job.company}-${idx}`}
          className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 items-start animate-slide-up"
          style={{ animationDelay: `${0.05 * idx}s` }}
        >
          {/* Date column */}
          <div className="md:pt-6 md:text-right">
            <span
              className={`inline-block font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border ${
                isFullTime
                  ? 'text-primary-300 bg-primary-500/10 border-primary-400/35'
                  : 'text-gray-300 bg-white/[0.03] border-white/10'
              }`}
            >
              {job.duration}
            </span>
          </div>

          {/* Card column with crisp left rail */}
          <div className="relative md:pl-8 md:border-l md:border-white/10">
            <span
              aria-hidden="true"
              className={`hidden md:block absolute -left-[7px] top-7 h-3 w-3 rounded-full border-2 bg-dark-bg ${
                isFullTime
                  ? 'border-primary-400 shadow-[0_0_12px_rgba(45,212,191,0.65)]'
                  : 'border-white/25'
              }`}
            ></span>

            <div
              className={`rounded-2xl p-6 sm:p-7 border transition-all duration-250 ${
                isFullTime
                  ? 'bg-gradient-to-b from-primary-950/35 to-dark-card/85 border-primary-400/35 shadow-[0_18px_40px_-20px_rgba(20,184,166,0.28)]'
                  : 'app-card app-card-hover'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-1.5">
                <h4 className="font-sans text-lg sm:text-xl font-semibold text-white">{job.role}</h4>
                <span
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest border ${
                    isFullTime
                      ? 'bg-primary-500/15 text-primary-300 border-primary-400/40'
                      : 'bg-white/[0.04] text-gray-300 border-white/10'
                  }`}
                >
                  {isFullTime ? 'Full-Time Role' : 'Internship'}
                </span>
              </div>

              <p className="text-sm sm:text-base font-medium text-primary-300 mb-4">
                {job.company}
              </p>

              {job.summary && (
                <p className="text-gray-200 font-light text-sm sm:text-[15px] leading-relaxed mb-4">
                  {job.summary}
                </p>
              )}

              <ul className="space-y-2.5">
                {job.description.map((desc, i) => (
                  <li
                    key={i}
                    className="text-dark-muted font-light text-sm leading-relaxed flex items-start gap-3"
                  >
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-400/70"></span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-bg pt-28 sm:pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* PROFILE HEADER */}
        <section className="app-card rounded-3xl p-6 sm:p-10 mb-16 animate-slide-up">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-center">
            <div className="mx-auto lg:mx-0 w-full max-w-[260px]">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-dark-card">
                <img
                  src="/fatima.png"
                  alt="Fatima Ouali"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://ui-avatars.com/api/?name=Fatima+Ouali&background=134e4a&color=fff&size=500';
                  }}
                />
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary-400 mb-2.5">
                About Me
              </p>
              <h1 className="text-3xl sm:text-5xl font-serif text-white mb-5">Fatima Ouali</h1>
              <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed max-w-2xl mb-8">
                {PROFILE_BIO}
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 flex items-start gap-3">
                  <MapPinIcon className="h-4 w-4 text-primary-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-gray-500">Location</p>
                    <p className="text-xs sm:text-sm text-white mt-0.5">{CONTACT_INFO.location}</p>
                  </div>
                </div>
                <div className="rounded-xl border border-primary-400/25 bg-primary-500/[0.06] p-3.5 flex items-start gap-3">
                  <BriefcaseIcon className="h-4 w-4 text-primary-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-primary-300">Latest Role</p>
                    <p className="text-xs sm:text-sm text-white mt-0.5">Qualiso (Full-Time)</p>
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 flex items-start gap-3">
                  <GraduationCapIcon className="h-4 w-4 text-primary-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-gray-500">Degree</p>
                    <p className="text-xs sm:text-sm text-white mt-0.5">Computer Engineering</p>
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 flex items-start gap-3">
                  <GlobeIcon className="h-4 w-4 text-primary-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-gray-500">Languages</p>
                    <p className="text-xs sm:text-sm text-white mt-0.5">AR · FR (B2) · EN (B2)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION JUMP PILLS */}
        <div className="flex flex-wrap gap-2 mb-16">
          {[
            { label: 'Experience', href: '#experience' },
            { label: 'Education', href: '#education' },
            { label: 'Certifications', href: '#certifications' },
            { label: 'Interests', href: '#interests' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-gray-300 hover:border-primary-400/40 hover:text-primary-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="scroll-mt-28 mb-24">
          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-400 mb-2">
              Career History
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-white">Professional Experience</h2>
          </div>

          {fullTimeExperience.length > 0 && (
            <div className="mb-14">
              <div className="flex items-center gap-4 mb-6">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary-300">
                  <BriefcaseIcon className="h-3.5 w-3.5" />
                  Full-Time Position
                </span>
                <div className="flex-grow h-px bg-primary-400/20"></div>
              </div>
              {renderExperienceList(fullTimeExperience, true)}
            </div>
          )}

          {internshipExperience.length > 0 && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gray-400">
                  <BriefcaseIcon className="h-3.5 w-3.5" />
                  Internships
                </span>
                <div className="flex-grow h-px bg-white/10"></div>
              </div>
              {renderExperienceList(internshipExperience, false)}
            </div>
          )}
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="scroll-mt-28 mb-24">
          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-400 mb-2">
              Academic Background
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-white">Education</h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className="app-card app-card-hover rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300 flex-shrink-0">
                    <GraduationCapIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base sm:text-lg font-semibold text-white mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-dark-muted">
                      <span className="text-gray-300">{edu.institution}</span>
                      <span className="mx-2 text-gray-600">·</span>
                      <span>{edu.location}</span>
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-primary-300 whitespace-nowrap bg-primary-500/10 border border-primary-400/25 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
                  {edu.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="scroll-mt-28 mb-20">
          <div className="mb-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-400 mb-2">
              Training
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-white">Certifications</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert, idx) => {
              const [title, issuer] = cert.split(' – ');
              return (
                <div
                  key={idx}
                  className="app-card app-card-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300 flex-shrink-0">
                    <AwardIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white leading-snug">{title}</p>
                    {issuer && (
                      <p className="text-xs font-mono text-dark-muted mt-1">{issuer}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* INTERESTS SECTION */}
        <section id="interests" className="scroll-mt-28">
          <h2 className="text-2xl font-serif text-white mb-5">Interests</h2>
          <div className="flex flex-wrap gap-3">
            {INTERESTS.map((interest, idx) => (
              <span
                key={idx}
                className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-sm text-gray-200"
              >
                {interest}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
