import type { Metadata } from "next";
import { phantom, zarathustra } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "HackTime",
  description:
    "HackTime is a small coding club inspired by hackclub and ran by hackclubbers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${phantom.variable} ${zarathustra.variable} antialiased`}
    >
      <body className="flex flex-col min-h-svh bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
