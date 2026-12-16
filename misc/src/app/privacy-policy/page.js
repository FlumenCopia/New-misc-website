import React from 'react';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import JsonLd from '@/components/common/JsonLd';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy | MiscArchive Thiruvananthapuram',
  description:
    'Read the Privacy Policy of MiscArchive (Thiruvananthapuram, Kerala) detailing how we collect, use, and protect enquiry and analytics information.',
  path: '/privacy-policy',
});

export default async function PrivacyPolicyPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices(true)]);
  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy' }])} />
      <Header settings={settings} services={services} />
      <div>
        <header className="yellow-bg">
          <div className="container" style={{ paddingTop: '130px' }}>
            <div className="row">
              <div className="col-xs-12" />
            </div>
          </div>
        </header>

        <div className="container mt-5 pt-5 terms-wrap">
          <h1 className="tearm-wrap">Privacy Policy</h1>

          <div className="data-wrap-terms">
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>1. Information We Collect</h2>
            <p>
              When you submit an enquiry, newsletter signup, or career application on miscarchive.com, we collect the contact details you provide—such as your name, email address, phone number, service interest, and project or resume message. We also use Google Analytics to measure aggregated website traffic and performance.
            </p>
          </div>

          <div className="data-wrap-terms">
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>2. How We Use Your Information</h2>
            <p>
              Your information is used strictly to respond to service consultations, deliver marketing updates you requested, evaluate career applications, and improve website usability and service delivery. MiscArchive does not sell or rent client personal information to third parties.
            </p>
          </div>

          <div className="data-wrap-terms">
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>3. Cookies &amp; Analytics</h2>
            <p>
              We use essential session storage and analytics cookies (such as Google Analytics 4) to understand visitor preferences and optimize page speed. You can disable cookies through your browser settings at any time.
            </p>
          </div>

          <div className="data-wrap-terms">
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>4. Data Security &amp; Retention</h2>
            <p>
              All enquiries and applications are transmitted over HTTPS and stored securely in our administrative database for project communication and legal compliance. You may request deletion or correction of your contact records at any time.
            </p>
          </div>

          <div className="data-wrap-terms">
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>5. Contact Us</h2>
            <p>
              If you have privacy questions or data removal requests, please contact MiscArchive at{' '}
              <a href="mailto:contact@miscarchive.com">contact@miscarchive.com</a> or visit us at V builders, Kundamankadavu Vattiyoorkavu Rd, near Kundamonkadavu Bridge, Kundamonbhagam, Thiruvananthapuram, Peyad, Keralam 695573.
            </p>
          </div>
        </div>
      </div>
      <FooterSection settings={settings} />
    </div>
  );
}
