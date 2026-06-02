import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'ASRORI.DEV | AI Agent Builder & Web3 Developer',
  description:
    'Portfolio Asrori Asrori, AI Agent Builder dan Web3 Developer yang membangun AI multi-agent, crypto trading bot, dashboard modern, dan aplikasi Web3.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
