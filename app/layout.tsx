import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";

const font = Inter({
  weight:['100','200','300','400','500','600','700','800','900'],
  subsets:['latin'],
})

export const metadata: Metadata = {
  title: "Mahmoud Saifan – Software Developer",
  description: "Portfolio of Mahmoud Saifan, a Software Developer passionate about modern web technologies, AI automation, and building intelligent full-stack solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className}  antialiased bg-[#0d0d1f]`}
      >
        <ResponsiveNav />
        {children}
      </body>
    </html>
  );
}
