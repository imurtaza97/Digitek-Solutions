import type { Metadata } from 'next';
import { Inter, Iceland } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const iceland = Iceland({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-iceland',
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
    <html
      lang="en"
      className={`${inter.variable} ${iceland.variable} ${inter.className}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-zinc-50 text-zinc-950 flex flex-col font-sans"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
