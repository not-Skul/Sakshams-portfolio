import { ExternalLink, Globe, Check, Sparkles } from 'lucide-react';
import { FREELANCE_CLIENTS } from '../data/portfolioData';

const FreelanceClients = () => {
  return (
    <section
      id="freelance"
      className="py-20 bg-[#080d1a] border-y border-slate-800/80 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
              // FREELANCE CLIENT SHOWCASE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Live Production Client Work
            </h2>
          </div>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base">
            Real-world web platforms, digital growth pipelines, and brand experiences shipped for
            paying clients.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FREELANCE_CLIENTS.map((client) => {
            const isCyan = client.accentColor === 'cyan';

            return (
              <div
                key={client.domain}
                className="rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl"
              >
                {/* Browser Frame Header */}
                <div>
                  <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                      <div className="ml-2 flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300">
                        <Globe className="h-3.5 w-3.5 text-cyan-400" />
                        <span>{client.domain}</span>
                      </div>
                    </div>

                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Visit Live
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-full border ${
                          isCyan
                            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                            : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                        }`}
                      >
                        <Sparkles className="h-3 w-3" />
                        {client.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{client.period}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">{client.name}</h3>
                      <p className="text-sm font-medium text-cyan-400 mt-1">{client.role}</p>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed">{client.summary}</p>

                    <ul className="space-y-2.5">
                      {client.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Tags & Action */}
                <div className="px-6 sm:px-7 py-4 bg-slate-950/60 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {client.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500 hover:text-slate-950 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-semibold transition-all"
                  >
                    Open {client.domain}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FreelanceClients;
