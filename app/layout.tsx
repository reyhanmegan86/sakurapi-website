import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SakuRapi — Atur Keuangan, Lebih Tenang",
  description: "Kelola pemasukan, pengeluaran, tabungan, dan rencana keuangan dalam satu aplikasi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}