'use client';

import React from 'react';
import Link from 'next/link';
import { trackLead } from '@/lib/analytics';
import { MAIN_PORTFOLIO_PORTAL_URL } from '@/lib/portfolioData';
import styles from './Pricing.module.css';

const PRICING_SECTIONS = [
  {
    id: 'growth-path-pricing',
    title: 'Choose Your Growth Path',
    subtitle: 'Core monthly social media, content, and Google Business Profile retainers for consistent local growth.',
    packages: [
      {
        name: 'Foundation',
        desc: 'Structured digital presence & Google Business Profile essentials',
        price: '₹17,000',
        period: '/month',
        features: [
          '6 Posters',
          '3 Reels',
          'Instagram, Facebook, GMB',
          'Content Calendar',
          'Captions & Hashtags',
          'GMB Setup',
          'Basic Engagement',
          'Monthly Report',
        ],
        ctaText: 'Get Started',
      },
      {
        name: 'Growth',
        desc: 'Consistent short-form video, local maps activity & community building',
        price: '₹25,000',
        period: '/month',
        recommended: true,
        badge: 'MOST CHOSEN',
        features: [
          '8 Posters',
          '5 Reels',
          'Instagram, Facebook, GMB',
          'Content Calendar',
          'Active GMB Posting',
          'Story Highlights',
          'Community Engagement',
          'Monthly Insights',
        ],
        ctaText: 'Start Growing Now',
      },
    ],
  },
  {
    id: 'authority-vision-pricing',
    title: 'Select the Plan That Fits Your Vision',
    subtitle: 'Authority positioning, local SEO synergy, narrative control, and full ecosystem scaling for ambitious brands.',
    packages: [
      {
        name: 'Strategic Presence',
        desc: 'Strategic brand storytelling combined with GMB & Local SEO authority',
        price: '₹30,000',
        period: '/month',
        features: [
          '10 Posters',
          '6 Reels',
          'Strategic Storytelling',
          'Brand Tone Control',
          'GMB + Local SEO',
          'Community Engagement',
          'Monthly Analytics',
        ],
        ctaText: 'Get Started',
      },
      {
        name: 'Authority Builder',
        desc: 'Founder positioning, advanced GMB optimization & structured campaigns',
        price: '₹38,000',
        period: '/month',
        recommended: true,
        badge: 'BEST VALUE',
        features: [
          '12 Posters',
          '8 Reels',
          'Authority Narrative',
          'Founder / Vision Content',
          'Advanced GMB',
          'Campaign Planning',
          'Advanced Analytics',
        ],
        ctaText: 'Build Authority Now',
      },
      {
        name: 'Ecosystem Growth',
        desc: 'Full-funnel creative leadership, lead nurturing & dominant local visibility',
        price: '₹50,000',
        period: '/month',
        badge: 'PREMIUM CHOICE',
        features: [
          '15 Posters',
          '10 Reels',
          'Campaign Storytelling',
          'Priority Narrative Control',
          'Dominant Local Presence',
          'Lead Nurturing',
          'Strategic Reviews',
        ],
        ctaText: 'Go Premium',
      },
    ],
  },
];

