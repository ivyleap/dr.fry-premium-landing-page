
import React from 'react';

const FEATURES = [
  {
    title: "ヘルシーで美味しい「揚げ物」へ",
    subtitle: "食材の水分を逃さず、油吸収を抑制",
    desc: "衣が余分な油を吸うのを防ぎ、代わりに素材本来の水分と旨味を閉じ込めます。カロリーは最大50%カット。サクッとした食感とジューシーな味わいで、お客様の満足度を高めます。",
    image: "https://images.unsplash.com/photo-1596910547037-846b1980329f?q=80&w=2070&auto=format&fit=crop", 
    tag: "品質向上"
  },
  {
    title: "油の交換頻度を大幅に削減",
    subtitle: "コスト削減と環境配慮を同時に実現",
    desc: "油の劣化原因となる水分や揚げカスをコントロールすることで、油の寿命を延ばします。廃油コストの削減はもちろん、交換の手間も減り、環境負荷の低減にも貢献します。",
    image: "https://images.unsplash.com/photo-1612440316417-3d12d93e1808?q=80&w=2070&auto=format&fit=crop",
    tag: "コスト削減"
  },
  {
    title: "誰でもプロの仕上がりに",
    subtitle: "調理時間の短縮とオペレーションの標準化",
    desc: "熱伝導率が高まるため、火の通りが早く、揚げムラが起きにくくなります。経験の浅いスタッフでも均一な品質で提供できるようになり、教育コストの削減にも繋がります。",
    image: "https://images.unsplash.com/photo-1589178358485-30eb304033a8?q=80&w=2070&auto=format&fit=crop",
    tag: "効率化"
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-blue-700 font-bold tracking-widest text-sm mb-3">Dr.Fry 2s の特徴</h2>
          <p className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
            選ばれ続ける<br className="md:hidden" /><span className="text-gold">3つの理由</span>
          </p>
        </div>
        
        <div className="space-y-24">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row items-center gap-12 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/2 relative group">
                <div className="relative overflow-hidden rounded-lg shadow-2xl bg-gray-200 h-[400px]">
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity"></div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gold/10 rounded-full z-0 blur-xl"></div>
                </div>
              </div>
              
              <div className="lg:w-1/2 text-left">
                <div className="inline-block px-3 py-1 bg-white border border-gold/30 text-gold text-xs font-bold mb-4 rounded-full shadow-sm">
                  POINT 0{idx + 1}
                </div>
                <span className="block text-sm font-bold text-blue-800 mb-2">{feature.tag}</span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-4">{feature.title}</h3>
                <h4 className="text-lg text-gray-600 font-medium mb-6 border-l-4 border-gold pl-4">{feature.subtitle}</h4>
                <p className="text-gray-600 text-base leading-relaxed mb-8">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
