import {
  BrainCircuit,
  Database,
  Workflow,
  BarChart3,
  Cloud,
  Cpu,
  Code2,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, JSX.Element> = {
  '01_AI_ML': <BrainCircuit className="h-5 w-5 text-cyan-400" />,
  '02_BACKEND': <Database className="h-5 w-5 text-emerald-400" />,
  '03_AUTOMATION': <Workflow className="h-5 w-5 text-sky-400" />,
  '04_ANALYTICS': <BarChart3 className="h-5 w-5 text-amber-400" />,
  '05_DEVOPS': <Cloud className="h-5 w-5 text-indigo-400" />,
  '06_HARDWARE': <Cpu className="h-5 w-5 text-rose-400" />,
  '07_LANGUAGES': <Code2 className="h-5 w-5 text-teal-400" />,
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-[#060913]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
            // TECH STACK MATRIX
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Skills &amp; Engineering Architecture
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div key={group.code} className="tech-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    {GROUP_ICONS[group.code]}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-slate-500">{group.code}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-950/90 text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
