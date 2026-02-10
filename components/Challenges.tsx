
import React from 'react';

const CHALLENGES = [
  {
    title: "高騰する油代と廃棄ロス",
    desc: "毎月繰り返される油の交換と廃棄。原材料費が高騰する今、捨ててしまう油のコストは経営を圧迫する大きな要因です。",
    // Image: Serious Asian chef/manager, looking focused/concerned about operations
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=2068&auto=format&fit=crop" 
  },
  {
    title: "過酷な厨房環境と採用難",
    desc: "油の臭いやオイルミストによるベタつき、熱気。働きにくい環境はスタッフの定着率を下げ、採用コストの増加を招きます。",
    // Image: Busy kitchen with steam and heat, representing harsh environment
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=2000&auto=format&fit=crop"
  },
  {
    title: "職人の技術への依存",
    desc: "「あの人でないと美味しく揚げられない」。品質のバラつきや属人化は、多店舗展開や安定経営の妨げになります。",
    // Image: Clean, young male staff cooking, representing standardizable operations for part-timers
    image: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=2070&auto=format&fit=crop"
  }
];

const Challenges: React.FC = () => {
  return (
    <section id="challenges" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 space-y-8 lg:space-y-0">
          <div className="max-w-2xl">
            <h2 className="text-blue-700 font-bold tracking-widest text-sm mb-4">現状の課題</h2>
            <p className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-normal">
              「美味しい料理を提供したい」<br />
              その想いの裏で、<br />
              <span className="text-gray-500 text-2xl md:text-3xl mt-2 block font-medium">こんなお悩みはありませんか？</span>
            </p>
          </div>
          <div className="lg:w-1/3">
            <p className="text-gray-600 leading-relaxed text-sm">
              味の追求とコスト削減。一見矛盾するように見えるこの2つの課題を、最新のテクノロジーが解決へと導きます。
            </p>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          {CHALLENGES.map((item, idx) => (
            <div key={idx} className="group relative">
              <div className="aspect-[4/5] overflow-hidden rounded-lg mb-8 shadow-md relative cursor-pointer bg-gray-100">
                {/* Image Layer */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" 
                />
                
                {/* Visual Accent for Problem 01 */}
                {idx === 0 && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
                )}

                {/* Badge */}
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-sm shadow-sm border border-gray-200">
                  <span className="text-xs font-bold tracking-widest text-gray-800">課題 0{idx + 1}</span>
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500"></div>
              </div>

              <div className="pr-4">
                <h3 className="text-xl font-serif font-bold mb-3 text-gray-800 group-hover:text-blue-800 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Challenges;
