"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { HiArrowDownTray } from "react-icons/hi2";

const socials = [
  {
    href: "https://www.linkedin.com/in/mahdi-kargar-dev",
    icon: FaLinkedin,
    label: "LinkedIn",
    color: "hover:text-blue-400",
  },
  {
    href: "https://github.com/mahdikargar-cmd",
    icon: FaGithub,
    label: "GitHub",
    color: "hover:text-white",
  },
  {
    href: "https://www.instagram.com/mahdikargar.dev",
    icon: FaInstagram,
    label: "Instagram",
    color: "hover:text-pink-400",
  },
  {
    href: "mailto:mahdikargar.com@gmail.com",
    icon: SiGmail,
    label: "Email",
    color: "hover:text-red-400",
  },
];

export default function Home() {
  return (
    <section className="min-h-[calc(100vh-7rem)] flex flex-col items-center justify-center px-6 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-cyan-300 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          در دسترس برای فرصت‌های شغلی
        </motion.div>

        {/* Name */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
          <span className="text-zinc-100">سلام، من </span>
          <span className="gradient-text">مهدی کارگر</span>
          <span className="text-zinc-100"> هستم</span>
        </h1>

        {/* Role */}
        <p className="text-lg sm:text-xl text-zinc-400 mb-6 leading-relaxed">
          توسعه‌دهنده فول‌استک وب با اشتیاق به خلق راه‌حل‌های خلاقانه و مقیاس‌پذیر
        </p>

        {/* Description */}
        <p className="text-base text-zinc-500 max-w-lg mx-auto mb-10 leading-relaxed">
          از قدیم گفتن تجربه هر برنامه‌نویسی رو از گیت‌هابش باید فهمید.
          پروژه‌های متن‌بازم و تجربیات حرفه‌ای‌ام منتظرن تا داستان کدهام رو
          براتون تعریف کنن.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="/files/Mycv.pdf"
            download
            className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-medium shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-[1.03]"
          >
            <HiArrowDownTray className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            دانلود رزومه
          </a>
          <Link
            href="https://github.com/mahdikargar-cmd"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-7 py-3.5 rounded-full glass text-zinc-200 font-medium hover:bg-white/5 transition-all duration-300"
          >
            <FaGithub className="w-5 h-5" />
            گیت‌هاب من
          </Link>
        </div>

        {/* Socials */}
        <div className="flex items-center justify-center gap-5">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`text-zinc-500 transition-colors duration-300 ${s.color}`}
              >
                <Icon size={26} />
              </Link>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
