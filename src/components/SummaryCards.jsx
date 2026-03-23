import React from 'react';
import { ThermometerSun, Droplets, Wind } from 'lucide-react';

const SummaryCards = ({ data = [] }) => {
  const valid = (data || []).filter((d) => d.temp !== null);
  if (!valid.length) return null;

  const hottest = valid.reduce((p, c) => (p.temp > c.temp ? p : c));
  const humidest = valid.reduce((p, c) => (p.humidity > c.humidity ? p : c));
  const windiest = valid.reduce((p, c) => (p.wind > c.wind ? p : c));

  const cards = [
    { label: 'Hottest City 🌡️', name: hottest.name, value: `${Math.round(hottest.temp)}°C`, Icon: ThermometerSun, accent: '#ea580c', bg: '#fff7ed', border: '#fed7aa' },
    { label: 'Most Humid 💧', name: humidest.name, value: `${Math.round(humidest.humidity)}%`, Icon: Droplets, accent: '#0891b2', bg: '#ecfeff', border: '#a5f3fc' },
    { label: 'Windiest City 🌬️', name: windiest.name, value: `${Math.round(windiest.wind)} km/h`, Icon: Wind, accent: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: 20 }}>
      {cards.map((card) => (
        <div
          key={card.label}
          className="card-hover"
          style={{
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: 16,
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
        >
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: card.bg,
            border: `1px solid ${card.border}`,
            display: 'grid', placeItems: 'center', flexShrink: 0,
          }}>
            <card.Icon style={{ width: 22, height: 22, color: card.accent }} />
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
              {card.label}
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', letterSpacing: '-0.02em' }}>{card.name}</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: card.accent }}>{card.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
