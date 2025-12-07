import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaTachometerAlt,
  FaWallet,
  FaBell,
  FaEnvelope,
  FaSearch,
  FaCog,
  FaChevronDown,
} from "react-icons/fa";
import useLanguage from "../hooks/useLanguage";
import translations from "../i18n/translation";

export default function Header() {
  const { lang, changeLanguage } = useLanguage();
  const t = translations[lang];

  const [openProfile, setOpenProfile] = useState(false);

  return (
    <header className="p-4 shadow-md bg-gradient-to-r from-indigo-600 via-indigo-900 to-indigo-900 relative">
      <div className="container mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300"
        >
          <div className="p-2 bg-white rounded-full shadow-md flex items-center justify-center">
            <FaWallet className="text-indigo-700 w-6 h-6" />
          </div>
          <span className="text-white font-bold text-xl">My Budget Manager</span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-white rounded-full px-3 py-1 shadow-md w-64">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder={t.search}
            className="ml-2 w-full outline-none text-gray-600"
          />
        </div>

        {/* Navigation */}
        <nav className="flex items-center space-x-4 text-white">

          <Link to="/" className="flex items-center space-x-1 hover:underline">
            <FaHome /> <span>{t.home}</span>
          </Link>
          <Link to="/dashboard" className="flex items-center space-x-1 hover:underline">
            <FaTachometerAlt /> <span>{t.dashboard}</span>
          </Link>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-white/20 rounded-full transition">
            <FaBell />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Messages */}
          <button className="relative p-2 hover:bg-white/20 rounded-full transition">
            <FaEnvelope />
          </button>

          {/* Settings */}
          <button className="p-2 hover:bg-white/20 rounded-full transition">
            <FaCog />
          </button>

          {/* Language Switcher */}
          <button
            onClick={() => changeLanguage(lang === "en" ? "ar" : lang === "ar" ? "fr" : "en")}
            className="px-3 py-1 bg-white text-indigo-700 rounded-full font-bold hover:bg-gray-100"
          >
            {lang.toUpperCase()}
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenProfile(!openProfile)}
              className="flex items-center space-x-2 bg-white text-indigo-700 px-3 py-1 rounded-full shadow-md hover:bg-gray-100"
            >
              <img
                src="https://i.pravatar.cc/40"
                alt="avatar"
                className="w-7 h-7 rounded-full"
              />
              <FaChevronDown />
            </button>

            {openProfile && (
              <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-md w-40 py-2 text-gray-700 animate-fade-in">
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">{t.myProfile}</Link>
                <Link to="/settings" className="block px-4 py-2 hover:bg-gray-100">{t.settings}</Link>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100">{t.logout}</button>
              </div>
            )}
          </div>

        </nav>
      </div>
    </header>
  );
}
