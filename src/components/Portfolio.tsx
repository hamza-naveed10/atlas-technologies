import React, { useState } from 'react';
import { ExternalLink, Zap, Users, TrendingUp } from 'lucide-react';

interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  description: string;
  stats: { label: string; value: string }[];
  tags: string[];
  image: string;
}

const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'fintech-platform',
    name: 'FinTech Payment Platform',
    category: 'Full-Stack Development',
    description: 'Enterprise payment processing system with real-time transaction tracking, fraud detection, and multi-currency support serving 500K+ daily transactions.',
    stats: [
      { label: 'Tech Stack', value: 'Node.js / React / PostgreSQL' },
      { label: 'Daily Users', value: '500K+' },
      { label: 'Uptime', value: '99.99%' },
      { label: 'Performance', value: '< 200ms Response' }
    ],
    tags: ['Payment Systems', 'Security', 'Scalability', 'Real-time'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ecommerce-platform',
    name: 'E-Commerce Marketplace',
    category: 'Frontend & Backend',
    description: 'Full-featured marketplace platform with inventory management, order tracking, and vendor dashboard. Built with modern microservices architecture.',
    stats: [
      { label: 'Products', value: '100K+' },
      { label: 'Monthly Orders', value: '50K+' },
      { label: 'Conversion Rate', value: '4.5%' },
      { label: 'Page Speed', value: '< 1.5s' }
    ],
    tags: ['E-Commerce', 'Microservices', 'React', 'AWS'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mobile-banking',
    name: 'Mobile Banking Application',
    category: 'Mobile Development',
    description: 'Native iOS and Android banking app with biometric authentication, fund transfers, and bill payments. 4.8★ app store rating.',
    stats: [
      { label: 'Downloads', value: '1M+' },
      { label: 'Daily Active Users', value: '250K' },
      { label: 'App Rating', value: '4.8★' },
      { label: 'Crash Rate', value: '0.02%' }
    ],
    tags: ['iOS', 'Android', 'React Native', 'Security'],
    image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?auto=format&fit=crop&w=800&q=80'
  }
];

export const Portfolio: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <div className="portfolio-wrap">
      <div style={{ marginBottom: '60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <TrendingUp className="text-gradient-purple" style={{ stroke: 'var(--accent-cyan)' }} size={28} />
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 500, color: '#fff' }}>
            Featured Portfolio
          </h3>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '600px', lineHeight: 1.6, fontWeight: 300 }}>
          Delivering high-impact software solutions across fintech, e-commerce, and enterprise sectors. Each project showcases our commitment to scalability, security, and user experience.
        </p>
      </div>

      <div className="portfolio-grid">
        {PORTFOLIO_PROJECTS.map((project) => (
          <div
            key={project.id}
            className="portfolio-card"
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="portfolio-card-image">
              <img src={project.image} alt={project.name} />
              <div className="portfolio-card-overlay" />
            </div>

            <div className="portfolio-card-content">
              <div className="portfolio-card-header">
                <span className="portfolio-category">{project.category}</span>
                <ExternalLink size={18} className="portfolio-link-icon" />
              </div>

              <h3 className="portfolio-title">{project.name}</h3>
              
              <p className="portfolio-description">{project.description}</p>

              <div className="portfolio-stats">
                {project.stats.map((stat, idx) => (
                  <div key={idx} className="portfolio-stat-item">
                    <span className="portfolio-stat-label">{stat.label}</span>
                    <span className="portfolio-stat-value">{stat.value}</span>
                  </div>
                ))}
              </div>

              <div className="portfolio-tags">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="portfolio-tag">{tag}</span>
                ))}
              </div>

              <button className="portfolio-cta">
                View Case Study →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="portfolio-stats-section">
        <div className="portfolio-stat-box">
          <div className="portfolio-stat-number">150+</div>
          <div className="portfolio-stat-desc">Projects Delivered</div>
        </div>
        <div className="portfolio-stat-box">
          <div className="portfolio-stat-number">98%</div>
          <div className="portfolio-stat-desc">Client Satisfaction</div>
        </div>
        <div className="portfolio-stat-box">
          <div className="portfolio-stat-number">50+</div>
          <div className="portfolio-stat-desc">Team Members</div>
        </div>
        <div className="portfolio-stat-box">
          <div className="portfolio-stat-number">15yrs</div>
          <div className="portfolio-stat-desc">Industry Experience</div>
        </div>
      </div>
    </div>
  );
};
