import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-[#060913]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
            // EXECUTION HISTORY
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Professional &amp; Freelance Experience
          </h2>
        </div>

        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-5 before:top-4 before:bottom-4 before:w-px before:bg-slate-800">
          {EXPERIENCES.map((exp, index) => (
            <div key={`${exp.company}-${index}`} className="relative md:pl-14">
              {/* Timeline Node */}
              <div className="hidden md:flex absolute left-2 top-6 h-6 w-6 rounded-full bg-slate-950 border-2 border-cyan-400 items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.45)]">
                <div className="h-2 w-2 rounded-full bg-cyan-400" />
              </div>

              <div className="tech-card p-6 sm:p-7">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                        {exp.type}
                      </span>
                      {exp.duration && (
                        <span className="font-mono text-xs text-slate-400">{exp.duration}</span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300 mt-1">
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                        <Briefcase className="h-4 w-4" />
                        {exp.company}
                      </span>
                      <span className="text-slate-700">·</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 self-start lg:self-center">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {exp.period}
                  </div>
                </div>

                <p className="text-slate-300 text-sm mb-4">{exp.summary}</p>

                <ul className="space-y-2 mb-5">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <span className="font-mono text-cyan-400 mt-0.5">&gt;</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
