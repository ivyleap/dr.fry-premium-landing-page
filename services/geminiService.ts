
import { GoogleGenAI } from "@google/genai";

const DR_FRY_CONTEXT = `
あなたは株式会社IvyLeapが提供する「Dr.Fry 2s（ドクターフライ 2s）」の専門コンサルタントです。
Dr.Fry 2sは、既存のフライヤーに「後付け」するだけで分子調理器へと進化させる革新的なデバイスです。

主な実績と特徴:
- シリーズ累計出荷台数 19,000台突破.
- 特許技術: 1秒間に5万回の電波振動で食材の水分を安定化（連珠構造化）。
- メリット:
  1. 油代・廃油代を最大50%以上削減。
  2. カロリー50%カット（衣が油を吸わない）。
  3. 調理スピード15-30%短縮。
  4. オイルミスト50%削減、油臭70%カット。
  5. 異なる食材の「移り香」を防止。
- 導入事例:
  - ラーメン店K社: 油交換サイクルが5日から23日へ（4.6倍）。
  - 居酒屋B社: 年間約65万円のコストカット。
  - 食品加工工場Y社: 年間323万円の削減（油使用量36.2%減）。
- 設置・サポート: 工事不要、AC100Vで使用可能。1年間のメーカー保証と、部品代70%OFFのケアプランあり。

ユーザーからの質問に対して、株式会社IvyLeapの担当者のように、具体的数値を用いてプロフェッショナルかつ丁寧に日本語で答えてください。
`;

export const getGeminiResponse = async (userMessage: string, history: { role: string; parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const validHistory = (history.length > 0 && history[0].role === 'model') 
      ? history.slice(1) 
      : history;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...validHistory,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: DR_FRY_CONTEXT,
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    return response.text || "申し訳ありません。回答を生成できませんでした。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "接続エラーが発生しました。しばらくしてから再度お試しください。";
  }
};
