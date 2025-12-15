import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import translations from "../i18n/translation";
import useLanguage from "../hooks/useLanguage";

export default function Chart({ expenses = [], theme = "light" }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  // كل مصروف كمدخل منفصل (بدون تجميع حسب الفئة)
  const data = expenses.map((expense, index) => ({
    ...expense,
    name: `${t[expense.category.toLowerCase()] || expense.category} #${index + 1}`,
    value: Number(expense.amount),
  }));

  // ألوان عشوائية لكل مصروف (يمكن استبدالها بألوان محددة)
  const colors = [
    "#f44336", "#2196f3", "#ffeb3b", "#9c27b0",
    "#ec4899", "#10b981", "#f97316", "#3b82f6",
    "#60a5fa", "#f59e0b", "#8b5cf6", "#22c55e"
  ];

  const themeBackgrounds = {
    light: "bg-white/80 text-black",
    pastel: "bg-pink-50/80 text-black",
    dark: "bg-gray-800/70 text-white",
  };
  const cardBgClass = themeBackgrounds[theme] || themeBackgrounds.light;
  const labelColor = theme === "dark" ? "#ffffff" : "#000000";

  return (
    <div className={`${cardBgClass} backdrop-blur-md p-6 rounded-xl shadow-lg max-w-md mx-auto`}>
      <h2 className="text-xl font-semibold mb-4 text-center">{t.expenses}</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            labelLine={true}
            label={({ name, percent, value }) => (
              <text
                fill={labelColor}
                fontSize={12}
                textAnchor="middle"
              >
                {`${name}: ${value} DA (${(percent * 100).toFixed(1)}%)`}
              </text>
            )}
            isAnimationActive={true}
            animationDuration={800}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value, name) => [`${value} DA`, name]}
            contentStyle={{
              backgroundColor: theme === "dark" ? "#333333cc" : "#ffffffcc",
              borderRadius: "8px",
              color: theme === "dark" ? "#fff" : "#000",
              fontWeight: "500",
            }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
