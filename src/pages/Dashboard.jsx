import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";

import BalanceCard from "../components/BalanceCard";
import IncomeForm from "../components/IncomeForm";
import ExpenseForm from "../components/ExpenseForm";
import Chart from "../components/Chart";

export default function Dashboard() {
  const [incomeList, setIncomeList] = useState([]);
  const [expenseList, setExpenseList] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleAddIncome = (income) => {
    setIncomeList((prev) => [...prev, income]);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const handleAddExpense = (expense) => {
    setExpenseList((prev) => [...prev, expense]);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 🌟 Background from PUBLIC */}
      <motion.div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/image .avif')" }}  
        animate={{
          scale: [1, 1.05, 1],
          filter: ["blur(0px)", "blur(3px)", "blur(0px)"],
          opacity: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Confetti */}
      {showConfetti && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}

      <main className="relative max-w-5xl mx-auto py-8 px-4 space-y-8 
                       bg-white/30 backdrop-blur-xl shadow-xl rounded-2xl mt-10">

        <AnimatePresence>
          <motion.div
            key="balance"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 120 }}
          >
            <BalanceCard income={incomeList} expenses={expenseList} />
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <IncomeForm onAddIncome={handleAddIncome} />
          <ExpenseForm onAddExpense={handleAddExpense} />
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, type: "spring" }}
        >
          <Chart expenses={expenseList} />
        </motion.div>
      </main>
    </div>
  );
}
