import React from 'react';

const ChartCard = ({ title, subtitle, children, delay = 0 }) => (
  <div
    className="card-hover animate-fade-in-up"
    style={{
      background: 'white',
      border: '1px solid #e2e8f0',
      borderRadius: 16,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      animationDelay: `${delay}ms`,
    }}
  >
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a' }}>{title}</h3>
      {subtitle && <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{subtitle}</p>}
    </div>
    <div style={{ flex: 1, width: '100%', minHeight: 280 }}>{children}</div>
  </div>
);

export default ChartCard;
