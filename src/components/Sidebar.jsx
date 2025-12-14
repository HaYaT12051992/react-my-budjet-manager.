import React from "react";
import { NavLink } from "react-router-dom";
import { Home, BarChart2, Settings, Menu } from "lucide-react";

export default function Sidebar({ sidebarOpen, setSidebarOpen, darkMode, theme }) {
  const navItems = [
    { name: "Dashboard", icon: <Home size={18} />, path: "/" },
    { name: "Reports", icon: <BarChart2 size={18} />, path: "/reports" },
    { name: "Settings", icon: <Settings size={18} />, path: "/settings" },
  ];

  return (
    <aside
      className={`${
        sidebarOpen ? "w-64" : "w-16"
      } bg-gray-100 dark:bg-gray-800 flex flex-col transition-width duration-300`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-300 dark:border-gray-700">
        {sidebarOpen && <span className="text-xl font-bold text-gray-800 dark:text-white">FinanceApp</span>}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
          <Menu size={20} />
        </button>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${
                isActive ? "bg-gray-200 dark:bg-gray-700 font-semibold" : ""
              }`
            }
          >
            {item.icon}
            {sidebarOpen && <span>{item.name}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
