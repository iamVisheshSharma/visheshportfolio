"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "Ooredoo Qatar — Sales Point / DMS",
    type: "Enterprise sales · Multi-device",
    description:
      "An internal sales and distribution management application used by Ooredoo teams to support day-to-day business operations across iPad, Android, PAX and SUNMI devices.",
    contribution:
      "Implemented a printer-support native module to connect the React Native application with device printing capabilities, supporting the operational needs of the sales workflow.",
    stack: ["React Native", "iOS", "Android", "Native Modules", "PAX", "SUNMI", "Printing"],
    visual: "ooredoo",
    image: "",
  },
  {
    number: "02",
    name: "Djezzy — Customer Service",
    type: "Enterprise application · Customer onboarding",
    description:
      "An internal customer-service application used by Djezzy teams, with mobile-first customer information capture to support customer onboarding.",
    contribution:
      "Implemented mobile OCR using Google-powered services to extract customer information from documents. Also designed and integrated mobile analytics, and redesigned additional application sections.",
    stack: ["React Native", "Google ML Kit Text Recognition", "OCR", "Mobile Analytics", "UI Redesign"],
    visual: "djezzy",
    image: "",
  },
  {
    number: "03",
    name: "Showshul",
    type: "Social commerce · Mobile",
    description:
      "A social-commerce experience with voucher workflows, multi-step post creation, location tagging and video experiences.",
    contribution:
      "Worked across mobile UI flows and integrations for a richer shopping and content experience.",
    stack: ["React Native", "Redux", "Firebase", "Google Places", "Amazon IVS"],
    image: "/projects/showshul.jpeg",
    visual: null,
  },
  {
    number: "04",
    name: "Irantasker",
    type: "Local services · Marketplace",
    description:
      "A community marketplace connecting people who need help with everyday tasks to people ready to provide local services.",
    contribution:
      "Built mobile marketplace experiences and integrated API-driven application state.",
    stack: ["React Native", "Redux", "RTK Query"],
    image: "/projects/marketplace.webp",
    visual: null,
  },
  {
    number: "05",
    name: "E-commerce app",
    type: "Commerce · Payments",
    description:
      "A mobile shopping experience covering product discovery, cart management, authentication and checkout.",
    contribution:
      "Worked on shopping flows and payment-related application experiences.",
    stack: ["React Native", "Firebase", "Stripe"],
    image: "/projects/ecommerce.webp",
    visual: null,
  },
  {
    number: "06",
    name: "Endoscopy community",
    type: "Professional community · Mobile",
    description:
      "A community platform for endoscopy researchers to share knowledge through image and video posts.",
    contribution:
      "Worked on content creation and feed experiences with Firebase-backed functionality.",
    stack: ["React Native", "Firebase"],
    image: "/projects/ecommerce.webp",
  },
];

const capabilities = [
  {
    icon: Smartphone,
    title: "Mobile development",
    detail: "React Native · TypeScript · React Native CLI · Expo",
  },
  {
    icon: Code2,
    title: "Application architecture",
    detail: "Redux · RTK Query · REST APIs · reusable UI",
  },
  {
    icon: Terminal,
    title: "Platform integrations",
    detail: "Android · iOS · native debugging · Firebase",
  },
  {
    icon: BriefcaseBusiness,
    title: "Product delivery",
    detail: "Payments · checkout · POS devices · responsive collaboration",
  },
];

