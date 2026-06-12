import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Step Abroad — Student Visa & Work Visa Consultancy",
  description:
    "My Step Abroad helps students and professionals get student visas and work visas for Canada, UK, Australia, Germany, UAE and more. Trusted consultancy in Indore.",
  keywords: "student visa, work visa, abroad consultancy, Canada visa, Australia visa, Germany visa, job abroad, Indore",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }}>{children}</body>
    </html>
  );
}
