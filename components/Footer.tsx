import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-bg border-t border-dark-border py-8 z-10 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="text-dark-muted text-xs font-mono mb-4 md:mb-0">
          © {new Date().getFullYear()} FATIMA OUALI. 
        </div>
        <div className="text-dark-muted text-xs font-mono">
          DESIGNED & ENGINEERED IN MOROCCO
        </div>
      </div>
    </footer>
  );
};

export default Footer;