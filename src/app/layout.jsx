import "./globals.css";
import { Vazirmatn } from "next/font/google";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "مهدی کارگر | توسعه‌دهنده فول‌استک",
  description: "پورتفولیو مهدی کارگر — توسعه‌دهنده فول‌استک وب با تمرکز روی React، Next.js و Spring Boot",
  keywords: ["مهدی کارگر", "توسعه‌دهنده فول‌استک", "Next.js", "React", "Spring Boot", "پورتفولیو"],
  authors: [{ name: "مهدی کارگر" }],
  openGraph: {
    title: "مهدی کارگر | توسعه‌دهنده فول‌استک",
    description: "پورتفولیو حرفه‌ای مهدی کارگر",
    type: "website",
    locale: "fa_IR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