const experienceHighlights = [
  "Built and maintained enterprise React Native applications supporting internal sales and customer-service operations.",
  "Delivered a native printer-support module for a multi-device sales application running across iPad, Android, PAX and SUNMI hardware.",
  "Implemented mobile-first OCR for customer information capture and onboarding using Google-powered mobile services.",
  "Designed and integrated mobile analytics, and redesigned additional application sections to improve the app experience.",
  "Worked across Android and iOS, including native-level debugging, third-party integrations and device-specific behaviour.",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <Link href="#home" className="wordmark" aria-label="Vishesh Sharma home">
            VS<span>.</span>
          </Link>
          <div className="nav-links">
            <Link href="#about">About</Link>
            <Link href="#work">Work</Link>
            <Link href="#experience">Experience</Link>
            <Link href="#contact" className="nav-contact">
              Let&apos;s talk <ArrowUpRight size={14} />
            </Link>
          </div>
        </nav>
      </header>

      <section id="home" className="hero section-shell">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.65 }}
          className="hero-copy"
        >
          <div className="availability">
            <span className="availability-dot" />
            Open to opportunities & freelance projects
          </div>
          <p className="eyebrow">REACT NATIVE ENGINEER · BENGALURU, INDIA</p>
          <h1>
            I build mobile
            <br />
            products that <span className="gradient-text">move</span>
            <br />
            people forward<span className="accent-dot">.</span>
          </h1>
          <p className="hero-description">
            I&apos;m Vishesh Sharma, a React Native developer with 3.5+ years
            of experience turning product ideas into reliable, intuitive
            Android and iOS experiences.
          </p>
          <div className="hero-actions">
            <Link href="#work" className="button button-primary">
              Explore my work <ArrowUpRight size={17} />
            </Link>
            <a
              href="/Vishesh_Sharma_Resume.pdf"
              download
              className="button button-secondary"
            >
              Download resume <ArrowDownRight size={17} />
            </a>
          </div>
          <div className="social-links">
            <a
              href="https://github.com/iamVisheshSharma"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sharmavishesh07/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href="#contact">
              <Mail size={18} /> Contact
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          <div className="visual-grid" />
          <div className="profile-frame">
            <Image
              src="/profile.jpg"
              alt="Portrait of Vishesh Sharma"
              width={420}
              height={520}
              priority
              className="profile-image"
            />
          </div>
          <div className="floating-card floating-card-top">
            <Sparkles size={16} />
            <span>Thoughtful interfaces</span>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="code-mark">{"</>"}</span>
            <span>Built for real-world use</span>
          </div>
          <div className="visual-caption">
            <span>BASED IN</span>
            <strong><MapPin size={13} /> Bengaluru, IN</strong>
          </div>
        </motion.div>
      </section>

      <section className="stats-strip section-shell" aria-label="Professional summary">
        <div><strong>3.5+</strong><span>Years building mobile apps</span></div>
        <div><strong>iOS + Android</strong><span>Cross-platform delivery</span></div>
        <div><strong>End-to-end</strong><span>From UI to integrations</span></div>
      </section>

      <section id="about" className="section-shell content-section">
        <div className="section-heading">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Engineering with a <span className="gradient-text">product mindset.</span></h2>
        </div>
        <div className="about-grid">
          <p className="about-lead">
            I enjoy the space where thoughtful design meets dependable
            engineering. My focus is building mobile experiences that feel
            simple to use, perform reliably and solve practical problems.
          </p>
          <div className="about-detail">
            <p>
              My work has covered social commerce, local-service marketplaces,
              e-commerce and professional communities. Along the way, I&apos;ve
              worked with APIs, Firebase, payment flows, third-party SDKs and
              device-specific integrations.
            </p>
            <p>
              I care about clean implementation, understanding the user journey
              and shipping improvements that make a meaningful difference.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell content-section">
        <div className="section-heading">
          <p className="eyebrow">WHAT I BRING</p>
          <h2>Tools for turning ideas into <span className="gradient-text">products.</span></h2>
        </div>
        <div className="capability-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                className="capability-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <div className="capability-icon"><Icon size={20} /></div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="work" className="section-shell content-section">
        <div className="section-heading heading-row">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Some things I&apos;ve <span className="gradient-text">worked on.</span></h2>
          </div>
          <span className="section-count">06 PROJECTS</span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              className="project-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={`project-image-wrap ${project.visual ? `project-visual project-visual-${project.visual}` : ""}`}>
                {project.visual === "ooredoo" ? (
                  <div className="device-scene" aria-label="Illustrative multi-device sales application visual">
                    <div className="device-tablet">
                      <div className="device-screen">
                        <span className="mock-brand">OOREDOO <i>BUSINESS</i></span>
                        <span className="mock-title">Sales point</span>
                        <div className="mock-row"><b>Customer details</b><small>Verified</small></div>
                        <div className="mock-lines"><i /><i /><i /></div>
                        <div className="mock-action">Print receipt</div>
                      </div>
                    </div>
                    <div className="device-terminal"><span>SALE</span><b>QAR</b><i /></div>
                    <div className="visual-label">Illustrative project visual</div>
                  </div>
                ) : project.visual === "djezzy" ? (
                  <div className="ocr-scene" aria-label="Illustrative mobile OCR and analytics visual">
                    <div className="ocr-phone">
                      <div className="ocr-topbar"><span>DJEZZY</span><i /></div>
                      <div className="ocr-document">
                        <span className="doc-heading">CUSTOMER DOCUMENT</span>
                        <i /><i /><i /><i />
                        <div className="ocr-scan" />
                      </div>
                      <div className="ocr-status">Text recognized <b>✓</b></div>
                    </div>
                    <div className="analytics-float"><span>ONBOARDING</span><strong>OCR</strong><i /><i /><i /></div>
                    <div className="visual-label">Illustrative project visual</div>
                  </div>
                ) : (
                  <Image
                    src={project.image}
                    alt={project.name + " project preview"}
                    width={720}
                    height={460}
                    className="project-image"
                  />
                )}
                <span className="project-number">{project.number}</span>
              </div>
              <div className="project-content">
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-contribution">{project.contribution}</p>
                <div className="tag-list">
                  {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="work-note">
          Project descriptions summarize areas of contribution; specific
          responsibilities can vary by project and engagement.
        </p>
      </section>

      <section id="experience" className="section-shell content-section">
        <div className="section-heading">
          <p className="eyebrow">HOW I WORK</p>
          <h2>Practical experience. <span className="gradient-text">Real delivery.</span></h2>
        </div>
        <div className="experience-panel">
          <div className="experience-intro">
            <span className="experience-icon"><BriefcaseBusiness size={21} /></span>
            <div>
              <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
              <h3>React Native Engineer</h3>
              <p>3.5+ years · Enterprise & customer-facing mobile products</p>
            </div>
          </div>
          <ul className="experience-list">
            {experienceHighlights.map((item) => (
              <li key={item}><span className="list-check">↗</span>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-shell services-section">
        <div>
          <p className="eyebrow">AVAILABLE FOR COLLABORATION</p>
          <h2>Have a mobile product<br />in mind? <span className="gradient-text">Let&apos;s build it.</span></h2>
          <p className="services-copy">
            Available for React Native roles and focused freelance engagements:
            app development, feature implementation, integrations and bug fixing.
          </p>
        </div>
        <Link href="#contact" className="button button-primary">
          Start a conversation <ArrowUpRight size={17} />
        </Link>
      </section>

      <section id="contact" className="section-shell content-section contact-section">
        <div className="section-heading">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let&apos;s make something <span className="gradient-text">useful.</span></h2>
          <p className="contact-intro">
            Have an opportunity, a project or an interesting problem to solve?
            Send me a message.
          </p>
          <a className="email-direct" href="mailto:visheshsharma01232@gmail.com">
            <Mail size={16} /> visheshsharma01232@gmail.com <ArrowUpRight size={14} />
          </a>
        </div>
        <form
          action="https://formsubmit.co/9e9d67fbeea95505c53786ace131c4b5"
          method="POST"
          className="contact-form"
        >
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="New portfolio enquiry for Vishesh Sharma" />
          <input type="text" name="_honey" className="honeypot" tabIndex={-1} autoComplete="off" />
          <label>
            Your name
            <input type="text" name="name" required placeholder="How should I call you?" />
          </label>
          <label>
            Email address
            <input type="email" name="email" required placeholder="you@company.com" />
          </label>
          <label>
            What would you like to discuss?
            <textarea name="message" rows={5} required placeholder="Tell me a little about the opportunity or project..." />
          </label>
          <button type="submit" className="button button-primary form-submit">
            Send message <ArrowUpRight size={17} />
          </button>
        </form>
      </section>

      <footer className="site-footer section-shell">
        <Link href="#home" className="wordmark">VS<span>.</span></Link>
        <p>Designed & built by Vishesh Sharma · Bengaluru, India</p>
        <div className="footer-links">
          <a href="https://github.com/iamVisheshSharma" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://www.linkedin.com/in/sharmavishesh07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href="#contact" aria-label="Contact"><Mail size={18} /></a>
        </div>
      </footer>
    </main>
  );
}
