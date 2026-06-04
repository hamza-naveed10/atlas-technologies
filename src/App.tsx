import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Configurator } from './components/Configurator';
import { Portfolio } from './components/Portfolio';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ReactLenis } from 'lenis/react';

gsap.registerPlugin(ScrollTrigger);

interface ProductData {
  id: string;
  num: string;
  category: string;
  title: string;
  brand: string;
  description: string;
  image: string;
  specs: { label: string; value: string }[];
}

const PRODUCTS: ProductData[] = [
  {
    id: 'webgl-3d',
    num: '01',
    category: 'Frontend Development',
    title: 'Modern Web Applications & User Interfaces',
    brand: 'TECH-FIRST',
    description: 'We build scalable React and Next.js applications with responsive interfaces, seamless user experiences, and cutting-edge frontend architecture.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Tech Stack', value: 'React / Next.js / TypeScript' },
      { label: 'Performance', value: 'Lighthouse 95+' },
      { label: 'Framework', value: 'Tailwind CSS / Material UI' },
      { label: 'Speed Target', value: '< 2s Load Time' }
    ]
  },
  {
    id: 'kinetic-motion',
    num: '02',
    category: 'Backend & APIs',
    title: 'Enterprise-Grade Backend Architecture',
    brand: 'ENTERPRISE',
    description: 'Robust API development, microservices, database optimization, and cloud infrastructure designed for enterprise scalability and security.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Stack', value: 'Node.js / Python / Java' },
      { label: 'Databases', value: 'PostgreSQL / MongoDB / Redis' },
      { label: 'Infrastructure', value: 'AWS / Google Cloud / Azure' },
      { label: 'Security', value: 'Enterprise-Grade' }
    ]
  },
  {
    id: 'headless-next',
    num: '03',
    category: 'Cloud & DevOps',
    title: 'Cloud Infrastructure & DevOps Solutions',
    brand: 'CLOUDTECH',
    description: 'Containerized deployments, CI/CD pipelines, infrastructure automation, and managed cloud solutions for reliable system performance.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Container Tech', value: 'Docker / Kubernetes' },
      { label: 'CI/CD', value: 'GitHub Actions / Jenkins' },
      { label: 'Infrastructure', value: 'Terraform / CloudFormation' },
      { label: 'Monitoring', value: 'DataDog / New Relic' }
    ]
  },
  {
    id: 'brand-strategy',
    num: '04',
    category: 'Mobile Development',
    title: 'Native & Cross-Platform Mobile Apps',
    brand: 'MOBILETECH',
    description: 'iOS and Android development, React Native solutions, and progressive web apps built for performance, security, and user engagement.',
    image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Platforms', value: 'iOS / Android / Web' },
      { label: 'Frameworks', value: 'React Native / Flutter' },
      { label: 'Performance', value: 'Optimized 60FPS' },
      { label: 'User Focus', value: 'Conversion Optimized' }
    ]
  }
];

