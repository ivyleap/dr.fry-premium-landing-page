
import React from 'react';

const SUPPORT_PLANS = [
  {
    title: "1年間のメーカー保証",
    desc: "正常な使用状態で発生した故障については、導入から1年間、無償で修理・交換対応いたします。",
    icon: "🛡️"
  },
  {
    title: "迅速なアフター対応",
    desc: "万が一のトラブルの際もご安心ください。専任スタッフが状況をヒアリングし、迅速に対応方針をご案内します。",
    icon: "🔧"
  },
  {
    title: "Dr.Fry ケアプラン（任意）",
    desc: "落下や水没など、不慮の事故による故障にも対応する有償サポートプランをご用意しております。",
    icon: "📋"
  }
];

const SupportSection: React.FC = () => {
  return (
    <section className="py-24 relative bg-gray-900 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
         <img 
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
          alt="Support" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gray-900/80"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">導入後も安心のサポート体制</h2>
          <p className="text-gray-300 text-sm font-light max-w-2xl mx-auto">
            Dr.Fry 2sを長く安心してお使いいただくために、<br />
            充実した保証とサポートプランをご用意しております。
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {SUPPORT_PLANS.map((plan, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-4xl mb-6">{plan.icon}</div>
              <h3 className="text-lg font-bold mb-3 text-white">{plan.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{plan.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-gold font-bold text-lg mb-6">まずは実際の効果をご体感ください</p>
          <div className="inline-flex flex-wrap justify-center gap-4 md:gap-8 bg-black/30 px-8 py-4 rounded-full border border-white/10">
            <div className="flex items-center space-x-2">
               <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
               <span className="text-sm font-medium">油代削減</span>
            </div>
            <div className="flex items-center space-x-2">
               <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
               <span className="text-sm font-medium">カロリーオフ</span>
            </div>
            <div className="flex items-center space-x-2">
               <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
               <span className="text-sm font-medium">調理時短</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
