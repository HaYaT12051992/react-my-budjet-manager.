import React, { useState } from "react";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function IncomeForm({ onAddIncome }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    const newIncome = {
      description,
      amount: Number(amount),
      date: new Date().toISOString().split("T")[0], // إضافة التاريخ YYYY-MM-DD
    };

    onAddIncome(newIncome);
    setDescription("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4 text-green-700">{t.addIncome}</h2>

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

      <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
        {t.addIncome}
      </button>
    </form>
  );
}