// GSAP Animated Stack Card Component
const StackCard: React.FC<{ product: ProductData; index: number }> = ({ product, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const element = ref.current;
    const grid = gridRef.current;
    const bgImg = bgImgRef.current;
    
    if (!element || !grid || !bgImg) return;

    const ctx = gsap.context(() => {
      // Connect to ScrollTrigger to scale down previous and scale up bg image on scroll
      gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })
      .to(grid, { scale: 0.92, opacity: 0.35, y: -40, ease: 'none' }, 0)
      .to(bgImg, { scale: 1.12, ease: 'none' }, 0);
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={ref} 
      id={product.id}
      className="stack-section"
      style={{ 
        zIndex: index + 1,
        transform: `translateY(${index * 10}px)`
      }}
    >
      <div className="stack-section-bg">
        <img 
          ref={bgImgRef}
          src={product.image} 
          alt="" 
          className="stack-section-bg-image"
        />
        <div className="stack-section-bg-overlay" />
      </div>

      <div className="container">
        <div ref={gridRef} className="stack-content-grid">
          <div className="stack-text-panel">
            <span className="stack-category">{product.category}</span>
            <h2 className="stack-title">{product.title}</h2>
            <p className="stack-description">{product.description}</p>
            
            <div className="stack-tech-specs">
              {product.specs.map((spec, sIdx) => (
                <div key={sIdx} className="spec-item">
                  <span className="spec-label">{spec.label}</span>
                  <span className="spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="stack-visual-panel">
            <div className="stack-image-frame">
              <img 
                src={product.image} 
                className="stack-img-inner" 
                alt={product.title} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP Entrance Animations & Scroll Trigger reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero entry
      gsap.fromTo('.hero-subtitle', 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );
      gsap.fromTo('.hero-title', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power4.out', delay: 0.2 }
      );
      gsap.fromTo('.hero-card', 
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.4 }
      );
      gsap.fromTo('.scroll-indicator-wrap', 
        { opacity: 0 },
        { opacity: 1, duration: 0.8, delay: 0.9 }
      );

      // 2. Configurator scroll reveal
      gsap.fromTo('#configurator .configurator-left, #configurator .configurator-panel',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#configurator',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );

      // 3. Calculator scroll reveal
      gsap.fromTo('#calculator',
        { opacity: 0, y: 55 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#calculator',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, syncTouch: true }}>
      <div ref={heroRef} style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
        
        {/* Top Mini navigation */}
        <nav className="top-nav-bar">
          <a href="#about" className="active">Our Expertise</a>
          <a href="#lab">Case Studies</a>
          <a href="#configurator">Services</a>
          <a href="#calculator">Team</a>
          <a href="#team">Contact</a>
        </nav>

        {/* Primary Sticky Header */}
        <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
          <a href="#" className="logo-container">
            <div className="logo-mark">T</div>
            <div className="logo-meta">
              <span className="logo-title">TECHFORGE</span>
              <span className="logo-sub">Software Solutions</span>
            </div>
          </a>

          <nav className="primary-nav">
            <a href="#webgl-3d" onClick={(e) => { e.preventDefault(); scrollToSection('webgl-3d'); }}>Frontend</a>
            <a href="#kinetic-motion" onClick={(e) => { e.preventDefault(); scrollToSection('kinetic-motion'); }}>Backend</a>
            <a href="#headless-next" onClick={(e) => { e.preventDefault(); scrollToSection('headless-next'); }}>DevOps</a>
            <a href="#configurator" onClick={(e) => { e.preventDefault(); scrollToSection('configurator'); }}>Services</a>
            <a href="#calculator" onClick={(e) => { e.preventDefault(); scrollToSection('calculator'); }}>About</a>
          </nav>

          <a href="#contact" className="contact-button">
            Get in Touch
          </a>
        </header>

        {/* Hero Section */}
        <section className="hero-wrapper">
          <div className="hero-bg-lights" />
          
          <div className="container" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="hero-body">
              <span className="hero-subtitle">Professional Software Development</span>
              <h1 className="hero-title">
                Enterprise-Grade Software Solutions Built for Modern Business
              </h1>
            </div>

            {/* Grid of 4 Hero Cards */}
            <div className="hero-cards-grid">
              {PRODUCTS.map((prod) => (
                <div 
                  key={prod.id}
                  className="hero-card"
                  onClick={() => scrollToSection(prod.id)}
                >
                  <img src={prod.image} className="hero-card-img-bg" alt="" />
                  <div className="hero-card-meta">
                    <span className="hero-card-number">{prod.num} / CORE CAPABILITY</span>
                    <h3 className="hero-card-title">{prod.title}</h3>
                  </div>
                  <div className="hero-card-bottom">
                    <span className="hero-card-brand">{prod.brand}</span>
                    <div className="hero-card-arrow">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom scroll indicators */}
          <div className="container" style={{ marginTop: '40px' }}>
            <div className="scroll-indicator-wrap">
              <span className="scroll-text">Scroll to explore our technical capabilities</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="scroll-line-container">
                  <div className="scroll-line-fill" />
                </div>
                <ChevronDown size={14} className="scroll-arrow" style={{ animation: 'bounce 2s infinite' }} />
              </div>
            </div>
          </div>
        </section>

        {/* Animated Scroll Cards Section (GSAP Stack) */}
        <section className="scroll-stack-container">
          {PRODUCTS.map((prod, idx) => (
            <StackCard key={prod.id} product={prod} index={idx} />
          ))}
        </section>

        {/* Interactive Scope Planner Tool */}
        <section id="configurator" className="interactive-section">
          <div className="container">
            <Configurator />
          </div>
        </section>

        {/* Performance ROI / Speed Conversion Calculator */}
        <section id="calculator" className="interactive-section" style={{ backgroundColor: 'var(--bg-dark)', color: '#fff', borderTop: 'none' }}>
          <div className="container">
            <Portfolio />
          </div>
        </section>

        {/* Modern Premium Footer */}
        <footer className="main-footer">
          <div className="container">
            <div className="footer-top">
              <div className="footer-brand">
                <span className="footer-brand-title">TECHFORGE SOLUTIONS</span>
                <p style={{ fontSize: '13px', maxWidth: '320px', lineHeight: 1.6 }}>
                  Building enterprise-grade software solutions with cutting-edge technology and world-class development practices.
                </p>
              </div>
              
              <div className="footer-links-grid">
                <div className="footer-column">
                  <span className="footer-column-title">Capabilities</span>
                  <a href="#webgl-3d" onClick={(e) => { e.preventDefault(); scrollToSection('webgl-3d'); }}>Frontend Development</a>
                  <a href="#kinetic-motion" onClick={(e) => { e.preventDefault(); scrollToSection('kinetic-motion'); }}>Backend Services</a>
                  <a href="#headless-next" onClick={(e) => { e.preventDefault(); scrollToSection('headless-next'); }}>Cloud & DevOps</a>
                  <a href="#brand-strategy" onClick={(e) => { e.preventDefault(); scrollToSection('brand-strategy'); }}>Mobile Apps</a>
                </div>
                
                <div className="footer-column">
                  <span className="footer-column-title">Company</span>
                  <a href="#about">About Us</a>
                  <a href="#works">Portfolio</a>
                  <a href="#lab">Insights</a>
                  <a href="#journal">Blog</a>
                </div>
                
                <div className="footer-column">
                  <span className="footer-column-title">Resources</span>
                  <a href="#open-source">Documentation</a>
                  <a href="#performance">Best Practices</a>
                  <a href="#templates">Code Samples</a>
                  <a href="#contact">Contact Us</a>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} TechForge Solutions. All rights reserved.</span>
              <div className="footer-bottom-links">
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
                <a href="#cookies">Cookie Settings</a>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </ReactLenis>
  );
}
