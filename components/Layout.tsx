import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, hideNav = false }) => {
  return (
    <div className="flex flex-col min-h-screen relative">
      <div className="bg-noise"></div>
      {!hideNav && <Navbar />}
      <main className="flex-grow relative z-10">
        {children}
      </main>
      {!hideNav && <Footer />}
    </div>
  );
};

export default Layout;