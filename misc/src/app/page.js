import Image from "next/image";
import styles from "./page.module.css";
import Header from "@/components/common/Header";
import Banner from "@/components/home/Banner";
import AboutSection from "@/components/home/Aboutus";
import LogosSection from "@/components/home/Logo";
import ServicesSection from "@/components/home/Services";
import DigitalMarketingSection from "@/components/home/LatestNews";
import BlogSection from "@/components/home/Blogs";
import FooterSection from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import { getBanners, getClientLogos, getServices, getSettings, getBlogs, getFaqs } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: 'MiscArchive | Best Digital Marketing Agency in Thiruvananthapuram, Kerala',
  description:
    'Looking for the best digital marketing agency in Thiruvananthapuram (Trivandrum)? MiscArchive delivers SEO, AEO, social media marketing, Google Ads, web development & branding.',
  path: '/',
  keywords:
    'best digital marketing agency in thiruvananthapuram, digital marketing agency trivandrum, SEO company thiruvananthapuram, web development trivandrum, social media marketing kerala, MiscArchive',
});

const defaultHomeFaqs = [
  {
    question: 'Which services does MiscArchive offer as a digital marketing agency in Thiruvananthapuram?',
    answer:
      'MiscArchive provides full-funnel digital marketing in Thiruvananthapuram and Trivandrum including Search Engine Optimization (SEO), Answer Engine Optimization (AEO), Google Ads (SEM/PPC), Social Media Marketing (SMM), Email Marketing, Custom Web Development, Graphic Designing, and Audio Production.',
  },
  {
    question: 'Where is MiscArchive located in Thiruvananthapuram?',
    answer:
      'MiscArchive is headquartered at Rohini, MRA E34, Mele kuzhivila lane, Maruthankuzhy Bridge, Kanjirampara, Thiruvananthapuram, Kerala 695030, with regional service coverage across Neyyattinkara and all of Kerala.',
  },
  {
    question: 'How long does SEO take to show results for Thiruvananthapuram businesses?',
    answer:
      'Technical SEO and Google Business Profile improvements begin impacting visibility within 4 to 8 weeks, while competitive organic keyword rankings across Thiruvananthapuram typically compound over 3 to 6 months.',
  },
];

export default async function Home() {
  const [initialBanners, initialLogos, initialSettings, initialServices, initialBlogs, initialFaqs] = await Promise.all([
    getBanners(),
    getClientLogos(),
    getSettings(),
    getServices(true),
    getBlogs({ limit: 6 }),
    getFaqs(true),
  ]);

  const faqEntries =
    initialFaqs && Array.isArray(initialFaqs) && initialFaqs.length > 0
      ? initialFaqs.map((f) => ({
          question: f.question,
          answer: (f.answerHtml || f.answer || '').replace(/<[^>]+>/g, '').trim(),
        })).filter((f) => f.question && f.answer)
      : defaultHomeFaqs;

  return (
    <div>
     <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }])} />
     <JsonLd data={getFaqSchema(faqEntries)} />
     <Header settings={initialSettings} services={initialServices} />
     <Banner initialBanners={initialBanners}/>
     <AboutSection headingTag="h1" />
     <LogosSection initialLogos={initialLogos}/>
     <ServicesSection initialServices={initialServices} limit={null} />
     <DigitalMarketingSection/>
     <BlogSection initialBlogs={initialBlogs}/>

     <FooterSection settings={initialSettings}/>
    </div>
  );
}
