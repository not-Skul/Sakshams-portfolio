import { IMPACT_METRICS } from '../data/portfolioData';

const ImpactMetrics = () => {
  return (
    <section className="border-y border-slate-800/80 bg-[#080d1a]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-cyan-500/30 transition-colors"
            >
              <div className="font-mono text-2xl sm:text-3xl font-bold text-cyan-400">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-slate-100 mt-1">{metric.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{metric.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
