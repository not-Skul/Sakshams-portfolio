import { useEffect, useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
} from 'lucide-react';
import { PROFILE, FREELANCE_SERVICES } from '../data/portfolioData';

interface ContactProps {
  preselectedService?: string;
}

const Contact = ({ preselectedService }: ContactProps) => {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [serviceType, setServiceType] = useState(FREELANCE_SERVICES[0].title);
  const [timeline, setTimeline] = useState('2–4 Weeks');
  const [projectNotes, setProjectNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  const buildBriefText = () => {
    return [
      `Hi Saksham,`,
      ``,
      `I'd like to discuss a freelance / engineering engagement:`,
      `- Name: ${clientName || 'Not specified'}`,
      `- Contact Email: ${clientEmail || 'Not specified'}`,
      `- Service Area: ${serviceType}`,
      `- Target Timeline: ${timeline}`,
      ``,
      `Project Details:`,
      projectNotes || 'Looking to explore scope and timeline.',
    ].join('\n');
  };

  const handleOpenMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Project Inquiry] ${serviceType} - ${clientName || 'Client'}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#060913] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
            // INITIATE TRANSMISSION
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Let&apos;s Build Something Impactful
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
            Available for freelance AI, automation, and web development projects as well as full-time
            Data Science &amp; AI Engineering roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="tech-card p-5 flex items-center gap-4 group"
            >
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:border-cyan-500/40">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-slate-400">EMAIL</div>
                <div className="text-sm sm:text-base font-medium text-white group-hover:text-cyan-300 transition-colors">
                  {PROFILE.email}
                </div>
              </div>
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="tech-card p-5 flex items-center gap-4 group"
            >
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 group-hover:border-emerald-500/40">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-slate-400">PHONE / WHATSAPP</div>
                <div className="text-sm sm:text-base font-medium text-white group-hover:text-emerald-300 transition-colors">
                  {PROFILE.phone}
                </div>
              </div>
            </a>

            <div className="tech-card p-5 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-sky-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-slate-400">BASE LOCATION</div>
                <div className="text-sm sm:text-base font-medium text-white">{PROFILE.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="tech-card p-4 flex items-center justify-center gap-2 font-mono text-xs text-slate-200 hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4 text-cyan-400" />
                LinkedIn Profile
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="tech-card p-4 flex items-center justify-center gap-2 font-mono text-xs text-slate-200 hover:text-cyan-300"
              >
                <Github className="h-4 w-4 text-cyan-400" />
                GitHub (@not-Skul)
              </a>
            </div>
          </div>

          {/* Right Column: Freelance Project Brief Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleOpenMail}
              className="tech-card p-6 sm:p-8 space-y-5 bg-slate-900/80"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Freelance Project Brief
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    Configure your scope and launch via email or copy brief
                  </p>
                </div>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  FAST RESPONSE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-slate-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-white placeholder:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-slate-400 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-white placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-slate-400 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-white"
                  >
                    {FREELANCE_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="Full-Time AI / Data Engineering Role">
                      Full-Time AI / Data Engineering Role
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs text-slate-400 mb-1.5">
                    Target Timeline
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-white"
                  >
                    <option value="1–2 Weeks (Sprint)">1–2 Weeks (Sprint)</option>
                    <option value="2–4 Weeks">2–4 Weeks</option>
                    <option value="1–2 Months">1–2 Months</option>
                    <option value="Ongoing Retainer / Full-Time">
                      Ongoing Retainer / Full-Time
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">
                  Project Goals &amp; Details
                </label>
                <textarea
                  rows={4}
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  placeholder="Tell me about the product, workflow, website, or AI pipeline you want to build..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-white placeholder:text-slate-600 resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)]"
                >
                  <Send className="h-4 w-4" />
                  Send via Email App
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-200 font-mono text-xs transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Brief Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-cyan-400" />
                      Copy Project Brief
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
