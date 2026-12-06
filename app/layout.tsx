import type { Metadata } from 'next';
import { Unbounded, Manrope, Caveat } from 'next/font/google';
import '@/styles/globals.css';

const displayFont = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sansFont = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const scriptFont = Caveat({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '700'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Lova Cofa — Love & Specialty Coffee',
  description:
    'Вечерний specialty-эспрессо бар и обжарка зерна Lova Cofa на Покровке. Авторская обжарка, винил и записки от руки на стаканах.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${displayFont.variable} ${sansFont.variable} ${scriptFont.variable}`}
    >
      <body className="bg-espresso text-crema antialiased selection:bg-caramel selection:text-espresso">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
