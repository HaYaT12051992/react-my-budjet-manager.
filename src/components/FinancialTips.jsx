import React, { useState } from "react";
import { Lightbulb, RefreshCcw } from "lucide-react";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function FinancialTips() {
  const { lang } = useLanguage();
  const t = translations[lang];

  // قائمة النصائح بعد الترجمة
  const tips = t.financialTips || [];

  const [tip, setTip] = useState(() => tips[Math.floor(Math.random() * tips.length)]);

  const generateTip = () => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setTip(tips[randomIndex]);
  };

  return (
    <div className="bg-yellow-100 dark:bg-yellow-200 p-6 rounded-xl shadow-md mt-6">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="text-yellow-700" />
        <p className="text-yellow-800 dark:text-yellow-900 font-medium">{tip}</p>
      </div>
      <button
        onClick={generateTip}
        className="flex items-center gap-1 text-sm text-yellow-700 hover:underline"
      >
        <RefreshCcw size={16} /> {t.newTip}
      </button>
    </div>
  );
}
