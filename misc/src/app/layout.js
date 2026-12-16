import WhatsAppButton from "@/components/common/WhatsappButton";
import ScrollToTopButton from "@/components/common/ScrollToTopButton";
import JsonLd from "@/components/common/JsonLd";
import { getGlobalSchemas, SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { getSettings } from "@/lib/api";
import { Geist, Geist_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5a623",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Digital Marketing & App Agency in Trivandrum | MiscArchive',
    template: '%s',
  },
  description:
    'MiscArchive is a digital marketing, SEO, and web & mobile app agency in Kundamonbhagam, Peyad, Thiruvananthapuram helping brands across Kerala & India.',
  icons: {
    icon: '/favicon.ico',
    apple: '/assets/images/logo22.png',
  },
  openGraph: {
    siteName: 'MiscArchive',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'MiscArchive — Digital Marketing, Web & Mobile App Agency in Thiruvananthapuram',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function RootLayout({ children }) {
  const settings = await getSettings();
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

        <JsonLd data={getGlobalSchemas(settings)} />

        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/ionicons.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css" integrity="sha512-DxV+EoADOkOygM4IR9yXP8Sb2qwgidEmeqAEmDKIOfPRQZOWbXCzLC6vjbZyy0vPisbH2SyW27+ddLVCN+OMzQ==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${plusJakartaSans.variable}`}>
        {children}
        <WhatsAppButton/>
        <ScrollToTopButton/>
      </body>
    </html>
  );
}
