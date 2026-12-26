"use client";

import { useState, useEffect } from "react";

const FIRM_EMAIL = "taxation111@gmail.com";
const FIRM_PHONE = "+91 93159 27173";
const FIRM_WHATSAPP = "919315927173";

const SERVICES = [
  {
    id: "audit",
    category: "audit",
    tag: "Assurance",
    tagColor: "#b45309",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
      </svg>
    ),
    title: "Audit & Assurance",
    formValue: "Audit & Assurance",
    description:
      "Statutory audit, tax audit (3CA/3CB-3CD), GST audit, internal audit, stock/bank audits, and UDIN-certified reports.",
    services: [
      "Statutory Audit",
      "Tax Audit (3CA/3CB-3CD)",
      "GST Audit",
      "Internal Audit",
      "Stock & Bank Audits",
      "Certifications & UDIN",
    ],
  },
  {
    id: "direct-tax",
    category: "tax",
    tag: "Direct Tax",
    tagColor: "#0f766e",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    title: "Direct Tax",
    formValue: "Direct Tax (ITR)",
    description:
      "Complete income tax services including ITR filing, advance tax planning, assessment representation, notices, TDS/TCS returns, and transfer pricing.",
    services: [
      "ITR Filing",
      "Advance Tax Planning",
      "Assessment Representation",
      "Notices & Appeals",
      "TDS/TCS Returns",
      "Transfer Pricing",
    ],
  },
  {
    id: "indirect-tax",
    category: "tax",
    tag: "GST",
    tagColor: "#0f766e",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    ),
    title: "Indirect Tax (GST)",
    formValue: "Indirect Tax (GST)",
    description:
      "End-to-end GST services from registration to refunds, monthly reconciliations, GST notices, and annual return filing.",
    services: [
      "GST Registration",
      "Return Filing (GSTR 1/3B)",
      "GST Refunds",
      "GST Notices",
      "Annual Return (GSTR-9)",
      "E-way Bill Compliance",
    ],
  },
  {
    id: "accounting",
    category: "accounting",
    tag: "Recurring",
    tagColor: "#0369a1",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    ),
    title: "Accounting & Bookkeeping",
    formValue: "Accounting & Bookkeeping",
    description:
      "Monthly accounting, payroll processing, MIS reporting, and Virtual CFO services for steady financial visibility.",
    services: [
      "Monthly Accounting",
      "Payroll Processing",
      "MIS Reports",
      "Virtual CFO",
      "Tally / Zoho Books",
      "Financial Statements",
    ],
  },
  {
    id: "company-law",
    category: "audit",
    tag: "MCA / ROC",
    tagColor: "#b45309",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
    ),
    title: "Company Law / ROC",
    formValue: "Company Law / ROC",
    description:
      "Company incorporation, annual ROC filings, and ongoing regulatory compliance for private and public companies.",
    services: [
      "Company Incorporation",
      "Annual ROC Filings",
      "MCA Compliance",
      "DIN & DSC",
      "Change in Directors",
      "Share Transfer",
    ],
  },
  {
    id: "advisory",
    category: "accounting",
    tag: "Advisory",
    tagColor: "#7c3aed",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ),
    title: "Advisory & Consulting",
    formValue: "Advisory & Consulting",
    description:
      "Business setup advisory, FEMA compliance, project reports, valuations, due diligence, and startup advisory.",
    services: [
      "Business Setup",
      "FEMA / RBI Compliance",
      "Project Reports",
      "Business Valuation",
      "Due Diligence",
      "Startup Advisory",
    ],
  },
];

