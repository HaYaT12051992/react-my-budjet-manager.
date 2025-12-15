import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";

import BalanceCard from "../components/BalanceCard";
import IncomeForm from "../components/IncomeForm";
import ExpenseForm from "../components/ExpenseForm";
import Chart from "../components/Chart";
import MonthlySummary from "../components/MonthlySummary";
import FinancialTips from "../components/FinancialTips";

/* ================= THEMES ================= */
const themes = {
  blue: {
    gradient: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)",
    cardBg: "bg-white dark:bg-gray-800",
  },
  green: {
    gradient: "linear-gradient(135deg, #16a34a 0%, #4ade80 100%)",
    cardBg: "bg-white dark:bg-gray-800",
  },
  sunset: {
    gradient: "linear-gradient(135deg, #f97316 0%, #fcd34d 100%)",
    cardBg: "bg-white dark:bg-gray-800",
  },
};

export default function Dashboard() {
  const [incomeList, setIncomeList] = useState([]);
  const [expenseList, setExpenseList] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [theme, setTheme] = useState("blue");

  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  /* ================= EFFECTS ================= */
  useEffect(() => {
    const handleResize = () =>
      setScreenSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ================= HANDLERS ================= */
  const handleAddIncome = (income) => {
    setIncomeList((prev) => [...prev, income]);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1500);
  };

  const handleAddExpense = (expense) => {
    setExpenseList((prev) => [...prev, expense]);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1500);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">

      {/* ===== Animated Background ===== */}
      <motion.div
        className="absolute inset-0"
        style={{ background: themes[theme].gradient }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-black/30" />

      {showConfetti && (
        <Confetti width={screenSize.width} height={screenSize.height} />
      )}

      {/* ===== Theme Selector ===== */}
      <div className="absolute top-4 right-4 flex gap-2 z-50">
        {Object.keys(themes).map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={`px-3 py-1 rounded-full text-sm font-medium text-white ${
              theme === t
                ? "ring-2 ring-white"
                : "opacity-70 hover:opacity-100"
            }`}
            style={{
              background:
                t === "blue" ? "#3b82f6" : t === "green" ? "#16a34a" : "#f97316",
            }}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* ================= MAIN ================= */}
      <main className="relative max-w-6xl mx-auto mt-12 p-6 space-y-10">

        {/* ===== Balance ===== */}
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, type: "spring" }}
          >
            <BalanceCard
              income={incomeList}
              expenses={expenseList}
              className={`hover:shadow-2xl transition-shadow duration-300 ${themes[theme].cardBg}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* ===== Financial Tips ===== */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">💡 Financial Tips</h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6 }}
          >
            <FinancialTips
              incomeList={incomeList}
              expenseList={expenseList}
              className={`rounded-xl hover:shadow-2xl transition-shadow duration-300 ${themes[theme].cardBg}`}
            />
          </motion.div>
        </section>

        {/* ===== Forms ===== */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">
            ➕ Add Income & Expenses
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <IncomeForm
                onAddIncome={handleAddIncome}
                className={`hover:ring-2 hover:ring-green-400 transition-all ${themes[theme].cardBg}`}
              />
            </motion.div>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <ExpenseForm
                onAddExpense={handleAddExpense}
                className={`hover:ring-2 hover:ring-red-400 transition-all ${themes[theme].cardBg}`}
              />
            </motion.div>
          </div>
        </section>

        {/* ===== Chart + Monthly Summary ===== */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">📊 Monthly Overview</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Chart */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
            >
              <Chart
                expenses={expenseList}
                className={`rounded-xl hover:shadow-2xl transition-shadow duration-300 ${themes[theme].cardBg}`}
              />
            </motion.div>

            {/* Monthly Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.6 }}
            >
              <MonthlySummary
                incomeList={incomeList}
                expenseList={expenseList}
                className={`rounded-xl hover:shadow-2xl transition-shadow duration-300 ${themes[theme].cardBg}`}
              />
            </motion.div>

          </div>
        </section>

      </main>
    </div>
  );
}
