
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-gray-900 py-24 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20">
          <div className="mb-12 md:mb-0">
             <span className="text-3xl font-serif font-black tracking-tighter text-gray-900">
              Dr.Fry <span className="text-gold">2s</span>
            </span>
            <p className="text-gray-400 text-sm mt-6 max-w-xs leading-relaxed font-light">
              分子調理の可能性を広げ、<br />
              食の未来を美しく彩る。
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <p className="text-[10px] font-bold tracking-widest text-gray-300 uppercase mb-8">Navigation</p>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#hero" className="hover:text-gold transition-colors">Home</a></li>
                <li><a href="#features" className="hover:text-gold transition-colors">Features</a></li>
                <li><a href="#technology" className="hover:text-gold transition-colors">Technology</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest text-gray-300 uppercase mb-8">Company</p>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-gold transition-colors">株式会社IvyLeap</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase">
          <p>© {new Date().getFullYear()} IvyLeap Inc. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-8">
            <p>Made in Japan</p>
            <p>Molecular Innovation</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
