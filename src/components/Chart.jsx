import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function Chart({ expenses = [], theme = "light" }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  // تجميع المصاريف حسب الفئة
  const data = expenses.reduce((acc, expense) => {
    const existing = acc.find((i) => i.name === expense.category);
    if (existing) existing.value += Number(expense.amount);
    else acc.push({ name: expense.category, value: Number(expense.amount) });
    return acc;
  }, []);

  // ألوان ثابتة لكل فئة
  const categoryColors = {
    Food: "#f44336",
    Transport: "#2196f3",
    Bills: "#ffeb3b",
    Entertainment: "#9c27b0",
    Hospital: "#ec4899",
    Travel: "#10b981",
    Taxes: "#f97316",
  };

  // تحويل أسماء الفئات حسب اللغة
  const localizedData = data.map((item) => ({
    ...item,
    name: t[item.name.toLowerCase()] || item.name,
  }));

  // ألوان الخلفية حسب الثيم
  const themeBackgrounds = {
    light: "bg-white/80 text-black",
    pastel: "bg-pink-50/80 text-black",
    dark: "bg-gray-800/70 text-white",
  };
  const cardBgClass = themeBackgrounds[theme] || themeBackgrounds.light;

  // لون النص داخل Labels
  const labelColor = theme === "dark" ? "#ffffff" : "#000000";

  return (
    <div className={`${cardBgClass} backdrop-blur-md p-6 rounded-xl shadow-lg max-w-md mx-auto`}>
      <h2 className="text-xl font-semibold mb-4 text-center">{t.expenses}</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={localizedData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, percent, value }) => (
              <text fill={labelColor} fontSize={12} textAnchor="middle">
                {`${name}: ${value} DA (${(percent * 100).toFixed(1)}%)`}
              </text>
            )}
            isAnimationActive={true}
            animationDuration={800}
          >
            {localizedData.map((entry) => (
              <Cell
                key={`cell-${entry.name}`}
                fill={categoryColors[entry.name] || "#8884d8"}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value, name) => [`${value} DA`, name]}
            contentStyle={{
              backgroundColor: theme === "dark" ? "#333333cc" : "#ffffffcc",
              borderRadius: "8px",
              color: theme === "dark" ? "#fff" : "#000",
            }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
