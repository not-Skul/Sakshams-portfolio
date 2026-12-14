import { Terminal, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-[#04060d] border-t border-slate-800/80 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2.5">
            <Terminal className="h-5 w-5 text-cyan-400" />
            <span className="font-mono text-sm font-semibold text-slate-200">
              saksham<span className="text-cyan-400">.dev</span>
            </span>
            <span className="text-slate-700">|</span>
            <span className="text-xs font-mono text-slate-400">
              Data Science · AI · Freelance Systems
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <div className="text-slate-500 text-xs font-mono">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
