import './globals.css';

export const metadata = {
  metadataBase: new URL('https://hs-services-funnel.pages.dev'),
  title: 'Small Business Website Design from $150 | Landing Pages, Stores & Booking Sites — HS Studio',
  description: 'Custom small business websites from $150 — landing pages in 3-5 days, business sites, online stores and booking systems. Fixed price in writing, 50% on delivery, you own everything. Free homepage preview before you pay.',
  keywords: ['small business website design', 'website design services', 'affordable website design', 'landing page design', 'ecommerce website design', 'booking system website', 'website redesign service'],
  alternates: { canonical: '/' },
  icons: { icon: '/logo.svg' },
  openGraph: {
    title: 'Small Business Website Design from $150 — HS Studio',
    description: 'Fast, custom websites that turn searches into calls. Fixed prices, free homepage preview, you own your website.',
    url: 'https://hs-services-funnel.pages.dev/',
    siteName: 'HS Studio',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Small Business Website Design from $150 — HS Studio',
    description: 'Fast, custom websites that turn searches into calls. Fixed prices, free homepage preview, you own your website.',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'HS Studio',
  description: 'Small business website design, landing pages, online stores and booking systems by Hafeez Shoukat.',
  url: 'https://hs-services-funnel.pages.dev/',
  email: 'hafeezshoukat408@gmail.com',
  priceRange: '$150-$800',
  areaServed: ['US', 'PK'],
  founder: { '@type': 'Person', name: 'Hafeez Shoukat' },
  makesOffer: [
    { '@type': 'Offer', name: 'Landing Page Design', price: '150', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Small Business Website', price: '350', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'E-commerce Store', price: '600', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Web App / Booking System', price: '800', priceCurrency: 'USD' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
