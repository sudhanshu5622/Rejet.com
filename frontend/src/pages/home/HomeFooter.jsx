
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Globe,
  ShieldCheck,
  Wrench,
  Cpu,
  CircuitBoard,
  Heart,
  ExternalLink
} from "lucide-react";


import "./Footer-Nav.css";
import logoImg from "../../assets/123.jpeg";
const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "R&D Process", href: "#rd-process" },
  { label: "Features", href: "#features" },
  { label: "Equipment", href: "#products" },
  { label: "Contact", href: "#contact" }
];

export default function HomeFooter() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleNavigation = (event, href) => {
    event.preventDefault();

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  return (
    <footer className="rj-footer">

      {/* BACKGROUND EFFECT */}

      <div className="rj-footer__glow" />
      <div className="rj-footer__grid" />


      {/* MAIN FOOTER */}

      <div className="rj-footer__main">

        {/* COMPANY BRAND */}

        <div className="rj-footer__brand">

          <Link to="/" className="rj-footer__logo">
            <img src={logoImg} alt="ReJET logo" />
          </Link>

          <h3>
            Engineering
            <span> Things Rightly.</span>
          </h3>

          <p>
            A smarter approach to industrial printing,
            technical service and repair management.
            Bringing technology, precision and reliability
            together.
          </p>

          <div className="rj-footer__brand-tag">
            <span className="rj-footer__brand-dot" />
            SERVING THINGS RIGHTLY...
          </div>

        </div>


        {/* QUICK LINKS */}

        <div className="rj-footer__column">

          <div className="rj-footer__heading">
            <CircuitBoard size={19} />
            <h4>Explore</h4>
          </div>

          <ul>
            {QUICK_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(event) =>
                    handleNavigation(event, item.href)
                  }
                >
                  <ArrowUpRight size={14} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

        </div>


        {/* PORTALS */}

        <div className="rj-footer__column">

          <div className="rj-footer__heading">
            <ShieldCheck size={19} />
            <h4>Workspaces</h4>
          </div>

          <ul>

            <li>
              <Link to="/login?as=admin">
                <ShieldCheck size={14} />
                Admin Portal
              </Link>
            </li>

            <li>
              <Link to="/login?as=employee">
                <Wrench size={14} />
                Employee Portal
              </Link>
            </li>

            <li>
              <a
                href="#rd-process"
                onClick={(event) =>
                  handleNavigation(event, "#rd-process")
                }
              >
                <Cpu size={14} />
                Repair Workflow
              </a>
            </li>

          </ul>

        </div>


        {/* CONTACT */}

        <div className="rj-footer__column rj-footer__contact">

          <div className="rj-footer__heading">
            <MapPin size={19} />
            <h4>Our Location</h4>
          </div>

          <p>
            Plot No. 36, Sr. No. 277/1,
            Opp. Kaneriya Oil Mill,
            Rani Industrial Area,
            Shapar (Veraval),
            District Rajkot, Gujarat, India.
          </p>

          <a
            href="https://www.rejettech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rj-footer__website"
          >
            <Globe size={16} />
            www.rejettech.com
            <ExternalLink size={13} />
          </a>

        </div>

      </div>


      {/* FOOTER BOTTOM */}

      <div className="rj-footer__bottom">

        <div className="rj-footer__copyright">
          <span>
            © {new Date().getFullYear()} ReJET.
            All Rights Reserved.
          </span>
        </div>

        <div className="rj-footer__made">
          Designed for precision
          <Heart size={14} fill="currentColor" />
          Built for progress.
        </div>

        <button
          type="button"
          className="rj-footer__top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp size={17} />
        </button>

      </div>

    </footer>
  );
}
