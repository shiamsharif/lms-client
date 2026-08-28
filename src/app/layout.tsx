import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Northstar LMS", template: "%s | Northstar LMS" },
  description: "Practical learning for ambitious teams and individuals.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="min-h-screen bg-background font-sans antialiased">{children}</body></html>;
}
