import type { Metadata } from 'next';
import Script from 'next/script';
import { Fraunces, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { KonamiEasterEgg } from '@/components/KonamiEasterEgg';
import { CustomCursor } from '@/components/CustomCursor';
import { profile, siteConfig } from '@/data/profile';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rohanmishra.in'),
  title: {
    default: `${profile.name} — ${profile.headline}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.summary,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://rohanmishra.in',
    title: `${profile.name} — ${profile.headline}`,
    description: profile.summary,
    images: [{ url: '/images/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — ${profile.headline}`,
    description: profile.summary,
    images: ['/images/og-default.png'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: 'Product Manager',
    description: profile.summary,
    email: `mailto:${profile.email}`,
    url: 'https://rohanmishra.in',
    sameAs: [profile.linkedin, ...(profile.github ? [profile.github] : [])],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Noida',
      addressCountry: 'IN',
    },
  };

  return (
    <html
      lang="en"
      className={`dark ${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#5B3FD6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F5F0E6]"
        >
          Skip to content
        </a>

        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        {siteConfig.plausibleDomain && (
          <Script
            defer
            data-domain={siteConfig.plausibleDomain}
            src="https://plausible.io/js/script.js"
          />
        )}

        <ThemeProvider>
          <Navbar />
          <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
            {children}
          </main>
          <Footer />
          <KonamiEasterEgg />
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
