import { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  MapPin,
  Cpu,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type TerminalTab = 'profile' | 'deployments' | 'stack';

const Hero = () => {
  const [activeTab, setActiveTab] = useState<TerminalTab>('profile');

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-tech-grid"
    >
      {/* Ambient Cyber Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute top-24 right-1/5 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>

            <div className="space-y-3">
              <p className="font-mono text-sm text-cyan-400 tracking-wide">
                &gt; Data Science · Applied AI · Freelance Systems Builder
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                  {PROFILE.name}
                </span>
              </h1>
              <h2 className="text-lg sm:text-xl text-slate-300 font-medium">
                {PROFILE.freelanceTagline}
              </h2>
            </div>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {PROFILE.summary}
            </p>

            {/* Quick Location & Focus */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {PROFILE.location}
              </span>
              <span className="text-slate-700">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-4 w-4 text-emerald-400" />
                FastAPI · LangGraph · Power BI · React
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm sm:text-base transition-all shadow-[0_0_25px_-5px_rgba(34,211,238,0.6)]"
              >
                Start a Freelance Project
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#freelance"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-100 font-medium text-sm sm:text-base transition-all"
              >
                <Sparkles className="h-4 w-4 text-cyan-400" />
                View Client Showcase
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors text-xs font-mono"
              >
                <Github className="h-4 w-4" />
                github.com/not-Skul
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors text-xs font-mono"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Saksham"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors text-xs font-mono"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Terminal Console */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0b1120]/95 border border-slate-800 shadow-[0_20px_60px_-15px_rgba(6,182,212,0.22)] overflow-hidden">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    saksham@ai-engine:~
                  </span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  SYS_ONLINE
                </span>
              </div>

              {/* Interactive Tabs */}
              <div className="flex border-b border-slate-800/80 bg-slate-950/60 px-3 pt-2 gap-1 font-mono text-xs">
                {(
                  [
                    { id: 'profile', label: 'whoami.json' },
                    { id: 'deployments', label: 'clients.log' },
                    { id: 'stack', label: 'stack.yaml' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-t-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#0b1120] text-cyan-400 border-t border-x border-slate-800'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[300px]">
                {activeTab === 'profile' && (
                  <div className="space-y-3">
                    <div className="text-slate-400">
                      <span className="text-emerald-400">$</span> cat whoami.json
                    </div>
                    <pre className="text-slate-200 whitespace-pre-wrap">
                      {`{
  "name": "Saksham Kulshrestha",
  "role": "Data Science & AI Engineer",
  "education": "B.Tech CSE (2022-2026) · 7.5 CGPA",
  "focus": [
    "Applied ML & LLM Systems",
    "Industrial & Bot Automation",
    "Freelance Web & Brand Launches"
  ],
  "location": "Noida, UP, India",
  "freelance_status": "ACCEPTING_CLIENTS"
}`}
                    </pre>
                  </div>
                )}

                {activeTab === 'deployments' && (
                  <div className="space-y-4">
                    <div className="text-slate-400">
                      <span className="text-emerald-400">$</span> tail -n 3 clients.log
                    </div>
                    <div className="space-y-3">
                      <a
                        href="https://swarnshaktirise.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-colors"
                      >
                        <div className="flex items-center justify-between text-cyan-300 font-semibold">
                          <span>[LIVE] swarnshaktirise.com</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-slate-400 mt-1 text-xs">
                          Web assets, content pipelines &amp; Meta ad campaigns (Jul–Aug 2026)
                        </p>
                      </a>

                      <a
                        href="https://themagicorn.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-colors"
                      >
                        <div className="flex items-center justify-between text-emerald-300 font-semibold">
                          <span>[LIVE] themagicorn.com</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-slate-400 mt-1 text-xs">
                          Corporate gifting, institutional procurement &amp; events showcase
                        </p>
                      </a>

                      <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                        <div className="text-amber-300 font-semibold">
                          [INTERNAL] Lotus Wireless Factory Ops
                        </div>
                        <p className="text-slate-400 mt-1 text-xs">
                          40+ Excel sheets retired · 500+ daily records automated
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'stack' && (
                  <div className="space-y-3">
                    <div className="text-slate-400">
                      <span className="text-emerald-400">$</span> cat stack.yaml
                    </div>
                    <div className="space-y-2.5 text-slate-300">
                      <div>
                        <span className="text-cyan-400">ai_ml:</span> [XGBoost, TensorFlow, PyTorch,
                        LangChain, LangGraph, Ollama]
                      </div>
                      <div>
                        <span className="text-cyan-400">backend:</span> [Python, FastAPI, Flask,
                        PostgreSQL, MongoDB, JWT]
                      </div>
                      <div>
                        <span className="text-cyan-400">automation:</span> [n8n, Power Automate,
                        Power Apps, Power BI, Telegram API]
                      </div>
                      <div>
                        <span className="text-cyan-400">frontend_cloud:</span> [React, TypeScript,
                        Tailwind, Docker, Azure, GitHub Actions]
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
