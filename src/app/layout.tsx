import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FileSure — CIN & LLPIN Checker",
  description:
    "Validate Indian Corporate Identification Numbers (CIN) and LLP Identification Numbers (LLPIN) for format and structural compliance locally in your browser.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
