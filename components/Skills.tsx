import React, { useEffect, useState } from 'react';
import { getSkills } from '../services/projectService';
import { SkillCategory } from '../types';
import { CodeIcon, CpuIcon, DatabaseIcon, GlobeIcon, LayersIcon, WrenchIcon } from './Icons';

const getCategoryIcon = (category: string) => {
  const key = category.toLowerCase();
  if (key.includes('programming')) return <CodeIcon className="h-5 w-5" />;
  if (key.includes('framework')) return <LayersIcon className="h-5 w-5" />;
  if (key.includes('ai') || key.includes('data')) return <CpuIcon className="h-5 w-5" />;
  if (key.includes('database')) return <DatabaseIcon className="h-5 w-5" />;
  if (key.includes('tool')) return <WrenchIcon className="h-5 w-5" />;
  return <GlobeIcon className="h-5 w-5" />;
};

const Skills: React.FC = () => {
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await getSkills();
        setSkillCategories(data);
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg pt-28 sm:pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="mb-14 animate-slide-up max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary-400 mb-2.5">
            Skills
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Technical Stack &amp; Languages
          </h1>
          <p className="text-base text-dark-muted font-light leading-relaxed">
            Technologies, databases, tools, and spoken languages from my engineering background.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="app-card rounded-2xl p-7 h-44 animate-pulse">
                <div className="h-10 w-10 rounded-xl bg-white/[0.06] mb-5"></div>
                <div className="h-5 w-32 rounded bg-white/[0.06] mb-4"></div>
                <div className="flex gap-2">
                  <div className="h-7 w-16 rounded-lg bg-white/[0.05]"></div>
                  <div className="h-7 w-20 rounded-lg bg-white/[0.05]"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => {
              const isLanguages = category.category.toLowerCase() === 'languages';
              return (
                <section
                  key={idx}
                  className="app-card app-card-hover rounded-2xl p-7 flex flex-col animate-slide-up"
                  style={{ animationDelay: `${0.05 * idx}s` }}
                >
                  <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-white/[0.06]">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300 flex-shrink-0">
                      {getCategoryIcon(category.category)}
                    </div>
                    <h2 className="font-sans text-base font-semibold text-white">
                      {category.category}
                    </h2>
                  </div>

                  {isLanguages ? (
                    <ul className="space-y-2.5">
                      {category.skills.map((skill, sIdx) => {
                        const match = skill.name.match(/^([^(]+)\(([^)]+)\)$/);
                        const lang = match ? match[1].trim() : skill.name;
                        const level = match ? match[2].trim() : '';
                        return (
                          <li
                            key={sIdx}
                            className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-2.5"
                          >
                            <span className="text-sm font-medium text-white">{lang}</span>
                            {level && (
                              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-300 bg-primary-500/10 border border-primary-400/25 px-2.5 py-0.5 rounded-full">
                                {level}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-3 py-1.5 rounded-lg bg-white/[0.035] border border-white/[0.09] hover:border-primary-400/40 hover:bg-primary-500/10 hover:text-white transition-colors text-xs font-mono text-gray-200 cursor-default"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;
