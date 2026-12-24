import './globals.css';

export const metadata = {
  metadataBase: new URL('https://hs-services-funnel.pages.dev'),
  title: 'Small Business Web Design from $150 | HS Studio',
  description: 'Get a custom website for your small business. Landing pages from $150, clear pricing and a free homepage preview from Hafeez Shoukat.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Small Business Web Design from $150 | HS Studio',
    description: 'Landing pages from $150, clear pricing and a free homepage preview before you decide.',
    url: '/',
    siteName: 'HS Studio',
    type: 'website',
    images: [{ url: '/shots/arnold-desktop.jpg', width: 1200, height: 800, alt: 'Arnold Brothers demo website by HS Studio' }],
  },
  twitter: { card: 'summary_large_image', title: 'Small Business Web Design from $150 | HS Studio', description: 'Landing pages from $150 and a free homepage preview.', images: ['/shots/arnold-desktop.jpg'] },
  icons: { icon: '/logo.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
