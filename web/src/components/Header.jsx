import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../styles/header.css";
import logo from "../assets/artiphishell_logo.png";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 980px)").matches
      : false
  );

  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const btnRef = useRef(null);
  const mmRef = useRef(null);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track breakpoint with matchMedia
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mm = window.matchMedia("(max-width: 980px)");
    mmRef.current = mm;
    const sync = () => {
      setIsMobile(mm.matches);
      if (!mm.matches) setOpen(false);
    };
    sync();
    mm.addEventListener("change", sync);
    return () => mm.removeEventListener("change", sync);
  }, []);

  // Outside click / Esc to close
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e) => {
      const m = menuRef.current;
      const b = btnRef.current;
      if (!m || !b) return;
      if (m.contains(e.target) || b.contains(e.target)) return;
      setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    const id = setTimeout(() => {
      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("keydown", onKeyDown);
    }, 0);

    return () => {
      clearTimeout(id);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Lock scroll on mobile when menu is open
  useEffect(() => {
    if (!isMobile) return;
    const html = document.documentElement;
    html.style.overflow = open ? "hidden" : "";
    return () => { html.style.overflow = ""; };
  }, [open, isMobile]);

  const toggle = (e) => {
    e.stopPropagation();
    setOpen((v) => !v);
  };

  const closeMenu = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}
    >
      <div className="header-inner">
        {/* Brand — fixed left */}
        <div className="brand-wrapper">
          <Link to="/" className="brand" aria-label="Artiphishell — Home" onClick={closeMenu}>
            <img src={logo} alt="Artiphishell logo" width="160" height="40" />
          </Link>
        </div>

        {/* Nav — fixed right */}
        <div className="nav-wrapper">
          <nav className="nav desktop-only" aria-label="Primary">
            <ul>
              <li>
                <NavLink to="/pricing" className={({ isActive }) => (isActive ? "active" : undefined)}>
                  Pricing
                </NavLink>
              </li>
              <li>
                <NavLink to="/team" className={({ isActive }) => (isActive ? "active" : undefined)}>
                  Team
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : undefined)}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          {isMobile && (
            <button
              ref={btnRef}
              className="hamburger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={toggle}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {open ? (
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <path d="M3 6h18M3 12h18M7 18h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobile && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className={`mobile-menu ${open ? "open" : ""}`}
          aria-hidden={!open}
        >
          <nav className="nav mobile-only" aria-label="Mobile Navigation">
            <ul>
              <li>
                <NavLink 
                  to="/pricing" 
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                  onClick={closeMenu}
                >
                  Pricing
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/team" 
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                  onClick={closeMenu}
                >
                  Team
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                  onClick={closeMenu}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      )}

    </header >
  );
}

export default Header;
