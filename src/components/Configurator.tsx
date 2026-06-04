import React, { useState, useMemo } from 'react';
import { Settings, ShieldCheck } from 'lucide-react';

interface EngineType {
  id: string;
  name: string;
  baseCost: number;
  baseWeeks: number;
  fluidityRating: string;
  hoursMultiplier: number;
  description: string;
}

interface StrategyType {
  id: string;
  name: string;
  cost: number;
  weeksBonus: number;
  hoursBonus: number;
  description: string;
}

const ENGINE_STACKS: EngineType[] = [
  {
    id: 'webgl-3d',
    name: 'Immersive WebGL 3D',
    baseCost: 14500,
    baseWeeks: 6,
    fluidityRating: 'Cinematic 3D',
    hoursMultiplier: 1.6,
    description: 'Fully spatial web experiences using Three.js, shaders, and custom 3D models to create highly immersive interactives.'
  },
  {
    id: 'kinetic-motion',
    name: 'Kinetic Motion (GSAP)',
    baseCost: 8500,
    baseWeeks: 4,
    fluidityRating: 'High Fluidity',
    hoursMultiplier: 1.25,
    description: 'Fluid, scroll-driven storytelling, complex GSAP timelines, custom micro-interactions, and transition layers.'
  },
  {
    id: 'headless-next',
    name: 'Headless Portal (Next.js)',
    baseCost: 5500,
    baseWeeks: 3,
    fluidityRating: 'Fluid Standard',
    hoursMultiplier: 1.0,
    description: 'Ultra-fast Next.js statically generated pages optimized for conversion, routing speed, and perfect Lighthouse SEO.'
  }
];

const STRATEGY_TIERS: StrategyType[] = [
  {
    id: 'full-blueprint',
    name: 'Full Brand Blueprint',
    cost: 4500,
    weeksBonus: 2,
    hoursBonus: 40,
    description: 'Figma UI/UX design kit, wireframes, custom digital identity, custom vectors, and interactive moodboards.'
  },
  {
    id: 'ux-only',
    name: 'UX Map & Wireframes',
    cost: 2000,
    weeksBonus: 1,
    hoursBonus: 20,
    description: 'Low-fidelity layout mapping, click-through prototyping, and conversion optimization audits.'
  },
  {
    id: 'none',
    name: 'Development Only',
    cost: 0,
    weeksBonus: 0,
    hoursBonus: 0,
    description: 'Development execution using designs provided by the client (ready-to-develop Figma assets).'
  }
];

