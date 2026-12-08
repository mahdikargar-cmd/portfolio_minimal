"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    href: "https://github.com/mahdikargar-cmd/Freelancer",
    src: "/img/deadline.jpg",
    title: "ددلاین",
    desc: "پلتفرمی برای مدیریت زمان و پروژه‌ها — ساخته‌شده با رویکرد مدرن فرانت‌اند",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    href: "https://github.com/mahdikargar-cmd/Bus-Passenger-System",
    src: "/img/safarinoo.png",
    title: "سفرینو",
    desc: "سیستم رزرو سفر و برنامه‌ریزی مسیر با تمرکز روی تجربه کاربری",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
  },
  {
    href: "https://github.com/mahdikargar-cmd/Echo",
    src: "/img/echo.png",
    title: "پزواک",
    desc: "شبکه‌ای برای اشتراک‌گذاری پایدار و ارتباط بین کاربران",
    tags: ["Node.js", "Express", "MongoDB"],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function About() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-20 pb-8 max-w-6xl mx-auto">
      {/* Intro Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-6 sm:p-10 mb-14 glow"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          <span className="gradient-text">درباره من</span>
        </h2>

        <div className="space-y-4 text-zinc-400 leading-relaxed text-base sm:text-lg text-justify">
          <p>
            سلام! من{" "}
            <span className="text-cyan-400 font-semibold">مهدی کارگر</span>{" "}
            هستم، توسعه‌دهنده فول‌استک وب که عاشق خلق چیزهای جدیده. تو دوران
            کارشناسی با پروژه‌های چالش‌برانگیز روبه‌رو شدم؛ اول با فرانت‌اند
            شروع کردم و از HTML تا Next.js پیش رفتم. هم‌زمان پروژه‌های سنگین
            اساتید باعث شد به بک‌اند هم علاقه‌مند بشم.
          </p>
          <p>
            بعد از فارغ‌التحصیلی خدمت سربازی رو گذروندم و حالا با انرژی و انگیزه
            بالا دنبال فرصت‌هایی هستم که بتونم توشون رشد کنم و استعدادهام رو
            شکوفا کنم.
          </p>
          <p>
            نمونه‌کارهای من تو گیت‌هاب منتظرن تا داستان کدهام رو نشون بدن. اگر
            دوست داشتی، نگاهی بنداز و با هم درباره پروژه‌های هیجان‌انگیز گپ
            بزنیم.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="https://github.com/mahdikargar-cmd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-100 transition-all duration-300 hover:scale-[1.03]"
          >
            <FaGithub size={20} />
            گیت‌هاب من رو ببین
          </Link>
        </div>
      </motion.div>

      {/* Projects */}
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-center mb-8 text-zinc-100">
          نمونه‌کارها
        </h3>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={item}>
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full glass rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 text-xs text-white backdrop-blur-sm">
                      <FaExternalLinkAlt size={10} />
                      مشاهده
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h4 className="text-lg font-semibold text-zinc-100 mb-1.5 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-sm text-zinc-500 mb-4 leading-relaxed">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-xs bg-white/5 text-zinc-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
