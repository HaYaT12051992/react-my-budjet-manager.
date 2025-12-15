import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function MonthlySummary({ incomeList, expenseList }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const months =
    lang === "ar"
      ? ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"]
      : lang === "fr"
      ? ["Jan","Fév","Mar","Avr","Mai","Jun","Jul","Aoû","Sep","Oct","Nov","Déc"]
      : ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const incomeData = Array(12).fill(0);
  const expenseData = Array(12).fill(0);

  incomeList.forEach((item) => {
    const monthIndex = new Date(item.date).getMonth();
    incomeData[monthIndex] += Number(item.amount);
  });

  expenseList.forEach((item) => {
    const monthIndex = new Date(item.date).getMonth();
    expenseData[monthIndex] += Number(item.amount);
  });

  const savingsData = incomeData.map((inc, idx) => inc - expenseData[idx]);
  const [hoverMonth, setHoverMonth] = useState(null);

  // عملة
  const [currency, setCurrency] = useState("MAD");
  const convertCurrency = (value) => {
    switch(currency){
      case "USD": return (value / 10.5).toFixed(2);
      case "EUR": return (value / 11.5).toFixed(2);
      default: return value.toFixed(2);
    }
  };
  const currencySymbol = currency === "MAD" ? "DA" : currency === "USD" ? "$" : "€";

  const baseColors = { income: "#4ade80", expenses: "#f87171", savings: "#60a5fa" };

  const datasets = [
    { label: t.income, data: incomeData, key: "income" },
    { label: t.expenses, data: expenseData, key: "expenses" },
    { label: t.savings, data: savingsData, key: "savings" },
  ].map((ds) => ({
    label: ds.label,
    data: ds.data.map(convertCurrency),
    backgroundColor: ds.data.map((_, idx) =>
      hoverMonth === idx ? "#facc15" : baseColors[ds.key]
    ),
    borderRadius: ds.data.map((_, idx) => (hoverMonth === idx ? 12 : 4)),
    borderSkipped: false,
  }));

  const data = { labels: months, datasets };

  // Plugin لتطبيق الظل على العمود Hovered
  const hover3DPlugin = {
    id: "hover3D",
    beforeDraw: (chart) => {
      const ctx = chart.ctx;
      const datasets = chart.data.datasets;
      const meta = chart.getDatasetMeta(0);
      if (hoverMonth !== null) {
        meta.data.forEach((bar, idx) => {
          if (idx === hoverMonth) {
            ctx.save();
            ctx.shadowColor = "rgba(0,0,0,0.35)";
            ctx.shadowBlur = 15;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 6;
            ctx.fillStyle = datasets[0].backgroundColor[idx];
            ctx.fillRect(bar.x - bar.width/2, bar.y, bar.width, bar.base - bar.y);
            ctx.restore();
          }
        });
      }
    }
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          label: (context) =>
            `${context.dataset.label}: ${context.raw} ${currencySymbol}`,
        },
      },
    },
    interaction: { mode: "nearest", intersect: true, axis: "x" },
    onHover: (event, chartElement) => {
      if (chartElement.length) setHoverMonth(chartElement[0].index);
      else setHoverMonth(null);
    },
    scales: { y: { beginAtZero: true } },
  };

  const displayedMonth = hoverMonth !== null ? hoverMonth : new Date().getMonth();

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
        {t.monthlySummary}
      </h2>

      {/* Currency Selector */}
      <div className="flex gap-2 justify-end mb-4">
        {["MAD","USD","EUR"].map((cur) => (
          <button
            key={cur}
            onClick={() => setCurrency(cur)}
            className={`px-3 py-1 rounded-full font-medium ${
              currency === cur
                ? "bg-yellow-700 text-white shadow-md"
                : "bg-white/60 text-yellow-800 hover:bg-white hover:text-yellow-900"
            }`}
          >
            {cur}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-green-100 dark:bg-green-600 p-4 rounded shadow hover:scale-105 transition-transform">
          <p className="text-sm text-gray-600 dark:text-white">
            {t.totalIncome} ({months[displayedMonth]})
          </p>
          <p className="text-lg font-bold text-green-800 dark:text-white">
            {convertCurrency(incomeData[displayedMonth])} {currencySymbol}
          </p>
        </div>

        <div className="bg-red-100 dark:bg-red-600 p-4 rounded shadow hover:scale-105 transition-transform">
          <p className="text-sm text-gray-600 dark:text-white">
            {t.totalExpenses} ({months[displayedMonth]})
          </p>
          <p className="text-lg font-bold text-red-800 dark:text-white">
            {convertCurrency(expenseData[displayedMonth])} {currencySymbol}
          </p>
        </div>

        <div className="bg-blue-100 dark:bg-blue-600 p-4 rounded shadow hover:scale-105 transition-transform">
          <p className="text-sm text-gray-600 dark:text-white">
            {t.savings} ({months[displayedMonth]})
          </p>
          <p className="text-lg font-bold text-blue-800 dark:text-white">
            {convertCurrency(savingsData[displayedMonth])} {currencySymbol}
          </p>
        </div>
      </div>

      <Bar data={data} options={options} plugins={[hover3DPlugin]} />
    </div>
  );
}
