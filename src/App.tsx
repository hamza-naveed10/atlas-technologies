import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Configurator } from './components/Configurator';
import { Calculator } from './components/Calculator';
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
    category: 'Interactive 3D',
    title: 'Immersive WebGL & Three.js Experiences',
    brand: 'NEBULA',
    description: 'We construct responsive 3D web landscapes that users can manipulate and explore, turning static product pitches into memorable spatial narratives.',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Frame Performance', value: '60FPS Continuous' },
      { label: 'Rendering Pipeline', value: 'WebGL / Custom Shaders' },
      { label: 'Core Libraries', value: 'Three.js / React Three Fiber' },
      { label: 'Asset Compression', value: 'Draco GLTF / Meshopt' }
    ]
  },
  {
    id: 'kinetic-motion',
    num: '02',
    category: 'Kinetic Motion',
    title: 'Cinematic Scroll-Driven Engineering',
    brand: 'PULSAR',
    description: 'Fluid scroll timelines, custom magnetic hovers, and kinetic UI transitions built to capture attention and direct user flow with mathematical precision.',
    image: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Animation Engine', value: 'GSAP / ScrollTrigger' },
      { label: 'Physics Inertia', value: 'Lenis Smooth Scroll' },
      { label: 'Execution Layer', value: 'GPU-Accelerated CSS' },
      { label: 'Logic Latency', value: '< 8ms Frame Updates' }
    ]
  },
  {
    id: 'headless-next',
    num: '03',
    category: 'Enterprise Speed',
    title: 'Blazing Fast Headless Architectures',
    brand: 'QUASAR',
    description: 'Enterprise-grade web applications powered by React and Next.js, featuring server-side rendering, edge-caching distribution, and atomic API security.',
    image: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'SSG Page Speed', value: '< 0.3s TTFB Edge Load' },
      { label: 'Host Network', value: 'Cloudflare / Vercel Edge' },
      { label: 'Core Tech Stack', value: 'Next.js / React / TypeScript' },
      { label: 'SEO Audit Index', value: '100/100 Lighthouse Ready' }
    ]
  },
  {
    id: 'brand-strategy',
    num: '04',
    category: 'Core Identity',
    title: 'Premium Design & Architectural Systems',
    brand: 'ECLIPSE',
    description: 'High-contrast layouts, custom micro-interactions, responsive typography, and cohesive brand blueprints tailored to position your brand as a market leader.',
    image: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?auto=format&fit=crop&w=1200&q=80',
    specs: [
      { label: 'Vector Layouts', value: 'Stardust 4K SVG Spec' },
      { label: 'Font Framework', value: 'Outfit / Space Grotesk' },
      { label: 'Figma Token Kit', value: 'Fully Componentized UI' },
      { label: 'User Funneling', value: 'Interactive Conversion Target' }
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
          <a href="#about" className="active">Core Philosophy</a>
          <a href="#lab">Interactive Lab</a>
          <a href="#configurator">Project Scope</a>
          <a href="#calculator">ROI Calculator</a>
          <a href="#team">Stellar Team</a>
        </nav>

        {/* Primary Sticky Header */}
        <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
          <a href="#" className="logo-container">
            <div className="logo-mark">A</div>
            <div className="logo-meta">
              <span className="logo-title">AETHER</span>
              <span className="logo-sub">Interactive Labs</span>
            </div>
          </a>

          <nav className="primary-nav">
            <a href="#webgl-3d" onClick={(e) => { e.preventDefault(); scrollToSection('webgl-3d'); }}>WebGL 3D</a>
            <a href="#kinetic-motion" onClick={(e) => { e.preventDefault(); scrollToSection('kinetic-motion'); }}>Kinetic Motion</a>
            <a href="#headless-next" onClick={(e) => { e.preventDefault(); scrollToSection('headless-next'); }}>Headless Engines</a>
            <a href="#configurator" onClick={(e) => { e.preventDefault(); scrollToSection('configurator'); }}>Scope Architect</a>
            <a href="#calculator" onClick={(e) => { e.preventDefault(); scrollToSection('calculator'); }}>Conversion ROI</a>
          </nav>

          <a href="#contact" className="contact-button">
            Launch Project
          </a>
        </header>

        {/* Hero Section */}
        <section className="hero-wrapper">
          <div className="hero-bg-lights" />
          
          <div className="container" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="hero-body">
              <span className="hero-subtitle">Cosmic Web Engineering</span>
              <h1 className="hero-title">
                We Engineer Cinematic Web Experiences That Orbit Beyond Standard Design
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
              <span className="scroll-text">Scroll to explore our engineering core</span>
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
          <div className="container" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '80px', alignItems: 'center' }}>
            <div>
              <span className="stack-category">User Retention</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '48px', fontWeight: 300, color: '#fff', marginBottom: '24px', lineHeight: 1.1 }}>
                Designing For Minimal Cloud Carbon and High Conversion Retentions
              </h2>
              <p style={{ color: 'var(--text-light-muted)', fontSize: '15px', lineHeight: 1.6, marginBottom: '30px' }}>
                Every 100ms delay in page load time cuts conversion rates by 7%. By building static, headless architectures cached at the edge, we drop bounce rates and maximize user lifetime value.
              </p>
              <div style={{ display: 'flex', gap: '30px' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '28px', color: 'var(--accent-cyan)', fontWeight: 600, fontFamily: 'var(--font-heading)' }}>+220%</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-light-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Average Conversion Lift</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', borderLeft: '1px solid rgba(157, 78, 221, 0.2)', paddingLeft: '30px' }}>
                  <span style={{ fontSize: '28px', color: 'var(--accent-cyan)', fontWeight: 600, fontFamily: 'var(--font-heading)' }}>100%</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-light-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Edge-Cached Distribution</span>
                </div>
              </div>
            </div>
            
            <Calculator />
          </div>
        </section>

        {/* Modern Premium Footer */}
        <footer className="main-footer">
          <div className="container">
            <div className="footer-top">
              <div className="footer-brand">
                <span className="footer-brand-title">AETHER INTERACTIVE</span>
                <p style={{ fontSize: '13px', maxWidth: '320px', lineHeight: 1.6 }}>
                  Engineering high-performance, immersive, and cinematic web platforms for world-class brands.
                </p>
              </div>
              
              <div className="footer-links-grid">
                <div className="footer-column">
                  <span className="footer-column-title">Capabilities</span>
                  <a href="#webgl-3d" onClick={(e) => { e.preventDefault(); scrollToSection('webgl-3d'); }}>WebGL & Three.js</a>
                  <a href="#kinetic-motion" onClick={(e) => { e.preventDefault(); scrollToSection('kinetic-motion'); }}>GSAP Animation</a>
                  <a href="#headless-next" onClick={(e) => { e.preventDefault(); scrollToSection('headless-next'); }}>Next.js Headless</a>
                  <a href="#brand-strategy" onClick={(e) => { e.preventDefault(); scrollToSection('brand-strategy'); }}>UI/UX Design Systems</a>
                </div>
                
                <div className="footer-column">
                  <span className="footer-column-title">Studio</span>
                  <a href="#about">Philosophy</a>
                  <a href="#works">Stellar Portfolio</a>
                  <a href="#lab">Interactive Lab</a>
                  <a href="#journal">Aether Journal</a>
                </div>
                
                <div className="footer-column">
                  <span className="footer-column-title">Resources</span>
                  <a href="#open-source">Open Source</a>
                  <a href="#performance">Lighthouse Benchmarks</a>
                  <a href="#templates">UI Presets</a>
                  <a href="#contact">Contact Lab</a>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} Aether Interactive Labs. All rights reserved.</span>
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
