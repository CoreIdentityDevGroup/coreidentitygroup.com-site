import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { NAVIGATION_GROUPS } from "../data/siteNavigation";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroupOpen, setMobileGroupOpen] = useState<string | null>(null);
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    // The expandable menu stays in document flow so every item remains reachable.
    document.documentElement.classList.remove("cidg-menu-open");
    return () => document.documentElement.classList.remove("cidg-menu-open");
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setDesktopOpen(null);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setDesktopOpen(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileGroupOpen(null);
    setDesktopOpen(null);
  }, [pathname]);

  const toggleMobileMenu = () => {
    const opening = !mobileOpen;
    setMobileOpen(opening);
    setMobileGroupOpen(opening
      ? NAVIGATION_GROUPS.find((group) => group.items.some((item) => pathname === item.to || pathname.startsWith(`${item.to}/`)))?.label ?? null
      : null);
  };

  return (
    <header className="cidg-platinum-header cidg-unified-header" ref={headerRef}>
      <Link to="/" className="cidg-website-banner" aria-label="CoreIdentity home">
        <img className="cidg-header-emblem" src="/images/brand/coreidentity-logo-optimized.webp" width="80" height="80" alt="" aria-hidden="true" decoding="async" />
        <span className="cidg-live-wordmark"><strong>COREIDENTITY</strong></span>
        <svg className="cidg-live-tagline" viewBox="0 0 400 18" role="img" aria-label="Making Autonomy Trustworthy"><text x="0" y="14" textLength="400" lengthAdjust="spacing">MAKING AUTONOMY TRUSTWORTHY</text></svg>
      </Link>
      <div className="cidg-platinum-masthead">

        <nav className="cidg-platinum-desktop-nav" aria-label="Primary navigation">
          {NAVIGATION_GROUPS.map((group) => {
            const isOpen = desktopOpen === group.label;
            const isActive = group.items.some((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
            return (
              <div className="cidg-nav-dropdown" data-nav-group={group.label.toLowerCase().replace(/\s+/g, "-")} key={group.label} onMouseEnter={() => setDesktopOpen(group.label)} onMouseLeave={() => setDesktopOpen(null)}>
                <button type="button" className={isActive ? "is-active" : ""} aria-expanded={isOpen} aria-controls={`nav-${group.label.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setDesktopOpen(group.label)}>
                  {group.label}<span aria-hidden="true">⌄</span>
                </button>
                <div id={`nav-${group.label.toLowerCase().replace(/\s+/g, "-")}`} className={`cidg-nav-dropdown-panel ${group.columns === 2 ? "has-two-columns" : ""}`} hidden={!isOpen}>
                  {group.items.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
                </div>
              </div>
            );
          })}
          <Link to="/contact" className="cidg-platinum-contact">Contact</Link>
        </nav>

        <button type="button" className="cidg-platinum-menu-button" aria-expanded={mobileOpen} aria-controls="cidg-platinum-menu" onClick={toggleMobileMenu}>
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div id="cidg-platinum-menu" className={`cidg-platinum-menu ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="cidg-platinum-menu-inner">
          {NAVIGATION_GROUPS.map((group) => {
            const isOpen = mobileGroupOpen === group.label;
            const panelId = `mobile-nav-${group.label.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <section key={group.label} className="cidg-platinum-menu-group">
                <button type="button" className="cidg-platinum-menu-group-button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setMobileGroupOpen(isOpen ? null : group.label)}>
                  <span>{group.label}</span><b aria-hidden="true">+</b>
                </button>
                <div id={panelId} className="cidg-platinum-menu-group-links" hidden={!isOpen}>
                  {group.items.map((item) => <Link key={item.to} to={item.to}><span>{item.label}</span><b aria-hidden="true">→</b></Link>)}
                </div>
              </section>
            );
          })}
          <Link to="/contact" className="cidg-platinum-menu-cta">Begin an Institutional Conversation</Link>
        </div>
      </div>
    </header>
  );
}
