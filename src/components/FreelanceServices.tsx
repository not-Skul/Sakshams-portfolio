import { Bot, Workflow, Globe, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FREELANCE_SERVICES } from '../data/portfolioData';

interface FreelanceServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, JSX.Element> = {
  'ai-systems': <Bot className="h-6 w-6 text-cyan-400" />,
  automation: <Workflow className="h-6 w-6 text-emerald-400" />,
  'web-growth': <Globe className="h-6 w-6 text-sky-400" />,
};

const FreelanceServices = ({ onSelectService }: FreelanceServicesProps) => {
  return (
    <section id="services" className="py-20 bg-[#060913] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
              // FREELANCE CAPABILITIES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              What I Build for Clients
            </h2>
          </div>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base">
            From custom LLM backends and n8n workflow bots to complete brand websites and Meta ad
            launch pipelines—built fast, reliable, and ready to scale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {FREELANCE_SERVICES.map((service) => (
            <div
              key={service.id}
              className="tech-card p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                    {SERVICE_ICONS[service.id]}
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800">
                    {service.tagline}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-950 text-cyan-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelectService?.(service.title)}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-slate-950 hover:bg-cyan-500/10 border border-slate-800 hover:border-cyan-500/40 text-sm font-medium text-slate-200 hover:text-cyan-300 transition-all"
                >
                  <span>Request this build</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FreelanceServices;
