
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-[90vh] min-h-[600px] flex items-center hero-shizzle overflow-hidden">
      {/* Overlay darkening adjusted for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="lg:w-2/3 max-w-4xl">
            <div className="inline-flex items-center space-x-3 mb-6 animate-fade-in bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/20">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              <span className="text-white font-medium text-sm">次世代分子調理器 Dr.Fry 2s</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-[1.3] mb-8 tracking-wide">
              美味しさと利益。<br />
              どちらも諦めない<span className="text-gold">厨房革命</span>。
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl font-light">
              今のフライヤーに後付けするだけで、油代を最大50%削減。<br className="hidden md:block" />
              カロリーダウンと調理時間の短縮を実現し、<br className="hidden md:block" />
              経営コストと料理の質を同時に改善します。
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#contact" className="bg-blue-700 text-white font-bold px-10 py-4 rounded-sm transition-all shadow-lg hover:bg-blue-800 hover:translate-y-px text-center group">
                導入シミュレーション・相談
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a href="#technology" className="bg-white text-gray-900 font-bold px-10 py-4 rounded-sm transition-all shadow-lg hover:bg-gray-100 hover:translate-y-px text-center">
                技術の仕組みを見る
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 z-10 hidden lg:block">
        <div className="text-right text-white/80 text-xs font-light space-y-1 bg-black/30 p-4 rounded backdrop-blur-md border border-white/10">
          <p className="uppercase tracking-widest text-[10px] text-gray-400">導入実績</p>
          <p className="text-white text-xl font-serif font-bold">シリーズ累計 19,000台 突破</p>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
         <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
         </div>
      </div>
    </section>
  );
};

export default Hero;
