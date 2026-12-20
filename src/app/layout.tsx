import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Vishesh Sharma | React Native Engineer",
  description:
    "Vishesh Sharma is a React Native engineer based in Bengaluru, India, building thoughtful Android and iOS applications with 3.5+ years of experience.",
  openGraph: {
    title: "Vishesh Sharma | React Native Engineer",
    description:
      "Mobile application engineering, React Native development and product-focused freelance work.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
