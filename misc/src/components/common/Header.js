"use client";

import Link from "next/link";
import Sidebar from "./Sidebar";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { getServices, getSettings, resolveMediaUrl } from "@/lib/api";

function getServiceHref(service) {
  if (service.route && service.route !== "/" && service.route !== "/coming-soon") {
    return service.route;
  }
  const slug = (service.slug || "").toLowerCase().trim();
  if (slug === "digital-marketing") return "/services/digital-marketing";
  if (slug === "web-development") return "/services/web-development";
  if (slug === "graphic-designing") return "/services/graphic-designing";
  if (slug === "miscaudibles" || slug === "audible" || slug === "audibles") return "/services/miscaudibles";
  if (slug === "seo") return "/services/digital-marketing/seo";
  if (slug === "sem") return "/services/digital-marketing/sem";
  if (slug === "smm") return "/services/digital-marketing/smm";
  if (slug === "email") return "/services/digital-marketing/email";
  return `/services/${slug}`;
}

function getServiceTitle(service) {
  const title = service.title || service.name || "";
  if (service.slug === "miscaudibles" && (title === "Audibles" || !title)) {
    return "Misc Audible";
  }
  return title;
}

const DEFAULT_SERVICES_NAV = [
  { title: "Digital Marketing", href: "/services/digital-marketing", slug: "digital-marketing" },
  { title: "Web Development", href: "/services/web-development", slug: "web-development" },
  { title: "Mobile App Development", href: "/services/mobile-app-development", slug: "mobile-app-development" },
  { title: "SEO", href: "/services/digital-marketing/seo", slug: "seo" },
  { title: "Graphic Designing", href: "/services/graphic-designing", slug: "graphic-designing" },
  { title: "Branding", href: "/services/branding", slug: "branding" },
  { title: "Misc Audible", href: "/services/miscaudibles", slug: "miscaudibles" },
  { title: "RPA / AI", href: "/services/rpa-ai", slug: "rpa-ai" },
  { title: "Neyyattinkara Hub", href: "/Neyyattinkara", slug: "neyyattinkara" },
];

function appendBranchIfMissing(list) {
  const hasNeyyattinkara = list.some((s) => s.href === "/Neyyattinkara" || s.slug === "neyyattinkara");
  return hasNeyyattinkara
    ? list
    : [...list, { title: "Neyyattinkara Hub", href: "/Neyyattinkara", slug: "neyyattinkara" }];
}

export default function Header({ settings: initialSettings, services: initialServices }) {
  const [settings, setSettings] = useState(initialSettings || null);
  const [servicesList, setServicesList] = useState(() => {
    if (initialServices && Array.isArray(initialServices) && initialServices.length > 0) {
      const active = initialServices
        .filter((s) => s.isActive !== false && s.slug !== "main-services")
        .map((s) => ({
          title: getServiceTitle(s),
          href: getServiceHref(s),
          slug: s.slug,
        }));
      if (active.length > 0) return appendBranchIfMissing(active);
    }
    return DEFAULT_SERVICES_NAV;
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!initialSettings) {
      getSettings().then((s) => s && setSettings(s)).catch(() => {});
    }
  }, [initialSettings]);

  // Fetch active services client-side only if not provided by SSR
  useEffect(() => {
    if (initialServices && Array.isArray(initialServices) && initialServices.length > 0) {
      return;
    }
    getServices(true)
      .then((cmsServices) => {
        if (cmsServices && Array.isArray(cmsServices) && cmsServices.length > 0) {
          const activeServices = cmsServices
            .filter((s) => s.isActive !== false && s.slug !== "main-services")
            .map((s) => ({
              title: getServiceTitle(s),
              href: getServiceHref(s),
              slug: s.slug,
            }));
          if (activeServices.length > 0) {
            setServicesList(appendBranchIfMissing(activeServices));
          }
        }
      })
      .catch(() => {});
  }, [initialServices]);

  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;

          // TOP RESET
          if (currentY <= 10) {
            setScrolled(false);
          }
          // USER HAS ACTUALLY SCROLLED DOWN
          else if (currentY > lastScrollY.current + 5) {
            setScrolled(true);
          }

          lastScrollY.current = currentY;
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.remove("nav-theme-dark", "nav-theme-light");
  }, [pathname]);

  return (
    <header>
      <nav className={`main-navbar ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-fluid nav-glass-container">
          <div className="navbar-flex">
            {/* LOGO (BOTH INSIDE SAME CONTAINER) */}
            <div className="navbar-header">
              <Link href="/" className="navbar-brand">
                <img
                  src={resolveMediaUrl(settings?.logos?.whiteNonSticky) || "/assets/images/logo2.png"}
                  alt="MiscArchive Logo"
                  className="logo-ns-white"
                  width={180}
                  height={46}
                  decoding="async"
                />

                <img
                  src={resolveMediaUrl(settings?.logos?.blackNonSticky) || "/assets/images/42.png"}
                  alt="MiscArchive Logo"
                  className="logo-ns-black"
                  width={180}
                  height={46}
                  decoding="async"
                />

                <img
                  src={resolveMediaUrl(settings?.logos?.whiteSticky) || "/assets/images/logo22.png"}
                  alt="MiscArchive Logo"
                  className="logo-s-white"
                  width={180}
                  height={46}
                  decoding="async"
                />

                <img
                  src={resolveMediaUrl(settings?.logos?.blackSticky) || "/assets/images/4.png"}
                  alt="MiscArchive Logo"
                  className="logo-s-black"
                  width={180}
                  height={46}
                  decoding="async"
                />
              </Link>
            </div>

            {/* MOBILE TOGGLE */}
            <button
              className={`navbar-toggle ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
            >
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
            </button>

            <div className={`navbar-collapse ${menuOpen ? "open" : ""}`}>
              <button
                type="button"
                className="mobile-nav-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>

              <ul className="nav-center">
                <li><Link href="/" onClick={() => setMenuOpen(false)}>HOME</Link></li>
                <li><Link href="/about" onClick={() => setMenuOpen(false)}>ABOUT US</Link></li>
                <li className="dropdown">
                  <Link href="/services" onClick={() => setMenuOpen(false)}>SERVICES</Link>
                  <ul className="dropdown-menu">
                    {servicesList.map((service) => (
                      <li key={service.slug || service.href}>
                        <Link href={service.href} onClick={() => setMenuOpen(false)}>
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>

                <li><Link href="/services/miscaudibles" onClick={() => setMenuOpen(false)}>MISC AUDIBLE</Link></li>

                <li><Link href="/blog" onClick={() => setMenuOpen(false)}>BLOG</Link></li>
                <li><Link href="/career" onClick={() => setMenuOpen(false)}>CAREERS</Link></li>
                <li><Link href="/contact" onClick={() => setMenuOpen(false)}>CONTACT</Link></li>
              </ul>

              <div className="navbar-right">
                <button
                  type="button"
                  className="enquiry-btn"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setSidebarOpen(true);
                    setMenuOpen(false);
                  }}
                >
                  <i className="fa-regular fa-paper-plane" aria-hidden="true"></i>
                  ENQUIRY
                </button>
              </div>
            </div>
          </div>
        </div>

        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </nav>
    </header>
  );
}
