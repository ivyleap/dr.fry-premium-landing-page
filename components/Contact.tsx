
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-blue-50 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">お問い合わせ・資料請求</h2>
           <p className="text-gray-600 text-sm">
             導入のご相談、デモ機のお貸出し、コスト削減の試算など、<br className="hidden md:block"/>
             お気軽にお問い合わせください。
           </p>
        </div>

        <div className="bg-white rounded-xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
          {/* Contact Info Side */}
          <div className="lg:w-1/3 bg-blue-800 p-10 text-white flex flex-col justify-between relative overflow-hidden">
             {/* Background Image Effect */}
             <div className="absolute inset-0 z-0 opacity-20">
               <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="support team" />
             </div>
             <div className="absolute inset-0 bg-blue-900/50 z-0"></div>

            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-6">お電話でのご相談</h3>
              <p className="text-blue-200 text-sm mb-8 leading-relaxed">
                お急ぎの方や、直接お話ししたい方はお電話でも受け付けております。専門スタッフが丁寧に対応いたします。
              </p>
              
              <div className="space-y-6">
                <div>
                   <p className="text-xs text-blue-300 font-bold mb-1 uppercase tracking-wider">TEL</p>
                   <p className="text-2xl font-bold font-serif">0120-599-975</p>
                   <p className="text-xs text-blue-300 mt-1">受付時間: 平日 9:00 - 18:00</p>
                </div>
                <div>
                   <p className="text-xs text-blue-300 font-bold mb-1 uppercase tracking-wider">Email</p>
                   <p className="text-lg break-all">ivyinfo@ivyleap.co.jp</p>
                </div>
              </div>
            </div>
            
            {/* Decorative circle */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-700 rounded-full opacity-50 z-0"></div>
          </div>
          
          {/* Form Side */}
          <div className="lg:w-2/3 p-10 lg:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in py-10">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">送信が完了しました</h3>
                <p className="text-gray-500 text-sm mb-8">
                  お問い合わせありがとうございます。<br />
                  担当者より、1〜2営業日以内にご連絡させていただきます。
                </p>
                <button onClick={() => setSubmitted(false)} className="text-blue-700 text-sm font-bold hover:underline">
                  入力画面に戻る
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">貴社名 / 店舗名 <span className="text-red-500">*</span></label>
                    <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all" placeholder="株式会社〇〇" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">ご担当者様名 <span className="text-red-500">*</span></label>
                    <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all" placeholder="山田 太郎" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">電話番号 <span className="text-red-500">*</span></label>
                    <input required type="tel" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all" placeholder="03-1234-5678" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">メールアドレス <span className="text-red-500">*</span></label>
                    <input required type="email" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all" placeholder="example@company.com" />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600">お問い合わせ内容種別</label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all text-gray-700">
                    <option>詳しい資料が欲しい</option>
                    <option>デモ機を試してみたい</option>
                    <option>コスト削減のシミュレーション依頼</option>
                    <option>見積もりが欲しい</option>
                    <option>その他ご質問</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600">メッセージ・ご質問</label>
                  <textarea className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-2.5 h-28 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all resize-none" placeholder="現在使用しているフライヤーの台数や、具体的なお悩みなどがございましたらご記入ください。"></textarea>
                </div>
                
                <div className="pt-2">
                   <button type="submit" className="w-full bg-blue-700 text-white font-bold py-3.5 rounded-sm shadow-md hover:bg-blue-800 transition-all text-sm">
                    送信する（無料）
                   </button>
                   <p className="text-[10px] text-gray-400 text-center mt-3">
                     お客様の個人情報は、お問い合わせ対応のみに利用いたします。
                   </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
