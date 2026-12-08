"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Home from "@/components/Home";
import About from "@/components/About";
import Skills from "@/components/Skills";
import {
  HiHome,
  HiUser,
  HiCodeBracket,
} from "react-icons/hi2";

const tabs = [
  { id: "home", label: "خانه", icon: HiHome },
  { id: "about", label: "درباره من", icon: HiUser },
  { id: "skills", label: "مهارت‌ها", icon: HiCodeBracket },
];

export default function Page() {
  const [active, setActive] = useState("home");

  return (
    <div className="relative min-h-screen">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[80px]" />
      </div>

      {/* Content */}
      <main className="pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {active === "home" && <Home />}
            {active === "about" && <About />}
            {active === "skills" && <Skills />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
        <div className="glass rounded-full px-2 py-2 shadow-2xl shadow-black/40">
          <ul className="flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = active === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => setActive(tab.id)}
                    className={`
                      relative flex items-center gap-2 px-5 py-2.5 rounded-full
                      text-sm font-medium transition-all duration-300
                      ${isActive
                        ? "text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                      }
                    `}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-white/10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <Icon className="relative z-10 w-5 h-5" />
                    <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </div>
  );
}
