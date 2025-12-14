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
  const { lang } = useLanguage(); // استدعاء اللغة الحالية
  const t = translations[lang];

  const months = lang === "ar" 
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

  const data = {
    labels: months,
    datasets: [
      {
        label: t.income,
        data: incomeData,
        backgroundColor: "#4ade80",
        hoverBackgroundColor: "#22c55e",
      },
      {
        label: t.expenses,
        data: expenseData,
        backgroundColor: "#f87171",
        hoverBackgroundColor: "#ef4444",
      },
      {
        label: t.savings,
        data: savingsData,
        backgroundColor: "#60a5fa",
        hoverBackgroundColor: "#3b82f6",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          label: function (context) {
            return `$${context.raw.toFixed(2)}`;
          },
        },
      },
    },
    interaction: { mode: "nearest", intersect: true, axis: "x" },
    onHover: (event, chartElement) => {
      if (chartElement.length) {
        setHoverMonth(chartElement[0].index);
      } else {
        setHoverMonth(null);
      }
    },
    scales: { y: { beginAtZero: true } },
  };

  const displayedMonth = hoverMonth !== null ? hoverMonth : new Date().getMonth();

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
        {t.monthlySummary}
      </h2>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-green-100 dark:bg-green-600 p-4 rounded">
          <p className="text-sm text-gray-600 dark:text-white">
            {t.totalIncome} ({months[displayedMonth]})
          </p>
          <p className="text-lg font-bold text-green-800 dark:text-white">
            ${incomeData[displayedMonth].toFixed(2)}
          </p>
        </div>

        <div className="bg-red-100 dark:bg-red-600 p-4 rounded">
          <p className="text-sm text-gray-600 dark:text-white">
            {t.totalExpenses} ({months[displayedMonth]})
          </p>
          <p className="text-lg font-bold text-red-800 dark:text-white">
            ${expenseData[displayedMonth].toFixed(2)}
          </p>
        </div>

        <div className="bg-blue-100 dark:bg-blue-600 p-4 rounded">
          <p className="text-sm text-gray-600 dark:text-white">
            {t.savings} ({months[displayedMonth]})
          </p>
          <p className="text-lg font-bold text-blue-800 dark:text-white">
            ${savingsData[displayedMonth].toFixed(2)}
          </p>
        </div>
      </div>

      <Bar data={data} options={options} />
    </div>
  );
}
