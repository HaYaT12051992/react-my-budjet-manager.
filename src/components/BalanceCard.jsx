import React, { useState } from "react";
import { motion } from "framer-motion";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function BalanceCard({ income = [], expenses = [] }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const totalIncome = income.reduce((acc, item) => acc + Number(item.amount || 0), 0);
  const totalExpenses = expenses.reduce((acc, item) => acc + Number(item.amount || 0), 0);
  const balance = totalIncome - totalExpenses;

  // ================= Currency =================
  const [currency, setCurrency] = useState("MAD"); // MAD, USD, EUR

  const convertCurrency = (value) => {
    switch(currency) {
      case "USD": return (value / 10.5).toFixed(2); // مثال التحويل
      case "EUR": return (value / 11.5).toFixed(2); // مثال التحويل
      default: return value.toFixed(2);
    }
  };

  const currencySymbol = currency === "MAD" ? "DA" : currency === "USD" ? "$" : "€";

  return (
    <motion.div
      className="bg-gradient-to-r from-green-400 to-green-200 text-white p-6 rounded-2xl shadow-lg text-center relative"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      {/* Currency Selector */}
      <div className="absolute top-4 right-4 flex gap-2">
        {["MAD","USD","EUR"].map((cur) => (
          <button
            key={cur}
            onClick={() => setCurrency(cur)}
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              currency === cur
                ? "bg-white text-green-700 shadow-md"
                : "bg-white/50 text-white hover:bg-white hover:text-green-700"
            }`}
          >
            {cur}
          </button>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-2">{t.balance}</h2>
      <p className="text-4xl font-extrabold">{convertCurrency(balance)} {currencySymbol}</p>

      <div className="mt-4 flex justify-around">
        <div>
          <p className="text-sm text-white/80">{t.income}</p>
          <p className="font-semibold">+{convertCurrency(totalIncome)} {currencySymbol}</p>
        </div>
        <div>
          <p className="text-sm text-white/80">{t.expenses}</p>
          <p className="font-semibold">-{convertCurrency(totalExpenses)} {currencySymbol}</p>
        </div>
      </div>
    </motion.div>
  );
}