export const Configurator: React.FC = () => {
  const [selectedEngine, setSelectedEngine] = useState<string>('kinetic-motion');
  const [selectedStrategy, setSelectedStrategy] = useState<string>('full-blueprint');
  const [screensCount, setScreensCount] = useState<number>(5); 
  const [widgetsCount, setWidgetsCount] = useState<number>(4);

  const engine = useMemo(() => ENGINE_STACKS.find(e => e.id === selectedEngine)!, [selectedEngine]);
  const strategy = useMemo(() => STRATEGY_TIERS.find(s => s.id === selectedStrategy)!, [selectedStrategy]);

  // Derived budget & technical timeline calculations
  const totalInvestment = useMemo(() => {
    const screensCost = screensCount * 450;
    const widgetsCost = widgetsCount * 650;
    const rawCost = engine.baseCost + strategy.cost + screensCost + widgetsCost;
    return rawCost.toLocaleString();
  }, [engine, strategy, screensCount, widgetsCount]);

  const estimatedWeeks = useMemo(() => {
    const screensWeight = Math.ceil(screensCount / 4);
    const widgetsWeight = Math.ceil(widgetsCount / 3);
    return engine.baseWeeks + strategy.weeksBonus + screensWeight + widgetsWeight;
  }, [engine, strategy, screensCount, widgetsCount]);

  const devHours = useMemo(() => {
    const baseHours = (80 + screensCount * 8 + widgetsCount * 12) * engine.hoursMultiplier;
    return Math.round(baseHours + strategy.hoursBonus);
  }, [engine, strategy, screensCount, widgetsCount]);

  const idealUse = useMemo(() => {
    if (engine.id === 'webgl-3d') {
      return 'Premium luxury brands, game launches, spatial tech, and interactive product configurations aiming to disrupt the market.';
    }
    if (engine.id === 'kinetic-motion') {
      return 'Modern SaaS portfolios, digital agencies, architecture studios, and creative product pitches looking for high-engagement flow.';
    }
    return 'Headless e-commerce backbones, clean software documentations, high-frequency newsletters, and corporate search-optimized portals.';
  }, [engine]);

  return (
    <div className="interactive-grid">
      <div className="configurator-left">
        <span className="stack-category" style={{ color: 'var(--text-secondary)' }}>Project Planner</span>
        <h2>Architect Your Web Experience</h2>
        <p>
          Configure your product stack, design level, and scale. 
          Our algorithm evaluates project engineering hours, target timeline, and investment range in real-time.
        </p>
        
        <div className="spec-sheet">
          <div className="spec-sheet-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Settings size={16} className="text-gradient-purple" style={{ stroke: 'var(--accent-glow)' }} />
              <span className="spec-sheet-title">Configured Scope Sheet</span>
            </div>
            <span className="spec-sheet-status">Active Quote</span>
          </div>
          
          <div className="spec-sheet-grid">
            <div className="spec-sheet-item">
              <span className="spec-sheet-label">Estimated Investment</span>
              <span className="spec-sheet-val" style={{ color: 'var(--accent-cyan)' }}>${totalInvestment} USD</span>
            </div>
            <div className="spec-sheet-item">
              <span className="spec-sheet-label">Target Delivery</span>
              <span className="spec-sheet-val">{estimatedWeeks} Weeks</span>
            </div>
            <div className="spec-sheet-item">
              <span className="spec-sheet-label">Visual Classification</span>
              <span className="spec-sheet-val" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={14} color="var(--accent-cyan)" />
                {engine.fluidityRating}
              </span>
            </div>
            <div className="spec-sheet-item">
              <span className="spec-sheet-label">Engineering Effort</span>
              <span className="spec-sheet-val">~{devHours} Dev Hours</span>
            </div>
          </div>
          
          <div style={{ borderTop: '1px solid rgba(157, 78, 221, 0.15)', marginTop: '20px', paddingTop: '16px' }}>
            <span className="spec-sheet-label" style={{ display: 'block', marginBottom: '4px' }}>Target Application Profile</span>
            <p style={{ fontSize: '13px', color: 'var(--text-primary)', margin: 0, lineHeight: 1.4 }}>
              {idealUse}
            </p>
          </div>
        </div>
      </div>

      <div className="configurator-panel">
        {/* Core Engine Selection */}
        <div className="configurator-group">
          <div className="configurator-label-row">
            <span className="configurator-label">1. Animation Core & Stack</span>
            <span className="configurator-value">{engine.name}</span>
          </div>
          <div className="selector-tabs">
            {ENGINE_STACKS.map((type) => (
              <button
                key={type.id}
                type="button"
                className={`selector-tab ${selectedEngine === type.id ? 'active' : ''}`}
                onClick={() => setSelectedEngine(type.id)}
              >
                {type.name.split(' ')[0]}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '10px' }}>
            {engine.description}
          </p>
        </div>

        {/* Strategy Tier Selection */}
        <div className="configurator-group">
          <div className="configurator-label-row">
            <span className="configurator-label">2. Brand Strategy & Design</span>
            <span className="configurator-value">{strategy.name}</span>
          </div>
          <div className="selector-tabs">
            {STRATEGY_TIERS.map((type) => (
              <button
                key={type.id}
                type="button"
                className={`selector-tab ${selectedStrategy === type.id ? 'active' : ''}`}
                onClick={() => setSelectedStrategy(type.id)}
                style={{ fontSize: '10px' }}
              >
                {type.name.split(' ')[0]}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '10px' }}>
            {strategy.description}
          </p>
        </div>

        {/* Screens Count Slider */}
        <div className="configurator-group">
          <div className="configurator-label-row">
            <span className="configurator-label">3. Unique Interface Templates</span>
            <span className="configurator-value">{screensCount} Pages</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            step="1"
            value={screensCount}
            onChange={(e) => setScreensCount(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-secondary)', marginTop: '6px' }}>
            <span>1 Template</span>
            <span>20 Templates</span>
          </div>
        </div>

        {/* Widgets Slider */}
        <div className="configurator-group" style={{ marginBottom: 0 }}>
          <div className="configurator-label-row">
            <span className="configurator-label">4. Complex Interactive Widgets</span>
            <span className="configurator-value">{widgetsCount} Components</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            step="1"
            value={widgetsCount}
            onChange={(e) => setWidgetsCount(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-secondary)', marginTop: '6px' }}>
            <span>Standard UI (0)</span>
            <span>Heavy Interactives (15)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
