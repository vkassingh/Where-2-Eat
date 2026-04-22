import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Where2Eat - End the 'Where to Eat' Debate",
  description: "Tinder for restaurants. End the 'where to eat' debate in 60 seconds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Be+Vietnam+Pro:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
        className="bg-[#fcf9f8] text-[#1c1b1b] selection:bg-[#ffdad3] selection:text-[#3e0400] overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
