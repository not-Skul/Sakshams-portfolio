import { GraduationCap, Award, Trophy } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData';

const Credentials = () => {
  return (
    <section className="py-20 bg-[#080d1a] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
            // FOUNDATION &amp; CREDENTIALS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Education, Certifications &amp; Recognition
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Education */}
          <div className="tech-card p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">Education</h3>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1"
                >
                  <div className="font-mono text-[11px] text-cyan-400">{edu.period}</div>
                  <div className="text-sm font-semibold text-white">{edu.degree}</div>
                  <div className="text-xs text-slate-300">{edu.institution}</div>
                  <div className="text-xs text-emerald-400 font-mono pt-1">{edu.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="tech-card p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">Certifications</h3>
            </div>

            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-sm text-slate-300 flex items-start gap-2.5"
                >
                  <span className="font-mono text-emerald-400 mt-0.5">+</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Achievements & Leadership */}
          <div className="tech-card p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-amber-400">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                Achievements &amp; Leadership
              </h3>
            </div>

            <ul className="space-y-3">
              {ACHIEVEMENTS.map((item) => (
                <li
                  key={item}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-sm text-slate-300 flex items-start gap-2.5"
                >
                  <span className="font-mono text-amber-400 mt-0.5">&gt;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
