import type { Metadata } from 'next';
import './globals.css';
import { Theme } from '@radix-ui/themes';

export const metadata: Metadata = {
  title: 'Perfect Egg Timer',
  description: 'A perfect egg timer application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <Theme>{children}</Theme>
      </body>
    </html>
  );
}
