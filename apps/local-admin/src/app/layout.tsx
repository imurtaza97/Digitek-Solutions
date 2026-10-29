import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Digitek Solutions | Local Admin Portal',
  description: 'Local administration management application for Digitek Solutions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-zinc-50 text-zinc-950 flex flex-col">
        {children}
      </body>
    </html>
  );
}
