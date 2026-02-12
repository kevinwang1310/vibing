import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Android Choice Screen CRM",
  description: "Manage applications from search engines and browsers for the Android Choice Screen program",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 bg-white">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
