import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://digiteksolutions.in'),
  title: {
    default: 'Digitek Solutions | IT Infrastructure, Hardware Sales & CCTV Surveillance in Viramgam',
    template: '%s | Digitek Solutions Viramgam',
  },
  description:
    'Viramgam’s leading IT solutions provider. Computer & laptop repairs, branded hardware sales, custom web development, and enterprise HD CCTV surveillance installation.',
  keywords: [
    'Digitek Solutions',
    'Viramgam Computer Store',
    'Laptop Repair Viramgam',
    'CCTV Installation Viramgam',
    'Computer Sales Viramgam',
    'IT Solutions Gujarat',
    'Web Development Viramgam',
  ],
  authors: [{ name: 'Digitek Solutions' }],
  creator: 'Digitek Solutions',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://digiteksolutions.in',
    title: 'Digitek Solutions | Computer Sales, Repair & CCTV Surveillance in Viramgam',
    description:
      'Computer & laptop repair, hardware sales, software development, and CCTV security systems in Viramgam, Gujarat.',
    siteName: 'Digitek Solutions',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Digitek Solutions',
              image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9',
              telephone: '+919825012345',
              email: 'info@digiteksolutions.in',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Station Road, Near Bus Stand',
                addressLocality: 'Viramgam',
                addressRegion: 'Gujarat',
                postalCode: '382150',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '23.1257',
                longitude: '72.0357',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                  ],
                  opens: '09:30',
                  closes: '20:30',
                },
              ],
              priceRange: '₹₹',
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-zinc-950">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
