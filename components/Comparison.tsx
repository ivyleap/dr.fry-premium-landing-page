
import React from 'react';

const Comparison: React.FC = () => {
  return (
    <section id="comparison" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-700 font-bold tracking-widest text-sm mb-3">他社製品との違い</h2>
          <p className="text-3xl font-serif font-bold text-gray-900">導入効果の比較</p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Scrollable container for mobile */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[600px] border border-gray-200 rounded-lg shadow-lg overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-3 bg-gray-50 text-sm font-bold text-gray-700 text-center border-b border-gray-200">
                <div className="py-6">比較項目</div>
                <div className="py-6 border-l border-gray-200 bg-gray-100/50">一般的なフライヤー</div>
                <div className="py-6 bg-blue-700 text-white relative overflow-hidden">
                  Dr.Fry 2s
                  <div className="absolute top-0 right-0 w-8 h-8 bg-gold transform rotate-45 translate-x-4 -translate-y-4"></div>
                </div>
              </div>
              
              {/* Table Body */}
              {[
                { label: '吸油量（カロリー）', normal: '食材が油を多く吸収', drfly: '最大50%カット', highlight: true },
                { label: '油の交換頻度', normal: '頻繁な交換が必要', drfly: '寿命が平均2〜3倍', highlight: true },
                { label: '調理スピード', normal: '標準的', drfly: '15〜30%短縮', highlight: true },
                { label: '匂い移り', normal: '食材間で匂いが移る', drfly: '抑制（同時調理可能）', highlight: true },
                { label: '厨房環境', normal: '油煙・油ハネが多い', drfly: 'オイルミスト激減', highlight: true },
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-3 items-center border-b border-gray-100 last:border-none text-sm md:text-base">
                  <div className="py-6 px-4 font-bold text-gray-800 text-center bg-white">{row.label}</div>
                  <div className="py-6 px-4 text-gray-600 text-center border-l border-gray-100 bg-gray-50/30">{row.normal}</div>
                  <div className="py-6 px-4 text-center bg-blue-50/30 text-blue-900 font-bold border-l border-blue-100">
                    <span className={row.highlight ? "text-blue-800" : ""}>{row.drfly}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16 bg-gray-50 rounded-xl p-8 md:p-12 border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
               <h4 className="text-xl font-bold text-gray-900 mb-2">コスト削減シミュレーション</h4>
               <p className="text-gray-600 text-sm leading-relaxed">
                 現在の油の使用量や店舗規模から、<br className="hidden md:block" />
                 どのくらいのコスト削減が可能か無料で試算いたします。
               </p>
            </div>
            <a href="#contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded-sm shadow-md hover:bg-blue-800 transition-all whitespace-nowrap min-w-[240px] text-center">
              削減額を試算する（無料）
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
