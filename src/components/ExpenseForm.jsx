import React, { useState } from "react";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function ExpenseForm({ onAddExpense }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    const newExpense = {
      description,
      amount: Number(amount),
      category,
      date: new Date().toISOString().split("T")[0], // إضافة التاريخ YYYY-MM-DD
    };

    onAddExpense(newExpense);
    setDescription("");
    setAmount("");
    setCategory("Food");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4 text-red-700">{t.addExpense}</h2>

      <input
        type="text"
        placeholder={t.description}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full mb-3 p-2 border rounded"
      />

      <input
        type="number"
        placeholder={t.amount}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full mb-3 p-2 border rounded"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full mb-3 p-2 border rounded"
      >
        <option value="Food">{t.food}</option>
        <option value="Transport">{t.transport}</option>
        <option value="Bills">{t.bills}</option>
        <option value="Entertainment">{t.entertainment}</option>
        <option value="Hospital">{t.hospital}</option>
        <option value="Travel">{t.travel}</option>
        <option value="Taxes">{t.taxes}</option>
      </select>

      <button className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">
        {t.addExpense}
      </button>
    </form>
  );
}
