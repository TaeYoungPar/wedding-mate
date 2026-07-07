import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { QueryProvider } from "@/components/common/query-provider";
import { ToastProvider } from "@/components/common/toast-provider";
import { SiteFooter } from "@/components/common/site-footer";
import { SiteHeader } from "@/components/common/site-header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wedding Mate",
  description: "커뮤니티형 웨딩 정보 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <QueryProvider>
          <ToastProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          </ToastProvider>
        </QueryProvider>
      </body>
    </html>
  );
}

