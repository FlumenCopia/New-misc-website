import WhatsAppButton from "@/components/common/WhatsappButton";
import ScrollToTopButton from "@/components/common/ScrollToTopButton";
import JsonLd from "@/components/common/JsonLd";
import { getGlobalSchemas, SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Best Digital Marketing Agency in Thiruvananthapuram, Kerala | MiscArchive',
    template: '%s',
  },
  description:
    'MiscArchive is a full-service digital marketing, SEO, social media marketing, Google Ads, and web development agency in Thiruvananthapuram (Trivandrum), Kerala.',
  openGraph: {
    siteName: 'MiscArchive',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'MiscArchive — Digital Marketing Agency in Thiruvananthapuram',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-NKFNZX5W56" />
        <Script id="google-analytics">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-NKFNZX5W56');
          `}
        </Script>

        <JsonLd data={getGlobalSchemas()} />

        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/ionicons.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css" integrity="sha512-DxV+EoADOkOygM4IR9yXP8Sb2qwgidEmeqAEmDKIOfPRQZOWbXCzLC6vjbZyy0vPisbH2SyW27+ddLVCN+OMzQ==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
        <WhatsAppButton/>
        <ScrollToTopButton/>
      </body>
    </html>
  );
}
