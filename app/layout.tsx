import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradeX Pro — Trading Dashboard",
  description: "TradeX Pro responsive exchange dashboard demo",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}