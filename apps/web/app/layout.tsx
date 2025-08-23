import type { Metadata } from 'next';

import '@workspace/ui/globals.css';
import { Figtree } from 'next/font/google';

import { Header } from '@/components/header';
import { Providers } from '@/components/providers';
import { siteConfig } from "@/config/site";

const fontFigtree = Figtree({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontFigtree.variable} font-sans antialiased `}>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
