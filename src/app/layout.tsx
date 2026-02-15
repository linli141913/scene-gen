import type { Metadata } from "next";
import "./globals.css";

import { LanguageProvider } from '@/contexts/LanguageContext';

export const metadata: Metadata = {
  title: "SceneForge | AI 产品场景生成器",
  description: "上传白底产品图，一键生成精美场景图",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{
        width: '100%', margin: 0, padding: 0, overflowX: 'hidden',
        background: '#2b2d33', fontFamily: "'Inter', sans-serif",
      }}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
