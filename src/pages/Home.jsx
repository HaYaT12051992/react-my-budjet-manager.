import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";

// استيراد الصور من src/assets
import bg2 from "../assets/bg2.jpg";
import logo from "../assets/logo.png";

// Loader متحرك
function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black text-white z-50">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-16 h-16 border-4 border-t-indigo-500 border-white rounded-full"
      ></motion.div>
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Motion values للـ parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // حركة الخلفية ±20px
  const bgX = useTransform(mouseX, [0, window.innerWidth], [-20, 20]);
  const bgY = useTransform(mouseY, [0, window.innerHeight], [-20, 20]);

  // حركة المحتوى ±10px
  const contentX = useTransform(mouseX, [0, window.innerWidth], [-10, 10]);
  const contentY = useTransform(mouseY, [0, window.innerHeight], [-10, 10]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <AnimatePresence>
      {loading ? (
        <Loader />
      ) : (
        <div className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">

          {/* الخلفية مع الحركة وParallax */}
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bg2})`, x: bgX, y: bgY }}
            animate={{ scale: [1, 1.05, 1], rotate: [0, 1, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Overlay للتعتيم */}
        

          {/* المحتوى مع حركة floating */}
          <motion.div
            style={{ x: contentX, y: contentY }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 backdrop-blur-lg bg-white/10 p-10 rounded-3xl text-center shadow-2xl border border-white/20 max-w-lg"
          >
            {/* Logo */}
            <motion.img
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              src={logo}
              alt="Budget Manager Logo"
              className="w-28 h-28 mx-auto mb-4 drop-shadow-lg"
            />

            {/* العنوان */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-4xl font-bold drop-shadow-lg mb-3 relative"
            >
              <motion.span
                animate={{
                  textShadow: [
                    "0 0 5px #fff",
                    "0 0 15px #fff",
                    "0 0 5px #fff"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                Budget Manager
              </motion.span>
            </motion.h1>

            {/* النص التوضيحي */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-md opacity-90 mb-6 relative"
            >
              <motion.span
                animate={{
                  textShadow: [
                    "0 0 3px #fff",
                    "0 0 8px #fff",
                    "0 0 3px #fff"
                  ]
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                Control your money smartly with a modern, interactive dashboard.
              </motion.span>
            </motion.p>

            {/* Dashboard Button */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="mx-auto w-fit relative overflow-hidden"
            >
              <Link
                to="/budget"
                className="bg-indigo-600 hover:bg-indigo-700 text-white p-5 rounded-full shadow-xl transition relative z-10"
              >
                <LayoutDashboard className="w-10 h-10" />
              </Link>
              <motion.div
                className="absolute top-0 left-0 w-full h-full bg-white/20 rounded-full blur-xl opacity-0 pointer-events-none"
                whileHover={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: 1 }}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="text-sm opacity-80 mt-3 relative"
            >
              <motion.span
                animate={{ textShadow: ["0 0 2px #fff", "0 0 6px #fff", "0 0 2px #fff"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                Go to Dashboard
              </motion.span>
            </motion.p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
