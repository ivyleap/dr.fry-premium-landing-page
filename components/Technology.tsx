
import React from 'react';

const Technology: React.FC = () => {
  return (
    <section id="technology" className="py-24 bg-[#1a202c] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10"></div>
      
      {/* Decorative background pulse */}
      <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-gold font-bold tracking-widest text-sm mb-4">技術と仕組み</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8 leading-tight">
              魔法のような変化には、<br />
              明確な<span className="text-gold">科学的根拠</span>があります。
            </h3>
            <p className="text-gray-300 text-base mb-10 leading-relaxed">
              Dr.Fryの核心技術は、1秒間に5万回という特定の周波数の電波振動です。
              特許技術であるこの振動が、食材中の水分分子を安定化（連珠構造化）させます。<br /><br />
              通常、高温の油の中で水分は蒸発しようとして激しく動きます（これが油ハネや衣破れの原因です）。
              Dr.Fryはこの水分の動きをコントロールすることで、「突沸」を抑え、水分と旨味を食材の中に留めることに成功しました。
            </p>
            
            <div className="space-y-8">
              {[
                { label: '後付け設置が可能', text: '現在お使いのフライヤーに電極パネルを設置するだけで導入可能です。' },
                { label: '酸化を抑制', text: '油と水分の接触面積を減らし、油の酸化劣化スピードを劇的に遅らせます。' },
                { label: '旨味の凝縮', text: '水分の流出を防ぐことで、食材本来の味や香りを逃しません。' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-5 border-b border-white/10 pb-6 last:border-0">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-gold"></div>
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg mb-1">{item.label}</p>
                    <p className="text-gray-400 text-sm font-light">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full flex justify-center">
             <div className="relative w-full max-w-md aspect-square bg-gray-800/30 rounded-full border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-sm">
                {/* Tech Visualization using SVG/CSS */}
                <div className="absolute inset-0 rounded-full border border-gold/10 animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 rounded-full border border-blue-500/10 animate-[spin_15s_linear_infinite_reverse]"></div>
                
                {/* Simulated Device Panel */}
                <div className="relative z-10 w-48 h-64 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg border border-gray-600 shadow-2xl flex flex-col items-center p-4">
                  <div className="w-full h-2 bg-blue-500/50 rounded-full mb-4 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                  <div className="flex-1 w-full border border-white/5 bg-black/20 rounded grid grid-cols-2 gap-2 p-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent animate-pulse"></div>
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-gray-700/50 rounded"></div>
                    ))}
                  </div>
                  <div className="mt-4 text-xs font-mono text-gold tracking-widest">Dr.Fry 2s</div>
                </div>

                {/* Waves */}
                <div className="absolute z-0 w-64 h-64 border-2 border-gold/30 rounded-full animate-ping opacity-20"></div>
                <div className="absolute z-0 w-64 h-64 border border-blue-500/30 rounded-full animate-ping opacity-20" style={{animationDelay: '0.5s'}}></div>
                
                {/* Floating Tags */}
                <div className="absolute -top-4 right-0 bg-gray-900 border border-gold/30 px-3 py-1 rounded text-xs text-gold shadow-lg">
                  50,000回/秒
                </div>
                <div className="absolute bottom-10 -left-4 bg-gray-900 border border-blue-500/30 px-3 py-1 rounded text-xs text-blue-300 shadow-lg">
                  特許技術
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
