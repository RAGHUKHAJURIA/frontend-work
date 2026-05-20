import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { TranslationProvider } from "@/context/TranslationContext";
import { ChatContextProvider } from "@/hooks/useChatContext";
import { ChatInterface } from "@/components/chat/ChatInterface";

import { GlobalChatWidget } from "@/components/chat/GlobalChatWidget";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nayanta AI",
  description: "AI Scholarship Orchestrator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AuthProvider>
          <TranslationProvider>
            <ChatContextProvider>
              {children}
              <GlobalChatWidget />
            </ChatContextProvider>
          </TranslationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