const SERVICE_MATRIX = [
  {
    area: "Audit & Assurance",
    services: "Statutory audit, tax audit (3CA/3CB-3CD), GST audit, internal audit, stock/bank audits, certifications",
    idealFor: "Companies, LLPs & Audited Businesses",
  },
  {
    area: "Direct Tax",
    services: "ITR filing, advance tax, assessments, notices, TDS/TCS returns, transfer pricing",
    idealFor: "Salaried Individuals, Professionals & Corporates",
  },
  {
    area: "Indirect Tax (GST)",
    services: "GST registration, return filing, refunds, notices, annual return (GSTR-9)",
    idealFor: "Traders, Manufacturers & Service Providers",
  },
  {
    area: "Accounting & Bookkeeping",
    services: "Monthly accounting, payroll, MIS reports, Virtual CFO services",
    idealFor: "MSMEs, Startups & Growing Teams",
  },
  {
    area: "Company Law / ROC",
    services: "Incorporation, annual filings, MCA compliance, DIN & DSC management",
    idealFor: "Pvt Ltd, OPC & LLPs",
  },
  {
    area: "Advisory & Consulting",
    services: "Business setup, FEMA, project reports, valuation, due diligence, startup advisory",
    idealFor: "Founders, Investors & Expanding Enterprises",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Free Consultation",
    description: "Schedule a 30-minute consultation to discuss your requirements, compliance status, and tax goals.",
  },
  {
    number: "02",
    title: "Proposal & Scope",
    description: "Receive a written engagement letter detailing exact scope, timelines, and transparent fees.",
  },
  {
    number: "03",
    title: "Document Checklist",
    description: "Share records securely with a clear checklist and dedicated point of contact at every step.",
  },
  {
    number: "04",
    title: "Execution & Filing",
    description: "Thorough preparation, multi-level review, and timely statutory filing with zero last-minute rush.",
  },
  {
    number: "05",
    title: "Review & Support",
    description: "Deliverables walkthrough, acknowledgement handover, and ongoing compliance reminders.",
  },
];

const PRICING_PLANS = [
  {
    name: "ITR Filing",
    price: "₹999+",
    period: "per return",
    tag: "Individual",
    featured: false,
    formService: "Direct Tax (ITR)",
    features: [
      "Salaried & capital gains ITR",
      "AIS / 26AS reconciliation",
      "Tax-saving regime comparison",
      "E-verification & acknowledgement",
    ],
  },
  {
    name: "GST Returns",
    price: "₹1,499+",
    period: "per month",
    tag: "Most Popular",
    featured: true,
    formService: "Indirect Tax (GST)",
    features: [
      "GSTR-1 & GSTR-3B filing",
      "GSTR-2B ITC reconciliation",
      "E-way bill & HSN guidance",
      "Monthly compliance calendar",
    ],
  },
  {
    name: "Bookkeeping",
    price: "₹3,999+",
    period: "per month",
    tag: "Business",
    featured: false,
    formService: "Accounting & Bookkeeping",
    features: [
      "Tally / Zoho Books maintenance",
      "Bank & ledger reconciliation",
      "Monthly P&L and MIS report",
      "TDS computation & follow-up",
    ],
  },
  {
    name: "Virtual CFO",
    price: "Custom",
    period: "monthly retainer",
    tag: "Enterprise",
    featured: false,
    formService: "Advisory & Consulting",
    features: [
      "Dedicated CA advisory partner",
      "Cash-flow & budget planning",
      "Investor & board MIS decks",
      "Audit & ROC supervision",
    ],
  },
];

const STATS = [
  { value: "100+", label: "Clients Served" },
  { value: "₹50Cr+", label: "Tax Managed" },
  { value: "3+ Yrs", label: "Practice Experience" },
  { value: "100%", label: "On-Time Filing" },
];

const FAQS = [
  {
    q: "What types of clients do you primarily work with?",
    a: "We serve salaried individuals, professionals, MSMEs, startups, and growing companies across India. Whether you need straightforward ITR filing or end-to-end audit and advisory support, we tailor our engagement to your scale.",
  },
  {
    q: "How do you handle GST registration and return filing?",
    a: "We manage the complete GST lifecycle — new registration, monthly or quarterly GSTR-1 and GSTR-3B filing, GSTR-2B input tax credit reconciliation, annual GSTR-9 returns, refunds, and notice replies.",
  },
  {
    q: "What is included in the Virtual CFO service?",
    a: "Our Virtual CFO service covers monthly MIS reporting, cash flow management, budgeting, tax planning, investor reporting, and strategic financial advisory — without the overhead of a full-time CFO.",
  },
  {
    q: "Do you handle income tax notices and assessments?",
    a: "Yes. We represent clients for scrutiny assessments, defective return notices, demand reconciliations, and appellate proceedings with clear documentation and timely responses.",
  },
  {
    q: "What are your fees for tax filing services?",
    a: "Fees depend on return complexity. Basic ITR filing for salaried individuals starts at ₹999. Business returns, tax audits, and advisory engagements are quoted upfront in writing before work begins.",
  },
  {
    q: "How do you ensure data security and confidentiality?",
    a: "All client financial records are handled under strict ICAI Code of Ethics confidentiality standards with controlled access and secure document workflows.",
  },
];

