import "./globals.css";

export const metadata = {
  title: "E-Learning Platform — Faisal Codes AI",
  description: "Courses, lessons, enrolments, lesson progress, quizzes and an instructor dashboard. Built with AI, Next.js App Router.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
