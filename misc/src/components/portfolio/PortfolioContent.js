'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { resolveMediaUrl } from '@/lib/api';
import { trackLead } from '@/lib/analytics';
import {
  CLIENT_WEBSITE_SHOWCASE,
  FALLBACK_PORTFOLIO_PROJECTS,
  MAIN_PORTFOLIO_GALLERIES,
  MAIN_PORTFOLIO_PORTAL_URL,
  VERIFIED_CLIENT_TESTIMONIALS,
} from '@/lib/portfolioData';
import styles from './Portfolio.module.css';

function resolveProjectImage(project) {
  const raw = project?.thumbnailImage || project?.galleryImages?.[0] || '';
  if (!raw || raw.startsWith('/assets/images/project/')) {
    const slug = (project?.slug || '').toLowerCase();
    if (slug.includes('audible')) return '/assets/images/services/service-card-06.webp';
    if (slug.includes('flumenx') || slug.includes('web')) return '/assets/images/services/service-card-03.webp';
    return '/assets/images/services/service-card-01.webp';
  }
  return resolveMediaUrl(raw);
}

export default function PortfolioContent({ initialProjects = [] }) {
  const projects =
    Array.isArray(initialProjects) && initialProjects.length > 0
      ? initialProjects
      : FALLBACK_PORTFOLIO_PROJECTS;
  const [imgFallbacks, setImgFallbacks] = useState({});

  return (
    <div className={styles.portfolioWrapper}>
      <section className={styles.heroBanner}>
        <div className={styles.heroContainer}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumbsRow}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Portfolio</span>
          </nav>
          <span className={styles.kicker}>SELECTED CLIENT &amp; PLATFORM WORK</span>
          <h1 className={styles.heroTitle}>
            Digital Marketing, Web &amp; Creative <span className={styles.heroTitleAccent}>Portfolio</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Explore live web platforms, client websites, creative galleries, and regional growth hubs by MiscArchive in Thiruvananthapuram — synchronized with our dedicated main showcase portal at miscarchiveportfolio.com.
          </p>
          <div className={styles.heroActions}>
            <a
              href={MAIN_PORTFOLIO_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
              onClick={() => trackLead('portfolio_main_portal', 'hero_cta')}
            >
              Visit Main Portfolio (miscarchiveportfolio.com) ↗
            </a>
            <Link href="/pricing" className={styles.secondaryBtn}>
              View Matching Growth Plans
            </Link>
          </div>
        </div>
      </section>

      <main>
        <section className={styles.gridSection} aria-label="Featured Platforms and Main Showcase">
          <div className={styles.mainPortalCard}>
            <div>
              <h2 className={styles.mainPortalHeading}>
                Full Visual Archive on Our Main Portfolio Portal
              </h2>
              <p className={styles.mainPortalSub}>
                Browse full poster designs, brand creatives, video editing reels, and website galleries on{' '}
                <strong>miscarchiveportfolio.com</strong>, alongside identical monthly growth retainers and client reviews.
              </p>
            </div>
            <a
              href={MAIN_PORTFOLIO_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
              onClick={() => trackLead('portfolio_main_portal', 'banner_cta')}
            >
              Open miscarchiveportfolio.com ↗
            </a>
          </div>

          <div className={styles.projectsGrid}>
            {projects.map((project, idx) => {
              const key = project.slug || project._id || String(idx);
              const imgSrc = imgFallbacks[key] || resolveProjectImage(project);
              const cleanSummary =
                project.shortDescription ||
                (project.descriptionHtml || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
              const isExternal = project.projectUrl && project.projectUrl.startsWith('http');

              return (
                <article key={key} className={styles.projectCard}>
                  <div className={styles.imageBox}>
                    <img
                      src={imgSrc}
                      alt={`${project.title} — ${project.category || 'MiscArchive Project'}`}
                      className={styles.projectImage}
                      width={640}
                      height={400}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={() =>
                        setImgFallbacks((prev) => ({
                          ...prev,
                          [key]: '/assets/images/services/service-card-03.webp',
                        }))
                      }
                    />
                  </div>
                  <div className={styles.cardBody}>
                    {project.category && <span className={styles.categoryTag}>{project.category}</span>}
                    <h2 className={styles.projectTitle}>{project.title}</h2>
                    {project.client && <p className={styles.clientLine}>Client / Initiative: {project.client}</p>}
                    <p className={styles.projectDesc}>{cleanSummary}</p>

                    {Array.isArray(project.servicesDelivered) && project.servicesDelivered.length > 0 && (
                      <div className={styles.stackRow}>
                        {project.servicesDelivered.map((tag) => (
                          <span key={tag} className={styles.stackPill}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {project.projectUrl && (
                      isExternal ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.cardLink}
                        >
                          Visit Live Platform →
                        </a>
                      ) : (
                        <Link href={project.projectUrl} className={styles.cardLink}>
                          Explore Initiative →
                        </Link>
                      )
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.sectionHeadingRow}>
            <h2 className={styles.sectionTitle}>Browse Full Category Galleries</h2>
            <p className={styles.sectionSub}>
              Jump straight to our Graphic Design, Website, and Video Editing galleries hosted on our main portfolio site.
            </p>
          </div>
          <div className={styles.galleryGrid}>
            {MAIN_PORTFOLIO_GALLERIES.map((gal) => (
              <a
                key={gal.href}
                href={gal.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.galleryCard}
              >
                <span className={styles.categoryTag}>{gal.badge}</span>
                <h3 className={styles.projectTitle}>{gal.title}</h3>
                <p className={styles.projectDesc}>{gal.description}</p>
                <span className={styles.cardLink}>Open Gallery ↗</span>
              </a>
            ))}
          </div>

          <div className={styles.sectionHeadingRow}>
            <h2 className={styles.sectionTitle}>Client Websites Built by MiscArchive</h2>
            <p className={styles.sectionSub}>
              Live client websites featured across our portfolio spanning hospitality, healthcare, education, and e-commerce.
            </p>
          </div>
          <div className={styles.clientsGrid}>
            {CLIENT_WEBSITE_SHOWCASE.map((client) => (
              <a
                key={client.name}
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.clientChipCard}
              >
                <div>
                  <h3 className={styles.clientChipTitle}>{client.name}</h3>
                  <p className={styles.clientChipCat}>{client.category}</p>
                </div>
                <span className={styles.cardLink} aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <div className={styles.sectionHeadingRow}>
            <h2 className={styles.sectionTitle}>What Clients Say About Working With Us</h2>
            <p className={styles.sectionSub}>
              Verified feedback from business owners and partners across Thiruvananthapuram and Kerala.
            </p>
          </div>
          <div className={styles.testimonialsGrid}>
            {VERIFIED_CLIENT_TESTIMONIALS.map((t) => (
              <blockquote key={t.author} className={styles.testimonialCard}>
                <p className={styles.testimonialQuote}>&ldquo;{t.quote}&rdquo;</p>
                <footer className={styles.testimonialAuthor}>— {t.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className={styles.ctaBanner} aria-label="Start a Project">
          <div className={styles.ctaCard}>
            <div>
              <h2 className={styles.ctaTitle}>Planning Your Next Digital Launch?</h2>
              <p className={styles.ctaText}>
                Compare monthly plans aligned across both miscarchive.com and miscarchiveportfolio.com, or request a tailored proposal from our Thiruvananthapuram team.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link
                href="/contact"
                className={styles.primaryBtn}
                onClick={() => trackLead('portfolio_contact_cta', 'start_project')}
              >
                Start a Project
              </Link>
              <Link href="/pricing" className={styles.secondaryBtn}>
                View Pricing Plans
              </Link>
              <a
                href={MAIN_PORTFOLIO_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                Main Portfolio ↗
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