function FAQItem({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-question" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{faq.q}</span>
        <svg
          className="faq-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      {open && (
        <div className="faq-answer">
          <p>{faq.a}</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [serviceFilter, setServiceFilter] = useState<"all" | "tax" | "audit" | "accounting">("all");
  const [serviceView, setServiceView] = useState<"cards" | "table">("cards");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredServices =
    serviceFilter === "all"
      ? SERVICES
      : SERVICES.filter((svc) => svc.category === serviceFilter);

  const selectServiceAndScroll = (serviceName: string) => {
    setContactForm((prev) => ({ ...prev, service: serviceName }));
    setFormSubmitted(false);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const mailtoInquiryHref = `mailto:${FIRM_EMAIL}?subject=${encodeURIComponent(
    `CA Consultation Inquiry${contactForm.service ? ` - ${contactForm.service}` : ""}`
  )}&body=${encodeURIComponent(
    `Name: ${contactForm.name}\nPhone: ${contactForm.phone}\nEmail: ${contactForm.email}\nService: ${contactForm.service || "General Consultation"}\n\nMessage:\n${contactForm.message}`
  )}`;

  return (
    <>
      {/* HEADER */}
      <header className={`ca-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="ca-nav-container">
          <a href="#home" className="ca-logo">
            <div className="ca-logo-badge">CA</div>
            <div>
              <span className="ca-logo-text">Taxation &amp; Associates</span>
              <span className="ca-logo-sub">Chartered Accountants</span>
            </div>
          </a>

          <nav>
            <ul className={`ca-nav-links ${isMenuOpen ? "open" : ""}`}>
              <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
              <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a></li>
              <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
              <li><a href="#process" onClick={() => setIsMenuOpen(false)}>Process</a></li>
              <li><a href="#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a></li>
              <li><a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQ</a></li>
              <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            </ul>
          </nav>

          <div className="ca-nav-cta">
            <a href="#contact" className="ca-btn-primary">Free Consultation</a>
            <button
              className="ca-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="ca-hero">
        <div className="ca-hero-bg" style={{ backgroundImage: "url('/ca_hero_bg.png')" }}></div>
        <div className="ca-hero-overlay"></div>
        <div className="ca-container">
          <div className="ca-hero-grid">
            <div className="ca-hero-content">
              <div className="ca-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                ICAI Certified Chartered Accountants
              </div>
              <h1>
                Precision Tax, Audit &amp;{" "}
                <span className="ca-hero-accent">Advisory</span> for Growing Businesses
              </h1>
              <p className="ca-hero-desc">
                End-to-end Income Tax, GST, Statutory Audit, ROC Compliance, and Virtual CFO services — delivered with written scope, predictable fees, and zero missed deadlines.
              </p>
              <div className="ca-hero-ctas">
                <a href="#contact" className="ca-btn-primary ca-btn-lg">
                  Book Free Consultation
                </a>
                <a href="#services" className="ca-btn-outline-light ca-btn-lg">
                  Explore Services
                </a>
              </div>
              <div className="ca-hero-stats">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <span className="ca-hero-stat-val">{s.value}</span>
                    <span className="ca-hero-stat-lbl">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Executive Practice Desk Card */}
            <div className="ca-hero-panel">
              <div className="ca-panel-header">
                <h3>Popular Compliance Plans</h3>
                <span className="ca-panel-pill">Accepting Clients</span>
              </div>
              <div className="ca-panel-list">
                {[
                  { title: "Income Tax Return (ITR)", sub: "Salaried, Capital Gains & Business", price: "₹999+", svc: "Direct Tax (ITR)" },
                  { title: "Monthly GST Compliance", sub: "GSTR-1, GSTR-3B & ITC Match", price: "₹1,499/mo", svc: "Indirect Tax (GST)" },
                  { title: "Accounting & MIS", sub: "Tally / Zoho Books & Payroll", price: "₹3,999/mo", svc: "Accounting & Bookkeeping" },
                  { title: "Audit & ROC Filings", sub: "Tax Audit, Statutory & MCA", price: "Custom", svc: "Audit & Assurance" },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className="ca-panel-item"
                    onClick={() => selectServiceAndScroll(item.svc)}
                    style={{ width: "100%", textAlign: "left", cursor: "pointer" }}
                  >
                    <div>
                      <span className="ca-panel-item-title">{item.title}</span>
                      <span className="ca-panel-item-sub">{item.sub}</span>
                    </div>
                    <span className="ca-panel-price">{item.price} →</span>
                  </button>
                ))}
              </div>
              <div className="ca-panel-footer">
                <span>Direct Desk: {FIRM_PHONE}</span>
                <a href={`mailto:${FIRM_EMAIL}`}>{FIRM_EMAIL}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="ca-trust-strip">
        <div className="ca-container">
          <div className="ca-trust-grid">
            <div className="ca-trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <span>ICAI Registered Firm</span>
            </div>
            <div className="ca-trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>3+ Years Practice Experience</span>
            </div>
            <div className="ca-trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>100% On-Time Compliance</span>
            </div>
            <div className="ca-trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <span>100+ Satisfied Clients</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="ca-services-section">
        <div className="ca-container">
          <div className="ca-section-header">
            <div className="ca-section-tag">Core Practice Areas</div>
            <h2>Comprehensive CA Services</h2>
            <p>
              From routine tax filings to statutory audits and strategic advisory — structured solutions for individuals, startups, and MSMEs.
            </p>
          </div>

          <div className="ca-services-toolbar">
            <div className="ca-filter-tabs" role="tablist" aria-label="Filter Services">
              {[
                { key: "all", label: "All Services" },
                { key: "tax", label: "Direct & Indirect Tax" },
                { key: "audit", label: "Audit & ROC" },
                { key: "accounting", label: "Accounting & Advisory" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`ca-filter-tab ${serviceFilter === tab.key ? "active" : ""}`}
                  onClick={() => setServiceFilter(tab.key as "all" | "tax" | "audit" | "accounting")}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="ca-view-toggle">
              <button
                type="button"
                className={`ca-view-btn ${serviceView === "cards" ? "active" : ""}`}
                onClick={() => setServiceView("cards")}
              >
                Cards
              </button>
              <button
                type="button"
                className={`ca-view-btn ${serviceView === "table" ? "active" : ""}`}
                onClick={() => setServiceView("table")}
              >
                Service Matrix
              </button>
            </div>
          </div>

          {serviceView === "cards" ? (
            <div className="ca-services-grid">
              {filteredServices.map((svc) => (
                <div key={svc.id} className="ca-service-card">
                  <div className="ca-svc-top">
                    <div className="ca-svc-icon">{svc.icon}</div>
                    <span
                      className="ca-svc-tag"
                      style={{
                        color: svc.tagColor,
                        borderColor: `${svc.tagColor}33`,
                        background: `${svc.tagColor}12`,
                      }}
                    >
                      {svc.tag}
                    </span>
                  </div>
                  <h3>{svc.title}</h3>
                  <p className="ca-svc-desc">{svc.description}</p>
                  <ul className="ca-svc-list">
                    {svc.services.map((s) => (
                      <li key={s}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {s}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="ca-svc-cta"
                    onClick={() => selectServiceAndScroll(svc.formValue)}
                  >
                    Get a Quote →
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="ca-services-table-wrapper">
              <table className="ca-services-table">
                <thead>
                  <tr>
                    <th>Service Area</th>
                    <th>Typical Services</th>
                    <th>Ideal For</th>
                  </tr>
                </thead>
                <tbody>
                  {SERVICE_MATRIX.map((row) => (
                    <tr key={row.area}>
                      <td className="ca-table-area">{row.area}</td>
                      <td>{row.services}</td>
                      <td>{row.idealFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="ca-tip-banner">
            <div className="ca-tip-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <p>
              <strong>Retainer Advantage:</strong> Combine recurring monthly compliance (bookkeeping, GST, TDS) with annual statutory work (ITR &amp; tax audits) under one dedicated CA team for seamless year-round peace of mind.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="ca-about-section">
        <div className="ca-container">
          <div className="ca-about-grid">
            <div className="ca-about-content">
              <div className="ca-section-tag">About the Firm</div>
              <h2>Taxation &amp; Associates — Built on Accuracy &amp; Accountability</h2>
              <p>
                Taxation &amp; Associates is a professionally managed Chartered Accountancy firm focused on delivering reliable, timely, and practical financial compliance and advisory services.
              </p>
              <p>
                Our practice brings together direct and indirect taxation, audit, company law, and business advisory under one roof — giving founders and families a single trusted partner.
              </p>
              <div className="ca-about-values">
                {[
                  {
                    title: "Accuracy First",
                    desc: "Multi-stage verification on every return and audit report.",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    ),
                  },
                  {
                    title: "Strict Confidentiality",
                    desc: "Your financial records remain private and protected.",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                    ),
                  },
                  {
                    title: "Deadline Driven",
                    desc: "Proactive reminders so you never face late fees.",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                    ),
                  },
                  {
                    title: "Clear Guidance",
                    desc: "Plain-language explanations with zero hidden charges.",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                    ),
                  },
                ].map((v) => (
                  <div key={v.title} className="ca-value-item">
                    <div className="ca-value-icon">{v.icon}</div>
                    <div>
                      <h4>{v.title}</h4>
                      <p>{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ca-about-card-stack">
              <div className="ca-about-stat-card">
                <div className="ca-about-stat-val">100+</div>
                <div className="ca-about-stat-lbl">Active Clients</div>
              </div>
              <div className="ca-about-stat-card accent">
                <div className="ca-about-stat-val">₹50Cr+</div>
                <div className="ca-about-stat-lbl">Tax &amp; Compliance Managed</div>
              </div>
              <div className="ca-about-stat-card accent">
                <div className="ca-about-stat-val">3+ Yrs</div>
                <div className="ca-about-stat-lbl">Practice Excellence</div>
              </div>
              <div className="ca-about-stat-card">
                <div className="ca-about-stat-val">6</div>
                <div className="ca-about-stat-lbl">Core Service Areas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT PROCESS */}
      <section id="process" className="ca-process-section">
        <div className="ca-container">
          <div className="ca-section-header">
            <div className="ca-section-tag">How We Work</div>
            <h2>Our Engagement Process</h2>
            <p>A structured, transparent 5-step workflow from your initial call to final filing.</p>
          </div>
          <div className="ca-process-steps">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="ca-process-step">
                <div className="ca-step-number">{step.number}</div>
                <div className="ca-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="ca-pricing-section">
        <div className="ca-container">
          <div className="ca-section-header">
            <div className="ca-section-tag">Transparent Pricing</div>
            <h2>Simple, Honest Fee Structure</h2>
            <p>Every engagement starts with a written proposal detailing exact scope and fees — no surprises.</p>
          </div>

          <div className="ca-pricing-grid">
            {PRICING_PLANS.map((pkg) => (
              <div key={pkg.name} className={`ca-price-card ${pkg.featured ? "featured" : ""}`}>
                <span className="ca-price-tag">{pkg.tag}</span>
                <div className="ca-price-name">{pkg.name}</div>
                <div className="ca-price-amount">{pkg.price}</div>
                <div className="ca-price-period">{pkg.period}</div>
                <ul className="ca-price-features">
                  {pkg.features.map((feat) => (
                    <li key={feat}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="ca-price-btn"
                  onClick={() => selectServiceAndScroll(pkg.formService)}
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
          <p className="ca-pricing-note">* Indicative starting fees. Final quotation depends on transaction volume and scope.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="ca-faq-section">
        <div className="ca-container">
          <div className="ca-section-header">
            <div className="ca-section-tag">Common Questions</div>
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know before engaging with our firm.</p>
          </div>
          <div className="ca-faq-grid">
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="ca-contact-section">
        <div className="ca-container">
          <div className="ca-section-header">
            <div className="ca-section-tag">Get In Touch</div>
            <h2>Start Your Free Consultation</h2>
            <p>Reach out today. Our team responds within 24 hours on all working days.</p>
          </div>
          <div className="ca-contact-grid">
            <div className="ca-contact-info-card">
              <div>
                <h3>Contact Details</h3>
                <div className="ca-contact-items">
                  <div className="ca-contact-item">
                    <div className="ca-contact-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    </div>
                    <div>
                      <h4>Phone / WhatsApp</h4>
                      <a href={`tel:${FIRM_PHONE.replace(/\s+/g, "")}`}>{FIRM_PHONE}</a>
                    </div>
                  </div>
                  <div className="ca-contact-item">
                    <div className="ca-contact-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                    </div>
                    <div>
                      <h4>Email</h4>
                      <a href={`mailto:${FIRM_EMAIL}`}>{FIRM_EMAIL}</a>
                    </div>
                  </div>
                  <div className="ca-contact-item">
                    <div className="ca-contact-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                    </div>
                    <div>
                      <h4>Working Hours</h4>
                      <p>Mon–Sat: 9:00 AM – 7:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="ca-social-btns">
                  <a
                    href={`https://wa.me/${FIRM_WHATSAPP}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ca-social-btn whatsapp"
                  >
                    WhatsApp Us
                  </a>
                  <a href={`mailto:${FIRM_EMAIL}`} className="ca-social-btn email">
                    Send Email
                  </a>
                </div>
                <div className="ca-contact-callout">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  <p>First 30-minute consultation is always <strong>free</strong>. No obligation.</p>
                </div>
              </div>
            </div>

            <div className="ca-contact-form-card">
              <h3>Send an Inquiry</h3>
              {formSubmitted ? (
                <div className="ca-form-success">
                  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <h4>Inquiry Ready</h4>
                  <p>
                    Thank you, {contactForm.name || "there"}. Click below to send your details directly to{" "}
                    <strong>{FIRM_EMAIL}</strong> or message us on WhatsApp.
                  </p>
                  <div className="ca-form-success-actions">
                    <a href={mailtoInquiryHref} className="ca-btn-primary">
                      Open in Email ({FIRM_EMAIL})
                    </a>
                    <button
                      type="button"
                      className="ca-filter-tab"
                      onClick={() => setFormSubmitted(false)}
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form className="ca-form" onSubmit={handleFormSubmit}>
                  <div className="ca-form-row">
                    <div className="ca-form-group">
                      <label htmlFor="cf-name">Full Name *</label>
                      <input
                        type="text"
                        id="cf-name"
                        required
                        placeholder="Your full name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </div>
                    <div className="ca-form-group">
                      <label htmlFor="cf-phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="cf-phone"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="ca-form-group">
                    <label htmlFor="cf-email">Email Address</label>
                    <input
                      type="email"
                      id="cf-email"
                      placeholder="your@email.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>
                  <div className="ca-form-group">
                    <label htmlFor="cf-service">Service Required</label>
                    <select
                      id="cf-service"
                      value={contactForm.service}
                      onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                    >
                      <option value="">Select a service...</option>
                      <option value="Audit & Assurance">Audit &amp; Assurance</option>
                      <option value="Direct Tax (ITR)">Direct Tax (ITR)</option>
                      <option value="Indirect Tax (GST)">Indirect Tax (GST)</option>
                      <option value="Accounting & Bookkeeping">Accounting &amp; Bookkeeping</option>
                      <option value="Company Law / ROC">Company Law / ROC</option>
                      <option value="Advisory & Consulting">Advisory &amp; Consulting</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="ca-form-group">
                    <label htmlFor="cf-message">Your Message</label>
                    <textarea
                      id="cf-message"
                      rows={4}
                      placeholder="Briefly describe your requirement..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    ></textarea>
                  </div>
                  <button type="submit" className="ca-btn-primary ca-btn-submit">
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ca-footer">
        <div className="ca-container ca-footer-top">
          <div className="ca-footer-brand">
            <div className="ca-logo">
              <div className="ca-logo-badge">CA</div>
              <div>
                <span className="ca-logo-text">Taxation &amp; Associates</span>
                <span className="ca-logo-sub">Chartered Accountants</span>
              </div>
            </div>
            <p>
              Your trusted Chartered Accountancy firm for taxation, audit, GST, and business compliance. Accuracy, integrity, and client-first service.
            </p>
          </div>
          <div className="ca-footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Audit &amp; Assurance</a></li>
              <li><a href="#services">Direct Tax</a></li>
              <li><a href="#services">GST Services</a></li>
              <li><a href="#services">Accounting &amp; MIS</a></li>
              <li><a href="#services">Company Law</a></li>
              <li><a href="#services">Advisory</a></li>
            </ul>
          </div>
          <div className="ca-footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="ca-footer-contact">
            <h4>Reach Us</h4>
            <p>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <a href={`tel:${FIRM_PHONE.replace(/\s+/g, "")}`}>{FIRM_PHONE}</a>
            </p>
            <p>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <a href={`mailto:${FIRM_EMAIL}`}>{FIRM_EMAIL}</a>
            </p>
            <p>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              Mon–Sat: 9AM – 7PM
            </p>
          </div>
        </div>
        <div className="ca-footer-bottom">
          <div className="ca-container">
            <p>&copy; {new Date().getFullYear()} Taxation &amp; Associates, Chartered Accountants. All rights reserved.</p>
            <p>Designed for financial excellence &amp; client trust.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a
        href={`https://wa.me/${FIRM_WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className="ca-whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 32 32" fill="currentColor">
          <path d="M19.11 17.23c-.29-.14-1.69-.83-1.95-.92-.26-.1-.45-.14-.64.14-.19.29-.73.92-.9 1.11-.16.19-.33.22-.62.08-.29-.14-1.22-.45-2.33-1.43-.86-.76-1.44-1.69-1.61-1.98-.17-.29-.02-.45.12-.59.13-.13.29-.33.43-.49.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-.99 2.44 0 1.44 1.04 2.82 1.18 3.01.14.19 2.04 3.12 4.95 4.37.69.3 1.23.48 1.65.61.69.22 1.31.19 1.81.12.55-.08 1.69-.69 1.93-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33z" />
          <path d="M16.03 3C8.85 3 3 8.79 3 15.94c0 2.53.74 4.98 2.14 7.08L3.75 29l6.14-1.61a13.07 13.07 0 0 0 6.14 1.55H16c7.18 0 13.03-5.79 13.03-12.94C29.03 8.79 23.18 3 16.03 3zm0 23.56c-1.94 0-3.84-.52-5.5-1.5l-.39-.23-3.64.95.97-3.55-.25-.41a10.48 10.48 0 0 1-1.61-5.57c0-5.79 4.71-10.5 10.5-10.5s10.5 4.71 10.5 10.5-4.71 10.31-10.58 10.31z" />
        </svg>
      </a>

      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AccountingService",
                "@id": "https://taxation-associates.in/#organization",
                name: "Taxation & Associates, Chartered Accountants",
                description:
                  "ICAI-registered CA firm offering audit, taxation, GST, bookkeeping, company law, and advisory services to individuals and businesses.",
                telephone: FIRM_PHONE,
                email: FIRM_EMAIL,
                priceRange: "₹999 - Custom",
              },
              {
                "@type": "FAQPage",
                mainEntity: FAQS.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />
    </>
  );
}
