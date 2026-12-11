
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";

import logoImg from "../../assets/123.jpeg";
import "./Footer-Nav.css";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "R&D Process", href: "#rd-process" },
  { label: "Features", href: "#features" },
  { label: "Equipment", href: "#products" },
  { label: "Contact", href: "#contact" }
];

export default function HomeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("rj-menu-open", menuOpen);

    return () => {
      document.body.classList.remove("rj-menu-open");
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleNavigation = (event, href) => {
    event.preventDefault();
    closeMenu();

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      window.history.replaceState(null, "", href);
    }
  };

  return (
    <>
    
      <header
        className={`rj-navbar ${
          scrolled ? "rj-navbar--scrolled" : ""
        } ${menuOpen ? "rj-navbar--open" : ""}`}
      >
        <div className="rj-navbar__inner">

          {/* BRAND */}

          <Link
            to="/"
            className="rj-navbar__brand"
            onClick={closeMenu}
            aria-label="ReJET Home"
          >
            <img
              src={logoImg}
              alt="ReJET - Serving Things Rightly"
            />

            <span className="rj-navbar__brand-text">
              <strong>ReJET</strong>
              <small>ENGINEERING TECHNOLOGY</small>
            </span>
          </Link>


          {/* DESKTOP NAVIGATION */}

          <nav
            className={`rj-navbar__links ${
              menuOpen ? "rj-navbar__links--active" : ""
            }`}
            aria-label="Main navigation"
          >

            {NAV_LINKS.map((item, index) => (
              <a
                href={item.href}
                key={item.label}
                className="rj-navbar__link"
                style={{ "--nav-delay": `${index * 70}ms` }}
                onClick={(event) =>
                  handleNavigation(event, item.href)
                }
              >
                {item.label}
              </a>
            ))}

            <div className="rj-mobile-login">
              <Link
                to="/login?as=employee"
                className="rj-mobile-employee"
                onClick={closeMenu}
              >
                Employee Login
                <ArrowUpRight size={17} />
              </Link>
            </div>

          </nav>


          {/* RIGHT ACTIONS */}

          <div className="rj-navbar__actions">

            <Link
              to="/login?as=admin"
              className="rj-navbar__login"
            >
              <ShieldCheck size={17} />
              <span>Admin Login</span>
              <ArrowUpRight size={15} />
            </Link>

            <button
              type="button"
              className="rj-navbar__menu"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={
                menuOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={menuOpen}
              aria-controls="rj-main-navigation"
            >
              {menuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>

          </div>

        </div>


        {/* DECORATIVE BOTTOM LINE */}

        <div className="rj-navbar__line" />

      </header>

      {/* MOBILE BACKDROP */}

      {menuOpen && (
        <button
          type="button"
          className="rj-mobile-backdrop"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}

    </>
  );
}
