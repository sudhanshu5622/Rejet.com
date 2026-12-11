
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  PackageCheck, Search, Stethoscope, Wrench,
  FlaskConical, Truck, ClipboardCheck, Fingerprint,
  History, ShieldCheck, Radio, FileBarChart,
  ShieldAlert, ArrowRight, Activity, Cpu,
  CircuitBoard, ScanLine, Zap, ChevronDown,
  CheckCircle2, Settings, Layers3
} from "lucide-react";

import HomeNavbar from "./HomeNavbar";
import HomeFooter from "./HomeFooter";

import heroImg from "../../assets/hero-printers.jpeg";
import cabinetImg from "../../assets/printer-cabinet.jpeg";
import handyImg from "../../assets/printer-handy.jpeg";
import kitImg from "../../assets/service-kit.jpeg"; 
import brandDark from "../../assets/brand-dark.jpeg";

// Save your uploaded logo as:
// src/assets/rejet-logo.webp
import logoImg from "../../assets/123.jpeg";


import "./Home.css";


const STEPS = [
  {
    icon: PackageCheck,
    number: "01",
    title: "Inward Received",
    text: "Every component is registered against its repairing slip and receives a unique tracking ID.",
    tag: "STORE"
  },
  {
    icon: Search,
    number: "02",
    title: "Initial Inspection",
    text: "The R&D team inspects the incoming component and records its physical condition.",
    tag: "INSPECTION"
  },
  {
    icon: Stethoscope,
    number: "03",
    title: "Fault Diagnosis",
    text: "Engineers identify the actual fault and compare it with the issue reported by the customer.",
    tag: "DIAGNOSIS"
  },
  {
    icon: Wrench,
    number: "04",
    title: "Repair & Restoration",
    text: "Repair activities, replaced components and technical observations are documented.",
    tag: "R&D"
  },
  {
    icon: FlaskConical,
    number: "05",
    title: "Quality Testing",
    text: "Each repaired component goes through testing before receiving repair approval.",
    tag: "QUALITY"
  },
  {
    icon: ClipboardCheck,
    number: "06",
    title: "Outward Approval",
    text: "Admin verifies the repair details and approves the component for dispatch.",
    tag: "APPROVAL"
  },
  {
    icon: Truck,
    number: "07",
    title: "Dispatch Completed",
    text: "The component is dispatched and its complete repair history remains searchable.",
    tag: "DISPATCH"
  }
];


const FEATURES = [
  {
    icon: Fingerprint,
    title: "Unique Tracking ID",
    text: "Track every individual component independently, even when multiple components arrive under one slip."
  },
  {
    icon: History,
    title: "Permanent Repair History",
    text: "Maintain a complete record of inspections, repairs, replaced parts and testing."
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    text: "Dedicated admin and employee panels with secure permission management."
  },
  {
    icon: Radio,
    title: "Live Status Updates",
    text: "See repair progress and employee updates without repeatedly refreshing the page."
  },
  {
    icon: Search,
    title: "Advanced Search",
    text: "Search using slip number, part number, party, printer model or reported fault."
  },
  {
    icon: FileBarChart,
    title: "Smart Reports",
    text: "Generate pending, repaired, non-repairable and employee-wise reports."
  }
];


const PRODUCTS = [
  {
    img: cabinetImg,
    number: "01",
    title: "Industrial Inkjet Printers",
    category: "INDUSTRIAL PRINTING",
    text: "Advanced industrial coding and marking printers designed for reliable production-line operations."
  },
  {
    img: handyImg,
    number: "02",
    title: "Handheld Inkjet Printers",
    category: "PORTABLE TECHNOLOGY",
    text: "Portable printing solutions with touchscreen interfaces for flexible industrial marking."
  },
  {
    img: kitImg,
    number: "03",
    title: "Service Kits & Accessories",
    category: "TECHNICAL SUPPORT",
    text: "Professional service equipment, cables, accessories and replacement components."
  }
];


const STATS = [
  { number: "01", label: "Unique component tracking" },
  { number: "07", label: "Structured repair stages" },
  { number: "24/7", label: "Accessible repair records" },
  { number: "360°", label: "Complete repair visibility" }
];


