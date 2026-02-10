
import React from 'react';

const CASES = [
  {
    id: "ラーメン店K社",
    title: "油交換が「5日」から「23日」へ",
    impact: "約22.4万円削減/年",
    details: "濃厚なスープやトッピング調理で油の劣化が激しい環境でも、サイクルが4.6倍に延長。",
    image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "居酒屋B社",
    title: "年間約65万円のコストカット",
    impact: "月間165Lの油を削減",
    details: "油交換頻度が3日に1回から6日に1回へ。オペレーション負荷も劇的に軽減。",
    image: "https://images.unsplash.com/photo-1583562835057-a62d1beffbf3?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "食品加工工場Y社",
    title: "年間323万円超の削減インパクト",
    impact: "油使用量36.2%削減",
    details: "大規模現場でも確実にコストを削減。年間油使用量を10,104Lから6,432Lへ抑制。",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
  }
];

const CaseStudies: React.FC = () => {
  return (
    <section id="case-studies" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest text-sm mb-4 uppercase">Success Stories</h2>
          <p className="text-4xl md:text-5xl font-black text-gray-900 font-serif">導入がもたらす<br className="md:hidden" />劇的な成果</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {CASES.map((item, idx) => (
            <div key={idx} className="group relative rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-[500px] flex flex-col justify-end">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img src={item.image} alt={item.id} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="relative p-8 text-white z-10">
                <div className="inline-block px-3 py-1 bg-blue-600 text-xs font-bold rounded-full mb-4 shadow-lg">
                  {item.id}
                </div>
                <h3 className="text-xl font-bold mb-4 leading-tight">{item.title}</h3>
                
                <div className="mb-6">
                  <p className="text-xs text-blue-200 uppercase tracking-widest mb-1">Impact</p>
                  <p className="text-3xl font-black text-gold">{item.impact}</p>
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed border-t border-white/20 pt-4">
                  {item.details}
                </p>
                
                <div className="absolute top-8 right-8 text-white/10 font-black text-6xl pointer-events-none">
                  0{idx + 1}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
