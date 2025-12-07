import React from "react";
import { motion } from "framer-motion";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function BalanceCard({ income = [], expenses = [] }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const totalIncome = income.reduce((acc, item) => acc + Number(item.amount || 0), 0);
  const totalExpenses = expenses.reduce((acc, item) => acc + Number(item.amount || 0), 0);
  const balance = totalIncome - totalExpenses;

  return (
    <motion.div
      className="bg-gradient-to-r from-green-400 to-green-200 text-white p-6 rounded-2xl shadow-lg text-center"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-2xl font-bold mb-2">{t.balance}</h2>
      <p className="text-4xl font-extrabold">{balance.toFixed(2)} DA</p>
      <div className="mt-4 flex justify-around">
        <div>
          <p className="text-sm text-white/80">{t.income}</p>
          <p className="font-semibold">+{totalIncome.toFixed(2)} DA</p>
        </div>
        <div>
          <p className="text-sm text-white/80">{t.expenses}</p>
          <p className="font-semibold">-{totalExpenses.toFixed(2)} DA</p>
        </div>
      </div>
    </motion.div>
  );
}