export default function PricingContent() {
  return (
    <div className={styles.pricingWrapper}>
      <section className={styles.pricingHero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>
            Digital Marketing &amp; Brand Growth Pricing in Thiruvananthapuram
          </h1>
          <p className={styles.heroSubtitle}>
            Transparent monthly retainers synchronized with our main portfolio at miscarchiveportfolio.com — clear deliverables, creative reels, Local SEO, and measurable reporting.
          </p>
        </div>
      </section>

      <main className={styles.container}>
        <section className={styles.trustBar} aria-label="Service Standards">
          <p className={styles.trustTitle}>Why Growing Businesses Choose MiscArchive</p>
          <div className={styles.trustIcons}>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck} aria-hidden="true">✓</span> In-House Design &amp; Reels Team
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck} aria-hidden="true">✓</span> Clear Monthly Deliverables
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck} aria-hidden="true">✓</span> GMB &amp; Local SEO Integration
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck} aria-hidden="true">✓</span> Thiruvananthapuram &amp; Kerala Focus
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustCheck} aria-hidden="true">✓</span> Transparent Analytics Reporting
            </div>
          </div>
        </section>

        <section className={styles.valueBanner} aria-label="Custom Retainers">
          <h2 className={styles.valueBannerHeading}>Aligned With Our Main Portfolio Portal</h2>
          <p className={styles.valueBannerText}>
            Need bespoke websites, mobile apps, or combined SEO + Google Ads retainers alongside creative packages?{' '}
            <strong>Contact our Thiruvananthapuram team for a custom enterprise roadmap.</strong>
          </p>
        </section>

        {PRICING_SECTIONS.map((sec) => (
          <section key={sec.id} id={sec.id} className={styles.categorySection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{sec.title}</h2>
              <p className={styles.sectionSubtitle}>{sec.subtitle}</p>
            </div>

            <div
              className={styles.pricingGrid}
              style={
                sec.packages.length === 2
                  ? { gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 420px))', justifyContent: 'center' }
                  : undefined
              }
            >
              {sec.packages.map((pkg) => (
                <article
                  key={pkg.name}
                  className={`${styles.pricingCard} ${pkg.recommended ? styles.recommended : ''}`}
                >
                  {pkg.badge && (
                    <span className={pkg.recommended ? styles.recommendedBadge : styles.cornerBadge}>
                      {pkg.badge}
                    </span>
                  )}

                  <div className={styles.pkgHeader}>
                    <h3 className={styles.pkgName}>{pkg.name}</h3>
                    <p className={styles.pkgDesc}>{pkg.desc}</p>
                  </div>

                  <div className={styles.priceContainer}>
                    <div className={styles.priceRow}>
                      <span className={styles.price}>{pkg.price}</span>
                      <span className={styles.pricePeriod}>{pkg.period}</span>
                    </div>
                  </div>

                  <ul className={styles.featuresList}>
                    {pkg.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={styles.ctaButton}
                    onClick={() => trackLead('pricing_plan_cta', pkg.name)}
                  >
                    {pkg.ctaText}
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className={styles.paymentSection} aria-labelledby="payment-terms-heading">
          <div className={styles.sectionHeader}>
            <h2 id="payment-terms-heading" className={styles.sectionTitle}>Need Enterprise Solutions or Custom Builds?</h2>
            <p className={styles.sectionSubtitle}>
              Simple onboarding terms for monthly growth retainers, custom Next.js websites, Android/iOS mobile apps, and Branding.
            </p>
          </div>

          <div className={styles.paymentGrid}>
            <div className={styles.paymentCard}>
              <h3>Monthly Retainer Plans</h3>
              <ul>
                <li>First month advance to initiate strategy &amp; content sprint</li>
                <li>Dedicated content calendar approved before publishing</li>
                <li>Monthly insights or advanced analytics review</li>
                <li>Ad spend &amp; statutory taxes billed transparently at actuals</li>
              </ul>
            </div>

            <div className={styles.paymentCard}>
              <h3>Custom Web, App &amp; SEO Scope</h3>
              <ul>
                <li>Next.js websites, e-commerce storefronts &amp; booking portals</li>
                <li>React Native &amp; Flutter Android/iOS mobile applications</li>
                <li>Dedicated Technical SEO, Google Ads (SEM) &amp; AEO audits</li>
                <li>Schedule a free consultation for tailored milestone pricing</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.footerCta}>
          <h2>Explore Past Work or Schedule Your Consultation</h2>
          <p>
            Review shipped client websites, posters, and video reels across our portfolio or connect directly with our Thiruvananthapuram strategists.
          </p>
          <div className={styles.footerCtaActions}>
            <Link
              href="/contact"
              className={styles.footerPrimaryBtn}
              onClick={() => trackLead('pricing_footer_contact', 'custom_quote')}
            >
              Let&apos;s Talk — Book Consultation
            </Link>
            <Link href="/portfolio" className={styles.footerOutlineBtn}>
              View On-Site Portfolio
            </Link>
            <a
              href={`${MAIN_PORTFOLIO_PORTAL_URL}#pricing`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerOutlineBtn}
            >
              View on miscarchiveportfolio.com ↗
            </a>
            <a
              href="https://wa.me/918848608726?text=Hi%20MiscArchive%2C%20I%20would%20like%20to%20discuss%20your%20Foundation%20%2F%20Growth%20%2F%20Authority%20plans."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerOutlineBtn}
              onClick={() => trackLead('pricing_whatsapp_cta', 'pricing_page')}
            >
              WhatsApp Us Now
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
