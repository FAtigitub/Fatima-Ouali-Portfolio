import React, { useEffect, useState } from 'react';
import { getSkills } from '../services/projectService';
import { SkillCategory } from '../types';

const Skills: React.FC = () => {
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([]);

  useEffect(() => {
    const fetchSkills = async () => {
      const data = await getSkills();
      setSkillCategories(data);
    };
    fetchSkills();
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg pt-32 pb-20 selection:bg-primary-500/30">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        
        <div className="mb-24 animate-slide-up text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Technical Expertise</h1>
          <p className="text-xl text-dark-muted font-light leading-relaxed">
            My toolkit is built for versatility. From training models to deploying scalable web apps, I manage the full lifecycle of intelligent software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="animate-slide-up group" style={{ animationDelay: `${0.1 * idx}s` }}>
              <div className="bg-dark-card/30 border border-white/5 rounded-2xl p-8 h-full hover:bg-dark-card/50 hover:border-primary-500/20 transition-all duration-500 relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-500/5 rounded-full blur-3xl group-hover:bg-primary-500/10 transition-colors"></div>
                
                <h3 className="text-2xl font-serif text-white mb-8 pb-4 border-b border-white/5 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                  {category.category}
                </h3>
                
                <div className="flex flex-wrap gap-3 relative z-10">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="group/skill relative">
                      <div className="px-4 py-2 bg-white/5 border border-white/5 hover:border-primary-500/40 hover:bg-primary-500/10 transition-all duration-300 rounded-lg cursor-default">
                        <span className="text-sm font-mono text-gray-300 group-hover/skill:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Tools Cloud */}
        <div className="mt-32 relative animate-slide-up">
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-900/5 to-transparent blur-3xl"></div>
           <div className="relative bg-dark-card/30 border border-white/5 rounded-2xl p-12 text-center backdrop-blur-sm">
             <h3 className="font-mono text-xs text-primary-400 uppercase tracking-[0.2em] mb-10">Daily Drivers & Tools</h3>
             <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
                {['VS Code', 'Postman', 'Figma', 'Linux', 'Docker', 'Git', 'Jira', 'Notion', 'OpenAI API', 'HuggingFace'].map((tool) => (
                  <span key={tool} className="text-lg md:text-xl text-gray-500 hover:text-white transition-colors cursor-default font-light hover:scale-110 transform duration-300">
                    {tool}
                  </span>
                ))}
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Skills;