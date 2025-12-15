import React, { useState } from "react";
import { Lightbulb, RefreshCcw, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function FinancialTips() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const tips = t.financialTips || [];

  const [tip, setTip] = useState(
    () => tips[Math.floor(Math.random() * tips.length)]
  );

  const generateTip = () => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setTip(tips[randomIndex]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5 }}
      className="
        relative overflow-hidden rounded-2xl p-6
        bg-gradient-to-br from-yellow-200 via-yellow-100 to-amber-200
        dark:from-yellow-300 dark:via-yellow-200 dark:to-amber-300
        shadow-xl
      "
    >
      {/* Decorative Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400/30 rounded-full blur-3xl" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="text-yellow-700" />
          <h3 className="text-lg font-bold text-yellow-900">
            {t.financialTipTitle || "Financial Tip"}
          </h3>
        </div>

        <button
          onClick={generateTip}
          className="
            flex items-center gap-1 text-sm font-medium
            text-yellow-800 hover:text-yellow-900
            bg-white/60 hover:bg-white
            px-3 py-1 rounded-full transition
          "
        >
          <RefreshCcw size={14} />
          {t.newTip}
        </button>
      </div>

      {/* Tip Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tip}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="flex items-start gap-3"
        >
          <div className="p-2 bg-yellow-400/40 rounded-full">
            <Lightbulb className="text-yellow-800" />
          </div>

          <p className="text-yellow-900 text-sm leading-relaxed font-medium">
            {tip}
          </p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