export default function Home() {

  const pageRef = useRef(null);

  useEffect(() => {

    const elements = pageRef.current?.querySelectorAll("[data-reveal]");

    if (!elements) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach((element) => observer.observe(element));

    // Scroll progress and parallax
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;

        const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

        pageRef.current?.style.setProperty(
          "--scroll-progress",
          progress.toFixed(3)
        );

        pageRef.current?.style.setProperty(
          "--scroll-y",
          `${scrollY}px`
        );

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);


  const handleTilt = (event) => {

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    card.style.setProperty("--rotate-x", `${rotateX}deg`);
    card.style.setProperty("--rotate-y", `${rotateY}deg`);

  };


  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };


  return (

    <div className="rj-home" ref={pageRef}>

      <div className="rj-scroll-progress" />

      <HomeNavbar />

      <main>

        {/* HERO SECTION */}

        <section id="home" className="rj-hero-3d">

          <div className="rj-hero-bg">
            <div className="rj-orb rj-orb--one" />
            <div className="rj-orb rj-orb--two" />
            <div className="rj-grid-pattern" />
          </div>

          <div className="rj-hero-container">

            <div className="rj-hero-content" data-reveal>

              <div className="rj-eyebrow">
                <span className="rj-live-dot" />
                REJET R&D MANAGEMENT SYSTEM
              </div>

              <h1>
                Engineering
                <span> Precision.</span>
                <br />
                Tracking
                <span className="rj-outline-text"> Progress.</span>
              </h1>

              <p className="rj-hero-description">
                One intelligent platform to manage every repair,
                every component and every technical operation.
                From inward registration to final dispatch,
                everything stays connected.
              </p>

              <div className="rj-hero-buttons">

                <Link
                  to="/login?as=admin"
                  className="rj-btn-3d rj-btn-primary"
                >
                  Admin Portal
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/login?as=employee"
                  className="rj-btn-3d rj-btn-secondary"
                >
                  Employee Portal
                  <ArrowRight size={18} />
                </Link>

              </div>

              <div className="rj-hero-trust">
                <ShieldCheck size={17} />
                <span>Structured workflow. Complete traceability.</span>
              </div>

            </div>


            <div className="rj-hero-visual" data-reveal>

              <div className="rj-hero-image-frame">

                <div className="rj-image-glow" />

                <img
                  src={heroImg}
                  alt="ReJET industrial inkjet printing systems"
                  className="rj-main-printer"
                />

                <div className="rj-floating-card rj-floating-card--top">
                  <div className="rj-floating-icon">
                    <Activity size={19} />
                  </div>
                  <div>
                    <strong>R&D Monitoring</strong>
                    <span>Repair workflow system</span>
                  </div>
                  <span className="rj-live-dot" />
                </div>

                <div className="rj-floating-card rj-floating-card--bottom">
                  <CheckCircle2 size={23} />
                  <div>
                    <strong>Quality Controlled</strong>
                    <span>Inspection & Testing</span>
                  </div>
                </div>

                <div className="rj-hero-ring" />

              </div>

              <div className="rj-hero-brand">
                <img src={logoImg} alt="ReJET logo" />
              </div>

            </div>

          </div>


          <div className="rj-hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <ChevronDown size={19} />
          </div>

        </section>


        {/* STATS SECTION */}

        <section className="rj-stats-section">

          <div className="rj-stats-grid">

            {STATS.map((stat, index) => (

              <div
                className="rj-stat"
                key={stat.number}
                data-reveal
                style={{ "--delay": `${index * 100}ms` }}
              >
                <strong>{stat.number}</strong>
                <span>{stat.label}</span>
              </div>

            ))}

          </div>

        </section>


        {/* PROCESS SECTION */}

        <section id="rd-process" className="rj-section-3d">

          <div className="rj-section-heading" data-reveal>

            <span className="rj-section-label">
              <CircuitBoard size={16} />
              OUR WORKFLOW
            </span>

            <h2>
              Every component.
              <br />
              <span>One intelligent journey.</span>
            </h2>

            <p>
              A transparent and structured repair process that
              connects Store, R&D, Quality and Administration.
            </p>

          </div>


          <div className="rj-timeline">

            {STEPS.map((step, index) => {

              const Icon = step.icon;

              return (

                <article
                  className="rj-timeline-card"
                  key={step.number}
                  data-reveal
                  style={{ "--delay": `${index * 90}ms` }}
                >

                  <div className="rj-timeline-number">
                    {step.number}
                  </div>

                  <div className="rj-timeline-icon">
                    <Icon size={27} />
                  </div>

                  <div className="rj-timeline-content">

                    <span className="rj-step-tag">
                      {step.tag}
                    </span>

                    <h3>{step.title}</h3>

                    <p>{step.text}</p>

                  </div>

                  <ArrowRight className="rj-timeline-arrow" size={22} />

                </article>

              );

            })}

          </div>


          <div className="rj-process-note" data-reveal>
            <ShieldAlert size={22} />
            <div>
              <strong>Nothing gets lost in the process.</strong>
              <p>
                Every component remains traceable until its outward
                dispatch is completed.
              </p>
            </div>
          </div>

        </section>


        {/* FEATURES SECTION */}

        <section id="features" className="rj-features-section">

          <div className="rj-section-heading" data-reveal>

            <span className="rj-section-label">
              <Zap size={16} />
              SYSTEM CAPABILITIES
            </span>

            <h2>
              Smarter operations.
              <br />
              <span>Better control.</span>
            </h2>

            <p>
              Designed to simplify the everyday work of
              engineers, employees and administrators.
            </p>

          </div>


          <div className="rj-feature-grid">

            {FEATURES.map((feature, index) => {

              const Icon = feature.icon;

              return (

                <article
                  className="rj-feature-card"
                  key={feature.title}
                  data-reveal
                  style={{ "--delay": `${index * 90}ms` }}
                  onMouseMove={handleTilt}
                  onMouseLeave={resetTilt}
                >

                  <div className="rj-feature-icon">
                    <Icon size={27} />
                  </div>

                  <span className="rj-feature-number">
                    0{index + 1}
                  </span>

                  <h3>{feature.title}</h3>

                  <p>{feature.text}</p>

                  <div className="rj-feature-line" />

                </article>

              );

            })}

          </div>

        </section>


        {/* SYSTEM SHOWCASE */}

        <section className="rj-showcase-section">

          <div className="rj-showcase-inner">

            <div className="rj-showcase-content" data-reveal>

              <span className="rj-section-label">
                <Layers3 size={16} />
                DIGITAL TRANSFORMATION
              </span>

              <h2>
                From paper slips
                <span> to intelligent tracking.</span>
              </h2>

              <p>
                Replace scattered paper-based repair records with
                a centralized digital workflow. Follow every
                component, review technical updates and maintain
                a searchable repair history.
              </p>

              <ul className="rj-showcase-list">
                <li>
                  <CheckCircle2 size={18} />
                  Digital inward and outward records
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  Component-wise repair history
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  Admin approval and employee workflow
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  Organized testing and fault records
                </li>
              </ul>

            </div>


            <div className="rj-dashboard-visual" data-reveal>

              <div className="rj-dashboard-window">

                <div className="rj-dashboard-top">
                  <div className="rj-dashboard-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>REJET / R&D SYSTEM</span>
                  <Radio size={17} />
                </div>

                <div className="rj-dashboard-body">

                  <div className="rj-dashboard-welcome">
                    <div>
                      <span>WORKSPACE OVERVIEW</span>
                      <h3>Repair Management</h3>
                    </div>
                    <Cpu size={29} />
                  </div>

                  <div className="rj-dashboard-metrics">

                    <div>
                      <PackageCheck size={20} />
                      <strong>Inward</strong>
                      <span>Registration</span>
                    </div>

                    <div>
                      <Wrench size={20} />
                      <strong>Repair</strong>
                      <span>Processing</span>
                    </div>

                    <div>
                      <ClipboardCheck size={20} />
                      <strong>Testing</strong>
                      <span>Verification</span>
                    </div>

                  </div>

                  <div className="rj-dashboard-progress">
                    <div className="rj-dashboard-progress-head">
                      <strong>Repair workflow</strong>
                      <span>7 stages</span>
                    </div>

                    <div className="rj-progress-track">
                      <span />
                    </div>

                    <div className="rj-dashboard-caption">
                      <Activity size={14} />
                      Structured component tracking
                    </div>
                  </div>

                </div>

              </div>

              <div className="rj-dashboard-decoration">
                <ScanLine size={38} />
              </div>

            </div>

          </div>

        </section>


        {/* PRODUCTS SECTION */}

        <section id="products" className="rj-section-3d">

          <div className="rj-section-heading" data-reveal>

            <span className="rj-section-label">
              <Settings size={16} />
              OUR EQUIPMENT
            </span>

            <h2>
              Technology we
              <span> work with.</span>
            </h2>

            <p>
              Industrial printing equipment, technical accessories
              and products handled by the ReJET R&D team.
            </p>

          </div>


          <div className="rj-products-grid">

            {PRODUCTS.map((product) => (

              <article
                className="rj-product-card"
                key={product.number}
                data-reveal
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
              >

                <div className="rj-product-image">

                  <img
                    src={product.img}
                    alt={product.title}
                    loading="lazy"
                  />

                  <span className="rj-product-number">
                    {product.number}
                  </span>

                  <span className="rj-product-view">
                    <ArrowRight size={21} />
                  </span>

                </div>

                <div className="rj-product-content">

                  <span>{product.category}</span>

                  <h3>{product.title}</h3>

                  <p>{product.text}</p>

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* BRAND SECTION */}

        <section
          className="rj-brand-section"
          style={{ "--brand-image": `url(${brandDark})` }}
        >

          <div className="rj-brand-overlay" />

          <div className="rj-brand-content" data-reveal>

            <img src={logoImg} alt="ReJET" />

            <span>ENGINEERING • TECHNOLOGY • SERVICE</span>

            <h2>
              Serving Things
              <span> Rightly...</span>
            </h2>

            <p>
              Innovation in every connection.
              Reliability in every repair.
            </p>

          </div>

        </section>


        {/* LOGIN SECTION */}

        <section id="login-options" className="rj-login-section">

          <div className="rj-section-heading" data-reveal>

            <span className="rj-section-label">
              <Fingerprint size={16} />
              SECURE ACCESS
            </span>

            <h2>
              One platform.
              <span> Two dedicated panels.</span>
            </h2>

            <p>
              Select your workspace and access the tools
              assigned to your account.
            </p>

          </div>


          <div className="rj-login-grid">

            <article className="rj-login-card" data-reveal>

              <div className="rj-login-icon">
                <ShieldCheck size={32} />
              </div>

              <span>01 / ADMINISTRATOR</span>

              <h3>Admin Portal</h3>

              <p>
                Manage employees, assign work, approve repairs,
                authorize outward dispatch and monitor reports.
              </p>

              <Link to="/login?as=admin" className="rj-btn-3d rj-btn-primary">
                Continue as Admin
                <ArrowRight size={18} />
              </Link>

            </article>


            <article
              className="rj-login-card rj-login-card--dark"
              data-reveal
            >

              <div className="rj-login-icon">
                <Wrench size={32} />
              </div>

              <span>02 / TECHNICAL TEAM</span>

              <h3>Employee Portal</h3>

              <p>
                Register components, update diagnosis, document
                repairs, enter test results and request outward.
              </p>

              <Link
                to="/login?as=employee"
                className="rj-btn-3d rj-btn-white"
              >
                Continue as Employee
                <ArrowRight size={18} />
              </Link>

            </article>

          </div>

        </section>


        {/* CONTACT */}

        <section id="contact" className="rj-contact-section">

          <div className="rj-contact-inner" data-reveal>

            <div>
              <span className="rj-section-label">
                GET IN TOUCH
              </span>

              <h2>Radhe Enterprise</h2>

              <p>
                Plot No. 36, Sr. No. 277/1,
                Opp. Kaneriya Oil Mill,
                Rani Industrial Area,
                Shapar (Veraval), District Rajkot, Gujarat.
              </p>

              <a
                href="https://www.rejettech.com"
                target="_blank"
                rel="noreferrer"
                className="rj-website-link"
              >
                www.rejettech.com
                <ArrowRight size={17} />
              </a>
            </div>

            <img src={logoImg} alt="ReJET company logo" />

          </div>

        </section>

      </main>

      <HomeFooter />

    </div>

  );

}
