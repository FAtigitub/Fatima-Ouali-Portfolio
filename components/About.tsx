import React, { useEffect, useState } from 'react';
import { EDUCATION, CERTIFICATIONS, PROFILE_BIO, INTERESTS } from '../constants';
import { getExperience } from '../services/projectService';
import { Experience } from '../types';

const About: React.FC = () => {
  const [experience, setExperience] = useState<Experience[]>([]);

  useEffect(() => {
    const fetchExperience = async () => {
      const data = await getExperience();
      setExperience(data);
    };
    fetchExperience();
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg pt-32 pb-20 selection:bg-primary-500/30">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        
        {/* PROFILE HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 items-center animate-slide-up">
          <div className="lg:col-span-4 order-2 lg:order-1">
             <div className="relative aspect-[3/4] w-full max-w-sm mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-primary-900/20 group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                <img 
                  src="/fatima.png" 
                  alt="Fatima Ouali" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Fatima+Ouali&background=0D8ABC&color=fff&size=500";
                  }}
                />
             </div>
          </div>
          <div className="lg:col-span-8 order-1 lg:order-2">
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-8">About Me</h1>
            <div className="text-lg md:text-xl text-dark-muted font-light leading-relaxed border-l-2 border-primary-500/50 pl-8 space-y-6">
              <p>{PROFILE_BIO}</p>
              <p>
                My journey in technology is driven by a passion for solving complex problems through intelligent automation. 
                I specialize in bridging the gap between theoretical AI models and practical business applications.
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-24"></div>

        {/* EXPERIENCE SECTION */}
        <div className="mb-32">
          <div className="flex items-baseline justify-between mb-16">
             <h2 className="text-3xl md:text-4xl font-serif text-white">Professional Experience</h2>
             <span className="font-mono text-sm text-primary-400/50">01</span>
          </div>
          
          <div className="space-y-20">
            {experience.map((job, idx) => (
              <div key={idx} className="group relative animate-slide-up" style={{ animationDelay: `${0.1 * idx}s` }}>
                {/* Timeline Line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5 group-hover:bg-primary-500/50 transition-colors hidden md:block ml-[160px]"></div>
                
                <div className="flex flex-col md:flex-row gap-12">
                   {/* Date */}
                   <div className="md:w-[160px] flex-shrink-0 pt-2">
                      <span className="font-mono text-xs text-primary-300 uppercase tracking-wider bg-dark-bg pr-4 relative z-10 border border-white/10 px-3 py-1 rounded-full">
                        {job.duration}
                      </span>
                   </div>

                   {/* Content */}
                   <div className="flex-grow md:pl-8 relative">
                      {/* Dot */}
                      <div className="absolute left-0 top-[10px] -ml-[41px] w-4 h-4 rounded-full bg-dark-bg border-2 border-white/10 group-hover:border-primary-500 group-hover:scale-110 transition-all hidden md:block"></div>
                      
                      <div className="bg-dark-card/50 border border-white/5 p-8 rounded-2xl hover:bg-dark-card hover:border-white/10 transition-all duration-300">
                        <h3 className="text-2xl font-medium text-white mb-2">{job.role}</h3>
                        <div className="text-lg font-serif text-primary-400 mb-6 italic flex items-center gap-2">
                          {job.company}
                        </div>
                        
                        <ul className="space-y-3">
                          {job.description.map((desc, i) => (
                            <li key={i} className="text-gray-400 font-light text-base leading-relaxed flex items-start group/item">
                              <span className="text-primary-500/50 mr-3 mt-2 text-[10px] group-hover/item:text-primary-400 transition-colors">◆</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-24"></div>

        {/* EDUCATION SECTION */}
        <div className="mb-32">
          <div className="flex items-baseline justify-between mb-16">
             <h2 className="text-3xl md:text-4xl font-serif text-white">Education</h2>
             <span className="font-mono text-sm text-primary-400/50">02</span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="group bg-dark-card/30 p-8 rounded-xl border border-white/5 hover:border-primary-500/30 hover:bg-dark-card/50 transition-all duration-300 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                   <h3 className="text-xl font-medium text-white mb-2 group-hover:text-primary-300 transition-colors">{edu.degree}</h3>
                   <p className="text-gray-400 font-serif italic">{edu.institution}</p>
                   <p className="text-gray-500 text-sm mt-1 flex items-center gap-2">
                     <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                     {edu.location}
                   </p>
                </div>
                <div className="font-mono text-sm text-primary-400 whitespace-nowrap bg-primary-900/10 border border-primary-500/20 px-4 py-2 rounded-full">
                   {edu.year}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CERTIFICATIONS & INTERESTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Certifications */}
          <div>
            <div className="flex items-baseline justify-between mb-10">
               <h2 className="text-2xl font-serif text-white">Certifications</h2>
               <span className="font-mono text-sm text-primary-400/50">03</span>
            </div>
            <div className="bg-dark-card/20 rounded-2xl p-8 border border-white/5">
              <ul className="space-y-6">
                 {CERTIFICATIONS.map((cert, idx) => (
                   <li key={idx} className="flex items-start text-gray-400 hover:text-white transition-colors group">
                      <span className="text-primary-500/50 mr-4 mt-1 text-xs group-hover:text-primary-400 transition-colors">✦</span>
                      <span className="text-sm leading-relaxed border-b border-transparent group-hover:border-white/20 pb-1 transition-all">{cert}</span>
                   </li>
                 ))}
              </ul>
            </div>
          </div>

          {/* Interests */}
          <div>
             <div className="flex items-baseline justify-between mb-10">
               <h2 className="text-2xl font-serif text-white">Interests</h2>
               <span className="font-mono text-sm text-primary-400/50">04</span>
            </div>
            <div className="flex flex-wrap gap-3">
               {INTERESTS.map((interest, idx) => (
                 <span key={idx} className="px-5 py-2.5 bg-white/5 border border-white/5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                    {interest}
                 </span>
               ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default About;