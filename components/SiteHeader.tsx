"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { headerLinks } from "@/lib/nav";
import AnimatedLogo from "@/components/motion/AnimatedLogo";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="site-header" data-scrolled={scrolled || mobileOpen}>
      <div className="container site-header__inner">
        <Link href="/" className="logo" aria-label="Competia, home">
          <AnimatedLogo trigger="load" />
        </Link>

        <nav className="site-nav" aria-label="Principale">
          {headerLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="site-nav__link"
              aria-current={pathname === l.href || pathname.startsWith(`${l.href}/`) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link href="/inizia" className="btn btn-primary hide-mobile">
            Checklist gratis
          </Link>
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-panel"
            aria-label={mobileOpen ? "Chiudi il menu" : "Apri il menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <Icon name={mobileOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <div className="mobile-panel" id="mobile-panel" data-open={mobileOpen}>
        <div className="container ds-page">
          {headerLinks.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/contatti">Contatti</Link>
          <Link href="/inizia" className="btn btn-primary btn-lg">
            Checklist gratis
          </Link>
        </div>
      </div>
    </header>
  );
}
