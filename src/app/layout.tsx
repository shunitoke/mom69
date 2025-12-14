import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🎂 С Днём Рождения, Мамочка! 💖",
  description: "Самое кринжовое поздравление для самой лучшей мамы на свете!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
