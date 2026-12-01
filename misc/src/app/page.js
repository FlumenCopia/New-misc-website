import React from "react";
import Header from "@/components/common/Header";
import Banner from "@/components/home/Banner";
import AboutSection from "@/components/home/Aboutus";
import LogosSection from "@/components/home/Logo";
import ServicesSection from "@/components/home/Services";
import DigitalMarketingSection from "@/components/home/LatestNews";
import BlogSection from "@/components/home/Blogs";
import FooterSection from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import { getBanners, getClientLogos, getServices, getSettings, getBlogs } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: 'Best Digital Marketing, Web & Mobile App Agency in Thiruvananthapuram, Kerala | MiscArchive',
  description:
    'Looking for the best digital marketing agency or web & mobile app development company in Thiruvananthapuram (Trivandrum), Kerala, and India? MiscArchive delivers SEO, AEO, Google Ads, SMM, Next.js websites & Android/iOS apps.',
  path: '/',
  keywords:
    'best digital marketing agency in thiruvananthapuram, digital marketing company in trivandrum, web and mobile app development thiruvananthapuram, SEO company kerala, digital marketing agency india, Technopark Kazhakootam Kowdiar Pattom Neyyattinkara, MiscArchive',
});

export default async function Home() {
  const [initialBanners, initialLogos, initialSettings, initialServices, initialBlogs] = await Promise.all([
    getBanners(),
    getClientLogos(),
    getSettings(),
    getServices(true),
    getBlogs({ limit: 6 }),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }])} />
      <Header settings={initialSettings} services={initialServices} />
      <main>
        <Banner initialBanners={initialBanners} />
        <AboutSection headingTag="h1" />
        <LogosSection initialLogos={initialLogos} />
        <ServicesSection initialServices={initialServices} limit={null} />
        <DigitalMarketingSection />
        <BlogSection initialBlogs={initialBlogs} />
      </main>
      <FooterSection settings={initialSettings} />
    </div>
  );
}
