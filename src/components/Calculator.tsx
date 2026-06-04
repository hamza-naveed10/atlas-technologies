import React, { useState, useMemo } from 'react';
import { Leaf, Recycle } from 'lucide-react';

interface SitePerformanceTier {
  id: string;
  name: string;
  loadTimeSec: number;
  bounceRatePercent: number;
  conversionRatePercent: number;
}

const PERFORMANCE_TIERS: SitePerformanceTier[] = [
  {
    id: 'slow-bloated',
    name: 'Slow / Legacy Site (4.5s+)',
    loadTimeSec: 4.8,
    bounceRatePercent: 68,
    conversionRatePercent: 1.1
  },
  {
    id: 'average-standard',
    name: 'Standard Optimized (2.2s)',
    loadTimeSec: 2.4,
    bounceRatePercent: 44,
    conversionRatePercent: 2.3
  },
  {
    id: 'aether-engine',
    name: 'Aether Cinematic Core (0.6s)',
    loadTimeSec: 0.6,
    bounceRatePercent: 18,
    conversionRatePercent: 5.2
  }
];

export const Calculator: React.FC = () => {
  const [monthlyTraffic, setMonthlyTraffic] = useState<number>(10000); // monthly visitors
  const [leadValue, setLeadValue] = useState<number>(150); // USD per lead
  const [currentTier, setCurrentTier] = useState<string>('slow-bloated');

  const current = useMemo(() => {
    return PERFORMANCE_TIERS.find(t => t.id === currentTier)!;
  }, [currentTier]);

  const target = PERFORMANCE_TIERS.find(t => t.id === 'aether-engine')!;

  // Dynamic Business ROI calculations
  const monthlyLeadsGained = useMemo(() => {
    if (current.id === 'aether-engine') return 0;
    const currentConversion = current.conversionRatePercent / 100;
    const targetConversion = target.conversionRatePercent / 100;
    
    const currentLeads = monthlyTraffic * currentConversion;
    const targetLeads = monthlyTraffic * targetConversion;
    
    return Math.round(targetLeads - currentLeads);
  }, [current, target, monthlyTraffic]);

  const yearlyLeadsGained = useMemo(() => {
    return monthlyLeadsGained * 12;
  }, [monthlyLeadsGained]);

  const annualRevenueGained = useMemo(() => {
    return Math.round(yearlyLeadsGained * leadValue);
  }, [yearlyLeadsGained, leadValue]);

  const bounceReduction = useMemo(() => {
    if (current.id === 'aether-engine') return 0;
    return current.bounceRatePercent - target.bounceRatePercent;
  }, [current, target]);

  const co2SavedKg = useMemo(() => {
    // Standard server-rendered heavy site averages 2.4g CO2 per page view.
    // Aether statically pre-rendered Next.js edge-cached page is optimized to 0.2g CO2.
    const baselineCo2 = 2.4 / 1000; // kg
    const targetCo2 = 0.2 / 1000; // kg
    const monthlySaved = (baselineCo2 - targetCo2) * monthlyTraffic;
    return Math.round(monthlySaved * 12);
  }, [monthlyTraffic]);

  return (
    <div className="calculator-wrap">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
        <Leaf className="text-gradient-purple" style={{ stroke: 'var(--accent-glow)' }} size={24} />
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 400, color: '#fff' }}>
          Conversion & Speed ROI
        </h3>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '32px', lineHeight: 1.5 }}>
        Slow loading speeds and uninspired visuals trigger high bounce rates. Evaluate how shifting to 
        Aether's fluid Next.js + GSAP architectures scales lead retention and business revenue.
      </p>

      {/* Current Site Performance Tier Selection */}
      <div className="configurator-group">
        <div className="configurator-label-row">
          <span className="configurator-label" style={{ color: 'var(--text-secondary)' }}>Current Performance Tier</span>
          <span className="configurator-value">{current.name}</span>
        </div>
        <div className="selector-tabs" style={{ backgroundColor: 'rgba(0,0,0,0.3)', borderColor: 'var(--border-color)' }}>
          {PERFORMANCE_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              className={`selector-tab ${currentTier === tier.id ? 'active' : ''}`}
              onClick={() => setCurrentTier(tier.id)}
              style={{
                color: currentTier === tier.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: currentTier === tier.id ? 'rgba(157, 78, 221, 0.15)' : 'transparent',
                fontSize: '10px'
              }}
            >
              {tier.id === 'slow-bloated' ? 'Slow' : tier.id === 'average-standard' ? 'Average' : 'Aether'}
            </button>
          ))}
        </div>
      </div>

      {/* Monthly Traffic Slider */}
      <div className="calc-slider-container">
        <div className="configurator-label-row">
          <span className="configurator-label" style={{ color: 'var(--text-secondary)' }}>Monthly Unique Visitors</span>
          <span className="configurator-value">{monthlyTraffic.toLocaleString()} Visitors</span>
        </div>
        <input
          type="range"
          min="2000"
          max="200000"
          step="2000"
          value={monthlyTraffic}
          onChange={(e) => setMonthlyTraffic(parseInt(e.target.value))}
          className="calc-slider"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-secondary)', marginTop: '8px' }}>
          <span>2,000 / mo</span>
          <span>200,000 / mo</span>
        </div>
      </div>

      {/* Average Lead Value Slider */}
      <div className="calc-slider-container">
        <div className="configurator-label-row">
          <span className="configurator-label" style={{ color: 'var(--text-secondary)' }}>Average Client/Lead Value</span>
          <span className="configurator-value">${leadValue.toLocaleString()} USD</span>
        </div>
        <input
          type="range"
          min="10"
          max="1000"
          step="10"
          value={leadValue}
          onChange={(e) => setLeadValue(parseInt(e.target.value))}
          className="calc-slider"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-secondary)', marginTop: '8px' }}>
          <span>$10 USD</span>
          <span>$1,000 USD</span>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="calc-metrics">
        <div className="calc-metric-card">
          <div className="calc-metric-val" style={{ color: 'var(--accent-cyan)' }}>+${annualRevenueGained.toLocaleString()}</div>
          <div className="calc-metric-lbl">Annual Pipeline Gain</div>
        </div>
        <div className="calc-metric-card">
          <div className="calc-metric-val">+{yearlyLeadsGained.toLocaleString()}</div>
          <div className="calc-metric-lbl">Added Leads / Year</div>
        </div>
        <div className="calc-metric-card">
          <div className="calc-metric-val">-{bounceReduction}%</div>
          <div className="calc-metric-lbl">Bounce Rate drop</div>
        </div>
        <div className="calc-metric-card">
          <div className="calc-metric-val">-{co2SavedKg.toLocaleString()} kg</div>
          <div className="calc-metric-lbl">Yearly Cloud CO₂ Saved</div>
        </div>
      </div>

      {current.id !== 'aether-engine' && (
        <div style={{ 
          marginTop: '30px', 
          backgroundColor: 'rgba(0, 245, 212, 0.03)', 
          border: '1px solid rgba(0, 245, 212, 0.15)', 
          borderRadius: '8px', 
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <Recycle color="var(--accent-cyan)" size={20} style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '12px', color: 'var(--accent-cyan)', fontWeight: 500 }}>
            Upgrading improves load speed by <strong>{(current.loadTimeSec - target.loadTimeSec).toFixed(1)} seconds</strong> and increases page interaction limits.
          </span>
        </div>
      )}
    </div>
  );
};
