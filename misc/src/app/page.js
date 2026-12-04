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
  title: 'Best Digital Marketing Agency in Trivandrum | MiscArchive',
  description:
    'MiscArchive is a full-service digital marketing, web & mobile app agency in Thiruvananthapuram helping businesses in Kerala & India grow via SEO, Ads & Next.js.',
  path: '/',
  keywords:
    'best digital marketing agency in thiruvananthapuram, digital marketing company in trivandrum, web and mobile app development thiruvananthapuram, SEO company kerala, digital marketing agency india, Kanjirampara Kazhakootam Technopark Kowdiar Pattom Neyyattinkara, MiscArchive',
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
        <AboutSection
          headingTag="h1"
          title="Best Digital Marketing & App Agency in Thiruvananthapuram"
          highlightWord="Thiruvananthapuram"
        />
        <LogosSection initialLogos={initialLogos} />
        <ServicesSection initialServices={initialServices} limit={null} />
        <DigitalMarketingSection />
        <BlogSection initialBlogs={initialBlogs} />
      </main>
      <FooterSection settings={initialSettings} />
    </div>
  );
}
