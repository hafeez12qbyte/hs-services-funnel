import './globals.css';

export const metadata = {
  title: 'Hafeez Shoukat - Websites That Turn Searches Into Calls',
  description: 'Landing pages, business websites, e-commerce stores and web apps built with React and Next.js. Fixed prices, 50% advance, 50% on delivery.',
  icons: { icon: '/logo.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
