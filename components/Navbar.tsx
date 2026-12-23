import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { MenuIcon, XIcon } from './Icons';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/portfolio' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-dark-bg/85 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
            : 'bg-dark-bg/20 backdrop-blur-sm border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex justify-between items-center h-10">
            {/* Brand */}
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 group"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary-400/30 bg-primary-500/10 font-serif text-sm font-bold text-primary-300 transition-colors group-hover:bg-primary-500/20 group-hover:border-primary-400/50">
                FO
              </span>
              <span className="text-base sm:text-lg font-serif font-semibold text-white tracking-wide group-hover:text-primary-300 transition-colors">
                Fatima Ouali
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'bg-white/[0.11] text-white shadow-sm'
                        : 'text-dark-muted hover:text-white hover:bg-white/[0.04]'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-400 text-black'
                      : 'bg-white text-black hover:bg-primary-400'
                  }`
                }
              >
                Contact
              </NavLink>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white hover:border-white/25 transition-colors"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-[72px] z-40 md:hidden bg-dark-bg/98 backdrop-blur-2xl border-t border-white/10 animate-fade-in">
          <div className="flex flex-col px-6 py-8 space-y-2 h-full">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-4 rounded-xl text-lg font-medium border transition-colors ${
                    isActive
                      ? 'bg-primary-500/10 border-primary-500/30 text-primary-300'
                      : 'border-transparent text-gray-200 hover:bg-white/[0.04]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4">
              <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-white py-3.5 text-sm font-semibold text-black hover:bg-primary-400 transition-colors"
              >
                Contact
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
