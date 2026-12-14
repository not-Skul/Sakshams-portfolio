import { useState } from 'react';
import { ExternalLink, Github, Layers, Award } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

type CategoryFilter = 'All' | ProjectItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'AI & Backend',
  'Automation',
  'ML & Data',
  'Web & Full-Stack',
];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-[#080d1a] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
              // TECHNICAL BUILDS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Featured Engineering Projects
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all border ${
                    active
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-semibold'
                      : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className={`tech-card p-6 flex flex-col justify-between ${
                project.featured ? 'lg:col-span-1 border-cyan-500/30' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-1 rounded-md">
                    <Layers className="h-3.5 w-3.5" />
                    {project.category}
                  </span>

                  {project.badge && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-md">
                      <Award className="h-3 w-3" />
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
                <p className="font-mono text-xs text-slate-400 mt-1 mb-3">{project.subtitle}</p>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">{project.description}</p>

                {/* Metrics Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-slate-950 text-emerald-300 border border-emerald-500/20"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.github || project.demo) && (
                  <div className="flex items-center gap-4 pt-1">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-cyan-400 transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        Source Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
