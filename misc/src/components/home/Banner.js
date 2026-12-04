'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getBanners, resolveMediaUrl } from '@/lib/api';

const FALLBACK_BANNERS = [
  {
    desktopImg: '/assets/images/Bannermisc.jpg',
    mobileImg: '/assets/images/MISC-PHONE-BANNER3.jpg',
    path: '/services/digital-marketing',
    theme: 'light',
    description: 'MiscArchive — Digital Marketing, Web & Mobile App Agency in Thiruvananthapuram',
  },
  {
    desktopImg: '/assets/images/flumenxbanner.webp',
    mobileImg: '/assets/images/flumenx-mobilebanner.webp',
    path: '/services/web-development',
    theme: 'dark',
    description: 'MiscArchive & FlumenX Technology Solutions',
  },
];

export default function Banner({ initialBanners }) {
  const [slides, setSlides] = useState(() => {
    if (initialBanners && Array.isArray(initialBanners) && initialBanners.length > 0) {
      const active = initialBanners.filter((b) => b.isActive !== false);
      if (active.length > 0) {
        return active.map((b) => ({
          desktopImg: resolveMediaUrl(b.desktopImage),
          mobileImg: resolveMediaUrl(b.mobileImage || b.desktopImage),
          path: b.linkUrl || '',
          theme: b.theme || 'light',
          description: b.description || '',
        }));
      }
    }
    return FALLBACK_BANNERS;
  });

  const [current, setCurrent] = useState(0);
  const [inBanner, setInBanner] = useState(true);
  const bannerRef = useRef(null);
  const router = useRouter();

  // Fetch / sync banners only if initialBanners wasn't populated by SSR
  useEffect(() => {
    if (initialBanners && Array.isArray(initialBanners) && initialBanners.length > 0) {
      return;
    }
    getBanners()
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          const active = data.filter((b) => b.isActive !== false);
          if (active.length > 0) {
            setSlides(
              active.map((b) => ({
                desktopImg: resolveMediaUrl(b.desktopImage),
                mobileImg: resolveMediaUrl(b.mobileImage || b.desktopImage),
                path: b.linkUrl || '',
                theme: b.theme || 'light',
                description: b.description || '',
              }))
            );
          }
        }
      })
      .catch(() => {});
  }, [initialBanners]);

  // Dynamic Autoplay timer:
  // - 1st banner (main banner, current === 0): wait 5s (5000ms) before scrolling to 2nd banner
  // - 2nd banner (current === 1): wait 2s (2000ms) before scrolling back to main banner
  useEffect(() => {
    if (slides.length <= 1) return;
    const delay = current === 0 ? 5000 : 2000;
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [slides.length, current]);

  // Keep current slide within bounds if slides length changes
  useEffect(() => {
    if (current >= slides.length && slides.length > 0) {
      setCurrent(0);
    }
  }, [slides.length, current]);

  useEffect(() => {
    if (!bannerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInBanner(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(bannerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const body = document.body;
    body.classList.remove('nav-theme-dark', 'nav-theme-light');

    if (!inBanner) return;

    const theme = slides[current]?.theme || 'light';
    body.classList.add(`nav-theme-${theme}`);
  }, [current, inBanner, slides]);

  useEffect(() => {
    return () => {
      document.body.classList.remove('nav-theme-dark', 'nav-theme-light');
    };
  }, []);

  if (slides.length === 0) {
    return null;
  }

  return (
    <div className="banner-carousel" ref={bannerRef}>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`banner-slide ${index === current ? 'active' : ''}`}
          onClick={() => slide.path && router.push(slide.path)}
          onKeyDown={(e) => {
            if (slide.path && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              router.push(slide.path);
            }
          }}
          tabIndex={slide.path ? 0 : undefined}
          role="button"
          aria-label={slide.description || 'MiscArchive Digital Marketing Agency in Thiruvananthapuram'}
        >
          <picture
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: 'block',
              pointerEvents: 'none',
            }}
          >
            {slide.mobileImg && slide.mobileImg !== slide.desktopImg && (
              <source media="(max-width: 580px)" srcSet={slide.mobileImg} />
            )}
            <img
              src={slide.desktopImg}
              alt={slide.description || 'MiscArchive Digital Marketing Agency in Thiruvananthapuram'}
              width={1920}
              height={820}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
                display: 'block',
              }}
            />
          </picture>
        </div>
      ))}

      {/* PREV BUTTON */}
      <button
        className="banner-nav prev"
        aria-label="Previous slide"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
        }}
      >
        ‹
      </button>

      {/* NEXT BUTTON */}
      <button
        className="banner-nav next"
        aria-label="Next slide"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((prev) => (prev + 1) % slides.length);
        }}
      >
        ›
      </button>
    </div>
  );
}
