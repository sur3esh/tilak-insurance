import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // 👈 YE SABSE IMPORTANT LINE HAI (Jo missing thi)

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tilak Life Insurance",
  description: "Secure your future with Tilak Life",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* inter.className se font sahi ho jayega */}
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}