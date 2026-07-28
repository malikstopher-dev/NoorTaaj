import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NOORTAAJ VILLAGE | Sweets & Snacks Restaurant Kinshasa',
  description:
    'Discover the most exquisite culinary destination in Kinshasa. NOORTAAJ VILLAGE offers premium Indian sweets, European pastries, Congolese cuisine, and luxury dining experiences.',
  keywords: [
    'NoorTaaj Village',
    'NTV Kinshasa',
    'restaurant Kinshasa',
    'Indian sweets Kinshasa',
    'luxury dining Congo',
    'wedding venue Kinshasa',
    'birthday party Kinshasa',
    'best restaurant Kinshasa',
  ],
  authors: [{ name: 'NOORTAAJ VILLAGE' }],
  creator: 'NOORTAAJ VILLAGE',
  publisher: 'NOORTAAJ VILLAGE',
  metadataBase: new URL('https://noortaajvillage.com'),
  openGraph: {
    type: 'website',
    locale: 'fr_CD',
    alternateLocale: ['en_US', 'pt_AO', 'ar_SA'],
    siteName: 'NOORTAAJ VILLAGE',
    title: 'NOORTAAJ VILLAGE | Sweets & Snacks Restaurant Kinshasa',
    description:
      'Experience luxury dining at NOORTAAJ VILLAGE. Premium Indian sweets, European pastries, and Congolese cuisine in the heart of Kinshasa.',
    url: 'https://noortaajvillage.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'NOORTAAJ VILLAGE Restaurant Kinshasa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NOORTAAJ VILLAGE | Sweets & Snacks Restaurant Kinshasa',
    description:
      'Experience luxury dining at NOORTAAJ VILLAGE. Premium Indian sweets, European pastries, and Congolese cuisine.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Restaurant',
              name: 'NOORTAAJ VILLAGE',
              alternateName: 'NTV Kinshasa',
              description:
                'Luxury restaurant specializing in Indian sweets, European pastries, and Congolese cuisine.',
              url: 'https://noortaajvillage.com',
              telephone: '+243-827-000-299',
              servesCuisine: ['Indian', 'European', 'Congolese', 'Pastry'],
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'CMK Hospital, Av. Bas Congo, Opp',
                addressLocality: 'Kinshasa',
                addressCountry: 'CD',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: -4.4419,
                longitude: 15.2663,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                  opens: '08:00',
                  closes: '22:00',
                },
              ],
              priceRange: '$$$',
              image: '/og-image.jpg',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '128',
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
