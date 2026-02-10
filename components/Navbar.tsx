
import React from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          {/* SVG Logo */}
          <div className={`w-10 h-10 flex items-center justify-center rounded-lg border ${isScrolled ? 'border-blue-900 bg-blue-50' : 'border-white/30 bg-white/10'}`}>
            <svg viewBox="0 0 24 24" fill="none" className={`w-6 h-6 ${isScrolled ? 'text-blue-900' : 'text-white'}`} stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tight transition-colors duration-500 ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
            Dr.Fry <span className="text-gold text-lg align-top">2s</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {[
            { label: '導入メリット', id: 'features' },
            { label: '技術の仕組み', id: 'technology' },
            { label: '他社比較', id: 'comparison' },
            { label: '導入事例', id: 'case-studies' }
          ].map((item, idx) => (
            <a 
              key={idx} 
              href={`#${item.id}`}
              className={`text-sm font-medium transition-all duration-300 hover:text-gold ${isScrolled ? 'text-gray-600' : 'text-white/90'}`}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contact" 
            className={`px-6 py-2.5 rounded-sm text-sm font-bold transition-all duration-300 shadow-md hover:shadow-lg ${isScrolled ? 'bg-blue-800 text-white hover:bg-blue-900' : 'bg-white text-blue-900 hover:bg-gray-100'}`}
          >
            無料デモ・資料請求
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
