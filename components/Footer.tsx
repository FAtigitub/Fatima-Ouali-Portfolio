import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import { LinkedInIcon, MailIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-dark-surface/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary-400/25 bg-primary-500/10 font-serif text-xs font-bold text-primary-300">
              FO
            </span>
            <div>
              <p className="text-sm font-medium text-white">Fatima Ouali</p>
              <p className="text-xs text-dark-muted">{CONTACT_INFO.location}</p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-dark-muted">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/skills" className="hover:text-white transition-colors">Skills</Link>
            <Link to="/portfolio" className="hover:text-white transition-colors">Projects</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email Fatima Ouali"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 hover:border-primary-400/40 hover:text-primary-300 transition-colors"
            >
              <MailIcon className="h-4 w-4" />
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 hover:border-primary-400/40 hover:text-primary-300 transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] font-mono text-gray-500">
          <span>© {new Date().getFullYear()} Fatima Ouali</span>
          <span>Software &amp; AI Engineer</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
