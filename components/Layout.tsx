import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, hideNav = false }) => {
  return (
    <div className="flex flex-col min-h-screen bg-dark-bg text-dark-text relative">
      <div className="bg-noise" aria-hidden="true"></div>
      {/* Ambient top glow for visual continuity across all routes */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[420px] z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full bg-primary-500/[0.06] blur-[120px]"></div>
      </div>

      {!hideNav && <Navbar />}
      <main className="flex-grow relative z-10">
        {children}
      </main>
      {!hideNav && <Footer />}
    </div>
  );
};

export default Layout;
