"use client";

import { motion } from "framer-motion";

const frontendSkills = [
  { skill: "HTML", level: "پیشرفته", percent: 95 },
  { skill: "CSS", level: "پیشرفته", percent: 90 },
  { skill: "JavaScript", level: "متوسط", percent: 75 },
  { skill: "React.js", level: "متوسط", percent: 75 },
  { skill: "Next.js", level: "متوسط", percent: 70 },
  { skill: "TypeScript", level: "مقدماتی", percent: 45 },
  { skill: "Tailwind CSS", level: "متوسط", percent: 80 },
  { skill: "Bootstrap", level: "متوسط", percent: 70 },
  { skill: "Axios", level: "متوسط", percent: 70 },
  { skill: "Context API", level: "متوسط", percent: 65 },
  { skill: "Responsive Design", level: "متوسط", percent: 80 },
  { skill: "RESTful API", level: "متوسط", percent: 75 },
];

const backendSkills = [
  { skill: "Java", level: "متوسط", percent: 75 },
  { skill: "Spring Boot", level: "متوسط", percent: 70 },
  { skill: "Spring Security", level: "متوسط", percent: 65 },
  { skill: "Spring Data JPA", level: "متوسط", percent: 70 },
  { skill: "Hibernate", level: "متوسط", percent: 65 },
  { skill: "Node.js", level: "متوسط", percent: 70 },
  { skill: "Express.js", level: "متوسط", percent: 70 },
  { skill: "MongoDB", level: "متوسط", percent: 65 },
  { skill: "PostgreSQL", level: "متوسط", percent: 70 },
  { skill: "MySQL", level: "متوسط", percent: 70 },
  { skill: "Docker", level: "متوسط", percent: 60 },
  { skill: "Git", level: "متوسط", percent: 80 },
];

const otherSkills = [
  { skill: "Clean Architecture", level: "متوسط", percent: 65 },
  { skill: "MVC Architecture", level: "متوسط", percent: 75 },
  { skill: "OOP Principles", level: "متوسط", percent: 80 },
  { skill: "Agile & Scrum", level: "متوسط", percent: 70 },
  { skill: "Postman", level: "متوسط", percent: 75 },
  { skill: "Python", level: "متوسط", percent: 60 },
  { skill: "Linux", level: "مقدماتی", percent: 45 },
  { skill: "WordPress", level: "متوسط", percent: 60 },
];

const levelColor = {
  پیشرفته: "level-advanced",
  متوسط: "level-intermediate",
  مقدماتی: "level-beginner",
};

const barColor = {
  پیشرفته: "from-emerald-400 to-emerald-500",
  متوسط: "from-blue-400 to-blue-500",
  مقدماتی: "from-amber-400 to-amber-500",
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.45, ease: "easeOut" },
  }),
};

function SkillCard({ title, skills, index }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="glass rounded-2xl p-5 sm:p-6 h-full"
    >
      <h3 className="text-lg font-semibold text-zinc-100 mb-5 text-center">
        {title}
      </h3>
      <ul className="space-y-3.5">
        {skills.map((item) => (
          <li key={item.skill}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm text-zinc-300">{item.skill}</span>
              <span className={`text-xs font-medium ${levelColor[item.level]}`}>
                {item.level}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.percent}%` }}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                className={`h-full rounded-full bg-gradient-to-r ${barColor[item.level]}`}
              />
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-20 pb-8 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl font-bold text-center mb-10"
      >
        <span className="gradient-text">مهارت‌های من</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SkillCard title="فرانت‌اند" skills={frontendSkills} index={0} />
        <SkillCard title="بک‌اند" skills={backendSkills} index={1} />
        <SkillCard title="سایر مهارت‌ها" skills={otherSkills} index={2} />
      </div>
    </section>
  );
}
