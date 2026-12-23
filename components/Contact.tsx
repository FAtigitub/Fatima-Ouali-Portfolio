import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons';

const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-28 sm:pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="mb-12 animate-slide-up max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary-400 mb-2.5">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-base text-dark-muted font-light leading-relaxed">
            Feel free to reach out directly by email, phone, or LinkedIn for job opportunities or questions about my work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '0.08s' }}>
          {/* Email */}
          <div className="app-card app-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300">
                <MailIcon className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-gray-300 hover:border-primary-400/40 hover:text-primary-300 transition-colors"
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-primary-300" />
                    <span className="text-primary-300">Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">
                Email
              </p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-base font-medium text-white hover:text-primary-300 transition-colors break-all"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="app-card app-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300">
                <PhoneIcon className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.phone, 'phone')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-gray-300 hover:border-primary-400/40 hover:text-primary-300 transition-colors"
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-primary-300" />
                    <span className="text-primary-300">Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">
                Phone
              </p>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="text-base font-medium text-white hover:text-primary-300 transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="app-card app-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5 group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300">
                <LinkedInIcon className="h-5 w-5" />
              </div>
              <ArrowUpRightIcon className="h-4 w-4 text-gray-500 group-hover:text-primary-300 transition-colors" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">
                LinkedIn
              </p>
              <p className="text-base font-medium text-white group-hover:text-primary-300 transition-colors">
                linkedin.com/in/fatima-ouali
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="app-card rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300">
              <MapPinIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">
                Location
              </p>
              <p className="text-base font-medium text-white">{CONTACT_INFO.location}</p>
            </div>
          </div>
        </div>

        {/* Languages Strip */}
        <div
          className="mt-5 app-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-slide-up"
          style={{ animationDelay: '0.14s' }}
        >
          <div className="flex items-center gap-3">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-primary-400/20 bg-primary-500/10 text-primary-300">
              <GlobeIcon className="h-4 w-4" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
              Languages
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Arabic (Native)', 'French (B2)', 'English (B2)'].map((lang) => (
              <span
                key={lang}
                className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-gray-200"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
