import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";
import { AuthProvider } from "@/components/auth/AuthProvider";
import SyncHandler from "@/components/auth/SyncHandler";
import DeepLinkHandler from "@/components/auth/DeepLinkHandler";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eco Explorer",
  description: "Learn about Philippine Biodiversity",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 min-h-screen`}
      >
        <AuthProvider>
          <SyncHandler />
          <DeepLinkHandler />
          <ProtectedRoute>
            <div className="app-container">
              <BottomNav />
              <main className="main-content relative overflow-x-hidden">
                <div className="min-h-full pb-20 lg:pb-0">{children}</div>
              </main>
            </div>
          </ProtectedRoute>
        </AuthProvider>
      </body>
    </html>
  );
}
